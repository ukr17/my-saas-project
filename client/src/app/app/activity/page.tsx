import { requirePageAccess } from "@/lib/pageAuth";
import { Activity, connectMongo } from "@proagency/server";

export default async function ActivityPage() {
  const claims = await requirePageAccess();
  if (!claims.wid) return <div className="text-sm text-zinc-600">No workspace selected.</div>;

  await connectMongo();
  const items = await Activity.find({ workspaceId: claims.wid })
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();

  return (
    <div>
      <div className="text-lg font-semibold">Activity</div>
      <div className="mt-1 text-sm text-zinc-600">A timeline of changes across your workspace.</div>

      <div className="mt-6 space-y-3">
        {items.map((a: any) => (
          <div key={String(a._id)} className="rounded-2xl border bg-white p-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span className="rounded-full bg-zinc-100 px-2 py-1">{a.entityType}</span>
              <span className="rounded-full bg-zinc-100 px-2 py-1">{a.action}</span>
              <span>{new Date(a.createdAt).toLocaleString()}</span>
            </div>
            <div className="mt-2 text-sm text-zinc-800">{a.notes ?? "—"}</div>
          </div>
        ))}
        {items.length === 0 ? (
          <div className="rounded-2xl border bg-zinc-50 p-6 text-sm text-zinc-600">
            No activity yet.
          </div>
        ) : null}
      </div>
    </div>
  );
}

