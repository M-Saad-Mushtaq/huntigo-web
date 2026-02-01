import { NextResponse } from 'next/server'
import { createClient } from '../../lib/supabase/server.js'
import { merchantSchema } from '../../lib/validations/merchant.js'
import { handleApiError, ApiError } from '../../lib/api/error.js'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!params.id) {
      throw new ApiError('Merchant ID is required', 400)
    }

    const supabase = createClient()
    const { data, error } = await supabase
      .from('merchants')
      .select('*')
      .eq('id', params.id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') { // Not found
        throw new ApiError('Merchant not found', 404)
      }
      throw error
    }

    if (!data) {
      throw new ApiError('Merchant not found', 404)
    }

    return NextResponse.json(data)

  } catch (error) {
    return handleApiError(error)
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!params.id) {
      throw new ApiError('Merchant ID is required', 400)
    }

    const supabase = createClient()
    const json = await request.json()
    
    // Validate request body
    const validation = merchantSchema.partial().safeParse(json)
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400)
    }

    // Check if merchant exists
    const { data: existingMerchant } = await supabase
      .from('merchants')
      .select('id')
      .eq('id', params.id)
      .single()

    if (!existingMerchant) {
      throw new ApiError('Merchant not found', 404)
    }

    // Check if email is being updated to an existing one
    if (validation.data.email) {
      const { data: emailExists } = await supabase
        .from('merchants')
        .select('id')
        .eq('email', validation.data.email)
        .neq('id', params.id)
        .single()

      if (emailExists) {
        throw new ApiError('A merchant with this email already exists', 409)
      }
    }

    // Update the merchant
    const { data, error } = await supabase
      .from('merchants')
      .update({
        ...validation.data,
        last_active: new Date().toISOString()
      })
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      throw new ApiError('Failed to update merchant', 500)
    }

    return NextResponse.json(data)

  } catch (error) {
    return handleApiError(error)
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!params.id) {
      throw new ApiError('Merchant ID is required', 400)
    }

    const supabase = createClient()

    // Check if merchant exists
    const { data: existingMerchant } = await supabase
      .from('merchants')
      .select('id')
      .eq('id', params.id)
      .single()

    if (!existingMerchant) {
      throw new ApiError('Merchant not found', 404)
    }

    // Check if merchant has any active campaigns
    const { data: activeCampaigns } = await supabase
      .from('campaigns')
      .select('id', { count: 'exact' })
      .eq('merchant_id', params.id)
      .eq('status', 'active')

    if (activeCampaigns && activeCampaigns.length > 0) {
      throw new ApiError(
        'Cannot delete merchant with active campaigns',
        400
      )
    }

    // Delete the merchant
    const { error } = await supabase
      .from('merchants')
      .delete()
      .eq('id', params.id)

    if (error) {
      console.error('Supabase error:', error)
      throw new ApiError('Failed to delete merchant', 500)
    }

    return NextResponse.json(
      { message: 'Merchant deleted successfully' },
      { status: 200 }
    )

  } catch (error) {
    return handleApiError(error)
  }
}
