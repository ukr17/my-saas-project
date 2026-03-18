import { connectMongo, User, Subscription, Payment, AuditLog } from "@proagency/server";

export default async function Home() {
  await connectMongo();
  const [users, subs, payments, logs] = await Promise.all([
    User.countDocuments({}),
    Subscription.countDocuments({}),
    Payment.find({ status: "SUCCEEDED" }).sort({ createdAt: -1 }).limit(50).lean(),
    AuditLog.find({}).sort({ createdAt: -1 }).limit(50).lean()
  ]);

  const revenueInr = payments.reduce((sum, p: any) => sum + (p.amount ?? 0) / 100, 0);

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-lg font-semibold">ProAgency Admin</div>
            <div className="mt-1 text-sm text-zinc-600">System overview.</div>
          </div>
          <form action="/api/admin-auth/logout" method="post">
            <button className="rounded-xl border bg-white px-4 py-2 text-sm hover:bg-zinc-50">
              Sign out
            </button>
          </form>
        </div>

        <nav className="mt-6 flex flex-wrap gap-2 text-sm">
          {[
            ["/users", "Users"],
            ["/billing", "Billing"],
            ["/logs", "Audit Logs"]
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-xl border bg-white px-3 py-2 hover:bg-zinc-50">
              {label}
            </a>
          ))}
        </nav>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat title="Users" value={String(users)} />
          <Stat title="Subscriptions" value={String(subs)} />
          <Stat title="Recent revenue (INR)" value={revenueInr.toFixed(0)} />
          <Stat title="Recent audit logs" value={String(logs.length)} />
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
