import { createClient, SupabaseClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '';
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '';

// Normalize in case URL includes /rest/v1/
const normalizedUrl = rawUrl.replace(/\/rest\/v1\/?$/i, '').replace(/\/$/, '');

export const isSupabaseConfigured = Boolean(normalizedUrl && rawKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(normalizedUrl, rawKey)
  : null;
