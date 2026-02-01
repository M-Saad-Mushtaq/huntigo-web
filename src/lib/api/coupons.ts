import { supabase } from '../supabase/client';

export type DiscountType = 'percentage' | 'fixed';
export type CouponStatus = 'active' | 'inactive' | 'expired' | 'draft';

export interface Coupon {
  id: string;
  merchant_id: string;
  brand_id: string | null;
  title: string;
  description: string | null;
  code: string;
  rarity: string | null;
  discount_type: DiscountType;
  discount_value: number;
  minimum_purchase: number | null;
  max_redemptions: number | null;
  current_redemptions: number;
  start_date: string | null;
  end_date: string | null;
  status: CouponStatus;
  xp_reward: number;
  created_at: string;
}

export interface CreateCouponData {
  merchant_id: string;
  brand_id?: string | null;
  title: string;
  description?: string | null;
  code: string;
  rarity?: string | null;
  discount_type: DiscountType;
  discount_value: number;
  minimum_purchase?: number | null;
  max_redemptions?: number | null;
  start_date?: string | null;
  end_date?: string | null;
  status?: CouponStatus;
  xp_reward?: number;
}

export interface UpdateCouponData extends Partial<CreateCouponData> {
  current_redemptions?: number;
  status?: CouponStatus;
}

export interface GetCouponsParams {
  search?: string;
  status?: string;
  merchant_id?: string;
  brand_id?: string;
  discount_type?: DiscountType;
  page?: number;
  limit?: number;
}

export const getCoupons = async ({
  search = '',
  status = '',
  merchant_id = '',
  brand_id = '',
  discount_type,
  page = 1,
  limit = 10,
}: GetCouponsParams = {}) => {
  let query = supabase
    .from('coupons')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false });

  if (status) query = query.eq('status', status);
  if (merchant_id) query = query.eq('merchant_id', merchant_id);
  if (brand_id) query = query.eq('brand_id', brand_id);
  if (discount_type) query = query.eq('discount_type', discount_type);
  if (search) {
    query = query.or(`title.ilike.%${search}%,code.ilike.%${search}%`);
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const { data, error, count } = await query.range(from, to);

  if (error) {
    console.error('Error fetching coupons:', error);
    throw error;
  }

  return {
    data: (data as Coupon[]) || [],
    count: count || 0,
    page,
    limit,
    totalPages: Math.ceil((count || 0) / limit),
  };
};

export const getCouponById = async (id: string) => {
  const { data, error } = await supabase
    .from('coupons')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching coupon:', error);
    throw error;
  }

  return data as Coupon;
};

export const createCoupon = async (couponData: CreateCouponData) => {
  const { data, error } = await supabase
    .from('coupons')
    .insert([{
      ...couponData,
      status: couponData.status || 'draft',
      current_redemptions: 0,
      xp_reward: couponData.xp_reward || 0,
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating coupon:', error);
    throw error;
  }

  return data as Coupon;
};

export const updateCoupon = async (id: string, couponData: UpdateCouponData) => {
  const { data, error } = await supabase
    .from('coupons')
    .update(couponData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating coupon:', error);
    throw error;
  }

  return data as Coupon;
};

export const deleteCoupon = async (id: string) => {
  const { error } = await supabase
    .from('coupons')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting coupon:', error);
    throw error;
  }

  return true;
};

export const incrementCouponRedemptions = async (id: string) => {
  const { data, error } = await supabase.rpc('increment_coupon_redemptions', {
    coupon_id: id,
  });

  if (error) {
    console.error('Error incrementing coupon redemptions:', error);
    throw error;
  }

  return data as Coupon;
};

export const getCouponStats = async (couponId: string) => {
  const { data, error } = await supabase
    .from('coupons')
    .select('current_redemptions')
    .eq('id', couponId)
    .single();

  if (error) {
    console.error('Error fetching coupon stats:', error);
    throw error;
  }

  return {
    currentRedemptions: data?.current_redemptions || 0,
  };
};
