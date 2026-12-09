-- ============================================================
-- OurMoments / TimeCapsule — Supabase Database & Storage Setup
-- Aman dijalankan ulang berkali-kali di Supabase SQL Editor
-- ============================================================

-- 1. Tabel Kapsul Pesan Waktu
create table if not exists public.time_capsules (
  id text primary key,
  sender_name text not null,
  title text not null,
  message_content text not null,
  theme_color text default 'accent-primary',
  sticker text default '💌',
  created_at timestamptz not null default now(),
  unlock_at timestamptz not null
);

-- 2. Tabel Foto Kenangan Album
create table if not exists public.photo_memories (
  id text primary key,
  date date not null,
  label text not null,
  location text default 'Ruang Kita',
  caption text not null,
  story text not null,
  image_url text not null,
  created_at timestamptz not null default now()
);

-- 3. Tabel Musik Custom per Tema
create table if not exists public.custom_songs (
  id text primary key,
  title text not null,
  artist text default 'Lagu Pilihanmu',
  audio_url text not null,
  theme_id text default 'all',
  created_at timestamptz not null default now()
);

-- 4. Tabel State & Pengaturan Lintas Perangkat (Tema, Folder, Bulan, Notes)
create table if not exists public.site_state (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- Aktifkan Row Level Security (RLS)
alter table public.time_capsules enable row level security;
alter table public.photo_memories enable row level security;
alter table public.custom_songs enable row level security;
alter table public.site_state enable row level security;

-- Policy akses publik (drop dulu jika sudah ada agar aman dijalankan ulang)
drop policy if exists "Allow public read time_capsules" on public.time_capsules;
drop policy if exists "Allow public insert time_capsules" on public.time_capsules;
drop policy if exists "Allow public delete time_capsules" on public.time_capsules;
create policy "Allow public read time_capsules" on public.time_capsules for select using (true);
create policy "Allow public insert time_capsules" on public.time_capsules for insert with check (true);
create policy "Allow public delete time_capsules" on public.time_capsules for delete using (true);

drop policy if exists "Allow public read photo_memories" on public.photo_memories;
drop policy if exists "Allow public insert photo_memories" on public.photo_memories;
drop policy if exists "Allow public delete photo_memories" on public.photo_memories;
create policy "Allow public read photo_memories" on public.photo_memories for select using (true);
create policy "Allow public insert photo_memories" on public.photo_memories for insert with check (true);
create policy "Allow public delete photo_memories" on public.photo_memories for delete using (true);

drop policy if exists "Allow public read custom_songs" on public.custom_songs;
drop policy if exists "Allow public insert custom_songs" on public.custom_songs;
drop policy if exists "Allow public delete custom_songs" on public.custom_songs;
create policy "Allow public read custom_songs" on public.custom_songs for select using (true);
create policy "Allow public insert custom_songs" on public.custom_songs for insert with check (true);
create policy "Allow public delete custom_songs" on public.custom_songs for delete using (true);

drop policy if exists "Allow public read site_state" on public.site_state;
drop policy if exists "Allow public insert site_state" on public.site_state;
drop policy if exists "Allow public update site_state" on public.site_state;
drop policy if exists "Allow public delete site_state" on public.site_state;
create policy "Allow public read site_state" on public.site_state for select using (true);
create policy "Allow public insert site_state" on public.site_state for insert with check (true);
create policy "Allow public update site_state" on public.site_state for update using (true) with check (true);
create policy "Allow public delete site_state" on public.site_state for delete using (true);

-- 5. Storage Buckets (photos & music)
insert into storage.buckets (id, name, public)
values ('photos', 'photos', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('music', 'music', true)
on conflict (id) do nothing;

drop policy if exists "Public read photos" on storage.objects;
drop policy if exists "Public upload photos" on storage.objects;
drop policy if exists "Public delete photos" on storage.objects;
create policy "Public read photos" on storage.objects for select using (bucket_id = 'photos');
create policy "Public upload photos" on storage.objects for insert with check (bucket_id = 'photos');
create policy "Public delete photos" on storage.objects for delete using (bucket_id = 'photos');

drop policy if exists "Public read music" on storage.objects;
drop policy if exists "Public upload music" on storage.objects;
drop policy if exists "Public delete music" on storage.objects;
create policy "Public read music" on storage.objects for select using (bucket_id = 'music');
create policy "Public upload music" on storage.objects for insert with check (bucket_id = 'music');
create policy "Public delete music" on storage.objects for delete using (bucket_id = 'music');
