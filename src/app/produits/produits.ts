import { Component, computed, input, output } from '@angular/core';
import { Produit } from '../services/produit.model';

@Component({
  selector: 'app-produits',
  imports: [],
  templateUrl: './produits.html',
  styleUrl: './produits.css',
})
export class Produits {
  // valeurs reçues de Catalogue
  query = input('');
  produits = input<Produit[]>([]);

  // événements envoyés à Catalogue
  ajouter = output<Produit>();
  modifier = output<Produit>();
  supprimer = output<number>();

  produitsFiltres = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.produits().filter(p => p.nom.toLowerCase().includes(q));
  });
}
