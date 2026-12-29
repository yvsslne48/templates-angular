import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produits } from '../produits/produits';

@Component({
  selector: 'app-catalogue',
  imports: [Produits, FormsModule],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {
  query = signal('');
}