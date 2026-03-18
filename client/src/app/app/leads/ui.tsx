"use client";

import { useMemo, useState } from "react";

type Lead = {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  status?: string;
  createdAt?: string;
};

export default function LeadsClient({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const sorted = useMemo(() => leads, [leads]);

  async function addLead(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, email: email || undefined, phone: phone || undefined })
    });
    setLoading(false);
    if (!res.ok) return;
    const json = await res.json();
    setLeads((prev) => [json.lead, ...prev]);
    setName("");
    setEmail("");
    setPhone("");
  }

  return (
    <div>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-lg font-semibold">Leads</div>
          <div className="text-sm text-zinc-600">Capture and qualify inbound leads.</div>
        </div>
        <form onSubmit={addLead} className="mt-4 grid gap-2 sm:mt-0 sm:grid-cols-3">
          <input
            className="rounded-xl border px-3 py-2 text-sm"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="rounded-xl border px-3 py-2 text-sm"
            placeholder="Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="flex gap-2">
            <input
              className="flex-1 rounded-xl border px-3 py-2 text-sm"
              placeholder="Phone (optional)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button
              disabled={loading}
              className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
            >
              {loading ? "..." : "Add"}
            </button>
          </div>
        </form>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-600">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((l) => (
              <tr key={l._id} className="border-t">
                <td className="px-4 py-3 font-medium">{l.name}</td>
                <td className="px-4 py-3 text-zinc-700">{l.email ?? "—"}</td>
                <td className="px-4 py-3 text-zinc-700">{l.phone ?? "—"}</td>
                <td className="px-4 py-3 text-zinc-700">{l.status ?? "NEW"}</td>
              </tr>
            ))}
            {sorted.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-sm text-zinc-600" colSpan={4}>
                  No leads yet. Add your first lead above.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

