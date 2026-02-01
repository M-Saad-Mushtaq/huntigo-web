import { supabase } from '../supabase/client';

export interface Brand {
  id: string;
  name: string;
  description: string;
  logo: string;
  merchant_id: string;
  category: string;
  status: 'active' | 'inactive' | 'pending';
  website: string;
  email: string;
  phone: string;
  address: string;
  rating: number;
  total_redemptions: number;
  created_at: string;
}

export interface CreateBrandData {
  name: string;
  description: string;
  logo: string;
  merchant_id: string;
  category: string;
  website: string;
  email: string;
  phone: string;
  address: string;
}

export interface UpdateBrandData extends Partial<CreateBrandData> {
  status?: 'active' | 'inactive' | 'pending';
  rating?: number;
  total_redemptions?: number;
}

export const getBrands = async ({
  search = '',
  status = '',
  category = '',
  merchant_id = '',  // Add this line
  page = 1,
  limit = 10,
}: {
  search?: string;
  status?: string;
  category?: string;
  merchant_id?: string;  // Add this property
  page?: number;
  limit?: number;
}) => {
  let query = supabase
    .from('brands')
    .select('*', { count: 'exact' })
    .order('name', { ascending: true });

  if (status) query = query.eq('status', status);
  if (category) query = query.eq('category', category);
  if (merchant_id) query = query.eq('merchant_id', merchant_id);  // Add this filter
  if (search) query = query.ilike('name', `%${search}%`);

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const { data, error, count } = await query.range(from, to);

  if (error) {
    console.error('Error fetching brands:', error);
    throw error;
  }

  return {
    data: data || [],
    count: count || 0,
    page,
    totalPages: Math.ceil((count || 0) / limit),
  };
};

export const getBrandById = async (id: string) => {
  const { data, error } = await supabase
    .from('brands')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching brand:', error);
    throw error;
  }

  return data;
};

export const createBrand = async (brandData: CreateBrandData) => {
  const { data, error } = await supabase
    .from('brands')
    .insert([{
      ...brandData,
      status: 'active', // Default status
      rating: 0, // Default rating
      total_redemptions: 0, // Default redemptions
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating brand:', error);
    throw error;
  }

  return data;
};

export const updateBrand = async (id: string, brandData: UpdateBrandData) => {
  const { data, error } = await supabase
    .from('brands')
    .update(brandData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating brand:', error);
    throw error;
  }

  return data;
};

export const deleteBrand = async (id: string) => {
  const { error } = await supabase
    .from('brands')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting brand:', error);
    throw error;
  }

  return true;
};

export const getBrandStats = async (brandId: string) => {
  // Get coupons count
  const { count: couponsCount } = await supabase
    .from('coupons')
    .select('*', { count: 'exact', head: true })
    .eq('brand_id', brandId);

  // Get treasures count
  const { count: treasuresCount } = await supabase
    .from('treasures')
    .select('*', { count: 'exact', head: true })
    .eq('brand_id', brandId);

  return {
    couponsCount: couponsCount || 0,
    treasuresCount: treasuresCount || 0,
  };
};

export const getMerchants = async () => {
  const { data, error } = await supabase
    .from('merchants')
    .select('id, name')
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching merchants:', error);
    throw error;
  }

  return data || [];
};