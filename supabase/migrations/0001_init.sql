-- ============================================
-- HICFEST 2026 — Skema Database
-- Urutan: tabel dependensi dulu (admins) baru sisanya
-- ============================================

-- 7.3 admins (paling awal karena dirujuk policy tabel lain)
create table admins (
  id        uuid primary key references auth.users(id),
  full_name text,
  role      text not null default 'admin'
);

-- 7.1 registrations
create table registrations (
  id                 uuid primary key default gen_random_uuid(),
  registration_code  text unique not null,
  full_name          text not null,
  email              text not null,
  phone              text not null,
  city               text not null,
  category           text not null check (category in ('bouldering','ascending_the_rock','speed_on_the_rock','fun_competition')),
  emergency_contact  text not null,
  amount             integer not null,
  status             text not null default 'pending' check (status in ('pending','paid','expired','failed','cancelled')),
  xendit_invoice_id  text,
  xendit_invoice_url text,
  created_at         timestamptz not null default now(),
  paid_at            timestamptz
);

-- 7.2 page_views
create table page_views (
  id          bigint generated always as identity primary key,
  path        text not null,
  session_id  text not null,
  referrer    text,
  created_at  timestamptz not null default now()
);

-- 7.4 site_media
create table site_media (
  key        text primary key,
  url        text,
  alt_text   text,
  updated_at timestamptz not null default now()
);

-- 7.5 site_settings
create table site_settings (
  key   text primary key,
  value text
);

-- 7.6 registration_fees
create table registration_fees (
  category   text primary key check (category in ('bouldering','ascending_the_rock','speed_on_the_rock','fun_competition')),
  amount     integer not null,
  updated_at timestamptz not null default now()
);

-- ============================================
-- Row Level Security
-- ============================================

-- admins
alter table admins enable row level security;

create policy "Admin dapat membaca daftar admin"
  on admins for select
  to authenticated
  using (auth.uid() = id);

-- registrations
alter table registrations enable row level security;

create policy "Admin dapat membaca semua registrasi"
  on registrations for select
  to authenticated
  using (exists (select 1 from admins where admins.id = auth.uid()));

create policy "Admin dapat mengupdate registrasi"
  on registrations for update
  to authenticated
  using (exists (select 1 from admins where admins.id = auth.uid()));

-- page_views
alter table page_views enable row level security;

create policy "Publik dapat insert page_views"
  on page_views for insert
  to anon
  with check (true);

create policy "Admin dapat membaca page_views"
  on page_views for select
  to authenticated
  using (exists (select 1 from admins where admins.id = auth.uid()));

-- site_media
alter table site_media enable row level security;

create policy "Publik dapat membaca site_media"
  on site_media for select
  to anon
  using (true);

create policy "Admin dapat insert site_media"
  on site_media for insert
  to authenticated
  with check (exists (select 1 from admins where admins.id = auth.uid()));

create policy "Admin dapat update site_media"
  on site_media for update
  to authenticated
  using (exists (select 1 from admins where admins.id = auth.uid()));

-- site_settings
alter table site_settings enable row level security;

create policy "Publik dapat membaca site_settings"
  on site_settings for select
  to anon
  using (true);

create policy "Admin dapat update site_settings"
  on site_settings for update
  to authenticated
  using (exists (select 1 from admins where admins.id = auth.uid()));

-- registration_fees
alter table registration_fees enable row level security;

create policy "Publik dapat membaca registration_fees"
  on registration_fees for select
  to anon
  using (true);

create policy "Admin dapat update registration_fees"
  on registration_fees for update
  to authenticated
  using (exists (select 1 from admins where admins.id = auth.uid()));

create policy "Admin dapat insert registration_fees"
  on registration_fees for insert
  to authenticated
  with check (exists (select 1 from admins where admins.id = auth.uid()));
