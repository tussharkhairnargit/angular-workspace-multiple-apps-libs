import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./components/item-board/item-board').then((c) => c.ItemBoard),
    }
];
