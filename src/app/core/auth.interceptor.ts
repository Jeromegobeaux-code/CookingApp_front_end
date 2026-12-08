import { HttpErrorResponse, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';


const PUBLIC_AUTH_ROUTES = ['/auth/login', '/auth/register', '/auth/refresh'];

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const isOurApi = req.url.startsWith(environment.apiUrl);
  const isPublicAuthRoute = PUBLIC_AUTH_ROUTES.some(
    (route) => req.url === environment.apiUrl + route,
  );

  // 1. API externe ou route publique : la requête part telle quelle
  if (!isOurApi || isPublicAuthRoute) {
    return next(req);
  }

  // 2. Notre API : on ajoute l'access token
  return next(withToken(req, auth.accessToken())).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse) || error.status !== 401) {
        return throwError(() => error); // 403, 404, 500… : pas notre affaire
      }

      // 3. 401 : access token expiré (ou absent) → refresh, puis on rejoue UNE fois
      return auth.refreshAccessToken().pipe(
        catchError((refreshError: unknown) => {
          // Le refresh token est expiré ou révoqué : retour à l'écran de connexion
          auth.clearSession();
          router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
          return throwError(() => refreshError);
        }),
        switchMap((token) => next(withToken(req, token))),
      );
    }),
  );
};

function withToken(req: HttpRequest<unknown>, token: string | null): HttpRequest<unknown> {
  return token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
}
