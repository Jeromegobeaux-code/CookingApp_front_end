import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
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
    loadComponent: () => import('./features/recipes/recipes').then((m) => m.Recipes),
  },
  {
    path: 'planning',
    loadComponent: () => import('./features/planning/planning').then((m) => m.Planning),
  },
  {
    path: 'pantry',
    loadComponent: () => import('./features/pantry/pantry').then((m) => m.Pantry),
  },
  {
    path: 'groceries',
    loadComponent: () => import('./features/groceries/groceries').then((m) => m.Groceries),
  },
];
