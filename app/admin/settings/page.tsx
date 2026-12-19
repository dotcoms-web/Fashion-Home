import { supabaseServer } from "@/lib/supabase/server";
import { getWhatsAppNumber } from "@/lib/settings";
import SettingsForm from "@/components/admin/SettingsForm";

export default async function SettingsPage() {
  const supabase = supabaseServer();
  const number = await getWhatsAppNumber(supabase);
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold tracking-tightest">Settings</h1>
      <SettingsForm initialNumber={number} />
    </div>
  );
}
