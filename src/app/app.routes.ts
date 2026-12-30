import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/landingpage/landingpage').then((m) => m.Landingpage),
  },
];
