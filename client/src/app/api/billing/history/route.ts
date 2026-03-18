import { NextResponse } from "next/server";
import { connectMongo, Payment } from "@proagency/server";
import { requireAccess } from "@/lib/serverAuth";

export async function GET() {
  const ctx = await requireAccess("ADMIN");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  await connectMongo();
  const payments = await Payment.find({ workspaceId: ctx.wid })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  return NextResponse.json({ payments });
}

