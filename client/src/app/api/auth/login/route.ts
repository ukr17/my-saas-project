import { NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo, issueSession, loginWithEmail } from "@proagency/server";
import { setSessionCookies } from "@/lib/sessionCookies";

const bodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  await connectMongo();
  const login = await loginWithEmail(parsed.data);
  const session = await issueSession(
    { userId: login.userId, workspaceId: login.workspaceId, role: login.role },
    {}
  );

  const res = NextResponse.json({ ok: true, userId: login.userId, workspaceId: login.workspaceId });
  setSessionCookies(res, session);
  return res;
}

