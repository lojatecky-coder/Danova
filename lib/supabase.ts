import { createClient, SupabaseClient } from '@supabase/supabase-js';

const isValidUrl = (url: string | undefined): boolean => {
  if (!url) return false;
  const u = url.trim();
  if (u === '' || u === 'undefined' || u === 'null') return false;
  // Basic URL structure check
  return u.startsWith('http://') || u.startsWith('https://');
};

const getEnvVar = (name: string): string | undefined => {
  if (typeof process !== 'undefined' && process.env) {
    const val = process.env[name];
    if (val === 'undefined' || val === 'null' || !val) return undefined;
    return val.trim();
  }
  return undefined;
};

const initializeSupabase = () => {
  const logs: string[] = [];
  
  let url = getEnvVar('NEXT_PUBLIC_SUPABASE_URL');
  let key = getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY') || getEnvVar('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY');

  logs.push(`Raw from env: URL=${!!url}, Key=${!!key}`);

  // Auto-cleaning
  if (key) {
    key = key.trim();
    // Remove accidental prefixes: "anon ", "apikey ", or "apiKey:"
    const prefixes = ['anon ', 'apikey ', 'apikey:', 'bearer '];
    for (const prefix of prefixes) {
      if (key.toLowerCase().startsWith(prefix)) {
        key = key.substring(prefix.length).trim();
        logs.push(`Stripped prefix: ${prefix}`);
      }
    }
    // Remove accidental quotes or brackets
    key = key.replace(/^["'\[]|["'\]]$/g, '').trim();
    
    // If it looks like a JWT (standard and new Supabase keys)
    if (key.startsWith('eyJ')) {
      logs.push('Key format: JWT (Expected)');
    } else if (key.startsWith('sb_')) {
      logs.push('Key format: sb_ (Legacy/Publishable)');
    } else {
      logs.push('Key format: Unknown/Legacy');
    }
  }

  // Fallback if environment variables are missing or invalid
  if (!url || !key || !isValidUrl(url)) {
    logs.push('Variables missing or invalid. Using hardcoded fallback.');
    url = url || 'https://hthpvlkwioubcaqqdvfs.supabase.co';
    // Use the latest confirmed JWT key provided by the user
    key = key || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh0aHB2bGt3aW91YmNhcXFkdmZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyOTc1NDAsImV4cCI6MjA4OTg3MzU0MH0.jXASmEg9TRplehlNno7HuDKJOx4VjnF2dU5KQLMzIbk';
  }

  // Clean URL: Strip /rest/v1/ suffix and trailing slashes
  if (url) {
    url = url.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '').trim();
  }
  
  if (typeof window !== 'undefined') {
    console.log('[Supabase] Init sequence:', logs);
    console.log('[Supabase] Ready with URL:', url);
  }

  if (!isValidUrl(url)) {
    if (typeof window !== 'undefined') console.error('[Supabase] Final URL invalid:', url);
    return null;
  }

  if (!key || key.length < 20) {
    if (typeof window !== 'undefined') console.error('[Supabase] Key seems too short or missing.');
    return null;
  }

  try {
    return createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      }
    });
  } catch (err) {
    if (typeof window !== 'undefined') console.error('[Supabase] Fatal error during createClient:', err);
    return null;
  }
};

// Singleton instance
let supabaseInstance: SupabaseClient | null = null;

/**
 * Get the Supabase client instance.
 * Re-initializes if the current instance is null.
 */
export const getSupabase = (): SupabaseClient => {
  if (!supabaseInstance) {
    supabaseInstance = initializeSupabase();
  }
  
  if (!supabaseInstance) {
    // If we still don't have an instance, we provide a dummy client or throw
    // To avoid breaking imports, we throw a descriptive error when used
    const errorMsg = 'Supabase client failed to initialize. Check your URL and Key in Settings.';
    return {
      auth: {
        signInWithPassword: () => Promise.reject(new Error(errorMsg)),
        signUp: () => Promise.reject(new Error(errorMsg)),
        getSession: () => Promise.resolve({ data: { session: null }, error: null }),
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      },
      from: () => ({
        select: () => Promise.reject(new Error(errorMsg)),
        insert: () => Promise.reject(new Error(errorMsg)),
        update: () => Promise.reject(new Error(errorMsg)),
        delete: () => Promise.reject(new Error(errorMsg)),
      }),
    } as unknown as SupabaseClient;
  }
  
  return supabaseInstance;
};

// Export the instance directly for convenience
export const supabase = getSupabase();
