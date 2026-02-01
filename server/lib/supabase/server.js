import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();
// These should be defined in your .env file
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.VITE_SUPABASE_SERVICE_KEY;
if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error('Missing Supabase environment variables for server');
}
/**
 * Creates a server-side Supabase client with the service role key.
 * WARNING: This client has admin privileges and should only be used in secure server environments.
 */
export const createClient = () => {
    return createSupabaseClient(supabaseUrl, supabaseServiceKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    });
};
/**
 * Creates a server-side Supabase client with the user's JWT.
 * This should be used when you need to perform actions on behalf of the authenticated user.
 */
export const createServerClient = (accessToken) => {
    return createSupabaseClient(supabaseUrl, supabaseServiceKey, {
        global: {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        },
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    });
};
