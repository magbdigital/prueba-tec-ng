import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sale } from '../../shared/models/sale.model';

@Injectable({ providedIn: 'root' })
export class SaleService {

  private readonly apiUrl = 'http://localhost:8080/api/sales';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Sale[]> {
    return this.http.get<Sale[]>(this.apiUrl);
  }

  create(payload: { items: { productId: number; quantity: number }[] }): Observable<Sale> {
    return this.http.post<Sale>(this.apiUrl, payload);
  }

}