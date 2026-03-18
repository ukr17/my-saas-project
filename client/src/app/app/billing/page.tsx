"use client";

import { useState } from "react";

export default function BillingPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function startStripe(planCode: "STARTER" | "PRO" | "AGENCY") {
    setLoading(planCode);
    setError(null);
    const res = await fetch("/api/billing/checkout/stripe", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ planCode })
    });
    setLoading(null);
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      setError(json?.error ?? "Failed to start checkout");
      return;
    }
    const json = (await res.json()) as { url: string };
    if (json.url) window.location.href = json.url;
  }

  return (
    <div>
      <div className="text-lg font-semibold">Billing</div>
      <div className="mt-1 text-sm text-zinc-600">
        Upgrade your plan to unlock higher limits and automation.
      </div>

      {error ? (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {[
          ["STARTER", "Starter", "₹499/month"],
          ["PRO", "Pro", "₹1499/month"],
          ["AGENCY", "Agency", "₹4999/month"]
        ].map(([code, name, price]) => (
          <div key={code} className="rounded-2xl border p-5">
            <div className="text-sm font-semibold">{name}</div>
            <div className="mt-2 text-2xl font-semibold">{price}</div>
            <div className="mt-4">
              <button
                disabled={loading === code}
                className="w-full rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
                onClick={() => startStripe(code as any)}
              >
                {loading === code ? "Starting..." : "Pay with Stripe"}
              </button>
            </div>
            <div className="mt-2 text-xs text-zinc-500">
              Razorpay checkout is available via `/api/billing/checkout/razorpay` (requires Razorpay plan IDs).
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

