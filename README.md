# SaaS Waitlist Landing Page

A polished, single-page **waitlist landing page** for a white-label agency
platform, with a **live signup counter**, animated gradient-mesh background,
rainbow-bordered email capture, a shatter-effect CTA, and 3D flip feature cards.

Built with Next.js (App Router), Tailwind CSS v4, and Supabase.

## Two modes

- **Preview mode (default):** runs with zero config — the counter is seeded and
  signups work in-memory so you can see and demo the page immediately.
- **Live mode:** add Supabase env vars and it stores real emails + counts and
  drives the counter live via Supabase Realtime.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Go live with Supabase (3 steps)

1. **Create a project** at [supabase.com](https://supabase.com).
2. **Run the schema:** open the SQL Editor and paste the contents of
   [`supabase/schema.sql`](./supabase/schema.sql). This creates the `waitlist`
   table, locks it down with RLS, and enables Realtime for the live counter.
3. **Add env vars:** copy `.env.local.example` → `.env.local` and fill in your
   Project URL, anon key, and (recommended) service-role key from
   **Project Settings → API**. Restart the dev server.

The `PREVIEW` badge flips to `LIVE` and the counter becomes real.

## Customize

- **Branding / copy:** `lib/config.ts` (name, mark, tagline) and the hero in
  `app/page.tsx`.
- **Starting count:** `WAITLIST_SEED` in `lib/config.ts`.
- **Colors / fonts:** `app/globals.css` and `app/layout.tsx`.

## Key files

- `app/page.tsx` — the landing page (hero, product shot, flip-card toolkit, the-math band)
- `components/WaitlistPanelV10.tsx` — email capture + live counter + shatter button
- `components/ui/shatter-button.tsx` — the CTA shatter effect
- `components/ui/card-flip.tsx` — the flip feature cards
- `app/api/waitlist/route.ts` — signup + count API
- `lib/supabase/*`, `lib/config.ts` — Supabase wiring + config

## Deploy

Push to GitHub and import on Vercel, then add the same env vars in the Vercel
project settings.
