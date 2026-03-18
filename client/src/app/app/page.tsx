import { requirePageAccess } from "@/lib/pageAuth";
import { connectMongo, Lead, Client, Deal, Payment } from "@proagency/server";

export default async function DashboardPage() {
  const claims = await requirePageAccess();
  if (!claims.wid) {
    return (
      <div>
        <div className="text-lg font-semibold">No workspace selected</div>
        <div className="mt-2 text-sm text-zinc-600">
          Create a workspace by registering, then refresh.
        </div>
      </div>
    );
  }

  await connectMongo();
  const [leads, clients, deals, payments] = await Promise.all([
    Lead.countDocuments({ workspaceId: claims.wid }),
    Client.countDocuments({ workspaceId: claims.wid }),
    Deal.countDocuments({ workspaceId: claims.wid }),
    Payment.find({ workspaceId: claims.wid, status: "SUCCEEDED" })
      .sort({ createdAt: -1 })
      .limit(12)
      .lean()
  ]);

  const revenueInr = payments.reduce((sum, p) => sum + (p.amount ?? 0) / 100, 0);

  return (
    <div>
      <div className="text-lg font-semibold">Dashboard</div>
      <div className="mt-1 text-sm text-zinc-600">Quick snapshot of your workspace.</div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Leads" value={String(leads)} />
        <StatCard title="Clients" value={String(clients)} />
        <StatCard title="Deals" value={String(deals)} />
        <StatCard title="Recent revenue (INR)" value={revenueInr.toFixed(0)} />
      </div>

      <div className="mt-8 rounded-2xl border bg-zinc-50 p-5">
        <div className="text-sm font-semibold">Next steps</div>
        <ul className="mt-2 space-y-1 text-sm text-zinc-700">
          <li>• Add a few leads, then create deals from qualified leads.</li>
          <li>• Enable billing to unlock higher limits and automation.</li>
          <li>• Configure WhatsApp + email in environment variables.</li>
        </ul>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white p-5">
      <div className="text-xs font-medium text-zinc-500">{title}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}

