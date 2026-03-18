import { requirePageAccess } from "@/lib/pageAuth";
import { connectMongo, Lead } from "@proagency/server";
import LeadsClient from "./ui";

export default async function LeadsPage() {
  const claims = await requirePageAccess();
  if (!claims.wid) return <div className="text-sm text-zinc-600">No workspace selected.</div>;

  await connectMongo();
  const leads = await Lead.find({ workspaceId: claims.wid }).sort({ createdAt: -1 }).limit(200).lean();

  return <LeadsClient initialLeads={JSON.parse(JSON.stringify(leads))} />;
}

