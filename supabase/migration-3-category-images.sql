-- Run once in the Supabase SQL Editor.
-- Lets the owner upload a photo for each category from the admin panel.
alter table public.categories add column if not exists image_url text;
