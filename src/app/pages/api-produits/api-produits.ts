import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProduitsApiService } from '../../services/produits-api';
import { ProduitApi } from '../../services/produit-api.model';

@Component({
  selector: 'app-api-produits',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './api-produits.html',
  styleUrl: './api-produits.css',
})
export class ApiProduits implements OnInit {
  private api = inject(ProduitsApiService);

  produits = signal<ProduitApi[]>([]);
  total = signal(0);
  chargement = signal(false);
  erreur = signal('');

  ngOnInit() {
    this.charger();
  }

  charger() {
    this.chargement.set(true);
    this.erreur.set('');

    this.api.getProduits().subscribe({
      next: (reponse) => {
        this.produits.set(reponse.products);
        this.total.set(reponse.total);
        this.chargement.set(false);
      },
      error: () => {
        this.erreur.set("Impossible de charger les produits de l'API.");
        this.chargement.set(false);
      },
    });
  }
}
