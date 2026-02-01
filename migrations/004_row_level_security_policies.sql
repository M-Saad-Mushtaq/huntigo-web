-- Migration: Row Level Security (RLS) Policies
-- Date: 2026-01-23
-- Description: Set up RLS policies for all tables with proper access control

-- ============================================
-- 1. Create helper function to check if user is admin (bypasses RLS)
-- ============================================

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.users
    WHERE auth_id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- 2. Enable RLS on all tables
-- ============================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.merchants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.treasures ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 3. USERS table policies
-- ============================================

-- Allow users to read their own profile
CREATE POLICY "Users can view own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = auth_id OR public.is_admin());

-- Allow users to update their own profile
CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = auth_id OR public.is_admin());

-- Allow authenticated users to insert (for signup)
CREATE POLICY "Allow signup"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid() = auth_id);

-- ============================================
-- 4. MERCHANTS table policies
-- ============================================

-- Allow merchants to view their own merchant profile, admins see all
CREATE POLICY "Merchants can view own profile, admins see all"
  ON public.merchants FOR SELECT
  USING (
    user_id IN (
      SELECT id FROM public.users WHERE auth_id = auth.uid()
    )
    OR public.is_admin()
  );

-- Allow merchants to update their own merchant profile, admins can update all
CREATE POLICY "Merchants can update own profile, admins update all"
  ON public.merchants FOR UPDATE
  USING (
    user_id IN (
      SELECT id FROM public.users WHERE auth_id = auth.uid()
    )
    OR public.is_admin()
  );

-- Allow admins and signups to insert merchants
CREATE POLICY "Admins and signups can insert merchants"
  ON public.merchants FOR INSERT
  WITH CHECK (
    public.is_admin()
    OR user_id IN (
      SELECT id FROM public.users WHERE auth_id = auth.uid()
    )
  );

-- Allow admins to delete merchants
CREATE POLICY "Admins can delete merchants"
  ON public.merchants FOR DELETE
  USING (public.is_admin());

-- ============================================
-- 5. BRANDS table policies
-- ============================================

-- View: Merchants see own brands, admins see all
CREATE POLICY "Merchants can view own brands, admins see all"
  ON public.brands FOR SELECT
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

-- Insert: Merchants and admins can insert brands
CREATE POLICY "Merchants and admins can insert brands"
  ON public.brands FOR INSERT
  WITH CHECK (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

-- Update: Merchants update own brands, admins update all
CREATE POLICY "Merchants can update own brands, admins update all"
  ON public.brands FOR UPDATE
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

-- Delete: Merchants delete own brands, admins delete all
CREATE POLICY "Merchants can delete own brands, admins delete all"
  ON public.brands FOR DELETE
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

-- ============================================
-- 6. COUPONS table policies
-- ============================================

CREATE POLICY "Merchants can view own coupons, admins see all"
  ON public.coupons FOR SELECT
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants and admins can insert coupons"
  ON public.coupons FOR INSERT
  WITH CHECK (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants can update own coupons, admins update all"
  ON public.coupons FOR UPDATE
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants can delete own coupons, admins delete all"
  ON public.coupons FOR DELETE
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

-- ============================================
-- 7. TREASURES table policies
-- ============================================

CREATE POLICY "Merchants can view own treasures, admins see all"
  ON public.treasures FOR SELECT
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants and admins can insert treasures"
  ON public.treasures FOR INSERT
  WITH CHECK (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants can update own treasures, admins update all"
  ON public.treasures FOR UPDATE
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants can delete own treasures, admins delete all"
  ON public.treasures FOR DELETE
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

-- ============================================
-- 8. CAMPAIGNS table policies
-- ============================================

CREATE POLICY "Merchants can view own campaigns, admins see all"
  ON public.campaigns FOR SELECT
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants and admins can insert campaigns"
  ON public.campaigns FOR INSERT
  WITH CHECK (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants can update own campaigns, admins update all"
  ON public.campaigns FOR UPDATE
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants can delete own campaigns, admins delete all"
  ON public.campaigns FOR DELETE
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

-- ============================================
-- 9. LOCATIONS table policies
-- ============================================

CREATE POLICY "Merchants can view own locations, admins see all"
  ON public.locations FOR SELECT
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants and admins can insert locations"
  ON public.locations FOR INSERT
  WITH CHECK (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants can update own locations, admins update all"
  ON public.locations FOR UPDATE
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

CREATE POLICY "Merchants can delete own locations, admins delete all"
  ON public.locations FOR DELETE
  USING (
    merchant_id IN (
      SELECT m.id FROM public.merchants m
      INNER JOIN public.users u ON m.user_id = u.id
      WHERE u.auth_id = auth.uid()
    )
    OR public.is_admin()
  );

-- ============================================
-- 10. Comments for documentation
-- ============================================

COMMENT ON FUNCTION public.is_admin() IS 
  'Helper function to check if current user is an admin. Uses SECURITY DEFINER to bypass RLS and prevent infinite recursion.';

COMMENT ON POLICY "Merchants can update own profile, admins update all" ON public.merchants IS 
  'Allows admin users to update any merchant, including status changes';

-- ============================================
-- END OF MIGRATION
-- ============================================
