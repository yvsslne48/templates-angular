import { TestBed } from '@angular/core/testing';

import { PanierService } from './panier';

describe('PanierService', () => {
  let service: PanierService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PanierService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('crée un produit avec un nouvel id', () => {
    service.creerProduit('Webcam', 150);
    expect(service.lireProduit(5)).toEqual({ id: 5, nom: 'Webcam', prix: 150 });
  });

  it('modifie un produit dans le catalogue et dans le panier', () => {
    service.ajouter(service.lireProduit(1)!);
    service.modifierProduit({ id: 1, nom: 'Casque', prix: 200 });
    expect(service.lireProduit(1)?.nom).toBe('Casque');
    expect(service.total()).toBe(200);
  });

  it('supprime un produit du catalogue et du panier', () => {
    service.ajouter(service.lireProduit(1)!);
    service.supprimerProduit(1);
    expect(service.lireProduit(1)).toBeUndefined();
    expect(service.nombreArticles()).toBe(0);
  });
});
