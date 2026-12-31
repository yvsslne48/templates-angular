import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReponseApi } from './produit-api.model';

@Injectable({
  providedIn: 'root',
})
export class ProduitsApiService {
  private http = inject(HttpClient);
  private url = 'https://dummyjson.com/products';

  getProduits(limit = 12): Observable<ReponseApi> {
    return this.http.get<ReponseApi>(this.url, { params: { limit } });
  }
}
