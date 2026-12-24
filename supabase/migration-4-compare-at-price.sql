-- Adds an optional "was" price so a product can show a crossed-out original
-- price next to the current price (a discount). Run this once in the
-- Supabase SQL Editor, then the admin product form will have the new field.

alter table public.products
  add column if not exists compare_at_price numeric;

comment on column public.products.compare_at_price is
  'Optional original price to show crossed out next to price, when higher than price (a discount). Null = no discount shown.';
