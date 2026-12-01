import { createClient } from '@supabase/supabase-js';

export function configuredSupabase(url, key) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password && !parsed.search && !parsed.hash && parsed.pathname === '/' && !/your-project|replace|example/i.test(url) &&
      typeof key === 'string' && /^sb_publishable_[A-Za-z0-9_-]+$/.test(key) && !/replace|placeholder/i.test(key);
  } catch { return false; }
}

let sharedClient;

export function createAccountClient() {
  const url = import.meta.env?.VITE_SUPABASE_URL;
  const key = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!configuredSupabase(url, key)) return null;
  return sharedClient ??= createClient(url, key, { auth: { detectSessionInUrl: false, persistSession: true, autoRefreshToken: true } });
}
