// src/app/app.config.ts

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { httpInterceptor } from './core/interceptors/http.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    // Zone configuration for better performance
    provideZoneChangeDetection({ eventCoalescing: true }),
    
    // Router configuration with input binding for route params
    provideRouter(routes, withComponentInputBinding()),
    
    // Client hydration for SSR
    // provideClientHydration(),
    
    // HTTP Client with fetch API and interceptors
    provideHttpClient(
      withFetch(),
      withInterceptors([httpInterceptor])
    )
  ]
};