"use client";

import { useState } from "react";
import { Shield, ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  const [key, setKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/admin-auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key })
    });
    setLoading(false);
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      setError(json?.error ?? "Login failed");
      return;
    }
    window.location.href = "/";
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-zinc-50 via-white to-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.22]" />
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
        <div className="rounded-3xl border bg-white/80 p-6 shadow-sm backdrop-blur">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-900 text-white">
            <Shield className="h-5 w-5" />
          </div>
          <div className="mt-4 text-lg font-semibold">Admin login</div>
          <div className="mt-1 text-sm text-zinc-600">
            Enter the admin key (`ADMIN_API_KEY`) to access system controls.
          </div>
          <form className="mt-6 space-y-3" onSubmit={submit}>
            <input
              className="w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900/10"
              placeholder="ADMIN_API_KEY"
              value={key}
              onChange={(e) => setKey(e.target.value)}
            />
            {error ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            ) : null}
            <button
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"} <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

