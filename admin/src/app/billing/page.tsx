import { connectMongo, Subscription, Payment } from "@proagency/server";

export default async function BillingAdminPage() {
  await connectMongo();
  const [subs, payments] = await Promise.all([
    Subscription.find({}).sort({ createdAt: -1 }).limit(200).lean(),
    Payment.find({}).sort({ createdAt: -1 }).limit(200).lean()
  ]);

  const revenueInr = payments
    .filter((p: any) => p.status === "SUCCEEDED")
    .reduce((sum, p: any) => sum + (p.amount ?? 0) / 100, 0);

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold">Billing</div>
            <div className="mt-1 text-sm text-zinc-600">Subscriptions and payments.</div>
          </div>
          <a className="rounded-xl border bg-white px-3 py-2 text-sm hover:bg-zinc-50" href="/">
            ← Back
          </a>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat title="Subscriptions" value={String(subs.length)} />
          <Stat title="Payments (recent)" value={String(payments.length)} />
          <Stat title="Revenue (recent INRs)" value={revenueInr.toFixed(0)} />
          <Stat title="Providers" value="Stripe + Razorpay" />
        </div>

        <div className="mt-8 rounded-2xl border bg-white">
          <div className="border-b px-4 py-3 text-sm font-semibold">Subscriptions</div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-xs text-zinc-600">
                <tr>
                  <th className="px-4 py-3">Workspace</th>
                  <th className="px-4 py-3">Provider</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {subs.map((s: any) => (
                  <tr key={String(s._id)} className="border-t">
                    <td className="px-4 py-3">{String(s.workspaceId)}</td>
                    <td className="px-4 py-3">{s.provider}</td>
                    <td className="px-4 py-3">{s.planCode}</td>
                    <td className="px-4 py-3">{s.status}</td>
                  </tr>
                ))}
                {subs.length === 0 ? (
                  <tr>
                    <td className="px-4 py-8 text-sm text-zinc-600" colSpan={4}>
                      No subscriptions yet.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border bg-white">
          <div className="border-b px-4 py-3 text-sm font-semibold">Payments</div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-xs text-zinc-600">
                <tr>
                  <th className="px-4 py-3">Workspace</th>
                  <th className="px-4 py-3">Provider</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Currency</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p: any) => (
                  <tr key={String(p._id)} className="border-t">
                    <td className="px-4 py-3">{String(p.workspaceId ?? "—")}</td>
                    <td className="px-4 py-3">{p.provider}</td>
                    <td className="px-4 py-3">{((p.amount ?? 0) / 100).toFixed(0)}</td>
                    <td className="px-4 py-3">{p.currency}</td>
                    <td className="px-4 py-3">{p.status}</td>
                  </tr>
                ))}
                {payments.length === 0 ? (
                  <tr>
                    <td className="px-4 py-8 text-sm text-zinc-600" colSpan={5}>
                      No payments yet.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white p-5">
      <div className="text-xs font-medium text-zinc-500">{title}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}

