import { createClient } from '@supabase/supabase-js'

export const SUPABASE_URL = 'https://abqmojapodexopptojxq.supabase.co'
export const SUPABASE_ANON_KEY = 'sb_publishable__cKyjXhiNVG2A1H-nTddgw_neqO3xMq'

export const isSupabaseConfigured = () =>
  SUPABASE_URL.startsWith('https://') &&
  !SUPABASE_URL.includes('ISI_') &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes('ISI_')

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)