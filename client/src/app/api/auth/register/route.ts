import { NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo, issueSession, registerWithEmail } from "@proagency/server";
import { setSessionCookies } from "@/lib/sessionCookies";

const bodySchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  password: z.string().min(8)
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  await connectMongo();
  const reg = await registerWithEmail(parsed.data);
  const session = await issueSession(
    { userId: reg.userId, workspaceId: reg.workspaceId, role: reg.role },
    {}
  );

  const res = NextResponse.json({ ok: true, userId: reg.userId, workspaceId: reg.workspaceId });
  setSessionCookies(res, session);
  return res;
}

