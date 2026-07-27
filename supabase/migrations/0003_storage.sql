-- ============================================
-- HICFEST 2026 — Storage Bucket + RLS Policies
-- Buat bucket site-media (public) + atur akses
-- ============================================

insert into storage.buckets (id, name, public, avif_autodetection)
values ('site-media', 'site-media', true, false)
on conflict (id) do nothing;

-- Publik bisa baca gambar (ditampilkan di landing page)
create policy "Public dapat melihat site-media"
on storage.objects for select
to anon
using (bucket_id = 'site-media');

-- Admin bisa upload
create policy "Admin dapat upload site-media"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'site-media'
  and exists (select 1 from admins where admins.id = auth.uid())
);

-- Admin bisa update
create policy "Admin dapat update site-media"
on storage.objects for update
to authenticated
using (
  bucket_id = 'site-media'
  and exists (select 1 from admins where admins.id = auth.uid())
);

-- Admin bisa hapus
create policy "Admin dapat hapus site-media"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'site-media'
  and exists (select 1 from admins where admins.id = auth.uid())
);
