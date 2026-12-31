import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { ProduitsApiService } from './produits-api';

describe('ProduitsApiService', () => {
  it('envoie une requête GET à l’API', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const service = TestBed.inject(ProduitsApiService);
    const http = TestBed.inject(HttpTestingController);

    let total = 0;
    service.getProduits(2).subscribe((reponse) => (total = reponse.total));

    const requete = http.expectOne('https://dummyjson.com/products?limit=2');
    expect(requete.request.method).toBe('GET');
    requete.flush({ products: [], total: 194, skip: 0, limit: 2 });

    expect(total).toBe(194);
    http.verify();
  });
});
