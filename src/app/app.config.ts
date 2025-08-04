import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { apiInterceptor } from './Core/interceptors/api.interceptor';
import { errorInterceptor } from './Core/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),
        provideAnimations(), 
     provideAnimationsAsync(),
      provideHttpClient(withInterceptors([apiInterceptor,errorInterceptor])), provideAnimationsAsync()]
};
