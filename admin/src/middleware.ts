import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getEnv } from "@proagency/config";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/_next") || pathname.startsWith("/favicon")) return NextResponse.next();
  if (pathname === "/login" || pathname.startsWith("/api/admin-auth")) return NextResponse.next();

  const env = getEnv();
  const required = env.ADMIN_API_KEY;
  if (!required) {
    // If not configured, keep admin app closed.
    return NextResponse.json({ error: "Admin not configured" }, { status: 503 });
  }

  const cookie = req.cookies.get("pa_admin")?.value;
  if (cookie !== required) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"]
};

