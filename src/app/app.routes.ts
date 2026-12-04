import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: 'home', title: 'Home', loadChildren: () => import('./modulos/home/home.routes').then((m) => m.homeRoutes) },
    { path: 'movfin', loadChildren: () => import('./modulos/movimento-financeiro/movimento-financeiro.routes').then((m) => m.movimentoFinanceiroRoutes)},
    { path: 'movfindesp', loadChildren: () => import('./modulos/movimento-financeiro-despesa/movimento-financeiro-despesa.routes').then((m) => m.movimentoFinanceiroDespRoutes)},
    { path: 'periodo', loadChildren: () => import('./modulos/periodo/periodo.routes').then((m) => m.periodoRoutes)},
    { path: 'despesa', loadChildren: () => import('./modulos/despesa/despesa.routes').then((m) => m.despesaRoutes)},
    { path: 'receita', loadChildren: () => import('./modulos/receita/receita.routes').then((m) => m.receitaRoutes)},
    { path: 'rota', title: 'Planejar rota', loadChildren: () => import('./modulos/rota/rota.routes').then((m) => m.rotaRoutes)},
    { path: 'rota-cep', title: 'Rota por CEP', loadChildren: () => import('./modulos/rota-cep/rota-cep.routes').then((m) => m.rotaCepRoutes)},
    { path: 'empresas-bairro', title: 'Empresas por bairro', loadChildren: () => import('./modulos/empresas-bairro/empresas-bairro.routes').then((m) => m.empresasBairroRoutes)},
    { path: 'rota-atual', title: 'Rota da minha localização', loadChildren: () => import('./modulos/rota-atual/rota-atual.routes').then((m) => m.rotaAtualRoutes)},
    { path: 'login', loadChildren: () => import('./modulos/login/login.routes').then((m) => m.loginRoutes)}
];
