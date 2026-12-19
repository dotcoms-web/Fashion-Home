import { supabaseServer } from "@/lib/supabase/server";
import { getHeroImage, getWhatsAppNumber } from "@/lib/settings";
import SettingsForm from "@/components/admin/SettingsForm";
import HeroImageForm from "@/components/admin/HeroImageForm";

export default async function SettingsPage() {
  const supabase = supabaseServer();
  const [number, hero] = await Promise.all([getWhatsAppNumber(supabase), getHeroImage(supabase)]);
  return (
    <div>
      <h1 className="mb-8 text-3xl tracking-tightest">Settings</h1>
      <div className="space-y-12">
        <SettingsForm initialNumber={number} />
        <HeroImageForm initialUrl={hero} />
      </div>
    </div>
  );
}
