-- Vendors table for GDOLO marketplace
CREATE TABLE IF NOT EXISTS vendors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(100) NOT NULL,
  age INT NOT NULL,
  city VARCHAR(50) NOT NULL,
  whatsapp_number VARCHAR(20) NOT NULL UNIQUE,
  bio TEXT,
  images TEXT[],
  tier VARCHAR(20) NOT NULL DEFAULT 'Standard',
  coins INT NOT NULL DEFAULT 0,
  views INT NOT NULL DEFAULT 0,
  messages INT NOT NULL DEFAULT 0,
  earnings INT NOT NULL DEFAULT 0,
  active_promotions INT NOT NULL DEFAULT 0,
  total_clients INT NOT NULL DEFAULT 0,
  password VARCHAR(100) NOT NULL
);
