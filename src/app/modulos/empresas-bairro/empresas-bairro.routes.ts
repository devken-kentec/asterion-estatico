import { Routes } from '@angular/router';

export const empresasBairroRoutes: Routes = [
  {
    path: '',
    title: 'Empresas por bairro',
    loadComponent: () => import('./empresas-bairro-view/empresas-bairro-view.component').then((m) => m.EmpresasBairroViewComponent),
  },
];
