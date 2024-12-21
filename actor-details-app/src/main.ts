// This is the main entry point of our Angular app. It sets up all the core functionality 
// we need to run the application.

// Import all the basic building blocks we need
import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';  
import { addIcons } from 'ionicons';
import { 
  searchOutline, 
  shareOutline,
  arrowBackOutline
} from 'ionicons/icons';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { isDevMode } from '@angular/core';
import { provideServiceWorker } from '@angular/service-worker';

// Register some icons that we'll use throughout the app
addIcons({
  'search': searchOutline,
  'share-outline': shareOutline,
  'arrow-back': arrowBackOutline
});

// Start up our Angular app with all the features it needs
bootstrapApplication(AppComponent,  {
  providers: [
    // Set up routing (how we move between pages)
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideHttpClient(),  
    provideRouter(routes, withPreloading(PreloadAllModules)), 
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000'
    }),
  ],
});