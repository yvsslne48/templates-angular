import { Injectable, computed, signal } from '@angular/core';
import { Produit } from './produit.model';

@Injectable({
  providedIn: 'root',
})
export class PanierService {
  // Produits du catalogue (CRUD)
  catalogue = signal<Produit[]>([
    { id: 1, nom: 'Casque audio', prix: 249 },
    { id: 2, nom: 'Souris sans fil', prix: 89 },
    { id: 3, nom: 'Clavier mécanique', prix: 259 },
    { id: 4, nom: 'Tapis de souris', prix: 59 },
  ]);

  // Produits mis dans le panier
  produits = signal<Produit[]>([]);

  total = computed(() => this.calculerTotal());

  nombreArticles = computed(() => this.produits().length);

  // Create
  creerProduit(nom: string, prix: number) {
    const id = Math.max(0, ...this.catalogue().map((p) => p.id)) + 1;
    this.catalogue.update((liste) => [...liste, { id, nom, prix }]);
  }

  // Read
  lireProduit(id: number): Produit | undefined {
    return this.catalogue().find((p) => p.id === id);
  }

  // Update (le panier est mis à jour aussi)
  modifierProduit(produit: Produit) {
    const remplacer = (liste: Produit[]) => liste.map((p) => (p.id === produit.id ? produit : p));
    this.catalogue.update(remplacer);
    this.produits.update(remplacer);
  }

  // Delete (le produit est retiré du panier aussi)
  supprimerProduit(id: number) {
    const retirer = (liste: Produit[]) => liste.filter((p) => p.id !== id);
    this.catalogue.update(retirer);
    this.produits.update(retirer);
  }

  ajouter(produit: Produit) {
    this.produits.update((liste) => [...liste, produit]);
  }

  vider() {
    this.produits.set([]);
  }

  calculerTotal(): number {
    return this.produits().reduce((somme, produit) => somme + produit.prix, 0);
  }

  compterProduits(): Record<string, number> {
    const compteur: Record<string, number> = {};
    for (const produit of this.produits()) {
      compteur[produit.nom] = (compteur[produit.nom] ?? 0) + 1;
    }
    return compteur;
  }
}
