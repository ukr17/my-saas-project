import { connectMongo, User } from "@proagency/server";

export default async function UsersPage() {
  await connectMongo();
  const users = await User.find({}).sort({ createdAt: -1 }).limit(200).lean();

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold">Users</div>
            <div className="mt-1 text-sm text-zinc-600">Manage user accounts.</div>
          </div>
          <a className="rounded-xl border bg-white px-3 py-2 text-sm hover:bg-zinc-50" href="/">
            ← Back
          </a>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 text-xs text-zinc-600">
              <tr>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u: any) => (
                <tr key={String(u._id)} className="border-t">
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3">{u.name}</td>
                  <td className="px-4 py-3">{u.status}</td>
                  <td className="px-4 py-3">
                    <form
                      action={`/api/admin/users/${String(u._id)}/${u.status === "BANNED" ? "unban" : "ban"}`}
                      method="post"
                    >
                      <button className="rounded-xl border px-3 py-1 text-xs hover:bg-zinc-50">
                        {u.status === "BANNED" ? "Unban" : "Ban"}
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
              {users.length === 0 ? (
                <tr>
                  <td className="px-4 py-8 text-sm text-zinc-600" colSpan={4}>
                    No users found.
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

