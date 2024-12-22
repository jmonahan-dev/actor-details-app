import { Routes } from '@angular/router';

/**
 * Application routing configuration
 * Defines all available routes and their corresponding components
 */
export const routes: Routes = [
  // Home page route
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  // Default redirect to home
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  // Actor list page route
  {
    path: 'actor-list',
    loadComponent: () => import('./pages/actor-list/actor-list.page').then(m => m.ActorListPage)
  },
  // Actor search page route
  {
    path: 'actor-search',  
    loadComponent: () => import('./pages/actor-search/actor-search.page').then(m => m.ActorSearchPage)
  },
  // TMDB actor details route with dynamic ID parameter
  {
    path: 'tmdb-actor/:id',    
    loadComponent: () => import('./pages/tmdb-actor-details/tmdb-actor-details.page').then(m => m.TmdbActorDetailsPage)
  },
  // Nested actor details routes
  {
    path: 'actor',
    children: [
      {
        path: ':id',
        loadComponent: () => import('./pages/actor-details/actor-details.page').then(m => m.ActorDetailsPage)
      }
    ]
  },
  // Fallback route for unmatched paths
  {
    path: '**',
    redirectTo: 'home'
  },
  // TMDB actor details page route
  {
    path: 'tmdb-actor-details',
    loadComponent: () => import('./pages/tmdb-actor-details/tmdb-actor-details.page').then( m => m.TmdbActorDetailsPage)
  }
];