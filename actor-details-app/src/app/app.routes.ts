import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'actor-details',
    loadComponent: () => import('./pages/actor-details/actor-details.page').then( m => m.ActorDetailsPage)
  },
];
