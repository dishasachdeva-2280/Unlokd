import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'signup',
    loadComponent: () =>
      import('./Components/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./Components/signin/signin.component').then(m => m.SigninComponent),
  },
    {
    path: 'forgot-password',
    loadComponent: () =>
      import('./Components/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent),
  },
    {
    path: 'dashboard',
    loadComponent: () =>
      import('./Components/dashboard/dashboard.component').then(m => m.DashboardComponent),
  },
      {
    path: 'reset-password',
    loadComponent: () =>
      import('./Components/reset-password/reset-password.component').then(m => m.ResetPasswordComponent),
  },
  {
    path: '',
    redirectTo: '/signup',
    pathMatch: 'full',
  },
];
