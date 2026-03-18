import { NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo, AutomationRule } from "@proagency/server";
import { requireAccess } from "@/lib/serverAuth";
import { ruleSchema } from "@proagency/automation";

export async function GET() {
  const ctx = await requireAccess("ADMIN");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const rules = await AutomationRule.find({ workspaceId: ctx.wid })
    .sort({ createdAt: -1 })
    .lean();
  return NextResponse.json({ rules });
}

const createSchema = ruleSchema;

export async function POST(req: Request) {
  const ctx = await requireAccess("ADMIN");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  await connectMongo();
  const rule = await AutomationRule.create({ workspaceId: ctx.wid, ...parsed.data });
  return NextResponse.json({ rule }, { status: 201 });
}

