-- ELISU access rules
-- Run this in the Supabase SQL Editor, after setup-database.sql on a new
-- project, or alone on an existing one. It keeps all data and can run again.
--
-- Afterwards, add yourself as admin (see DATABASE_SETUP.md).

BEGIN;

-- People who manage the shop. Only the SQL Editor can add or remove them.
CREATE TABLE IF NOT EXISTS admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can see their own entry" ON admin_users;
CREATE POLICY "Admins can see their own entry"
  ON admin_users FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid());
$$;

-- Owner of an order. Empty for guests.
ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS user_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE drops ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE workshops ENABLE ROW LEVEL SECURITY;

-- Rules from earlier versions
DROP POLICY IF EXISTS "Authenticated users can view all leads" ON leads;
DROP POLICY IF EXISTS "Authenticated users can manage drops" ON drops;
DROP POLICY IF EXISTS "Authenticated users can manage products" ON products;
DROP POLICY IF EXISTS "Authenticated users can view all orders" ON orders;
DROP POLICY IF EXISTS "Authenticated users can update orders" ON orders;
DROP POLICY IF EXISTS "Authenticated users can view contacts" ON contacts;
DROP POLICY IF EXISTS "Authenticated users can manage workshops" ON workshops;

-- Shop pages: everyone reads, admins manage
DROP POLICY IF EXISTS "Anyone can view drops" ON drops;
CREATE POLICY "Anyone can view drops"
  ON drops FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admins can manage drops" ON drops;
CREATE POLICY "Admins can manage drops"
  ON drops FOR ALL TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Anyone can view products" ON products;
CREATE POLICY "Anyone can view products"
  ON products FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admins can manage products" ON products;
CREATE POLICY "Admins can manage products"
  ON products FOR ALL TO authenticated USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Anyone can view workshops" ON workshops;
CREATE POLICY "Anyone can view workshops"
  ON workshops FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Admins can manage workshops" ON workshops;
CREATE POLICY "Admins can manage workshops"
  ON workshops FOR ALL TO authenticated USING (is_admin()) WITH CHECK (is_admin());

-- Orders: everyone places their own, owners read theirs, admins manage all
DROP POLICY IF EXISTS "Anyone can create orders" ON orders;
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT TO anon, authenticated
  WITH CHECK (user_id IS NOT DISTINCT FROM auth.uid() AND status = 'pending');

DROP POLICY IF EXISTS "Owners can view their orders" ON orders;
CREATE POLICY "Owners can view their orders"
  ON orders FOR SELECT TO authenticated USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Admins can manage orders" ON orders;
CREATE POLICY "Admins can manage orders"
  ON orders FOR ALL TO authenticated USING (is_admin()) WITH CHECK (is_admin());

-- Messages and sign-ups: everyone sends, admins read
DROP POLICY IF EXISTS "Anyone can insert leads" ON leads;
CREATE POLICY "Anyone can insert leads"
  ON leads FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view leads" ON leads;
CREATE POLICY "Admins can view leads"
  ON leads FOR SELECT TO authenticated USING (is_admin());

DROP POLICY IF EXISTS "Anyone can submit contact forms" ON contacts;
CREATE POLICY "Anyone can submit contact forms"
  ON contacts FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view contacts" ON contacts;
CREATE POLICY "Admins can view contacts"
  ON contacts FOR SELECT TO authenticated USING (is_admin());

COMMIT;

-- Review: 14 rules are expected. Any other one was added outside this file.
SELECT tablename, policyname, cmd, roles
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
