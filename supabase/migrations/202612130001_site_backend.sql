-- AKSSTAGGA content backend: run in the Supabase SQL editor or with `supabase db push`.
create extension if not exists pgcrypto;

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text not null,
  descriptor text not null default '',
  intro text not null default '',
  image_path text,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text not null,
  note text not null default '',
  category text not null default '',
  image_path text,
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.pieces (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text not null,
  collection_slug text references public.collections(slug) on update cascade on delete set null,
  category_slug text references public.categories(slug) on update cascade on delete set null,
  kind text not null default '',
  reference_code text not null unique,
  image_path text,
  gallery_paths text[] not null default '{}',
  description text not null default '',
  details jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null,
  category text not null default 'HOUSE JOURNAL',
  summary text not null default '',
  content jsonb not null default '[]'::jsonb,
  image_path text,
  published_at timestamptz,
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.homepage_sections (
  id uuid primary key default gen_random_uuid(),
  section_key text not null unique,
  title text not null,
  content jsonb not null default '{}'::jsonb,
  image_path text,
  sort_order integer not null default 0,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  setting_key text primary key,
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.spotlight_looks (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  person_name text not null,
  title text not null default '',
  caption text not null default '',
  image_path text,
  source_url text not null default '',
  permission_confirmed boolean not null default false,
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  occasion text not null default '',
  message text not null check (char_length(message) between 5 and 5000),
  piece_slugs text[] not null default '{}',
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists pieces_category_published_order_idx on public.pieces(category_slug, published, sort_order);
create index if not exists pieces_collection_published_order_idx on public.pieces(collection_slug, published, sort_order);
create index if not exists journal_published_order_idx on public.journal_entries(published, sort_order, published_at desc);
create index if not exists spotlight_published_order_idx on public.spotlight_looks(published, permission_confirmed, sort_order);
create index if not exists inquiries_created_at_idx on public.inquiries(created_at desc);

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare table_name text;
begin
  foreach table_name in array array['categories','collections','pieces','journal_entries','homepage_sections','site_settings','spotlight_looks'] loop
    execute format('drop trigger if exists set_updated_at on public.%I', table_name);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', table_name);
  end loop;
end;
$$;

alter table public.categories enable row level security;
alter table public.collections enable row level security;
alter table public.pieces enable row level security;
alter table public.journal_entries enable row level security;
alter table public.homepage_sections enable row level security;
alter table public.site_settings enable row level security;
alter table public.spotlight_looks enable row level security;
alter table public.inquiries enable row level security;

grant execute on function public.is_site_admin() to authenticated;
grant select on public.categories, public.collections, public.pieces, public.journal_entries, public.homepage_sections, public.site_settings, public.spotlight_looks to anon, authenticated;
grant insert, update, delete on public.categories, public.collections, public.pieces, public.journal_entries, public.homepage_sections, public.site_settings, public.spotlight_looks to authenticated;
grant insert on public.inquiries to anon, authenticated;
grant select, update on public.inquiries to authenticated;

drop policy if exists "Published categories are readable" on public.categories;
create policy "Published categories are readable" on public.categories for select to anon, authenticated using (published or public.is_site_admin());
drop policy if exists "Admins manage categories" on public.categories;
create policy "Admins manage categories" on public.categories for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Published collections are readable" on public.collections;
create policy "Published collections are readable" on public.collections for select to anon, authenticated using (published or public.is_site_admin());
drop policy if exists "Admins manage collections" on public.collections;
create policy "Admins manage collections" on public.collections for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Published pieces are readable" on public.pieces;
create policy "Published pieces are readable" on public.pieces for select to anon, authenticated using (published or public.is_site_admin());
drop policy if exists "Admins manage pieces" on public.pieces;
create policy "Admins manage pieces" on public.pieces for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Published journal is readable" on public.journal_entries;
create policy "Published journal is readable" on public.journal_entries for select to anon, authenticated using (published or public.is_site_admin());
drop policy if exists "Admins manage journal" on public.journal_entries;
create policy "Admins manage journal" on public.journal_entries for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Published homepage sections are readable" on public.homepage_sections;
create policy "Published homepage sections are readable" on public.homepage_sections for select to anon, authenticated using (published or public.is_site_admin());
drop policy if exists "Admins manage homepage sections" on public.homepage_sections;
create policy "Admins manage homepage sections" on public.homepage_sections for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Public settings are readable" on public.site_settings;
create policy "Public settings are readable" on public.site_settings for select to anon, authenticated using (is_public or public.is_site_admin());
drop policy if exists "Admins manage settings" on public.site_settings;
create policy "Admins manage settings" on public.site_settings for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Approved spotlight looks are readable" on public.spotlight_looks;
create policy "Approved spotlight looks are readable" on public.spotlight_looks for select to anon, authenticated using ((published and permission_confirmed) or public.is_site_admin());
drop policy if exists "Admins manage spotlight looks" on public.spotlight_looks;
create policy "Admins manage spotlight looks" on public.spotlight_looks for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

drop policy if exists "Visitors can submit inquiries" on public.inquiries;
create policy "Visitors can submit inquiries" on public.inquiries for insert to anon, authenticated with check (
  char_length(name) between 2 and 120 and
  char_length(email) between 3 and 254 and
  char_length(message) between 5 and 5000 and
  status = 'new'
);
drop policy if exists "Admins can read inquiries" on public.inquiries;
create policy "Admins can read inquiries" on public.inquiries for select to authenticated using (public.is_site_admin());
drop policy if exists "Admins can update inquiries" on public.inquiries;
create policy "Admins can update inquiries" on public.inquiries for update to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('private-site-media', 'private-site-media', false, 12582912, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admins read private site media" on storage.objects;
create policy "Admins read private site media" on storage.objects for select to authenticated using (bucket_id = 'private-site-media' and public.is_site_admin());
drop policy if exists "Admins upload private site media" on storage.objects;
create policy "Admins upload private site media" on storage.objects for insert to authenticated with check (bucket_id = 'private-site-media' and public.is_site_admin());
drop policy if exists "Admins update private site media" on storage.objects;
create policy "Admins update private site media" on storage.objects for update to authenticated using (bucket_id = 'private-site-media' and public.is_site_admin()) with check (bucket_id = 'private-site-media' and public.is_site_admin());
drop policy if exists "Admins delete private site media" on storage.objects;
create policy "Admins delete private site media" on storage.objects for delete to authenticated using (bucket_id = 'private-site-media' and public.is_site_admin());
