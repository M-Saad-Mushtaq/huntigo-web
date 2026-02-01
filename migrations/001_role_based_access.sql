-- Migration: Role-based Access Control Schema Updates
-- Date: 2026-01-23
-- Description: Add merchant_id to locations and cleanup duplicate constraints

-- ============================================
-- 1. Add merchant_id to locations table
-- ============================================

-- Add the merchant_id column
ALTER TABLE public.locations 
ADD COLUMN IF NOT EXISTS merchant_id uuid;

-- Add foreign key constraint
ALTER TABLE public.locations
ADD CONSTRAINT fk_locations_merchant 
  FOREIGN KEY (merchant_id) 
  REFERENCES public.merchants(id) 
  ON DELETE SET NULL;

-- ============================================
-- 2. Remove duplicate foreign key constraints
-- ============================================

-- BRANDS table
ALTER TABLE public.brands DROP CONSTRAINT IF EXISTS fk_brands_merchant;

-- CAMPAIGNS table
ALTER TABLE public.campaigns DROP CONSTRAINT IF EXISTS fk_campaigns_merchant;

-- COUPONS table
ALTER TABLE public.coupons DROP CONSTRAINT IF EXISTS fk_coupons_merchant;
ALTER TABLE public.coupons DROP CONSTRAINT IF EXISTS fk_coupons_brand;

-- TREASURES table
ALTER TABLE public.treasures DROP CONSTRAINT IF EXISTS fk_treasures_brand;
ALTER TABLE public.treasures DROP CONSTRAINT IF EXISTS fk_treasures_campaign;
ALTER TABLE public.treasures DROP CONSTRAINT IF EXISTS fk_treasures_coupon;
ALTER TABLE public.treasures DROP CONSTRAINT IF EXISTS fk_treasures_location;
ALTER TABLE public.treasures DROP CONSTRAINT IF EXISTS fk_treasures_merchant;

-- CLAIMS table
ALTER TABLE public.claims DROP CONSTRAINT IF EXISTS fk_claims_coupon;
ALTER TABLE public.claims DROP CONSTRAINT IF EXISTS fk_claims_treasure;
ALTER TABLE public.claims DROP CONSTRAINT IF EXISTS fk_claims_user;

-- DISCOVERIES table
ALTER TABLE public.discoveries DROP CONSTRAINT IF EXISTS fk_discoveries_location;

-- ============================================
-- 3. Comments for documentation
-- ============================================

COMMENT ON COLUMN public.locations.merchant_id IS 'References the merchant who created/owns this location';
COMMENT ON TABLE public.users IS 'Supports 3 roles: admin (website admin), merchant (website users), user (mobile app users)';

-- ============================================
-- END OF MIGRATION
-- ============================================
