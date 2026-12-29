import { Component, computed, inject, input } from '@angular/core';
import { PanierService } from '../services/panier';
import { Produit } from '../services/produit.model';

@Component({
  selector: 'app-produits',
  imports: [],
  templateUrl: './produits.html',
  styleUrl: './produits.css',
})
export class Produits {
  panierService = inject(PanierService);

  query = input('');   // valeur reçue de Catalogue

  produits: Produit[] = [
    { id: 1, nom: 'Casque audio', prix: 249 },
    { id: 2, nom: 'Souris sans fil', prix: 89 },
    { id: 3, nom: 'Clavier mécanique', prix: 259 },
    { id: 4, nom: 'Tapis de souris', prix: 59 },
  ];

  produitsFiltres = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.produits.filter(p => p.nom.toLowerCase().includes(q));
  });
}