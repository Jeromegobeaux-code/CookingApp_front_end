import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const expected = route.data['role'] as string;

  if (auth.isLoggedIn() && auth.hasRole(expected)) return true;

  return router.createUrlTree(auth.isLoggedIn() ? ['/forbidden'] : ['/login']);
};
