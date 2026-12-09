import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { roleGuard} from './core/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then((m) => m.Register),
  },
  {
    path: 'recipes',
    canActivate: [authGuard],
    loadComponent: () => import('./features/recipes/recipes').then((m) => m.Recipes),
  },
  {
    path: 'planning',
    canActivate: [authGuard],
    loadComponent: () => import('./features/planning/planning').then((m) => m.Planning),
  },
  {
    path: 'pantry',
    canActivate: [authGuard],
    loadComponent: () => import('./features/pantry/pantry').then((m) => m.Pantry),
  },
  {
    path: 'groceries',
    canActivate: [authGuard],
    loadComponent: () => import('./features/groceries/groceries').then((m) => m.Groceries),
  },
];
