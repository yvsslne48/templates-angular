import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../product/product';

interface ProductItem {
  id: number;
  designation: string;
  prix: number;
  qte: number;
}

@Component({
  selector: 'app-products-holder',
  imports: [Product, RouterLink],
  templateUrl: './products-holder.html',
  styleUrl: './products-holder.css',
})
export class ProductsHolder {
  products: ProductItem[] = [
    { id: 1, designation: 'Casque audio', prix: 249, qte: 10 },
    { id: 2, designation: 'Souris sans fil', prix: 89, qte: 25 },
    { id: 3, designation: 'Clavier mécanique', prix: 259, qte: 7 },
  ];
}
