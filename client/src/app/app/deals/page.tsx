import { requirePageAccess } from "@/lib/pageAuth";
import { connectMongo, Deal } from "@proagency/server";

export default async function DealsPage() {
  const claims = await requirePageAccess();
  if (!claims.wid) return <div className="text-sm text-zinc-600">No workspace selected.</div>;

  await connectMongo();
  const deals = await Deal.find({ workspaceId: claims.wid }).sort({ createdAt: -1 }).limit(200).lean();

  return (
    <div>
      <div className="text-lg font-semibold">Deals</div>
      <div className="mt-1 text-sm text-zinc-600">Track pipeline value and stages.</div>

      <div className="mt-6 overflow-hidden rounded-2xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-600">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Stage</th>
              <th className="px-4 py-3">Value (INR)</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((d: any) => (
              <tr key={String(d._id)} className="border-t">
                <td className="px-4 py-3 font-medium">{d.title}</td>
                <td className="px-4 py-3 text-zinc-700">{d.stage ?? "NEW"}</td>
                <td className="px-4 py-3 text-zinc-700">{Number(d.valueInr ?? 0).toFixed(0)}</td>
              </tr>
            ))}
            {deals.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-sm text-zinc-600" colSpan={3}>
                  No deals yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

