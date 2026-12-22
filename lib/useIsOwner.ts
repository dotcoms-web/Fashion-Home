"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

/** True when the visitor is signed in to the admin (the store owner browsing the live site). */
export function useIsOwner() {
  const [owner, setOwner] = useState(false);
  useEffect(() => {
    let on = true;
    supabaseBrowser().auth.getSession().then(({ data }) => { if (on) setOwner(!!data.session); }).catch(() => {});
    return () => { on = false; };
  }, []);
  return owner;
}
