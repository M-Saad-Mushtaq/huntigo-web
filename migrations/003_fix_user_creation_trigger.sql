-- Migration: Fix User Profile Creation Trigger
-- Date: 2026-01-23
-- Description: Fix the race condition in user creation trigger

-- ============================================
-- 1. Drop existing trigger and function
-- ============================================

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- ============================================
-- 2. Create improved function to handle new user creation
-- ============================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  new_user_id uuid;
  user_role text;
  full_name_value text;
BEGIN
  -- Extract values from metadata
  user_role := COALESCE(NEW.raw_user_meta_data->>'role', 'merchant');
  full_name_value := TRIM(COALESCE(NEW.raw_user_meta_data->>'first_name', '') || ' ' || COALESCE(NEW.raw_user_meta_data->>'last_name', ''));
  
  -- If full_name is empty or just spaces, use email username as fallback
  IF full_name_value = '' THEN
    full_name_value := SPLIT_PART(NEW.email, '@', 1);
  END IF;

  -- Insert into users table and get the generated id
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
    full_name_value,
    user_role,
    NEW.raw_user_meta_data->>'avatar_url',
    0, -- xp
    1, -- level
    0, -- streak
    0, -- total_rewards
    0, -- total_treasures
    NOW()
  )
  RETURNING id INTO new_user_id;
  
  -- If role is merchant, also create a merchant record
  IF user_role = 'merchant' THEN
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
    VALUES (
      new_user_id,
      full_name_value,
      NEW.email,
      'pending', -- new merchants start as pending
      0,
      0,
      0,
      NOW(),
      NOW()
    );
  END IF;
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log the error but don't block user creation
    RAISE WARNING 'Error in handle_new_user: %', SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- 3. Create trigger on auth.users
-- ============================================

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- 4. Add comment
-- ============================================

COMMENT ON FUNCTION public.handle_new_user() IS 'Automatically creates user profile and merchant record when a new user signs up. Includes error handling to prevent blocking auth.';

-- ============================================
-- END OF MIGRATION
-- ============================================
