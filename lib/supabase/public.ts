import { createClient } from "@supabase/supabase-js";

/**
 * Cookie-free client for public pages. Because it never touches cookies, pages that
 * use it can be pre-built and served from the CDN (instant). Results are cached for
 * 60s and purged immediately when the admin saves (see /api/revalidate).
 */
export const supabasePublic = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (url, init) => fetch(url, { ...init, next: { revalidate: 60, tags: ["site"] } }) },
  });
