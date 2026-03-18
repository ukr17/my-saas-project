import { NextResponse } from "next/server";
import {
  connectMongo,
  exchangeGoogleCode,
  fetchGoogleUserInfo,
  issueSession,
  upsertGoogleUser
} from "@proagency/server";
import { setSessionCookies } from "@/lib/sessionCookies";
import { getEnv } from "@proagency/config";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  if (!code) return NextResponse.redirect(new URL("/login?error=google", url));

  await connectMongo();
  const tokens = await exchangeGoogleCode(code);
  const info = await fetchGoogleUserInfo(tokens.access_token);
  const auth = await upsertGoogleUser({
    sub: info.sub,
    email: info.email,
    emailVerified: info.email_verified,
    name: info.name
  });
  const session = await issueSession(
    { userId: auth.userId, workspaceId: auth.workspaceId, role: auth.role },
    {}
  );

  const env = getEnv();
  const redirectTo = env.APP_URL ? `${env.APP_URL}/app` : "/app";

  const res = NextResponse.redirect(redirectTo);
  setSessionCookies(res, session);
  return res;
}

