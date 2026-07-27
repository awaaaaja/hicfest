-- ============================================
-- HICFEST 2026 — Fungsi Agregasi Admin
-- Dibuat Sprint 6 untuk Dashboard, Traffic, Pendaftar
-- ============================================

-- Ringkasan dashboard (total pendaftar, terbayar, revenue)
create or replace function get_dashboard_stats()
returns json
language sql
security definer
as $$
select json_build_object(
  'total_registrations', (select count(*) from registrations),
  'total_paid', (select count(*) from registrations where status = 'paid'),
  'total_revenue', (select coalesce(sum(amount), 0) from registrations where status = 'paid')
);
$$;

-- Pendaftaran per hari (N hari terakhir, termasuk hari tanpa pendaftaran)
create or replace function get_registrations_per_day(days int)
returns json
language sql
security definer
as $$
select coalesce(json_agg(json_build_object('date', d::text, 'count', coalesce(c, 0)) order by d), '[]'::json)
from generate_series(current_date - days + 1, current_date, '1 day') d
left join (
  select created_at::date as date, count(*) as c
  from registrations
  where created_at >= current_date - days + 1
  group by created_at::date
) r on d = r.date;
$$;

-- Page views per hari (N hari terakhir)
create or replace function get_page_views_per_day(days int)
returns json
language sql
security definer
as $$
select coalesce(json_agg(json_build_object('date', d::text, 'count', coalesce(c, 0)) order by d), '[]'::json)
from generate_series(current_date - days + 1, current_date, '1 day') d
left join (
  select created_at::date as date, count(*) as c
  from page_views
  where created_at >= current_date - days + 1
  group by created_at::date
) pv on d = pv.date;
$$;

-- Breakdown pendaftar per kategori
create or replace function get_category_breakdown()
returns json
language sql
security definer
as $$
select coalesce(json_agg(json_build_object('category', category, 'total', total, 'paid', paid) order by category), '[]'::json)
from (
  select category, count(*) as total, count(*) filter (where status = 'paid') as paid
  from registrations
  group by category
) t;
$$;

-- Halaman terpopuler (N hari terakhir, top 20)
create or replace function get_top_pages(days int)
returns json
language sql
security definer
as $$
select coalesce(json_agg(json_build_object('path', path, 'views', views) order by views desc), '[]'::json)
from (
  select path, count(*) as views
  from page_views
  where created_at >= current_date - days + 1
  group by path
  order by views desc
  limit 20
) t;
$$;

-- Ringkasan traffic (total visits, unique sessions, N hari terakhir)
create or replace function get_traffic_summary(days int)
returns json
language sql
security definer
as $$
select json_build_object(
  'total_visits', (select count(*) from page_views where created_at >= current_date - days + 1),
  'unique_sessions', (select count(distinct session_id) from page_views where created_at >= current_date - days + 1)
);
$$;
