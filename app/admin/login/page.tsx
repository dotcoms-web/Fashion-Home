"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const supabase = supabaseBrowser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-hairline p-8 dark:border-hairline-dark"
      >
        <h1 className="text-xl font-semibold tracking-tightest">
          Fashion Home Admin
        </h1>
        <p className="mt-1 text-[13px] text-content-secondary">
          Sign in to manage the collection.
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="text-[13px] text-content-secondary">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-hairline bg-transparent px-3 py-2.5 text-[14px] outline-none focus:border-accent dark:border-hairline-dark"
            />
          </div>
          <div>
            <label className="text-[13px] text-content-secondary">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-hairline bg-transparent px-3 py-2.5 text-[14px] outline-none focus:border-accent dark:border-hairline-dark"
            />
          </div>
        </div>

        {error && (
          <p className="mt-4 text-[13px] text-red-500">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-full bg-content py-3 text-[14px] font-medium text-content-inverse transition hover:opacity-85 disabled:opacity-50 dark:bg-content-inverse dark:text-content"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
