import { NextResponse } from 'next/server'
import { createClient } from '../../lib/supabase/server.js'
import { merchantSchema } from '../../lib/validations/merchant.js'
import { handleApiError, ApiError } from '../../lib/api/error.js'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100)
  const status = searchParams.get('status')
  const search = searchParams.get('search')

  try {
    if (isNaN(page) || page < 1) {
      throw new ApiError('Invalid page number', 400)
    }

    if (isNaN(limit) || limit < 1 || limit > 100) {
      throw new ApiError('Limit must be between 1 and 100', 400)
    }

    const supabase = createClient()
    let query = supabase
      .from('merchants')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })

    // Apply filters
    if (status) {
      query = query.eq('status', status)
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`)
    }

    // Add pagination
    const from = (page - 1) * limit
    const to = from + limit - 1
    
    const { data, error, count } = await query.range(from, to)

    if (error) {
      console.error('Supabase error:', error)
      throw new ApiError('Failed to fetch merchants', 500)
    }

    return NextResponse.json({
      data: data || [],
      pagination: {
        currentPage: page,
        totalPages: Math.ceil((count || 0) / limit),
        totalItems: count || 0,
        itemsPerPage: limit
      }
    })

  } catch (error) {
    return handleApiError(error)
  }
}

export async function POST(request: Request) {
  try {
    const supabase = createClient()
    const json = await request.json()
    
    // Validate request body
    const validation = merchantSchema.safeParse(json)
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400)
    }

    // Check if merchant with email already exists
    const { data: existingMerchant } = await supabase
      .from('merchants')
      .select('id')
      .eq('email', validation.data.email)
      .single()

    if (existingMerchant) {
      throw new ApiError('A merchant with this email already exists', 409)
    }

    // Create the merchant
    const { data, error } = await supabase
      .from('merchants')
      .insert([{
        ...validation.data,
        joined_date: new Date().toISOString(),
        last_active: new Date().toISOString()
      }])
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      throw new ApiError('Failed to create merchant', 500)
    }

    return NextResponse.json(data, { status: 201 })

  } catch (error) {
    return handleApiError(error)
  }
}
