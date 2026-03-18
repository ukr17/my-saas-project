import { NextResponse } from "next/server";
import { z } from "zod";
import { getEnv } from "@proagency/config";
import { getStripe, PLANS, type PlanCode } from "@proagency/billing";
import { requireAccess } from "@/lib/serverAuth";

const bodySchema = z.object({
  planCode: z.enum(["STARTER", "PRO", "AGENCY"])
});

export async function POST(req: Request) {
  const ctx = await requireAccess("ADMIN");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const json = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const env = getEnv();
  const plan = PLANS[parsed.data.planCode as PlanCode];
  const stripe = getStripe();

  const appUrl = env.APP_URL ?? "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    success_url: `${appUrl}/app/billing?success=1`,
    cancel_url: `${appUrl}/app/billing?canceled=1`,
    customer_email: undefined,
    metadata: {
      workspaceId: ctx.wid,
      planCode: plan.code
    },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "inr",
          product_data: {
            name: `ProAgency ${plan.name}`
          },
          unit_amount: Math.round(plan.monthlyPriceInr * 100),
          recurring: { interval: "month" }
        }
      }
    ],
    subscription_data: {
      metadata: {
        workspaceId: ctx.wid,
        planCode: plan.code
      },
      trial_period_days: plan.trialDays || undefined
    }
  });

  return NextResponse.json({ url: session.url });
}

