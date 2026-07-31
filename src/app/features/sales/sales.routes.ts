import { Routes } from '@angular/router';

export const SALE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./sale-list/sale-list').then(m => m.SalesListComponent)
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./sale-form/sales-form').then(m => m.SalesFormComponent)
  }
];