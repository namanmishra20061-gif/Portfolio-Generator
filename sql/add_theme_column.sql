-- Migration: Add theme column to portfolios table
-- Run in Supabase Dashboard → SQL Editor

ALTER TABLE portfolios
  ADD COLUMN IF NOT EXISTS theme TEXT NOT NULL DEFAULT 'default';

-- Drop any existing check constraint first
ALTER TABLE portfolios
  DROP CONSTRAINT IF EXISTS portfolios_theme_check;

-- Backfill any existing rows with NULL or legacy/unknown theme values
UPDATE portfolios
SET theme = 'default'
WHERE theme IS NULL
   OR theme NOT IN ('default', 'editorial', 'modern_builder', 'monolith', 'terminal');

-- Add check constraint for all supported themes
ALTER TABLE portfolios
  ADD CONSTRAINT portfolios_theme_check
  CHECK (theme IN ('default', 'editorial', 'modern_builder', 'monolith', 'terminal'));
