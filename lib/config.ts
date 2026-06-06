// Central config + brand placeholders. Swap these out when you have real branding.
export const BRAND = {
  name: "Northwind",
  mark: "◍",
  tagline: "The white-label platform agencies run their clients on.",
} as const;

// A seed so the counter looks healthy on day one. The real DB count is added on top.
export const WAITLIST_SEED = 1287;

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// True only when the browser-safe Supabase env vars are present.
export const isSupabaseConfigured = Boolean(url && anonKey);

export const publicSupabase = {
  url: url ?? "",
  anonKey: anonKey ?? "",
};
