import { Routes } from '@angular/router';

export const rotaAtualRoutes: Routes = [
  {
    path: '',
    title: 'Rota da minha localização',
    loadComponent: () => import('./rota-atual-view/rota-atual-view.component').then((m) => m.RotaAtualViewComponent),
  },
];
