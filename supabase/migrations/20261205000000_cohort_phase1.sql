-- Cohort site, phase 1: site settings, leads, applications, call bookings.
-- Additive only: the old course tables stay until a later cleanup migration,
-- so the current live site keeps working while this is previewed.
--
-- Visitors never touch these tables directly. Public forms are saved by the
-- server (with the secret key) after validation; only admins can read them.

-- Is the signed-in user an admin? (profiles.role = 'admin')
create or replace function public.is_admin()
returns boolean
language sql stable
security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------------
-- Site settings: one row (id = 1) holding a JSON object. Missing keys fall
-- back to the defaults in src/lib/settings.js.
-- ---------------------------------------------------------------------------
create table public.site_settings (
  id integer primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into public.site_settings (id) values (1) on conflict do nothing;

-- ---------------------------------------------------------------------------
-- Leads: one row per email, with the furthest step they reached.
-- ---------------------------------------------------------------------------
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text not null,
  phone text,
  persona text check (persona in ('A', 'B')),
  role text,
  consent boolean not null default false,
  status text not null,
  history jsonb not null default '[]'::jsonb,
  utm jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads (id) on delete set null,
  name text not null,
  email text not null,
  phone text not null,
  persona text not null check (persona in ('A', 'B')),
  role text not null,
  years integer not null check (years between 0 and 60),
  linkedin text not null,
  goal text not null check (char_length(goal) <= 500),
  tech integer not null check (tech between 1 and 5),
  heard text,
  sponsored text check (sponsored in ('no', 'yes', 'maybe')),
  status text not null default 'Applied'
    check (status in ('Applied', 'Accepted', 'Waitlisted', 'Not a fit', 'Enrolled')),
  hold_until timestamptz,
  held_price integer,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.call_bookings (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads (id) on delete set null,
  name text not null,
  email text not null,
  phone text not null,
  persona text check (persona in ('A', 'B')),
  slot timestamptz not null,
  question text not null,
  created_at timestamptz not null default now()
);

create index leads_status_idx on public.leads (status, updated_at desc);
create index applications_status_idx on public.applications (status, created_at desc);
create index call_bookings_slot_idx on public.call_bookings (slot);

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------
alter table public.site_settings enable row level security;
alter table public.leads enable row level security;
alter table public.applications enable row level security;
alter table public.call_bookings enable row level security;

create policy "Anyone reads site settings" on public.site_settings
  for select to anon, authenticated using (true);
create policy "Admins update site settings" on public.site_settings
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage leads" on public.leads
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage applications" on public.applications
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage call bookings" on public.call_bookings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
