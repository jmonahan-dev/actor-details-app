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
    path: 'actor-list',
    loadComponent: () => import('./pages/actor-list/actor-list.page').then(m => m.ActorListPage)
  },
  {
    path: 'actor-search',  
    loadComponent: () => import('./pages/actor-search/actor-search.page').then(m => m.ActorSearchPage)
  },
  {
    path: 'tmdb-actor/:id',    
    loadComponent: () => import('./pages/tmdb-actor-details/tmdb-actor-details.page').then(m => m.TmdbActorDetailsPage)
  },
  {
    path: 'actor',
    children: [
      {
        path: ':id',
        loadComponent: () => import('./pages/actor-details/actor-details.page').then(m => m.ActorDetailsPage)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'home'
  },
  {
    path: 'tmdb-actor-details',
    loadComponent: () => import('./pages/tmdb-actor-details/tmdb-actor-details.page').then( m => m.TmdbActorDetailsPage)
  }
];