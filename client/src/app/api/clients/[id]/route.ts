import { NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo, Client } from "@proagency/server";
import { requireAccess } from "@/lib/serverAuth";

const patchSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional().nullable(),
  phone: z.string().min(5).optional().nullable(),
  company: z.string().optional().nullable(),
  notes: z.string().optional().nullable()
});

export async function GET(_: Request, ctxRoute: { params: { id: string } }) {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const client = await Client.findOne({ _id: ctxRoute.params.id, workspaceId: ctx.wid }).lean();
  if (!client) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ client });
}

export async function PATCH(req: Request, ctxRoute: { params: { id: string } }) {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  await connectMongo();
  const client = await Client.findOneAndUpdate(
    { _id: ctxRoute.params.id, workspaceId: ctx.wid },
    { $set: parsed.data },
    { new: true }
  ).lean();
  if (!client) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ client });
}

export async function DELETE(_: Request, ctxRoute: { params: { id: string } }) {
  const ctx = await requireAccess("ADMIN");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const res = await Client.deleteOne({ _id: ctxRoute.params.id, workspaceId: ctx.wid });
  if (res.deletedCount === 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

