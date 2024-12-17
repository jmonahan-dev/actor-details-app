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
  {
    path: 'actor-list',
    loadComponent: () => import('./pages/actor-list/actor-list.page').then( m => m.ActorListPage)
  },
  {
    path: 'actor/:id',
    loadComponent: () => import('./pages/actor-details/actor-details.page').then(m => m.ActorDetailsPage)
  },
  {
    path: 'actor-search',
    loadComponent: () => import('./pages/actor-search/actor-search.page').then(m => m.ActorSearchPage)
  },
  {
    path: 'actor-search',
    loadComponent: () => import('./pages/actor-search/actor-search.page').then( m => m.ActorSearchPage)
  }
];
