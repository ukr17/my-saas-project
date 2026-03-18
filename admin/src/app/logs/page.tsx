import { connectMongo, AuditLog } from "@proagency/server";

export default async function LogsPage() {
  await connectMongo();
  const logs = await AuditLog.find({}).sort({ createdAt: -1 }).limit(300).lean();

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold">Audit Logs</div>
            <div className="mt-1 text-sm text-zinc-600">Security and admin events.</div>
          </div>
          <a className="rounded-xl border bg-white px-3 py-2 text-sm hover:bg-zinc-50" href="/">
            ← Back
          </a>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 text-xs text-zinc-600">
              <tr>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">Workspace</th>
                <th className="px-4 py-3">Actor</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l: any) => (
                <tr key={String(l._id)} className="border-t">
                  <td className="px-4 py-3 text-zinc-700">
                    {new Date(l.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-medium">{l.action}</td>
                  <td className="px-4 py-3">{l.workspaceId ? String(l.workspaceId) : "—"}</td>
                  <td className="px-4 py-3">{l.actorUserId ? String(l.actorUserId) : "—"}</td>
                </tr>
              ))}
              {logs.length === 0 ? (
                <tr>
                  <td className="px-4 py-8 text-sm text-zinc-600" colSpan={4}>
                    No logs yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

