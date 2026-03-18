import { requirePageAccess } from "@/lib/pageAuth";
import { LayoutDashboard, Users, Briefcase, CreditCard, Activity, LogOut } from "lucide-react";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const claims = await requirePageAccess();

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-6 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-3xl border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <a href="/" className="text-sm font-semibold tracking-tight">
              ProAgency
            </a>
            <span className="rounded-full border bg-zinc-50 px-2 py-1 text-[10px] font-semibold text-zinc-700">
              {claims.role ?? "MEMBER"}
            </span>
          </div>
          <div className="mt-1 text-xs text-zinc-500">Workspace: {claims.wid ?? "—"}</div>

          <nav className="mt-6 space-y-1 text-sm">
            <NavItem href="/app" icon={<LayoutDashboard className="h-4 w-4" />} label="Dashboard" />
            <NavItem href="/app/leads" icon={<Users className="h-4 w-4" />} label="Leads" />
            <NavItem href="/app/clients" icon={<Briefcase className="h-4 w-4" />} label="Clients" />
            <NavItem href="/app/deals" icon={<Briefcase className="h-4 w-4" />} label="Deals" />
            <NavItem href="/app/activity" icon={<Activity className="h-4 w-4" />} label="Activity" />
            <NavItem href="/app/billing" icon={<CreditCard className="h-4 w-4" />} label="Billing" />
          </nav>

          <form className="mt-6" action="/api/auth/logout" method="post">
            <button className="flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-zinc-50">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </form>
        </aside>
        <main className="rounded-3xl border bg-white p-6 shadow-sm">{children}</main>
      </div>
    </div>
  );
}

function NavItem({
  href,
  icon,
  label
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      className="flex items-center gap-2 rounded-xl px-3 py-2 text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
    >
      {icon}
      <span>{label}</span>
    </a>
  );
}

