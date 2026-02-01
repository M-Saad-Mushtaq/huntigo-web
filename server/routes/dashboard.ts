import { Router } from 'express';
import { createClient } from '../lib/supabase/server.js';
import { ApiError } from '../middleware/errorHandler.js';
import { 
  dateRangeSchema,
  locationMetricsSchema,
  campaignPerformanceSchema,
  activityFiltersSchema
} from '../lib/validations/dashboard.js';

const router = Router();

// Get dashboard analytics
router.get('/analytics', async (req, res, next) => {
  try {
    const validation = dateRangeSchema.safeParse(req.query);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const { start_date, end_date, group_by = 'day' } = validation.data;
    const supabase = createClient();

    // Get date range for queries
    const dateRange = {
      from: start_date || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // Default to last 30 days
      to: end_date || new Date().toISOString(),
    };

    // Get metrics in parallel
    const [
      { data: visitsData, error: visitsError },
      { data: redemptionsData, error: redemptionsError },
      { data: revenueData, error: revenueError },
      { data: userData, error: userError },
    ] = await Promise.all([
      // Get visits
      supabase
        .from('analytics_events')
        .select('count', { count: 'exact', head: true })
        .eq('event_type', 'page_view')
        .gte('created_at', dateRange.from)
        .lte('created_at', dateRange.to),

      // Get redemptions
      supabase
        .from('redemptions')
        .select('count', { count: 'exact', head: true })
        .gte('created_at', dateRange.from)
        .lte('created_at', dateRange.to),

      // Get revenue
      supabase
        .from('transactions')
        .select('sum(amount)', { count: 'exact' })
        .eq('status', 'completed')
        .gte('created_at', dateRange.from)
        .lte('created_at', dateRange.to),

      // Get new users
      supabase
        .from('users')
        .select('count', { count: 'exact', head: true })
        .gte('created_at', dateRange.from)
        .lte('created_at', dateRange.to),
    ]);

    if (visitsError || redemptionsError || revenueError || userError) {
      console.error('Error fetching analytics:', { visitsError, redemptionsError, revenueError, userError });
      throw new ApiError('Failed to fetch analytics data', 500);
    }

    const visits = visitsData?.length || 0;
    const redemptions = redemptionsData?.length || 0;
    // For Supabase sum queries, the result is an array with a single object containing the sum
    // Ensure we have a number by converting the value to a number
    const revenueValue = revenueData?.[0]?.sum;
    const revenue = typeof revenueValue === 'number' ? revenueValue : 0;
    const newUsers = userData?.length || 0;
    const conversionRate = visits > 0 ? (redemptions / visits) * 100 : 0;

    // Get time series data for the chart
    const { data: timeSeriesData, error: timeSeriesError } = await supabase.rpc('get_analytics_timeseries', {
      start_date: dateRange.from,
      end_date: dateRange.to,
      interval: group_by,
    });

    if (timeSeriesError) {
      console.error('Error fetching time series data:', timeSeriesError);
      // Continue without time series data rather than failing the whole request
    }

    res.json({
      metrics: {
        visits,
        redemptions,
        revenue: parseFloat(revenue.toFixed(2)),
        newUsers,
        conversionRate: parseFloat(conversionRate.toFixed(2)),
      },
      timeSeries: timeSeriesData || [],
    });
  } catch (error) {
    next(error);
  }
});

// Get activity data
router.get('/activity', async (req, res, next) => {
  try {
    const validation = activityFiltersSchema.safeParse(req.query);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const { limit = 50, ...filters } = validation.data;
    const supabase = createClient();

    let query = supabase
      .from('activities')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .limit(limit);

    // Apply filters
    if (filters.start_date) {
      query = query.gte('created_at', filters.start_date);
    }
    if (filters.end_date) {
      query = query.lte('created_at', filters.end_date);
    }
    if (filters.types?.length) {
      query = query.in('activity_type', filters.types);
    }
    if (filters.user_id) {
      query = query.eq('user_id', filters.user_id);
    }
    if (filters.merchant_id) {
      query = query.eq('merchant_id', filters.merchant_id);
    }
    if (filters.campaign_id) {
      query = query.eq('campaign_id', filters.campaign_id);
    }

    const { data, error, count } = await query;

    if (error) {
      console.error('Error fetching activity:', error);
      throw new ApiError('Failed to fetch activity data', 500);
    }

    res.json({
      data: data || [],
      pagination: {
        total: count || 0,
        limit,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Get location metrics
router.get('/location-metrics', async (req, res, next) => {
  try {
    const validation = locationMetricsSchema.safeParse(req.query);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const { group_by_location = true, include_coordinates = false, status = 'active', ...dateRange } = validation.data;
    const supabase = createClient();

    // Base query for location metrics
    let query = supabase
      .from('locations')
      .select(
        `
        id,
        name,
        city,
        country,
        ${include_coordinates ? 'latitude, longitude,' : ''}
        visits:analytics_events(count),
        redemptions:redemptions(count),
        revenue:transactions!inner(sum)
      `,
        { count: 'exact' }
      )
      .eq('status', status === 'all' ? 'active' : status);

    // Apply date filters
    if (dateRange.start_date) {
      query = query.gte('created_at', dateRange.start_date);
    }
    if (dateRange.end_date) {
      query = query.lte('created_at', dateRange.end_date);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching location metrics:', error);
      throw new ApiError('Failed to fetch location metrics', 500);
    }

    // Format the response
    const metrics = (data || []).map((location: any) => ({
      id: location.id,
      name: location.name,
      city: location.city,
      country: location.country,
      ...(include_coordinates && {
        coordinates: location.latitude && location.longitude 
          ? { lat: location.latitude, lng: location.longitude } 
          : null,
      }),
      visits: Array.isArray(location.visits) ? location.visits[0]?.count || 0 : 0,
      redemptions: Array.isArray(location.redemptions) ? location.redemptions[0]?.count || 0 : 0,
      revenue: parseFloat(location.revenue?.[0]?.sum || 0).toFixed(2),
    }));

    res.json(metrics);
  } catch (error) {
    next(error);
  }
});

// Get campaign performance
router.get('/campaign-performance', async (req, res, next) => {
  try {
    const validation = campaignPerformanceSchema.safeParse(req.query);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const { 
      campaign_ids, 
      status = 'active', 
      sort_by = 'name', 
      sort_order = 'desc',
      ...dateRange 
    } = validation.data;

    const supabase = createClient();

    // Base query for campaign performance
    let query = supabase
      .from('campaigns')
      .select(
        `
        id,
        name,
        status,
        start_date,
        end_date,
        type,
        budget,
        merchant:merchants(id, name),
        visits:analytics_events(count),
        redemptions:redemptions(count),
        revenue:transactions!inner(sum)
      `,
        { count: 'exact' }
      );

    // Apply filters
    if (status !== 'all') {
      query = query.eq('status', status);
    }
    if (campaign_ids?.length) {
      query = query.in('id', campaign_ids);
    }
    if (dateRange.start_date) {
      query = query.gte('start_date', dateRange.start_date);
    }
    if (dateRange.end_date) {
      query = query.lte('end_date', dateRange.end_date);
    }

    // Apply sorting
    if (['name', 'start_date', 'end_date'].includes(sort_by)) {
      query = query.order(sort_by, { ascending: sort_order === 'asc' });
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching campaign performance:', error);
      throw new ApiError('Failed to fetch campaign performance data', 500);
    }

    // Format the response and calculate derived metrics
    const performanceData = (data || []).map((campaign: any) => {
      const visits = Array.isArray(campaign.visits) ? campaign.visits[0]?.count || 0 : 0;
      const redemptions = Array.isArray(campaign.redemptions) ? campaign.redemptions[0]?.count || 0 : 0;
      const revenue = parseFloat(campaign.revenue?.[0]?.sum || 0);
      const conversionRate = visits > 0 ? (redemptions / visits) * 100 : 0;
      const budgetUtilization = campaign.budget ? (revenue / campaign.budget) * 100 : 0;

      return {
        id: campaign.id,
        name: campaign.name,
        status: campaign.status,
        type: campaign.type,
        start_date: campaign.start_date,
        end_date: campaign.end_date,
        merchant: campaign.merchant,
        metrics: {
          visits,
          redemptions,
          revenue: parseFloat(revenue.toFixed(2)),
          conversionRate: parseFloat(conversionRate.toFixed(2)),
          budgetUtilization: parseFloat(budgetUtilization.toFixed(2)),
        },
      };
    });

    // Apply custom sorting for derived metrics
    if (['conversion_rate', 'revenue'].includes(sort_by)) {
      performanceData.sort((a: any, b: any) => {
        const aValue = a.metrics[sort_by === 'conversion_rate' ? 'conversionRate' : 'revenue'];
        const bValue = b.metrics[sort_by === 'conversion_rate' ? 'conversionRate' : 'revenue'];
        return sort_order === 'asc' ? aValue - bValue : bValue - aValue;
      });
    }

    res.json(performanceData);
  } catch (error) {
    next(error);
  }
});

export default router;
