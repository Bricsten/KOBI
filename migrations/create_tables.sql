-- SQL CREATE TABLE statements for Supabase migration
CREATE TABLE users (
  id UUID PRIMARY KEY,
  full_name TEXT NOT NULL,
  age INT NOT NULL,
  city TEXT NOT NULL,
  whatsapp_number TEXT,
  bio TEXT,
  images JSONB,
  tier TEXT,
  coins INT DEFAULT 0,
  stats JSONB,
  password TEXT NOT NULL
);

CREATE TABLE listings (
  id UUID PRIMARY KEY,
  vendor_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT,
  city TEXT,
  category TEXT,
  tier TEXT,
  images JSONB,
  posted_at TIMESTAMP,
  views INT DEFAULT 0,
  boosted_until TIMESTAMP
);

CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  vendor_id UUID REFERENCES users(id),
  amount INT,
  currency TEXT,
  payment_txn_id TEXT,
  paid_at TIMESTAMP,
  type TEXT,
  details TEXT
);

CREATE TABLE messages (
  id UUID PRIMARY KEY,
  from_user_id UUID REFERENCES users(id),
  to_user_id UUID REFERENCES users(id),
  guest_id TEXT,
  guest_name TEXT,
  guest_phone TEXT,
  listing_id UUID REFERENCES listings(id),
  body TEXT,
  created_at TIMESTAMP
);
