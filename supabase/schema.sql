-- AssetFlow Supabase Schema
-- Run this in Supabase SQL Editor to create tables

-- Companies
CREATE TABLE IF NOT EXISTS companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  domain TEXT,
  join_code TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Users (auth_id = Supabase auth.users.id, 로그인 사용자만 auth_id 있음)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id UUID UNIQUE,
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('ADMIN', 'MANAGER', 'MEMBER')),
  department TEXT,
  avatar TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS users_email_company_unique ON users (email, company_id);

-- Assets
CREATE TABLE IF NOT EXISTS assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  category_id TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('TANGIBLE', 'INTANGIBLE')),
  category TEXT NOT NULL CHECK (category IN (
    'OFFICE_SUPPLIES', 'PC_LAPTOP', 'MONITOR', 'FURNITURE',
    'DOMAIN', 'SOFTWARE_LICENSE', 'SAAS_SUBSCRIPTION'
  )),
  status TEXT NOT NULL CHECK (status IN ('REGISTERED', 'AVAILABLE', 'ASSIGNED', 'IN_REPAIR', 'DISPOSED')),
  purchase_date DATE,
  purchase_price INTEGER,
  expiration_date DATE,
  useful_life INTEGER,
  serial_number TEXT,
  description TEXT,
  assigned_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  assigned_user_name TEXT,
  location TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Asset History
CREATE TABLE IF NOT EXISTS asset_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_id UUID REFERENCES assets(id) ON DELETE CASCADE NOT NULL,
  asset_name TEXT NOT NULL,
  assigned_user_id UUID,
  assigned_user_name TEXT,
  action_type TEXT NOT NULL CHECK (action_type IN ('ASSIGN', 'RETURN', 'REPAIR', 'DISPOSE')),
  action_date DATE NOT NULL,
  notes TEXT,
  performed_by TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Tickets
CREATE TABLE IF NOT EXISTS tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
  requester_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  requester_name TEXT NOT NULL,
  asset_id UUID REFERENCES assets(id) ON DELETE SET NULL,
  asset_name TEXT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('OPEN', 'IN_REVIEW', 'IN_PROGRESS', 'COMPLETED', 'REJECTED')),
  priority TEXT CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS (Row Level Security) - optional, configure as needed
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE asset_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

-- Allow public access for development (replace with proper RLS policies for production)
CREATE POLICY "Allow all for companies" ON companies FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for users" ON users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for assets" ON assets FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for asset_history" ON asset_history FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for tickets" ON tickets FOR ALL USING (true) WITH CHECK (true);
