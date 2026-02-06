IF NOT EXISTS (SELECT 1 FROM stock_items)
BEGIN
  INSERT INTO stock_items (sku, name, quantity, unit_price) VALUES
  ('ST-1001', 'Wireless Mouse', 120, 19.99),
  ('ST-1002', 'Mechanical Keyboard', 80, 79.50),
  ('ST-1003', '27-inch Monitor', 45, 229.00),
  ('ST-1004', 'USB-C Dock', 60, 149.95),
  ('ST-1005', 'Noise Cancelling Headphones', 35, 199.00);
END;
