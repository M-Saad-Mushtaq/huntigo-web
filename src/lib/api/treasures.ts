import { supabase } from '../supabase/client';

export interface Treasure {
  id: string;
  name: string;
  description: string | null;
  type: string | null;
  rarity: string | null;
  xp_reward: number;
  difficulty: number | null;
  detection_keywords: string[] | null;
  coupon_id: string | null;
  merchant_id: string | null;
  brand_id: string | null;
  location_id: string | null;
  campaign_id: string | null;
  status: 'active' | 'inactive' | 'draft';
  estimated_duration: number | null;
  total_finds: number;
  success_rate: number;
  created_at: string;
}

export interface CreateTreasureData {
  name: string;
  description?: string;
  type?: string;
  rarity?: string;
  xp_reward?: number;
  difficulty?: number;
  detection_keywords?: string[];
  coupon_id?: string;
  merchant_id?: string | null;
  brand_id?: string;
  location_id?: string;
  campaign_id?: string;
  status?: 'active' | 'inactive' | 'draft';
  estimated_duration?: number;
}

export interface UpdateTreasureData extends Partial<CreateTreasureData> {
  total_finds?: number;
  success_rate?: number;
}

export const getTreasures = async (params: {
  search?: string;
  status?: string;
  type?: string;
  rarity?: string;
  merchant_id?: string;
  brand_id?: string;
  campaign_id?: string;
  page?: number;
  limit?: number;
} = {}) => {
  const {
    search = '',
    status = '',
    type = '',
    rarity = '',
    merchant_id = '',
    brand_id = '',
    campaign_id = '',
    page = 1,
    limit = 10,
  } = params;

  let query = supabase
    .from('treasures')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false });

  if (status) query = query.eq('status', status);
  if (type) query = query.eq('type', type);
  if (rarity) query = query.eq('rarity', rarity);
  if (merchant_id) query = query.eq('merchant_id', merchant_id);
  if (brand_id) query = query.eq('brand_id', brand_id);
  if (campaign_id) query = query.eq('campaign_id', campaign_id);
  if (search) {
    query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const { data, error, count } = await query.range(from, to);

  if (error) throw error;

  return {
    data: data || [],
    count: count || 0,
    page,
    totalPages: Math.ceil((count || 0) / limit),
  };
};

export const getTreasureById = async (id: string) => {
  const { data, error } = await supabase
    .from('treasures')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
};

export const createTreasure = async (treasureData: CreateTreasureData) => {
  const { data, error } = await supabase
    .from('treasures')
    .insert([{
      ...treasureData,
      status: treasureData.status || 'draft',
      xp_reward: treasureData.xp_reward || 0,
      total_finds: 0,
      success_rate: 0,
    }])
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const updateTreasure = async (id: string, treasureData: UpdateTreasureData) => {
  const { data, error } = await supabase
    .from('treasures')
    .update(treasureData)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deleteTreasure = async (id: string) => {
  const { error } = await supabase
    .from('treasures')
    .delete()
    .eq('id', id);
  if (error) throw error;
  return true;
};

export const getTreasureStats = async (treasureId: string) => {
  const { data, error } = await supabase
    .from('treasures')
    .select('total_finds, success_rate')
    .eq('id', treasureId)
    .single();
  if (error) throw error;
  return {
    totalFinds: data?.total_finds || 0,
    successRate: data?.success_rate || 0,
  };
};
