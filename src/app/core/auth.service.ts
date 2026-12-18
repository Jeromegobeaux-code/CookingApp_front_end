import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, finalize, map, Observable, of, shareReplay, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginRequest, AuthResponse, RegisterRequest, User } from './auth.model';


@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/auth`;

  // État privé, modifiable seulement ici
  private readonly _accessToken = signal<string | null>(null);
  private readonly _user = signal<User | null>(null);

  // Ce que le reste de l'application peut lire
  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);

  // Refresh en cours, partagé entre toutes les requêtes qui en ont besoin
  private refreshInProgress$: Observable<string> | null = null;

  accessToken(): string | null {
    return this._accessToken();
  }

  login(credentials: LoginRequest): Observable<User> {
    if (environment.useMocks) return this.mockSession(credentials.username);
    return this.http
      .post<AuthResponse>(`${this.api}/login`, credentials, { withCredentials: true })
      .pipe(tap((res) => this.setSession(res)), map((res) => res.user));
  }

  register(data: RegisterRequest): Observable<User> {
    if (environment.useMocks) return this.mockSession(data.username, data.email);
    return this.http
      .post<AuthResponse>(`${this.api}/register`, data, { withCredentials: true })
      .pipe(tap((res) => this.setSession(res)), map((res) => res.user));
  }

  /** Nouvel access token grâce au cookie. Un seul appel réseau même si plusieurs requêtes le demandent. */
  refreshAccessToken(): Observable<string> {
    if (!this.refreshInProgress$) {
      this.refreshInProgress$ = this.http
        .post<AuthResponse>(`${this.api}/refresh`, null, { withCredentials: true })
        .pipe(
          tap((res) => this.setSession(res)),
          map((res) => res.accessToken),
          finalize(() => (this.refreshInProgress$ = null)),
          shareReplay(1),
        );
    }
    return this.refreshInProgress$;
  }

  /** Au démarrage : si le cookie est encore valable, l'utilisateur est reconnecté sans rien taper. */
  restoreSession(): Observable<unknown> {
    if (environment.useMocks) {
      try {
        const raw = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('mindji-demo-user') : null;
        if (raw) this.setSession({ user: JSON.parse(raw) as User, accessToken: 'demo-token' });
      } catch {}
      return of(null);
    }
    return this.refreshAccessToken().pipe(catchError(() => of(null)));
  }

  logout(): Observable<void> {
    return this.http
      .post<void>(`${this.api}/logout`, null, { withCredentials: true })
      .pipe(
        catchError(() => of(undefined)),        // même si l'API échoue, on vide la session locale
        finalize(() => this.clearSession()),
        map(() => undefined),
      );
  }

  clearSession(): void {
    try { sessionStorage.removeItem('mindji-demo-user'); } catch {}
    this._accessToken.set(null);
    this._user.set(null);
  }

  /** MODE DÉMO : fausse connexion, aucun appel réseau (environment.useMocks = true). */
  private mockSession(username: string, email?: string): Observable<User> {
    const user: User = { id: 1, username, email: email ?? `${username}@mindji.demo`, role: 'user' };
    this.setSession({ user, accessToken: 'demo-token' });
    try { sessionStorage.setItem('mindji-demo-user', JSON.stringify(user)); } catch {}
    return of(user);
  }

  private setSession(res: AuthResponse): void {
    this._accessToken.set(res.accessToken);
    this._user.set(res.user);
  }
}
