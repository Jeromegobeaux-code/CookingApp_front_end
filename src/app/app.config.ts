import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/auth.interceptor';
import AppPreset from './theme/app-preset';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(),
    providePrimeNG({
      license:
        'eyJpZCI6ImI5NTQ5OGQwLWNjMWEtNDIyNi04NjMzLTJlMDhmZGI3YTFkNSIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTQyMzY3MzEsImV4cCI6MTgyNTc3MjczMX0.6LzWAayWtgMd34dQa-GmFrjqgXiO60nGMCUVWJlGdbEkHoydd6OkyAjhR6065maFCq4j2uV89Ql4LHuoOtKyBw',
      theme: {
        preset: AppPreset,
        options: {
          darkModeSelector: '.app-dark',
          cssLayer: { name: 'primeng', order: 'theme, base, primeng' },
        },
      },
    }),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
