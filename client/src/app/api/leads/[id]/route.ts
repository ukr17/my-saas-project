import { NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo, Lead } from "@proagency/server";
import { requireAccess } from "@/lib/serverAuth";

const patchSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional().nullable(),
  phone: z.string().min(5).optional().nullable(),
  source: z.string().optional().nullable(),
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "LOST", "WON"]).optional()
});

export async function GET(_: Request, ctxRoute: { params: { id: string } }) {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const lead = await Lead.findOne({ _id: ctxRoute.params.id, workspaceId: ctx.wid }).lean();
  if (!lead) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ lead });
}

export async function PATCH(req: Request, ctxRoute: { params: { id: string } }) {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  await connectMongo();
  const lead = await Lead.findOneAndUpdate(
    { _id: ctxRoute.params.id, workspaceId: ctx.wid },
    { $set: parsed.data },
    { new: true }
  ).lean();
  if (!lead) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ lead });
}

export async function DELETE(_: Request, ctxRoute: { params: { id: string } }) {
  const ctx = await requireAccess("ADMIN");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const res = await Lead.deleteOne({ _id: ctxRoute.params.id, workspaceId: ctx.wid });
  if (res.deletedCount === 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

