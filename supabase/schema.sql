-- ─────────────────────────────────────────────────────────────
-- Waitlist setup. Run this in the Supabase SQL Editor (one time).
-- ─────────────────────────────────────────────────────────────

create table if not exists public.waitlist (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  created_at timestamptz not null default now()
);

-- Lock the table down with Row Level Security.
alter table public.waitlist enable row level security;

-- Allow anyone (the anon key) to sign up — but only to INSERT, never read
-- other people's emails. The server uses the service-role key which bypasses
-- RLS for the exact-count query.
drop policy if exists "anon can join waitlist" on public.waitlist;
create policy "anon can join waitlist"
  on public.waitlist
  for insert
  to anon
  with check (true);

-- ── Live counter ──────────────────────────────────────────────
-- Enable Realtime so the browser hears every INSERT and ticks the counter up.
-- (You can also toggle this in Dashboard → Database → Replication.)
alter publication supabase_realtime add table public.waitlist;
