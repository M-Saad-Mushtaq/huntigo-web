-- Migration: User Profile Creation Trigger
-- Date: 2026-01-23
-- Description: Automatically create user profile on auth signup with role

-- ============================================
-- 1. Create function to handle new user creation
-- ============================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (
    auth_id,
    email,
    full_name,
    role,
    avatar_url,
    xp,
    level,
    streak,
    total_rewards,
    total_treasures,
    created_at
  )
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'first_name', '') || ' ' || COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'merchant'), -- Default to merchant, can be overridden
    NEW.raw_user_meta_data->>'avatar_url',
    0, -- xp
    1, -- level
    0, -- streak
    0, -- total_rewards
    0, -- total_treasures
    NOW()
  );
  
  -- If role is merchant, also create a merchant record
  IF COALESCE(NEW.raw_user_meta_data->>'role', 'merchant') = 'merchant' THEN
    INSERT INTO public.merchants (
      user_id,
      name,
      email,
      status,
      campaigns_count,
      total_revenue,
      avg_rating,
      joined_date,
      last_active
    )
    SELECT 
      u.id, -- user_id from newly created user
      u.full_name,
      u.email,
      'pending', -- new merchants start as pending
      0,
      0,
      0,
      NOW(),
      NOW()
    FROM public.users u
    WHERE u.auth_id = NEW.id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- 2. Create trigger on auth.users
-- ============================================

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- 3. Add comment
-- ============================================

COMMENT ON FUNCTION public.handle_new_user() IS 'Automatically creates user profile and merchant record when a new user signs up';

-- ============================================
-- END OF MIGRATION
-- ============================================
