import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../types/database';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = (): boolean =>
  Boolean(
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.trim() !== '' &&
    supabaseAnonKey.trim() !== '' &&
    supabaseUrl.startsWith('http')
  );

if (!isSupabaseConfigured() && import.meta.env.DEV) {
  console.info(
    '[Supabase] Environment variables VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are not configured. The app is currently running in local storage / IndexedDB mode.'
  );
}

// Create client singleton with browser-safe storage options and auto-refresh token handling
export const supabase: SupabaseClient<Database> = createClient<Database>(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: 'chinaonlinebd_supabase_auth_token',
    },
  }
);
