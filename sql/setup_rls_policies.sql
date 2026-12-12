-- Run this script in the Supabase Dashboard SQL Editor
-- (https://supabase.com/dashboard/project/_/sql)

-- 1. Grant table & sequence permissions to anon and authenticated roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE portfolios TO anon, authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- 2. Ensure Row Level Security (RLS) is enabled
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

-- 3. Drop any previous conflicting policies (if any exist)
DROP POLICY IF EXISTS "Allow public read access" ON portfolios;
DROP POLICY IF EXISTS "Allow public insert access" ON portfolios;
DROP POLICY IF EXISTS "Allow public update access" ON portfolios;
DROP POLICY IF EXISTS "Allow public delete access" ON portfolios;

-- 4. Policy: Allow anyone (anon + authenticated) to view portfolios
CREATE POLICY "Allow public read access"
ON portfolios
FOR SELECT
TO anon, authenticated
USING (true);

-- 5. Policy: Allow anyone (anon + authenticated) to create/save portfolios
CREATE POLICY "Allow public insert access"
ON portfolios
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- 6. Policy: Allow anyone (anon + authenticated) to update portfolios
CREATE POLICY "Allow public update access"
ON portfolios
FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);
