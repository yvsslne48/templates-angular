import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produits } from '../produits/produits';
import { PanierService } from '../services/panier';
import { Produit } from '../services/produit.model';

@Component({
  selector: 'app-catalogue',
  imports: [Produits, FormsModule],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {
  panierService = inject(PanierService);

  query = signal('');

  idModifie = signal<number | null>(null);
  nom = signal('');
  prix = signal<number | null>(null);

  enregistrer() {
    const id = this.idModifie();
    const nom = this.nom().trim();
    const prix = this.prix();
    if (!nom || prix === null || prix <= 0) return;

    if (id === null) {
      this.panierService.creerProduit(nom, prix);
    } else {
      this.panierService.modifierProduit({ id, nom, prix });
    }
    this.annuler();
  }

  modifier(produit: Produit) {
    this.idModifie.set(produit.id);
    this.nom.set(produit.nom);
    this.prix.set(produit.prix);
  }

  supprimer(id: number) {
    this.panierService.supprimerProduit(id);
    if (this.idModifie() === id) this.annuler();
  }

  annuler() {
    this.idModifie.set(null);
    this.nom.set('');
    this.prix.set(null);
  }
}
