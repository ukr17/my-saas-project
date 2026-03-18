import { NextResponse } from "next/server";
import { z } from "zod";
import { Activity, connectMongo, Lead } from "@proagency/server";
import { requireAccess } from "@/lib/serverAuth";
import { runAutomationTrigger } from "@proagency/automation";

const createSchema = z.object({
  name: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().min(5).optional(),
  source: z.string().optional()
});

export async function GET() {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const leads = await Lead.find({ workspaceId: ctx.wid })
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();
  return NextResponse.json({ leads });
}

export async function POST(req: Request) {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  await connectMongo();
  const lead = await Lead.create({ workspaceId: ctx.wid, ...parsed.data });
  await Activity.create({
    workspaceId: ctx.wid,
    entityType: "LEAD",
    entityId: lead._id,
    action: "lead.created",
    notes: `Lead created: ${lead.name}`,
    actorUserId: ctx.sub
  });
  await runAutomationTrigger({
    triggerType: "lead_added",
    ctx: {
      workspaceId: ctx.wid,
      actorUserId: ctx.sub,
      payload: { leadId: String(lead._id), leadName: lead.name, leadEmail: lead.email ?? "" }
    }
  });
  return NextResponse.json({ lead }, { status: 201 });
}

