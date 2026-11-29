# Supabase setup for Doha Pulse

The site works fully **without** Supabase: the seed data in
`data/stations.json` (14 verified stations) and `content/blog/` (3 articles)
is the fallback. Supabase adds the live layer — admin sign-in, station and
post editing, and driver reports. It is free-tier friendly: the free plan
covers this workload many times over.

**Do not create the project from an agent session.** The Supabase project
must live in the owner's account (Baber). These are the exact steps.

## 1. Create the project

1. Go to https://supabase.com/dashboard and create a new project (free tier).
   Name it `doha-pulse`, region closest to Qatar (EU Central or Middle East
   if offered).
2. Save the database password somewhere safe (password manager, not chat).
3. In **Project Settings → API**, copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Add both to `.env.local` (copy `.env.example`) and to Vercel's
   environment variables when deploying. Never commit `.env.local`.

## 2. Create the tables

In **SQL Editor → New query**, run this once:

```sql
-- Stations. Mirrors types/station.ts (camelCase in code, snake_case here).
create table if not exists public.stations (
  id text primary key,
  slug text not null unique,
  name jsonb not null,               -- {"en": "...", "ar": "..."}
  district text not null,
  operator text not null,
  address text not null default '',
  lat double precision not null,
  lng double precision not null,
  coords_approximate boolean not null default true,
  connectors jsonb not null default '[]'::jsonb,  -- [{type, count, kw}]
  max_kw integer,
  reported_kw integer,
  pricing text not null default 'check-tarsheed-app'
    check (pricing in ('free-reported', 'check-tarsheed-app', 'variable')),
  status text not null default 'unverified'
    check (status in ('verified', 'unverified', 'reported-broken')),
  amenities jsonb not null default '[]'::jsonb,
  hours text,
  notes text not null default '',
  area_tag text not null default 'landmark',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Blog posts (Supabase-backed; the public blog reads Markdown until the cutover below).
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  date date not null,
  tags text[] not null default '{}',
  author text not null default 'Doha Pulse',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Driver problem reports (reviewed before a station is flagged).
create table if not exists public.station_reports (
  id uuid primary key default gen_random_uuid(),
  station_slug text not null references public.stations (slug) on delete cascade,
  issue text not null default 'reported-broken',
  note text,
  created_at timestamptz not null default now()
);

-- Keep updated_at honest.
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists stations_updated_at on public.stations;
create trigger stations_updated_at before update on public.stations
  for each row execute function public.set_updated_at();
drop trigger if exists posts_updated_at on public.posts;
create trigger posts_updated_at before update on public.posts
  for each row execute function public.set_updated_at();
```

## 3. Lock it down (Row Level Security)

Public read, authenticated write only. Run:

```sql
alter table public.stations enable row level security;
alter table public.posts enable row level security;
alter table public.station_reports enable row level security;

-- Anyone can read stations and posts.
create policy "stations readable by anyone" on public.stations
  for select using (true);
create policy "posts readable by anyone" on public.posts
  for select using (true);

-- Only signed-in admins can write. (Create the admin user in step 4.)
create policy "stations writable by admins" on public.stations
  for all using (auth.role() = 'authenticated');
create policy "posts writable by admins" on public.posts
  for all using (auth.role() = 'authenticated');

-- Anyone can file a report; only admins can read them.
create policy "reports insertable by anyone" on public.station_reports
  for insert with check (true);
create policy "reports readable by admins" on public.station_reports
  for select using (auth.role() = 'authenticated');
```

## 4. Create the admin user

1. **Authentication → Users → Add user**, email + a strong password.
   (Use the owner's email. Confirm the user if email confirmation is on.)
2. Sign in at `/admin` with that account. The admin panel never accepts
   anonymous writes: every write goes through the signed-in session, and
   RLS blocks anonymous writes even if someone calls the API directly.

## 5. Seed the stations table

Option A — from the admin panel: sign in and use **New station** for each
of the 14 (slow but no SQL).

Option B — one SQL insert from `data/stations.json`. Convert each station
with this mapping: `maxKw → max_kw`, `reportedKw → reported_kw`,
`coordsApproximate → coords_approximate`, `areaTag → area_tag`; `name` and
`connectors` go in as JSON. Example for one row:

```sql
insert into public.stations
  (id, slug, name, district, operator, address, lat, lng,
   coords_approximate, connectors, max_kw, reported_kw, pricing, status,
   amenities, hours, notes, area_tag)
values
  ('tesla-supercharger-doha-festival-city',
   'tesla-supercharger-doha-festival-city',
   '{"en": "Tesla Supercharger — Doha Festival City", "ar": "محطة تسلا للشحن السريع – دوحة فيستيفال سيتي"}',
   'Doha Festival City', 'Tesla', 'Doha Festival City, Doha, Qatar',
   25.386, 51.452, true,
   '[{"type": "CCS2", "count": 12, "kw": 250}]',
   250, null, 'variable', 'reported-broken',
   '["Shopping", "Dining", "Restrooms"]', '24/7',
   '12 stalls, up to 250 kW, CCS2. Recent driver check-ins on PlugShare report 8 of 12 stalls not working (station score 6.9/10). Verify in the Tesla app before you go.',
   'mall');
```

Repeat for the other 13 rows in `data/stations.json`. The site reads the
Supabase table when it has rows and falls back to the JSON otherwise, so
an empty table changes nothing.

## 6. Optional cutover: blog reads from Supabase

Today the public blog reads the Markdown files in `content/blog/`. To make
the admin's post editor the source of truth, change one function in
`lib/blog.ts` — `getAllPostMeta()` / `getPost()` — to query the `posts`
table via `getSupabase()` first and fall back to the Markdown files when
Supabase is not configured (the same pattern as `lib/supabase.ts`
`fetchStations()`). Do not remove the Markdown files: they stay as the
fallback and as the version-controlled record.

## 7. Driver reports (later step)

`ReportBrokenButton` currently stores a report on the visitor's device
only. To send reports to the `station_reports` table, add an insert call
in that component using `getSupabase()` — and keep the review step: a
report must never flip a station's status by itself. An admin reviews
reports in the Supabase dashboard and updates the station status by hand.
