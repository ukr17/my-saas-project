import { NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo, Client } from "@proagency/server";
import { requireAccess } from "@/lib/serverAuth";

const createSchema = z.object({
  name: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().min(5).optional(),
  company: z.string().optional(),
  notes: z.string().optional()
});

export async function GET() {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const clients = await Client.find({ workspaceId: ctx.wid })
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();
  return NextResponse.json({ clients });
}

export async function POST(req: Request) {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  await connectMongo();
  const client = await Client.create({ workspaceId: ctx.wid, ...parsed.data });
  return NextResponse.json({ client }, { status: 201 });
}

