import { supabase } from '../supabase/client';

export interface Merchant {
  id: string;
  user_id?: string;
  name: string;
  email?: string;
  phone?: string;
  business_type?: string;
  location?: string;
  status: 'active' | 'pending' | 'suspended';
  campaigns_count?: number;
  total_revenue?: number;
  avg_rating?: number;
  joined_date?: string;
  last_active?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateMerchantData {
  user_id?: string;
  name: string;
  email?: string;
  phone?: string;
  business_type?: string;
  location?: string;
  status?: 'active' | 'pending' | 'suspended';
}

export interface UpdateMerchantData extends Partial<CreateMerchantData> {
  campaigns_count?: number;
  total_revenue?: number;
  avg_rating?: number;
  last_active?: string;
}

export interface GetMerchantsParams {
  search?: string;
  status?: string;
  business_type?: string;
  page?: number;
  limit?: number;
}

/**
 * Fetch merchants with optional filtering and pagination
 */
export const getMerchants = async ({
  search = '',
  status = '',
  business_type = '',
  page = 1,
  limit = 10,
}: GetMerchantsParams = {}) => {
  let query = supabase
    .from('merchants')
    .select('*', { count: 'exact' })
    .order('joined_date', { ascending: false });

  if (status) query = query.eq('status', status);
  if (business_type) query = query.eq('business_type', business_type);
  if (search) {
    query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%`);
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const { data, count, error } = await query.range(from, to);

  if (error) {
    console.error('Error fetching merchants:', error);
    throw error;
  }

  return {
    data: data as Merchant[],
    count: count || 0,
    page,
    limit,
    totalPages: Math.ceil((count || 0) / limit),
  };
};

/**
 * Get a single merchant by ID
 */
export const getMerchant = async (id: string): Promise<Merchant> => {
  const { data, error } = await supabase
    .from('merchants')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error(`Error fetching merchant ${id}:`, error);
    throw error;
  }

  return data as Merchant;
};

/**
 * Create a new merchant
 */
export const createMerchant = async (merchantData: CreateMerchantData): Promise<Merchant> => {
  const { data, error } = await supabase
    .from('merchants')
    .insert([{
      ...merchantData,
      status: merchantData.status || 'pending',
      joined_date: new Date().toISOString(),
      last_active: new Date().toISOString(),
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating merchant:', error);
    throw error;
  }

  return data as Merchant;
};

/**
 * Update an existing merchant
 */
export const updateMerchant = async (
  id: string,
  updates: UpdateMerchantData
): Promise<Merchant> => {
  const { data, error } = await supabase
    .from('merchants')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error(`Error updating merchant ${id}:`, error);
    throw error;
  }

  return data as Merchant;
};

/**
 * Delete a merchant
 */
export const deleteMerchant = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('merchants')
    .delete()
    .eq('id', id);

  if (error) {
    console.error(`Error deleting merchant ${id}:`, error);
    throw error;
  }
};

/**
 * Get merchant statistics
 */
export const getMerchantStats = async (merchantId: string) => {
  // Get total campaigns count
  const { count: campaignsCount = 0 } = await supabase
    .from('campaigns')
    .select('*', { count: 'exact', head: true })
    .eq('merchant_id', merchantId);

  // Get total redemptions count (assuming there's a redemptions table)
  const { count: redemptionsCount = 0 } = await supabase
    .from('redemptions')
    .select('*', { count: 'exact', head: true })
    .eq('merchant_id', merchantId);

  // Get total revenue (sum of all redemptions amount)
  const { data: revenueData } = await supabase
    .from('redemptions')
    .select('amount')
    .eq('merchant_id', merchantId);

  const totalRevenue = revenueData?.reduce((sum, r) => sum + (r.amount || 0), 0) || 0;

  return {
    campaignsCount,
    redemptionsCount,
    totalRevenue,
  };
};

/**
 * Update merchant's last active timestamp
 */
export const updateLastActive = async (merchantId: string): Promise<void> => {
  await supabase
    .from('merchants')
    .update({ last_active: new Date().toISOString() })
    .eq('id', merchantId);
};
