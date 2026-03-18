import { NextResponse } from "next/server";
import { getEnv } from "@proagency/config";

export async function POST() {
  const env = getEnv();
  const res = NextResponse.json({ ok: true });
  res.cookies.set("pa_admin", "", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0
  });
  return res;
}

