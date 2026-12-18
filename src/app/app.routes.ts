import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', canActivate: [authGuard], loadComponent: () => import('./features/home/home').then((m) => m.Home) },
  { path: 'login', loadComponent: () => import('./features/auth/login/login').then((m) => m.Login) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register').then((m) => m.Register) },
  { path: 'recipes', canActivate: [authGuard], loadComponent: () => import('./features/recipes/recipes').then((m) => m.Recipes) },
  { path: 'recipes/new', canActivate: [authGuard], loadComponent: () => import('./features/recipes/new/new-recipe').then((m) => m.NewRecipe) },
  { path: 'recipes/:id', canActivate: [authGuard], loadComponent: () => import('./features/recipes/details/details').then((m) => m.Details) },
  { path: 'planning', canActivate: [authGuard], loadComponent: () => import('./features/planning/planning').then((m) => m.Planning) },
  { path: 'pantry', canActivate: [authGuard], loadComponent: () => import('./features/pantry/pantry').then((m) => m.Pantry) },
  { path: 'groceries', canActivate: [authGuard], loadComponent: () => import('./features/groceries/groceries').then((m) => m.Groceries) },
  { path: '**', redirectTo: 'home' },
];
