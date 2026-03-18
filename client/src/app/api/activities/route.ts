import { NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo, Activity } from "@proagency/server";
import { requireAccess } from "@/lib/serverAuth";

const createSchema = z.object({
  entityType: z.enum(["LEAD", "CLIENT", "DEAL", "BILLING", "AUTOMATION"]),
  entityId: z.string().optional(),
  action: z.string().min(1),
  notes: z.string().optional()
});

export async function GET() {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const activities = await Activity.find({ workspaceId: ctx.wid })
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();

  return NextResponse.json({ activities });
}

export async function POST(req: Request) {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  await connectMongo();
  const activity = await Activity.create({
    workspaceId: ctx.wid,
    entityType: parsed.data.entityType,
    entityId: parsed.data.entityId,
    action: parsed.data.action,
    notes: parsed.data.notes,
    actorUserId: ctx.sub
  });
  return NextResponse.json({ activity }, { status: 201 });
}

