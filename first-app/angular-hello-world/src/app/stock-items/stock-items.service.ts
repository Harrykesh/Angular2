import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';

import { StockItem } from './stock-item.model';

@Injectable()
export class StockItemsService {
  private readonly apiUrl = 'http://localhost:8080/api/stock-items';

  constructor(private http: Http) {}

  getStockItems(): Observable<StockItem[]> {
    return this.http
      .get(this.apiUrl)
      .map(response => response.json() as StockItem[]);
  }
}
