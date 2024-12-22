/**
 * Main application configuration imports
 * Imports necessary providers and configurations for the application
 */
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';

/**
 * Application configuration object
 * Configures the main providers for:
 * - Routing
 * - Ionic Framework
 * - HTTP Client
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),      // Configure application routing
    provideIonicAngular({}),    // Setup Ionic framework
    provideHttpClient()         // Enable HTTP client for API calls
  ]
};