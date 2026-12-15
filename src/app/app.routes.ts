import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home/home').then((m) => m.Home),
  },
  {
    path: 'survey/:id',
    loadComponent: () =>
      import('./features/survey/survey-page/survey-page').then((m) => m.SurveyPage),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./features/create/create-page/create-page').then((m) => m.CreatePage),
  },
  { path: '**', redirectTo: '' },
];