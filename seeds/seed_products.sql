INSERT INTO products (name, sku, price, stock)
VALUES
('Camiseta Básica Preta', 'SKU-001', 39.90, 100),
('Colar Prata 925', 'SKU-002', 149.90, 25)
ON CONFLICT (sku) DO NOTHING;
