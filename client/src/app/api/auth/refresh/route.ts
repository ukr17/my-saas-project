import { NextResponse } from "next/server";
import { cookies, headers } from "next/headers";
import { REFRESH_COOKIE, refreshSession } from "@proagency/server";
import { setSessionCookies } from "@/lib/sessionCookies";

export async function POST() {
  const token = cookies().get(REFRESH_COOKIE)?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const h = headers();
  const session = await refreshSession({
    refreshToken: token,
    device: { ip: h.get("x-forwarded-for") ?? undefined, userAgent: h.get("user-agent") ?? undefined }
  });

  const res = NextResponse.json({ ok: true });
  setSessionCookies(res, session);
  return res;
}

