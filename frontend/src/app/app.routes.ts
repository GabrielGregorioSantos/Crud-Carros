import { Routes } from '@angular/router';
import { CarListComponent } from './components/car-list/car-list.component';
import { CarFormComponent } from './components/car-form/car-form.component';
import { ClientListComponent } from './components/client-list/client-list.component';
import { ClientFormComponent } from './components/client-form/client-form.component';
import { SaleListComponent } from './components/sale-list/sale-list.component';
import { SaleFormComponent } from './components/sale-form/sale-form.component';
export const routes: Routes = [
  { path: '', component: CarListComponent },
  { path: 'novo', component: CarFormComponent },
  { path: 'editar/:id', component: CarFormComponent },
  { path: 'clientes', component: ClientListComponent },
  { path: 'clientes/novo', component: ClientFormComponent },
  { path: 'clientes/editar/:id', component: ClientFormComponent },
  { path: 'vendas', component: SaleListComponent },
  { path: 'vendas/nova', component: SaleFormComponent },
  { path: '**', redirectTo: '' }
];
