"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseConfigured, publicSupabase } from "@/lib/config";

let cached: SupabaseClient | null = null;

// Browser client used purely for the Realtime subscription that makes the
// counter tick up live across every open tab. Returns null in preview mode.
export function getBrowserSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (cached) return cached;
  cached = createClient(publicSupabase.url, publicSupabase.anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cached;
}
