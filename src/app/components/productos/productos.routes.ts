import { Routes } from '@angular/router';

export const productosRoutes: Routes = [
  {
    path: '',
    redirectTo: 'producto',
    pathMatch: 'full'
  },
  {
    path: 'producto',
    loadComponent: () => import('./productos').then(m => m.Productos)
  },
  {
    path: '**',
    redirectTo: 'producto',
    pathMatch: 'full'
  }
];
