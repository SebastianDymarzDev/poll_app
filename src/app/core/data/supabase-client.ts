import { createClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';

/** Shared connection to Supabase. There is no login, so no session is stored. */
export const supabase = createClient(environment.supabaseUrl, environment.supabaseKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});