-- Creative Store Catalog State (products & categories visibility/edits)
-- Run this once in the Supabase SQL Editor to enable cross-device sync
-- between /admin/store and all Store / XCard visitors (desktop & mobile).

CREATE TABLE IF NOT EXISTS public.store_catalog_state (
  id text PRIMARY KEY,
  products jsonb NOT NULL DEFAULT '[]'::jsonb,
  categories jsonb NOT NULL DEFAULT '[]'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.store_catalog_state ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read store_catalog_state" ON public.store_catalog_state;
CREATE POLICY "Allow public read store_catalog_state"
  ON public.store_catalog_state
  FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Allow public insert store_catalog_state" ON public.store_catalog_state;
CREATE POLICY "Allow public insert store_catalog_state"
  ON public.store_catalog_state
  FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update store_catalog_state" ON public.store_catalog_state;
CREATE POLICY "Allow public update store_catalog_state"
  ON public.store_catalog_state
  FOR UPDATE
  USING (true)
  WITH CHECK (true);
