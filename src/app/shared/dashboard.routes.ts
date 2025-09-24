import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './home/home';  

export const dashboardRoutes: Routes = [
  {
    path: '',
    component: Dashboard,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'  
      },
      {
        path: 'home',
        component: Home,
        title: 'Home'
      },
      {
        path: 'productos',
        loadChildren: () =>
          import('../components/productos/productos.routes').then(m => m.productosRoutes)
      },
      {
        path: 'categorias',
        loadChildren: () =>
          import('../components/categorias/categorias.routes').then(m => m.categoriasRoutes)
      },
      {
        path: '**',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  }
];
