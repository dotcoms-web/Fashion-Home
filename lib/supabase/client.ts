"use client";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

// Uses cookies (so middleware and server components can see the session)
// and reuses one client instead of creating a new one on every render.
export const supabaseBrowser = () => createClientComponentClient();
