-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum types
CREATE TYPE order_status AS ENUM ('pending', 'processing', 'completed', 'cancelled');
CREATE TYPE payment_status AS ENUM ('paid', 'unpaid', 'refunded', 'failed');
CREATE TYPE product_type AS ENUM ('die-cut', 'kiss-cut', 'labels', 'holographic', 'poster');

-- Create customers table
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create addresses table
CREATE TABLE addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    address_line_1 VARCHAR(255) NOT NULL,
    address_line_2 VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create categories table
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create products table
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    type product_type NOT NULL,
    category_id UUID REFERENCES categories(id),
    base_price DECIMAL(10,2) NOT NULL, -- Price per cm²
    material VARCHAR(100),
    description TEXT,
    min_quantity INTEGER DEFAULT 1,
    max_quantity INTEGER DEFAULT 10000,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create product_sizes table
CREATE TABLE product_sizes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    size_name VARCHAR(50) NOT NULL,
    width_cm DECIMAL(8,2),
    height_cm DECIMAL(8,2),
    is_custom BOOLEAN DEFAULT FALSE
);

-- Create product_finishes table
CREATE TABLE product_finishes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    finish_name VARCHAR(50) NOT NULL,
    price_modifier DECIMAL(5,2) DEFAULT 0 -- Additional cost multiplier
);

-- Create orders table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    customer_id UUID REFERENCES customers(id),
    shipping_address_id UUID REFERENCES addresses(id),
    status order_status DEFAULT 'pending',
    subtotal DECIMAL(10,2) NOT NULL,
    vat_rate DECIMAL(5,2) DEFAULT 19.00,
    vat_amount DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create order_items table
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    quantity INTEGER NOT NULL,
    width_cm DECIMAL(8,2),
    height_cm DECIMAL(8,2),
    area_cm2 DECIMAL(10,2) GENERATED ALWAYS AS (width_cm * height_cm) STORED,
    unit_price DECIMAL(10,2) NOT NULL, -- Price per cm²
    line_total DECIMAL(10,2) GENERATED ALWAYS AS (area_cm2 * unit_price * quantity) STORED,
    specifications JSONB, -- Store finish, material, colors, etc.
    file_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create payments table
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    payment_method VARCHAR(50) NOT NULL,
    status payment_status DEFAULT 'unpaid',
    amount DECIMAL(10,2) NOT NULL,
    invoice_number VARCHAR(50) UNIQUE,
    payment_date TIMESTAMP WITH TIME ZONE,
    transaction_id VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create order_status_history table for tracking status changes
CREATE TABLE order_status_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    old_status order_status,
    new_status order_status NOT NULL,
    changed_by VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default categories
INSERT INTO categories (name, description) VALUES
('Stickers', 'All types of stickers'),
('Labels', 'Professional labels'),
('Premium', 'Premium products'),
('Posters', 'High-quality posters');

-- Insert default products
INSERT INTO products (name, type, category_id, base_price, material, description) VALUES
('Die-Cut Stickers', 'die-cut', (SELECT id FROM categories WHERE name = 'Stickers'), 0.50, 'Vinyl', 'Custom shaped stickers cut to your design - priced per cm²'),
('Kiss-Cut Stickers', 'kiss-cut', (SELECT id FROM categories WHERE name = 'Stickers'), 0.40, 'Paper', 'Stickers on sheets, easy to peel - priced per cm²'),
('Label Sheets', 'labels', (SELECT id FROM categories WHERE name = 'Labels'), 0.30, 'Paper', 'Professional label sheets for various uses - priced per cm²'),
('Holographic Stickers', 'holographic', (SELECT id FROM categories WHERE name = 'Premium'), 0.90, 'Holographic Vinyl', 'Eye-catching holographic effect stickers - priced per cm²'),
('Standard Posters', 'poster', (SELECT id FROM categories WHERE name = 'Posters'), 0.15, 'Paper', 'High-quality posters - priced per cm²'),
('Premium Posters', 'poster', (SELECT id FROM categories WHERE name = 'Posters'), 0.25, 'Premium Paper', 'Premium quality posters with enhanced colors - priced per cm²');

-- Insert product sizes
INSERT INTO product_sizes (product_id, size_name, width_cm, height_cm, is_custom) VALUES
-- Die-cut stickers
((SELECT id FROM products WHERE name = 'Die-Cut Stickers'), '2×2 cm', 2, 2, FALSE),
((SELECT id FROM products WHERE name = 'Die-Cut Stickers'), '3×3 cm', 3, 3, FALSE),
((SELECT id FROM products WHERE name = 'Die-Cut Stickers'), '5×5 cm', 5, 5, FALSE),
((SELECT id FROM products WHERE name = 'Die-Cut Stickers'), 'Custom', NULL, NULL, TRUE),

-- Kiss-cut stickers
((SELECT id FROM products WHERE name = 'Kiss-Cut Stickers'), '2×2 cm', 2, 2, FALSE),
((SELECT id FROM products WHERE name = 'Kiss-Cut Stickers'), '3×3 cm', 3, 3, FALSE),
((SELECT id FROM products WHERE name = 'Kiss-Cut Stickers'), '4×4 cm', 4, 4, FALSE),
((SELECT id FROM products WHERE name = 'Kiss-Cut Stickers'), 'Custom', NULL, NULL, TRUE),

-- Posters
((SELECT id FROM products WHERE name = 'Standard Posters'), 'A4 (21×29.7 cm)', 21, 29.7, FALSE),
((SELECT id FROM products WHERE name = 'Standard Posters'), 'A3 (29.7×42 cm)', 29.7, 42, FALSE),
((SELECT id FROM products WHERE name = 'Standard Posters'), 'A2 (42×59.4 cm)', 42, 59.4, FALSE),
((SELECT id FROM products WHERE name = 'Standard Posters'), 'A1 (59.4×84.1 cm)', 59.4, 84.1, FALSE),
((SELECT id FROM products WHERE name = 'Standard Posters'), 'Custom', NULL, NULL, TRUE),

((SELECT id FROM products WHERE name = 'Premium Posters'), 'A4 (21×29.7 cm)', 21, 29.7, FALSE),
((SELECT id FROM products WHERE name = 'Premium Posters'), 'A3 (29.7×42 cm)', 29.7, 42, FALSE),
((SELECT id FROM products WHERE name = 'Premium Posters'), 'A2 (42×59.4 cm)', 42, 59.4, FALSE),
((SELECT id FROM products WHERE name = 'Premium Posters'), 'A1 (59.4×84.1 cm)', 59.4, 84.1, FALSE),
((SELECT id FROM products WHERE name = 'Premium Posters'), 'Custom', NULL, NULL, TRUE);

-- Insert product finishes
INSERT INTO product_finishes (product_id, finish_name, price_modifier) VALUES
-- Sticker finishes
((SELECT id FROM products WHERE name = 'Die-Cut Stickers'), 'Glossy', 0),
((SELECT id FROM products WHERE name = 'Die-Cut Stickers'), 'Matte', 0.05),
((SELECT id FROM products WHERE name = 'Kiss-Cut Stickers'), 'Glossy', 0),
((SELECT id FROM products WHERE name = 'Kiss-Cut Stickers'), 'Matte', 0.05),
((SELECT id FROM products WHERE name = 'Kiss-Cut Stickers'), 'Clear', 0.10),

-- Poster finishes
((SELECT id FROM products WHERE name = 'Standard Posters'), 'Standard Paper (120gsm)', 0),
((SELECT id FROM products WHERE name = 'Standard Posters'), 'Thick Paper (200gsm)', 0.20),
((SELECT id FROM products WHERE name = 'Premium Posters'), 'Premium Paper (250gsm)', 0),
((SELECT id FROM products WHERE name = 'Premium Posters'), 'Photo Paper (300gsm)', 0.30);

-- Create indexes for better performance
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_payments_order_id ON payments(order_id);
CREATE INDEX idx_addresses_customer_id ON addresses(customer_id);

-- Create functions for automatic order number generation
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
    new_number TEXT;
    counter INTEGER;
BEGIN
    -- Get the current year
    SELECT EXTRACT(YEAR FROM NOW()) INTO counter;
    
    -- Generate order number with format SS-YYYY-NNNN
    SELECT 'SS-' || counter || '-' || LPAD((
        SELECT COALESCE(MAX(CAST(SUBSTRING(order_number FROM 9) AS INTEGER)), 0) + 1
        FROM orders 
        WHERE order_number LIKE 'SS-' || counter || '-%'
    )::TEXT, 4, '0') INTO new_number;
    
    RETURN new_number;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to auto-generate order numbers
CREATE OR REPLACE FUNCTION set_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL OR NEW.order_number = '' THEN
        NEW.order_number := generate_order_number();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_order_number
    BEFORE INSERT ON orders
    FOR EACH ROW
    EXECUTE FUNCTION set_order_number();

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON customers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON payments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_sizes ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_finishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_status_history ENABLE ROW LEVEL SECURITY;

-- Create policies (for now, allow all operations - you can restrict these later)
CREATE POLICY "Allow all operations on customers" ON customers FOR ALL USING (true);
CREATE POLICY "Allow all operations on addresses" ON addresses FOR ALL USING (true);
CREATE POLICY "Allow all operations on categories" ON categories FOR ALL USING (true);
CREATE POLICY "Allow all operations on products" ON products FOR ALL USING (true);
CREATE POLICY "Allow all operations on product_sizes" ON product_sizes FOR ALL USING (true);
CREATE POLICY "Allow all operations on product_finishes" ON product_finishes FOR ALL USING (true);
CREATE POLICY "Allow all operations on orders" ON orders FOR ALL USING (true);
CREATE POLICY "Allow all operations on order_items" ON order_items FOR ALL USING (true);
CREATE POLICY "Allow all operations on payments" ON payments FOR ALL USING (true);
CREATE POLICY "Allow all operations on order_status_history" ON order_status_history FOR ALL USING (true);