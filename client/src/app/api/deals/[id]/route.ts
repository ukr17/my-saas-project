import { NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo, Deal } from "@proagency/server";
import { requireAccess } from "@/lib/serverAuth";

const patchSchema = z.object({
  title: z.string().min(1).optional(),
  valueInr: z.number().nonnegative().optional().nullable(),
  stage: z.enum(["NEW", "PROPOSAL", "NEGOTIATION", "WON", "LOST"]).optional(),
  leadId: z.string().optional().nullable(),
  clientId: z.string().optional().nullable()
});

export async function GET(_: Request, ctxRoute: { params: { id: string } }) {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const deal = await Deal.findOne({ _id: ctxRoute.params.id, workspaceId: ctx.wid }).lean();
  if (!deal) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ deal });
}

export async function PATCH(req: Request, ctxRoute: { params: { id: string } }) {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  await connectMongo();
  const deal = await Deal.findOneAndUpdate(
    { _id: ctxRoute.params.id, workspaceId: ctx.wid },
    { $set: parsed.data },
    { new: true }
  ).lean();
  if (!deal) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ deal });
}

export async function DELETE(_: Request, ctxRoute: { params: { id: string } }) {
  const ctx = await requireAccess("ADMIN");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const res = await Deal.deleteOne({ _id: ctxRoute.params.id, workspaceId: ctx.wid });
  if (res.deletedCount === 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

