import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'forgot-password',
        loadComponent: () => import('./pages/forgot-password/forgot-password').then((c) => c.ForgotPassword),
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then((c) => c.Login),
    },
    {
        path: 'register',
        loadComponent: () => import('./pages/register/register').then((c) => c.Register),
    },
    {
        path: '',
        loadComponent: () => import('./pages/item-board/item-board').then((c) => c.ItemBoard),
    }
];
