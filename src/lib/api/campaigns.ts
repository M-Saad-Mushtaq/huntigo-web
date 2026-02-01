import { supabase } from '../supabase/client';

export interface Campaign {
  id: string;
  merchant_id: string | null;
  name: string;
  status: 'active' | 'paused' | 'completed';
  start_date: string | null;
  end_date: string | null;
  budget: number | null;
  roi: number | null;
  treasure_count: number;
  redemptions: number;
  created_at: string;
}

export interface CreateCampaignData {
  merchant_id?: string;
  name: string;
  status?: 'active' | 'paused' | 'completed';
  start_date?: string;
  end_date?: string;
  budget?: number;
  roi?: number;
}

export interface UpdateCampaignData extends Partial<CreateCampaignData> {
  treasure_count?: number;
  redemptions?: number;
}

export const getCampaigns = async ({
  search = '',
  status = '',
  merchant_id = '',
  page = 1,
  limit = 10,
}: {
  search?: string;
  status?: string;
  merchant_id?: string;
  page?: number;
  limit?: number;
} = {}) => {
  let query = supabase
    .from('campaigns')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false });

  if (status) query = query.eq('status', status);
  if (merchant_id) query = query.eq('merchant_id', merchant_id);
  if (search) {
    query = query.ilike('name', `%${search}%`);
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const { data, error, count } = await query.range(from, to);

  if (error) {
    console.error('Error fetching campaigns:', error);
    throw error;
  }

  return {
    data: data || [],
    count: count || 0,
    page,
    totalPages: Math.ceil((count || 0) / limit),
  };
};

export const getCampaignById = async (id: string) => {
  const { data, error } = await supabase
    .from('campaigns')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching campaign:', error);
    throw error;
  }

  return data;
};

export const createCampaign = async (campaignData: CreateCampaignData) => {
  const { data, error } = await supabase
    .from('campaigns')
    .insert([{
      ...campaignData,
      status: campaignData.status || 'paused',
      treasure_count: 0,
      redemptions: 0,
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating campaign:', error);
    throw error;
  }

  return data;
};

export const updateCampaign = async (id: string, campaignData: UpdateCampaignData) => {
  const { data, error } = await supabase
    .from('campaigns')
    .update(campaignData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating campaign:', error);
    throw error;
  }

  return data;
};

export const deleteCampaign = async (id: string) => {
  const { error } = await supabase
    .from('campaigns')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting campaign:', error);
    throw error;
  }

  return true;
};

export const getCampaignStats = async (campaignId: string) => {
  // Get treasures count for the campaign
  const { count: treasuresCount } = await supabase
    .from('treasures')
    .select('*', { count: 'exact', head: true })
    .eq('campaign_id', campaignId);

  // Get campaign data
  const { data: campaignData } = await supabase
    .from('campaigns')
    .select('redemptions, budget, roi')
    .eq('id', campaignId)
    .single();

  return {
    treasuresCount: treasuresCount || 0,
    redemptions: campaignData?.redemptions || 0,
    budget: campaignData?.budget || 0,
    roi: campaignData?.roi || 0,
  };
};

export const getCampaignStatuses = () => {
  return [
    { value: 'active', label: 'Active' },
    { value: 'paused', label: 'Paused' },
    { value: 'completed', label: 'Completed' },
  ];
};
