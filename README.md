# Fashion Home

Showcase website + admin panel for Fashion Home (furniture). Not an online store: customers browse products and enquire on WhatsApp; the owner shares a product link instead of sending photos one by one.

**Stack:** Next.js 14 (App Router) · Tailwind CSS · Supabase (Postgres, Auth, Storage)

## Setup

1. `npm install`
2. Create a Supabase project, then run `supabase/schema.sql` in the SQL editor.
3. In Supabase → Authentication → Users, add the owner's email + password (disable public sign-ups).
4. Copy `.env.example` to `.env.local` and fill in the values.
5. `npm run dev` → http://localhost:3000

## How it works

- **Public site:** `/` (hero + featured), `/products` (filter by category), `/products/[slug]` (detail + WhatsApp enquiry button).
- **Admin:** `/admin` (login required): add / edit / delete products, upload photos, toggle published / featured.
- **Sharing:** the **Share** button next to each product in the admin opens WhatsApp with the product name, price and link pre-filled. The customer opens the link and sees all photos.

## Next steps

- Category management screen in admin (categories are currently added via the Supabase table editor)
- Drag-to-reorder product photos
- Open Graph tags per product so the link previews nicely in WhatsApp
