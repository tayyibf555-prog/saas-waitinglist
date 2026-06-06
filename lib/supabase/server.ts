import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Server-side client. Prefers the service-role key (bypasses RLS for trusted
// inserts/counts), falling back to the anon key if that's all that's set.
export function getServerSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
