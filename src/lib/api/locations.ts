import { supabase } from '../supabase/client';

export interface Location {
  id: string;
  name: string | null;
  address: string | null;
  lat: number | null;
  lng: number | null;
  type: 'store' | 'treasure_point' | 'partner' | null;
  status: 'active' | 'inactive' | 'pending';
  merchant_id?: string | null;
  visits: number;
  conversions: number;
  revenue: number;
  treasures: number;
}

export interface CreateLocationData {
  name?: string;
  address?: string;
  lat?: number;
  lng?: number;
  type?: 'store' | 'treasure_point' | 'partner';
  status?: 'active' | 'inactive' | 'pending';
  merchant_id?: string;
  visits?: number;
  conversions?: number;
  revenue?: number;
  treasures?: number;
}

export interface UpdateLocationData extends Partial<CreateLocationData> {}

export const getLocations = async ({
  search = '',
  type = '',
  status = '',
  merchant_id = '',
  page = 1,
  limit = 10,
}: {
  search?: string;
  type?: string;
  status?: string;
  merchant_id?: string;
  page?: number;
  limit?: number;
} = {}) => {
  let query = supabase
    .from('locations')
    .select('*', { count: 'exact' })
    .order('name', { ascending: true});

  if (type) query = query.eq('type', type);
  if (status) query = query.eq('status', status);
  if (merchant_id) query = query.eq('merchant_id', merchant_id);
  if (search) {
    query = query.or(
      `name.ilike.%${search}%,address.ilike.%${search}%`
    );
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const { data, error, count } = await query.range(from, to);

  if (error) {
    console.error('Error fetching locations:', error);
    throw error;
  }

  return {
    data: data || [],
    count: count || 0,
    page,
    totalPages: Math.ceil((count || 0) / limit),
  };
};

export const getLocationById = async (id: string) => {
  const { data, error } = await supabase
    .from('locations')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching location:', error);
    throw error;
  }

  return data;
};

export const createLocation = async (locationData: CreateLocationData) => {
  const { data, error } = await supabase
    .from('locations')
    .insert([{
      ...locationData,
      status: locationData.status || 'pending',
      visits: locationData.visits || 0,
      conversions: locationData.conversions || 0,
      revenue: locationData.revenue || 0,
      treasures: locationData.treasures || 0,
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating location:', error);
    throw error;
  }

  return data;
};

export const updateLocation = async (id: string, locationData: UpdateLocationData) => {
  const { data, error } = await supabase
    .from('locations')
    .update(locationData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating location:', error);
    throw error;
  }

  return data;
};

export const deleteLocation = async (id: string) => {
  const { error } = await supabase
    .from('locations')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting location:', error);
    throw error;
  }

  return true;
};

export const getLocationStats = async (locationId: string) => {
  // Get treasures count for the location
  const { count: treasuresCount } = await supabase
    .from('treasures')
    .select('*', { count: 'exact', head: true })
    .eq('location_id', locationId);

  // Get location data
  const { data: locationData } = await supabase
    .from('locations')
    .select('visits, conversions, revenue')
    .eq('id', locationId)
    .single();

  return {
    treasuresCount: treasuresCount || 0,
    visits: locationData?.visits || 0,
    conversions: locationData?.conversions || 0,
    revenue: locationData?.revenue || 0,
  };
};

export const getLocationTypes = () => {
  return [
    { value: 'store', label: 'Store' },
    { value: 'treasure_point', label: 'Treasure Point' },
    { value: 'partner', label: 'Partner' },
  ];
};

export const getLocationStatuses = () => {
  return [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'pending', label: 'Pending' },
  ];
};
