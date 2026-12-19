-- Fashion Home: database schema
-- Run this once in the Supabase SQL editor for your project.

create extension if not exists "pgcrypto";

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  price numeric(12,2),
  currency text not null default 'LKR',
  category_id uuid references categories(id) on delete set null,
  images text[] not null default '{}',
  is_published boolean not null default true,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on products(category_id);
create index if not exists products_published_idx on products(is_published);

-- Keep updated_at current
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists products_set_updated_at on products;
create trigger products_set_updated_at
before update on products
for each row execute procedure set_updated_at();

-- Storage bucket for product photos (create via dashboard if this fails on your plan)
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Row Level Security
alter table products enable row level security;
alter table categories enable row level security;

-- Public (anon) can only read published products / all categories
create policy "Public can read published products"
  on products for select
  using (is_published = true);

create policy "Public can read categories"
  on categories for select
  using (true);

-- Authenticated admin users (anyone who logs in via Supabase Auth) can manage everything.
-- For a single-owner store this is fine; invite only the owner's email in Supabase Auth.
create policy "Authenticated can do everything on products"
  on products for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Authenticated can do everything on categories"
  on categories for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Storage policies: public read, authenticated write
create policy "Public read product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "Authenticated upload product images"
  on storage.objects for insert
  with check (bucket_id = 'product-images' and auth.role() = 'authenticated');

create policy "Authenticated delete product images"
  on storage.objects for delete
  using (bucket_id = 'product-images' and auth.role() = 'authenticated');
