-- Supabase SQL Migration
-- Description: Removes the theme column and any theme check constraints from the portfolios table
-- Run this script in the Supabase Dashboard SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- 1. Remove theme column if it exists in the portfolios table
ALTER TABLE portfolios DROP COLUMN IF EXISTS theme;

-- 2. Optional: If any custom enum type for theme was created, drop it as well
DROP TYPE IF EXISTS portfolio_theme CASCADE;
