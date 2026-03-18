import { NextResponse } from "next/server";
import { z } from "zod";
import { getEnv } from "@proagency/config";
import { getRazorpay } from "@proagency/billing";
import { requireAccess } from "@/lib/serverAuth";

const bodySchema = z.object({
  planCode: z.enum(["STARTER", "PRO", "AGENCY"])
});

function getRazorpayPlanId(planCode: "STARTER" | "PRO" | "AGENCY"): string {
  const env = getEnv();
  const map: Record<typeof planCode, string | undefined> = {
    STARTER: env.RAZORPAY_PLAN_ID_STARTER,
    PRO: env.RAZORPAY_PLAN_ID_PRO,
    AGENCY: env.RAZORPAY_PLAN_ID_AGENCY
  };
  const id = map[planCode];
  if (!id) throw new Error(`Missing Razorpay plan id for ${planCode}`);
  return id;
}

export async function POST(req: Request) {
  const ctx = await requireAccess("ADMIN");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const json = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  const env = getEnv();
  const razorpay = getRazorpay();

  const sub = await razorpay.subscriptions.create({
    plan_id: getRazorpayPlanId(parsed.data.planCode),
    total_count: 1200,
    customer_notify: 1,
    notes: {
      workspaceId: ctx.wid,
      planCode: parsed.data.planCode,
      appUrl: env.APP_URL ?? ""
    }
  });

  return NextResponse.json({
    subscriptionId: sub.id,
    shortUrl: (sub as any).short_url ?? null
  });
}

