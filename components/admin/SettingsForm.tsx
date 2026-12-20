"use client";

import { revalidateSite } from "@/lib/revalidate";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { normalizeWhatsAppNumber } from "@/lib/settings";

export default function SettingsForm({ initialNumber }: { initialNumber: string }) {
  const router = useRouter();
  const supabase = supabaseBrowser();
  const [number, setNumber] = useState(initialNumber);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const normalized = normalizeWhatsAppNumber(number);
    if (normalized.length < 8 || normalized.length > 15) {
      return setMessage({ ok: false, text: "Enter a valid number, including the country code." });
    }
    setSaving(true);
    setMessage(null);
    const { error } = await supabase
      .from("settings")
      .upsert({ key: "whatsapp_number", value: normalized, updated_at: new Date().toISOString() });
    setSaving(false);
    if (error) return setMessage({ ok: false, text: error.message });
    await revalidateSite();
    setNumber(normalized);
    setMessage({ ok: true, text: "Saved. All product links now use this number." });
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="max-w-md space-y-4">
      <div>
        <label htmlFor="wa" className="mb-1.5 block text-[13px] text-content-secondary">WhatsApp number</label>
        <input
          id="wa" inputMode="tel"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="94771234567…" name="whatsapp" autoComplete="off" spellCheck={false}
          className="input"
        />
        <p className="mt-2 text-[12px] leading-relaxed text-content-secondary">
          Include the country code, e.g. 94771234567. A number starting with 0 (077…) is converted to 94 automatically.
        </p>
      </div>
      {message && <p className={`text-[13px] ${message.ok ? "text-green-600" : "text-red-500"}`}>{message.text}</p>}
      <button disabled={saving} className="btn-primary sm:w-auto">{saving ? "Saving…" : "Save"}</button>
      {initialNumber && (
        <a href={`https://wa.me/${initialNumber}`} target="_blank" rel="noopener noreferrer" className="block text-[13px] text-content-secondary underline">
          Test this number on WhatsApp ↗
        </a>
      )}
    </form>
  );
}
