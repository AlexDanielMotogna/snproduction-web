-- ============================================================
--  SN Production  initial schema
--  Categories → Subcategories → Media items
--  Run this in the Supabase SQL editor (or via the CLI).
-- ============================================================

-- Extensions ---------------------------------------------------
create extension if not exists "pgcrypto";   -- gen_random_uuid()

-- Enums --------------------------------------------------------
do $$ begin
  create type media_type as enum ('photo', 'video');
exception when duplicate_object then null; end $$;

-- Helper: keep updated_at fresh -------------------------------
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ============================================================
--  categories  (= the services: Events, Fotoshootings, Content)
-- ============================================================
create table if not exists categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  description text,
  cover_url   text,
  position    integer not null default 0,   -- manual ordering
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger categories_updated_at
  before update on categories
  for each row execute function set_updated_at();

-- ============================================================
--  subcategories  (= collections within a service)
-- ============================================================
create table if not exists subcategories (
  id          uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories(id) on delete cascade,
  slug        text not null,
  name        text not null,
  description text,
  cover_url   text,
  position    integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (category_id, slug)   -- slug unique within its category
);

create index if not exists subcategories_category_idx on subcategories(category_id);

create trigger subcategories_updated_at
  before update on subcategories
  for each row execute function set_updated_at();

-- ============================================================
--  media_items  (photos & videos)
-- ============================================================
create table if not exists media_items (
  id             uuid primary key default gen_random_uuid(),
  subcategory_id uuid not null references subcategories(id) on delete cascade,
  type           media_type not null,
  title          text,
  -- Storage references:
  --   photo  → storage_key   (object key in Cloudflare R2)
  --   video  → stream_uid    (Cloudflare Stream video id)
  storage_key    text,
  stream_uid     text,
  thumbnail_url  text,         -- R2 public URL or Stream thumbnail
  width          integer,
  height         integer,
  is_cover       boolean not null default false,
  position       integer not null default 0,
  taken_at       date,         -- when the photo/video was captured
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index if not exists media_subcategory_idx on media_items(subcategory_id);
create index if not exists media_type_idx on media_items(type);

create trigger media_items_updated_at
  before update on media_items
  for each row execute function set_updated_at();

-- ============================================================
--  Row Level Security
--    · Public website: READ-ONLY for everyone (anon).
--    · Admin panel: full write access for authenticated users.
-- ============================================================
alter table categories    enable row level security;
alter table subcategories enable row level security;
alter table media_items   enable row level security;

-- Public read
create policy "public read categories"    on categories    for select using (true);
create policy "public read subcategories" on subcategories for select using (true);
create policy "public read media"         on media_items   for select using (true);

-- Authenticated write (insert / update / delete)
create policy "auth write categories"    on categories    for all to authenticated using (true) with check (true);
create policy "auth write subcategories" on subcategories for all to authenticated using (true) with check (true);
create policy "auth write media"         on media_items   for all to authenticated using (true) with check (true);
