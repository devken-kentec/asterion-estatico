import { Routes } from '@angular/router';

export const rotaRoutes: Routes = [
  {
    path: '',
    title: 'Planejar rota',
    loadComponent: () => import('./rota-view/rota-view.component').then((m) => m.RotaViewComponent),
  },
];
