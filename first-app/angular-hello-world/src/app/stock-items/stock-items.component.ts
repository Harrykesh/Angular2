import { Component, OnInit } from '@angular/core';

import { StockItem } from './stock-item.model';
import { StockItemsService } from './stock-items.service';

@Component({
  selector: 'app-stock-items',
  templateUrl: './stock-items.component.html',
  styleUrls: ['./stock-items.component.css']
})
export class StockItemsComponent implements OnInit {
  items: StockItem[] = [];
  loading = true;
  errorMessage = '';

  constructor(private stockItemsService: StockItemsService) {}

  ngOnInit(): void {
    this.stockItemsService.getStockItems().subscribe(
      items => {
        this.items = items;
        this.loading = false;
      },
      () => {
        this.errorMessage = 'Unable to load stock items.';
        this.loading = false;
      }
    );
  }
}
