import { NextResponse } from "next/server";
import { connectMongo, User, AuditLog } from "@proagency/server";

export async function POST(req: Request, ctx: { params: { id: string } }) {
  await connectMongo();
  await User.updateOne({ _id: ctx.params.id }, { $set: { status: "ACTIVE" } });
  await AuditLog.create({ action: "admin.user.unban", metadata: { userId: ctx.params.id } });
  return NextResponse.redirect(new URL("/users", req.url));
}

