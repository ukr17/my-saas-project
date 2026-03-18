import { requirePageAccess } from "@/lib/pageAuth";
import { connectMongo, Client } from "@proagency/server";

export default async function ClientsPage() {
  const claims = await requirePageAccess();
  if (!claims.wid) return <div className="text-sm text-zinc-600">No workspace selected.</div>;

  await connectMongo();
  const clients = await Client.find({ workspaceId: claims.wid }).sort({ createdAt: -1 }).limit(200).lean();

  return (
    <div>
      <div className="text-lg font-semibold">Clients</div>
      <div className="mt-1 text-sm text-zinc-600">Your active customer list.</div>

      <div className="mt-6 overflow-hidden rounded-2xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-600">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c: any) => (
              <tr key={String(c._id)} className="border-t">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3 text-zinc-700">{c.company ?? "—"}</td>
                <td className="px-4 py-3 text-zinc-700">{c.email ?? "—"}</td>
                <td className="px-4 py-3 text-zinc-700">{c.phone ?? "—"}</td>
              </tr>
            ))}
            {clients.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-sm text-zinc-600" colSpan={4}>
                  No clients yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

