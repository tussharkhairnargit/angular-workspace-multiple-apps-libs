import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/item-board/item-board').then((c) => c.ItemBoard),
    }
];
