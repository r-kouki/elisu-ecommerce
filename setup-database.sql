-- ELISU Database Setup Script
-- Run this in your Supabase SQL Editor to set up the database, then run access-rules.sql

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text,
  phone text,
  source text DEFAULT 'entry_gate',
  created_at timestamptz DEFAULT now()
);

-- Create drops table
CREATE TABLE IF NOT EXISTS drops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  drop_date date NOT NULL,
  is_active boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  drop_id uuid NOT NULL REFERENCES drops(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  price numeric NOT NULL,
  sizes text[] NOT NULL,
  image_url text,
  is_sold_out boolean DEFAULT false,
  badges text[],
  created_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  full_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  address text NOT NULL,
  governorate text NOT NULL,
  size text NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  notes text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  phone text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create workshops table
CREATE TABLE IF NOT EXISTS workshops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  date timestamptz NOT NULL,
  location text NOT NULL,
  status text DEFAULT 'upcoming',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE drops ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE workshops ENABLE ROW LEVEL SECURITY;

-- No table can be read or written through the API until access-rules.sql runs

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_drop_id ON products(drop_id);
CREATE INDEX IF NOT EXISTS idx_products_is_sold_out ON products(is_sold_out);
CREATE INDEX IF NOT EXISTS idx_drops_is_active ON drops(is_active);
CREATE INDEX IF NOT EXISTS idx_orders_product_id ON orders(product_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_workshops_status ON workshops(status);
CREATE INDEX IF NOT EXISTS idx_workshops_date ON workshops(date);

-- Insert sample data for testing

-- Insert a sample drop
INSERT INTO drops (name, slug, description, drop_date, is_active)
VALUES (
  'Summer Collection 2025',
  'summer-2025',
  'Fresh, sustainable pieces for the warm season',
  '2025-06-01',
  true
)
ON CONFLICT (slug) DO NOTHING;

-- Get the drop ID for inserting products
DO $$
DECLARE
  drop_id uuid;
BEGIN
  SELECT id INTO drop_id FROM drops WHERE slug = 'summer-2025' LIMIT 1;

  -- Insert sample products
  INSERT INTO products (drop_id, name, description, price, sizes, image_url, badges)
  VALUES
    (
      drop_id,
      'Classic Cotton Tee',
      '100% organic cotton t-shirt. Oversized fit. Includes mint plant kit.',
      45,
      ARRAY['S', 'M', 'L', 'XL', 'XXL'],
      'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800',
      ARRAY['Unisex', 'Oversized']
    ),
    (
      drop_id,
      'Essential Hoodie',
      'Premium heavyweight cotton hoodie. Perfect for layering. Zero waste production.',
      85,
      ARRAY['S', 'M', 'L', 'XL', 'XXL'],
      'https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg?auto=compress&cs=tinysrgb&w=800',
      ARRAY['Limited', 'Unisex']
    ),
    (
      drop_id,
      'Cargo Pants',
      'Durable cotton cargo pants. Functional pockets. Made by local artisans.',
      75,
      ARRAY['28', '30', '32', '34', '36'],
      'https://images.pexels.com/photos/5710082/pexels-photo-5710082.jpeg?auto=compress&cs=tinysrgb&w=800',
      ARRAY['Unisex']
    )
  ON CONFLICT DO NOTHING;
END $$;

-- Insert sample workshop
INSERT INTO workshops (title, description, date, location, status)
VALUES (
  'Zero-Waste Fashion Workshop',
  'Learn how to repurpose textile scraps and create new pieces from old clothing.',
  '2025-07-15 14:00:00+00',
  'Tunis, La Marsa',
  'upcoming'
)
ON CONFLICT DO NOTHING;

-- Success message
SELECT 'Database setup complete! Sample data has been inserted. Now run access-rules.sql.' as message;
