import { Routes } from '@angular/router';
import { Boutique } from './pages/boutique/boutique';
import { AnciensTps } from './pages/anciens-tps/anciens-tps';
import { ApiProduits } from './pages/api-produits/api-produits';
import { Login } from './login/login';
import { ProductsHolder } from './products-holder/products-holder';

export const routes: Routes = [
  { path: '', component: Boutique },
  { path: 'anciens-tps', component: AnciensTps },
  { path: 'login', component: Login },
  { path: 'products', component: ProductsHolder },
  { path: 'api-produits', component: ApiProduits },
  { path: '**', redirectTo: '' },
];
