import type { SupabaseClient } from "@supabase/supabase-js";

/** WhatsApp number saved in the admin panel; falls back to the env variable. */
export async function getWhatsAppNumber(supabase: SupabaseClient) {
  const { data } = await supabase
    .from("settings")
    .select("value")
    .eq("key", "whatsapp_number")
    .maybeSingle();
  return data?.value || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
}

/** Keeps digits only. A leading 0 is treated as a Sri Lankan number (94). */
export function normalizeWhatsAppNumber(input: string) {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "94" + digits.slice(1);
  return digits;
}

/** Hero photo URL uploaded in the admin Settings page (empty if none). */
export async function getHeroImage(supabase: SupabaseClient) {
  const { data } = await supabase.from("settings").select("value").eq("key", "hero_image").maybeSingle();
  return data?.value || "";
}

/** "Shop the room" dots saved from the admin panel (empty list if none). */
export async function getHotspots(supabase: SupabaseClient) {
  const { data } = await supabase.from("settings").select("value").eq("key", "hero_hotspots").maybeSingle();
  try {
    const arr = JSON.parse(data?.value || "[]");
    return (Array.isArray(arr) ? arr : []).filter(
      (h) => h && typeof h.x === "number" && typeof h.y === "number" && typeof h.product_id === "string" && h.product_id
    ) as import("@/types").Hotspot[];
  } catch {
    return [];
  }
}
