import { Routes } from '@angular/router';

/** Lazy loaded routes. Unknown paths redirect to the home page. */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home/home').then((module) => module.Home),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./features/create/create-page/create-page').then((module) => module.CreatePage),
  },
  { path: '**', redirectTo: '' },
];