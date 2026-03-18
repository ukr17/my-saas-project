import { NextResponse } from "next/server";
import { z } from "zod";
import { getEnv } from "@proagency/config";

const bodySchema = z.object({ key: z.string().min(1) });

export async function POST(req: Request) {
  const env = getEnv();
  if (!env.ADMIN_API_KEY) return NextResponse.json({ error: "Admin not configured" }, { status: 503 });

  const body = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  if (parsed.data.key !== env.ADMIN_API_KEY) {
    return NextResponse.json({ error: "Invalid key" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set("pa_admin", env.ADMIN_API_KEY, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
  });
  return res;
}

