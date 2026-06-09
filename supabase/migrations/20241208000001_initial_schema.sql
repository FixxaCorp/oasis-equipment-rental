-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Customers table
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  address TEXT,
  city TEXT,
  state TEXT DEFAULT 'CA',
  zip TEXT,
  notes TEXT,
  is_contractor BOOLEAN DEFAULT FALSE
);

-- Equipment table
CREATE TABLE equipment (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  daily_rate DECIMAL(10,2) NOT NULL,
  weekly_rate DECIMAL(10,2) NOT NULL,
  description TEXT,
  available BOOLEAN DEFAULT TRUE,
  location TEXT CHECK (location IN ('morro_bay', 'los_osos')) NOT NULL,
  condition TEXT,
  serial_number TEXT
);

-- Rentals table
CREATE TABLE rentals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  customer_id UUID REFERENCES customers(id) NOT NULL,
  equipment_id UUID REFERENCES equipment(id) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  daily_rate DECIMAL(10,2) NOT NULL,
  total_cost DECIMAL(10,2) NOT NULL,
  status TEXT CHECK (status IN ('pending', 'active', 'completed', 'cancelled')) DEFAULT 'pending',
  notes TEXT,
  pickup_location TEXT CHECK (pickup_location IN ('morro_bay', 'los_osos')) NOT NULL,
  return_location TEXT CHECK (return_location IN ('morro_bay', 'los_osos')) NOT NULL,
  delivery_required BOOLEAN DEFAULT FALSE,
  delivery_address TEXT
);

-- Lumber orders table
CREATE TABLE lumber_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  customer_id UUID REFERENCES customers(id) NOT NULL,
  items JSONB NOT NULL,
  total_cost DECIMAL(10,2) NOT NULL,
  status TEXT CHECK (status IN ('quote', 'ordered', 'ready', 'delivered', 'completed')) DEFAULT 'quote',
  delivery_required BOOLEAN DEFAULT FALSE,
  delivery_address TEXT,
  pickup_location TEXT CHECK (pickup_location IN ('morro_bay', 'los_osos')) NOT NULL,
  notes TEXT
);

-- Enable Row Level Security
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE rentals ENABLE ROW LEVEL SECURITY;
ALTER TABLE lumber_orders ENABLE ROW LEVEL SECURITY;

-- Create policies
-- Customers can only see their own data
CREATE POLICY "Customers can view own data" ON customers FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Customers can update own data" ON customers FOR UPDATE USING (auth.uid() = id);

-- Equipment is publicly readable
CREATE POLICY "Anyone can view equipment" ON equipment FOR SELECT TO public USING (true);

-- Rentals are visible to the customer who made them
CREATE POLICY "Customers can view own rentals" ON rentals FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "Customers can insert own rentals" ON rentals FOR INSERT WITH CHECK (auth.uid() = customer_id);

-- Lumber orders are visible to the customer who made them
CREATE POLICY "Customers can view own lumber orders" ON lumber_orders FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "Customers can insert own lumber orders" ON lumber_orders FOR INSERT WITH CHECK (auth.uid() = customer_id);

-- Admin policies (for service role)
CREATE POLICY "Service role can do anything" ON customers TO service_role USING (true);
CREATE POLICY "Service role can do anything on equipment" ON equipment TO service_role USING (true);
CREATE POLICY "Service role can do anything on rentals" ON rentals TO service_role USING (true);
CREATE POLICY "Service role can do anything on lumber_orders" ON lumber_orders TO service_role USING (true);

-- Insert sample equipment data
INSERT INTO equipment (name, category, daily_rate, weekly_rate, description, location) VALUES
-- Construction Equipment
('Excavator (Mini)', 'construction', 295.00, 1180.00, 'Perfect for small dig jobs, landscaping, and tight spaces', 'morro_bay'),
('Skid Steer Loader', 'construction', 265.00, 1060.00, 'Versatile loader for material handling and site work', 'morro_bay'),
('Concrete Mixer', 'construction', 75.00, 300.00, 'Portable mixer for concrete projects', 'morro_bay'),
('Compactor Plate', 'construction', 55.00, 220.00, 'Soil and asphalt compaction', 'los_osos'),
('Jackhammer (Electric)', 'construction', 45.00, 180.00, 'Breaking concrete and demolition work', 'morro_bay'),

-- Power Tools
('Circular Saw (7.25")', 'power-tools', 25.00, 100.00, 'Professional cordless circular saw', 'morro_bay'),
('Miter Saw (12")', 'power-tools', 35.00, 140.00, 'Sliding compound miter saw', 'los_osos'),
('Table Saw (10")', 'power-tools', 45.00, 180.00, 'Contractor table saw with fence', 'morro_bay'),
('Hammer Drill', 'power-tools', 30.00, 120.00, 'Heavy-duty drilling and chiseling', 'morro_bay'),

-- Moving Equipment
('Moving Truck (10 ft)', 'moving-transport', 29.95, 149.75, 'Perfect for studio to 1-bedroom moves', 'los_osos'),
('Moving Truck (15 ft)', 'moving-transport', 39.95, 199.75, '1-2 bedroom home moves', 'los_osos'),
('Moving Truck (20 ft)', 'moving-transport', 49.95, 249.75, '2-3 bedroom home moves', 'los_osos'),
('Cargo Trailer (6x12)', 'moving-transport', 24.95, 124.75, 'Enclosed cargo hauling', 'los_osos'),

-- Landscaping
('Chainsaw (18")', 'landscaping', 45.00, 180.00, 'Professional gas chainsaw', 'morro_bay'),
('Wood Chipper', 'landscaping', 195.00, 780.00, 'Self-feeding brush chipper', 'morro_bay'),
('Stump Grinder', 'landscaping', 285.00, 1140.00, 'Remove stumps up to 18" diameter', 'morro_bay'),

-- Flooring
('Floor Sander (Drum)', 'flooring', 85.00, 340.00, 'Hardwood floor refinishing', 'morro_bay'),
('Tile Saw (10")', 'flooring', 55.00, 220.00, 'Wet cutting ceramic and stone tile', 'los_osos'),

-- Safety & Access
('Extension Ladder (28 ft)', 'safety-access', 25.00, 100.00, 'Aluminum extension ladder', 'morro_bay'),
('Scaffolding Set (6x6)', 'safety-access', 45.00, 180.00, 'Complete scaffolding system', 'morro_bay'),
('LED Work Light (Tripod)', 'safety-access', 25.00, 100.00, 'Bright portable work lighting', 'los_osos');

-- Insert sample customer data
INSERT INTO customers (email, name, phone, company, city, is_contractor) VALUES
('john.smith@email.com', 'John Smith', '(805) 555-0123', 'Smith Construction', 'Morro Bay', true),
('sarah.jones@email.com', 'Sarah Jones', '(805) 555-0124', NULL, 'Los Osos', false),
('mike.garcia@email.com', 'Mike Garcia', '(805) 555-0125', 'Garcia Landscaping', 'Cayucos', true),
('lisa.brown@email.com', 'Lisa Brown', '(805) 555-0126', NULL, 'Morro Bay', false);

-- Insert sample rental data
INSERT INTO rentals (customer_id, equipment_id, start_date, end_date, daily_rate, total_cost, status, pickup_location, return_location) VALUES
((SELECT id FROM customers WHERE email = 'john.smith@email.com'), 
 (SELECT id FROM equipment WHERE name = 'Excavator (Mini)'), 
 CURRENT_DATE, 
 CURRENT_DATE + INTERVAL '3 days', 
 295.00, 
 885.00, 
 'active', 
 'morro_bay', 
 'morro_bay'),
 
((SELECT id FROM customers WHERE email = 'sarah.jones@email.com'), 
 (SELECT id FROM equipment WHERE name = 'Moving Truck (15 ft)'), 
 CURRENT_DATE + INTERVAL '1 day', 
 CURRENT_DATE + INTERVAL '2 days', 
 39.95, 
 39.95, 
 'pending', 
 'los_osos', 
 'los_osos');