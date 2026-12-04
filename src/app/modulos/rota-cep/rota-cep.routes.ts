import { Routes } from '@angular/router';

export const rotaCepRoutes: Routes = [
  {
    path: '',
    title: 'Rota por CEP',
    loadComponent: () => import('./rota-cep-view/rota-cep-view.component').then((m) => m.RotaCepViewComponent),
  },
];
