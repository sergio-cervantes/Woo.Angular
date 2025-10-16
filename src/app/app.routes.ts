import { Routes } from '@angular/router';
import { SalesPage } from './pages/sales/sales-page';
import { ProductsPage } from './pages/products/products-page';
import { ContactPage } from './pages/contact/contact-page';
import { ProductsCreatePage } from './pages/products/create/products-create-page';
import { DemoPage } from './pages/demo/demo-page';

export const routes: Routes = [
  { path: 'sales', component: SalesPage },
  { path: 'products', component: ProductsPage },
  { path: 'products/create', component: ProductsCreatePage },
  { path: 'contacto', component: ContactPage },
  { path: 'demo', component: DemoPage },
  // Opcional: Ruta por defecto
  // { path: '', redirectTo: 'sales', pathMatch: 'full' },
  // Opcional: Ruta 404
  // { path: '**', component: NotFoundPage },
];
