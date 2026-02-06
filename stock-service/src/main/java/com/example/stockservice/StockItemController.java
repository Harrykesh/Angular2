package com.example.stockservice;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/stock-items")
@CrossOrigin(origins = "http://localhost:4200")
public class StockItemController {
  private final StockItemRepository repository;

  public StockItemController(StockItemRepository repository) {
    this.repository = repository;
  }

  @GetMapping
  public List<StockItem> list() {
    return repository.findAll();
  }
}
