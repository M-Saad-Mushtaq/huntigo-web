import { Router } from 'express';
import { createClient } from '../lib/supabase/server.js';
import { ApiError } from '../middleware/errorHandler.js';
import { locationSchema } from '../lib/validations/location.js';

const router = Router();

// Get all locations
router.get('/', async (req, res, next) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status, 
      type,
      merchant_id,
      brand_id,
      search,
      near // Format: "lat,lng,radiusInMeters"
    } = req.query;
    
    const pageNum = parseInt(page as string) || 1;
    const limitNum = Math.min(parseInt(limit as string) || 10, 100);

    if (isNaN(pageNum) || pageNum < 1) {
      throw new ApiError('Invalid page number', 400);
    }

    if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
      throw new ApiError('Limit must be between 1 and 100', 400);
    }

    const supabase = createClient();
    let query = supabase
      .from('locations')
      .select('*, merchant:merchants(id, name), brand:brands(id, name, logo_url)', { count: 'exact' })
      .order('name', { ascending: true });

    // Apply filters
    if (status) {
      query = query.eq('status', status);
    }
    if (type) {
      query = query.eq('type', type);
    }
    if (merchant_id) {
      query = query.eq('merchant_id', merchant_id);
    }
    if (brand_id) {
      query = query.eq('brand_id', brand_id);
    }
    if (search) {
      query = query.or(`name.ilike.%${search}%,city.ilike.%${search}%,address_line1.ilike.%${search}%`);
    }

    // Handle proximity search if near parameter is provided
    if (near) {
      const [lat, lng, radius = 10000] = (near as string).split(',').map(Number);
      
      if (isNaN(lat) || isNaN(lng) || isNaN(radius)) {
        throw new ApiError('Invalid near parameter format. Use "lat,lng,radiusInMeters"', 400);
      }

      // Use PostGIS function to find locations within radius (in meters)
      query = query.lte(
        'ST_Distance(location, ST_MakePoint($1, $2)::geography)',
        radius
      ).order('ST_Distance(location, ST_MakePoint($1, $2)::geography)', {
        ascending: true,
        foreignTable: undefined,
        nullsFirst: false,
      });
    }

    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;
    
    const { data, error, count } = await query.range(from, to);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to fetch locations', 500);
    }

    res.json({
      data: data || [],
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil((count || 0) / limitNum),
        totalItems: count || 0,
        itemsPerPage: limitNum
      }
    });
  } catch (error) {
    next(error);
  }
});

// Create a new location
router.post('/', async (req, res, next) => {
  try {
    const validation = locationSchema.safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    
    // If this is set as primary, unset any existing primary location for this merchant/brand
    if (validation.data.is_primary) {
      const { error: unsetPrimaryError } = await supabase
        .from('locations')
        .update({ is_primary: false })
        .or(
          `merchant_id.eq.${validation.data.merchant_id || 'null'},brand_id.eq.${validation.data.brand_id || 'null'}`
        )
        .eq('is_primary', true);

      if (unsetPrimaryError) {
        console.error('Error unsetting primary location:', unsetPrimaryError);
        // Don't fail the request for this
      }
    }

    const { data, error } = await supabase
      .from('locations')
      .insert([{
        ...validation.data,
        // Create a PostGIS geography point if lat/long are provided
        location: validation.data.latitude && validation.data.longitude 
          ? supabase.rpc('ST_MakePoint', { 
              lon: validation.data.longitude, 
              lat: validation.data.latitude 
            })
          : null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select('*, merchant:merchants(id, name), brand:brands(id, name, logo_url)')
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to create location', 500);
    }

    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

// Get a single location
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Location ID is required', 400);
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from('locations')
      .select('*, merchant:merchants(*), brand:brands(*)')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new ApiError('Location not found', 404);
      }
      throw error;
    }

    if (!data) {
      throw new ApiError('Location not found', 404);
    }

    // Get related data
    const [
      { data: campaigns },
      { data: events },
      { data: staff },
    ] = await Promise.all([
      // Get active campaigns for this location
      supabase
        .from('campaigns')
        .select('id, name, status, start_date, end_date')
        .or(`location_ids.cs.{"${id}"},all_locations.eq.true`)
        .eq('status', 'active')
        .limit(5),
      
      // Get upcoming events at this location
      supabase
        .from('events')
        .select('id, name, start_time, end_time')
        .eq('location_id', id)
        .gte('start_time', new Date().toISOString())
        .order('start_time', { ascending: true })
        .limit(5),
      
      // Get staff assigned to this location
      supabase
        .from('staff_locations')
        .select('staff:users(id, name, email, avatar_url)')
        .eq('location_id', id)
        .limit(5),
    ]);

    res.json({
      ...data,
      _embedded: {
        campaigns: campaigns || [],
        upcoming_events: events || [],
        staff: staff?.map((s: any) => s.staff) || [],
      },
    });
  } catch (error) {
    next(error);
  }
});

// Update a location
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Location ID is required', 400);
    }

    const validation = locationSchema.partial().safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    
    // Check if location exists
    const { data: existingLocation } = await supabase
      .from('locations')
      .select('id, merchant_id, brand_id, is_primary')
      .eq('id', id)
      .single();

    if (!existingLocation) {
      throw new ApiError('Location not found', 404);
    }

    // Handle primary location update
    if (validation.data.is_primary && !existingLocation.is_primary) {
      const { error: unsetPrimaryError } = await supabase
        .from('locations')
        .update({ is_primary: false })
        .or(
          `merchant_id.eq.${existingLocation.merchant_id || 'null'},brand_id.eq.${existingLocation.brand_id || 'null'}`
        )
        .neq('id', id)
        .eq('is_primary', true);

      if (unsetPrimaryError) {
        console.error('Error unsetting primary location:', unsetPrimaryError);
        // Continue anyway
      }
    }

    // Prepare update data
    const updateData: any = {
      ...validation.data,
      updated_at: new Date().toISOString()
    };

    // Update location point if lat/long changed
    if (validation.data.latitude !== undefined && validation.data.longitude !== undefined) {
      updateData.location = supabase.rpc('ST_MakePoint', { 
        lon: validation.data.longitude, 
        lat: validation.data.latitude 
      });
    }

    // Update the location
    const { data, error } = await supabase
      .from('locations')
      .update(updateData)
      .eq('id', id)
      .select('*, merchant:merchants(id, name), brand:brands(id, name, logo_url)')
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to update location', 500);
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Delete a location
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Location ID is required', 400);
    }

    const supabase = createClient();

    // Check if location exists
    const { data: existingLocation } = await supabase
      .from('locations')
      .select('id, merchant_id, brand_id')
      .eq('id', id)
      .single();

    if (!existingLocation) {
      throw new ApiError('Location not found', 404);
    }

    // Check if location has associated events
    const { data: locationEvents } = await supabase
      .from('events')
      .select('id', { count: 'exact' })
      .eq('location_id', id)
      .limit(1);

    if (locationEvents && locationEvents.length > 0) {
      throw new ApiError(
        'Cannot delete location with associated events. Please delete or reassign events first.',
        400
      );
    }

    // Check if location has staff assigned
    const { data: locationStaff } = await supabase
      .from('staff_locations')
      .select('id', { count: 'exact' })
      .eq('location_id', id)
      .limit(1);

    if (locationStaff && locationStaff.length > 0) {
      throw new ApiError(
        'Cannot delete location with assigned staff. Please reassign staff first.',
        400
      );
    }

    // Delete the location
    const { error } = await supabase
      .from('locations')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to delete location', 500);
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Get location statistics
router.get('/:id/stats', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Location ID is required', 400);
    }

    const { start_date, end_date } = req.query;
    const supabase = createClient();
    
    // Check if location exists
    const { data: locationExists } = await supabase
      .from('locations')
      .select('id')
      .eq('id', id)
      .single();

    if (!locationExists) {
      throw new ApiError('Location not found', 404);
    }

    // Date range for statistics
    const dateRange = {
      from: start_date || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      to: end_date || new Date().toISOString(),
    };

    // Get stats in parallel
    const [
      { count: visitsCount },
      { count: redemptionsCount },
      { data: revenueData },
      { data: popularTimes },
    ] = await Promise.all([
      // Total visits
      supabase
        .from('analytics_events')
        .select('id', { count: 'exact', head: true })
        .eq('location_id', id)
        .eq('event_type', 'location_visit')
        .gte('created_at', dateRange.from)
        .lte('created_at', dateRange.to),
      
      // Total redemptions
      supabase
        .from('redemptions')
        .select('id', { count: 'exact', head: true })
        .eq('location_id', id)
        .gte('created_at', dateRange.from)
        .lte('created_at', dateRange.to),
      
      // Total revenue - using rpc for proper type handling
      supabase.rpc('sum_transactions', {
        p_location_id: id,
        p_status: 'completed',
        p_start_date: dateRange.from,
        p_end_date: dateRange.to
      }),
      
      // Busiest times (by hour of day)
      supabase.rpc('get_location_busy_hours', {
        location_id: id,
        start_date: dateRange.from,
        end_date: dateRange.to,
      }),
    ]);

    res.json({
      visits: visitsCount || 0,
      redemptions: redemptionsCount || 0,
      revenue: parseFloat(revenueData?.[0]?.sum || 0).toFixed(2),
      popular_times: popularTimes?.data || [],
      date_range: dateRange,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
