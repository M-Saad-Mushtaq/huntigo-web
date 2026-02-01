-- Cleanup Script: Drop all existing RLS policies
-- Run this BEFORE running 004_row_level_security_policies.sql

-- Drop all policies on users table
DROP POLICY IF EXISTS "Users can view own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update own profile" ON public.users;
DROP POLICY IF EXISTS "Admins can view all users" ON public.users;
DROP POLICY IF EXISTS "Admins can update all users" ON public.users;

-- Drop all policies on merchants table
DROP POLICY IF EXISTS "Merchants can view own profile" ON public.merchants;
DROP POLICY IF EXISTS "Merchants can update own profile" ON public.merchants;
DROP POLICY IF EXISTS "Admins can view all merchants" ON public.merchants;
DROP POLICY IF EXISTS "Admins can update all merchants" ON public.merchants;
DROP POLICY IF EXISTS "Admins can insert merchants" ON public.merchants;
DROP POLICY IF EXISTS "Admins can delete merchants" ON public.merchants;

-- Drop all policies on brands table
DROP POLICY IF EXISTS "Merchants can view own brands" ON public.brands;
DROP POLICY IF EXISTS "Admins can view all brands" ON public.brands;
DROP POLICY IF EXISTS "Merchants and admins can insert brands" ON public.brands;
DROP POLICY IF EXISTS "Merchants can update own brands" ON public.brands;
DROP POLICY IF EXISTS "Admins can update all brands" ON public.brands;
DROP POLICY IF EXISTS "Merchants can delete own brands" ON public.brands;
DROP POLICY IF EXISTS "Admins can delete all brands" ON public.brands;

-- Drop all policies on coupons table
DROP POLICY IF EXISTS "Merchants can view own coupons" ON public.coupons;
DROP POLICY IF EXISTS "Admins can view all coupons" ON public.coupons;
DROP POLICY IF EXISTS "Merchants and admins can insert coupons" ON public.coupons;
DROP POLICY IF EXISTS "Merchants can update own coupons" ON public.coupons;
DROP POLICY IF EXISTS "Admins can update all coupons" ON public.coupons;
DROP POLICY IF EXISTS "Merchants can delete own coupons" ON public.coupons;
DROP POLICY IF EXISTS "Admins can delete all coupons" ON public.coupons;

-- Drop all policies on treasures table
DROP POLICY IF EXISTS "Merchants can view own treasures" ON public.treasures;
DROP POLICY IF EXISTS "Admins can view all treasures" ON public.treasures;
DROP POLICY IF EXISTS "Merchants and admins can insert treasures" ON public.treasures;
DROP POLICY IF EXISTS "Merchants can update own treasures" ON public.treasures;
DROP POLICY IF EXISTS "Admins can update all treasures" ON public.treasures;
DROP POLICY IF EXISTS "Merchants can delete own treasures" ON public.treasures;
DROP POLICY IF EXISTS "Admins can delete all treasures" ON public.treasures;

-- Drop all policies on campaigns table
DROP POLICY IF EXISTS "Merchants can view own campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Admins can view all campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Merchants and admins can insert campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Merchants can update own campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Admins can update all campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Merchants can delete own campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Admins can delete all campaigns" ON public.campaigns;

-- Drop all policies on locations table
DROP POLICY IF EXISTS "Merchants can view own locations" ON public.locations;
DROP POLICY IF EXISTS "Admins can view all locations" ON public.locations;
DROP POLICY IF EXISTS "Merchants and admins can insert locations" ON public.locations;
DROP POLICY IF EXISTS "Merchants can update own locations" ON public.locations;
DROP POLICY IF EXISTS "Admins can update all locations" ON public.locations;
DROP POLICY IF EXISTS "Merchants can delete own locations" ON public.locations;
DROP POLICY IF EXISTS "Admins can delete all locations" ON public.locations;

-- Drop the old helper function if it exists
DROP FUNCTION IF EXISTS public.is_admin();
