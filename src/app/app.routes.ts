import { Routes } from '@angular/router';
import { Level1Component } from './Components/level1/level1.component';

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
    children:[
      {
        path:'level1',loadComponent: () =>
      import('./Components/level1/level1.component').then(m => m.Level1Component)
      },
      {
         path:'level2/questions',loadComponent: () =>
      import('./Components/level1-question/level1-question.component').then(m => m.Level1QuestionComponent)
      },
        {
 path: 'action-plan',
    loadComponent: () =>
      import('./Components/action-plan/action-plan.component').then(m => m.ActionPlanComponent),

  },
       {
 path: 'settings',
    loadComponent: () =>
      import('./Components/settings/settings.component').then(m => m.SettingsComponent),

  },
    ]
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
