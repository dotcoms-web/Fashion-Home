import { supabaseServer } from "@/lib/supabase/server";
import { getHeroImage, getHotspots } from "@/lib/settings";
import HotspotEditor from "@/components/admin/HotspotEditor";

export default async function HotspotsPage() {
  const supabase = supabaseServer();
  const [image, spots, { data: products }] = await Promise.all([
    getHeroImage(supabase),
    getHotspots(supabase),
    supabase.from("products").select("id,name").eq("is_published", true).order("name"),
  ]);
  return (
    <div>
      <h1 className="mb-2 text-3xl tracking-tightest">Shop the room</h1>
      <p className="mb-8 max-w-xl text-[15px] text-content-secondary">
        Put tappable dots on your homepage photo. When a visitor taps a dot, they see that product and can enquire on WhatsApp straight away.
      </p>
      <HotspotEditor image={image} products={(products ?? []) as { id: string; name: string }[]} initial={spots} />
    </div>
  );
}
