import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { ApiProduits } from './api-produits';

describe('ApiProduits', () => {
  let fixture: ComponentFixture<ApiProduits>;
  let http: HttpTestingController;
  const url = 'https://dummyjson.com/products?limit=12';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ApiProduits],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    fixture = TestBed.createComponent(ApiProduits);
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('affiche les produits reçus', () => {
    const produit = { id: 1, title: 'Mascara', price: 9.99, category: 'beauty', thumbnail: '', rating: 4 };
    http.expectOne(url).flush({ products: [produit], total: 194, skip: 0, limit: 12 });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Mascara');
    expect(fixture.nativeElement.textContent).toContain('1 produits affichés sur 194');
  });

  it('affiche une erreur, puis réessaie', () => {
    http.expectOne(url).flush('', { status: 500, statusText: 'Erreur' });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Impossible de charger');

    fixture.nativeElement.querySelector('button').click();
    http.expectOne(url).flush({ products: [], total: 0, skip: 0, limit: 12 });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Aucun produit reçu');
  });
});
