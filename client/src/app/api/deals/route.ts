import { NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo, Deal } from "@proagency/server";
import { requireAccess } from "@/lib/serverAuth";

const createSchema = z.object({
  title: z.string().min(1),
  valueInr: z.number().nonnegative().optional(),
  stage: z.enum(["NEW", "PROPOSAL", "NEGOTIATION", "WON", "LOST"]).optional(),
  leadId: z.string().optional(),
  clientId: z.string().optional()
});

export async function GET() {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const deals = await Deal.find({ workspaceId: ctx.wid })
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();
  return NextResponse.json({ deals });
}

export async function POST(req: Request) {
  const ctx = await requireAccess("MEMBER");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  await connectMongo();
  const deal = await Deal.create({ workspaceId: ctx.wid, ...parsed.data });
  return NextResponse.json({ deal }, { status: 201 });
}

