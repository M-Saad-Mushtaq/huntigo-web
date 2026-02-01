import { supabase } from '../supabase/client';

export interface User {
  id: string;
  auth_id: string;
  role: 'admin' | 'merchant' | 'user';
  full_name: string | null;
  email: string;
  avatar_url: string | null;
  phone: string | null;
  created_at: string;
}

/**
 * Get user by their auth_id (from auth.users)
 */
export const getUserByAuthId = async (authId: string): Promise<User | null> => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('auth_id', authId)
    .single();

  if (error) {
    console.error('Failed to fetch user:', error);
    return null;
  }

  return data;
};

/**
 * Get user by their database ID (from public.users)
 */
export const getUserById = async (userId: string): Promise<User | null> => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Failed to fetch user:', error);
    return null;
  }

  return data;
};

/**
 * Get the current authenticated user's profile
 */
export const getCurrentUser = async (): Promise<User | null> => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return null;

  return getUserByAuthId(user.id);
};

/**
 * Update user profile
 */
export const updateUserProfile = async (
  userId: string,
  updates: Partial<Pick<User, 'full_name' | 'avatar_url' | 'phone'>>
): Promise<User | null> => {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    console.error('Failed to update user:', error);
    return null;
  }

  return data;
};

/**
 * Check if a user has admin role
 */
export const isAdmin = async (userId: string): Promise<boolean> => {
  const user = await getUserById(userId);
  return user?.role === 'admin';
};

/**
 * Check if a user has merchant role
 */
export const isMerchant = async (userId: string): Promise<boolean> => {
  const user = await getUserById(userId);
  return user?.role === 'merchant';
};