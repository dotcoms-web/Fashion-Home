-- Run once in Supabase SQL Editor (after schema.sql).
-- Stores editable store settings (WhatsApp number) so the owner can change them in the admin panel.

create table if not exists settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

alter table settings enable row level security;

create policy "Public can read settings"
  on settings for select
  using (true);

create policy "Authenticated can write settings"
  on settings for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

insert into settings (key, value) values ('whatsapp_number', '')
on conflict (key) do nothing;
