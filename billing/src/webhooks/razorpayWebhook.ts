import { createHmac, timingSafeEqual } from "node:crypto";
import { getEnv } from "@proagency/config";
import { connectMongo, Payment, Subscription, Workspace } from "@proagency/server";
import { runAutomationTrigger } from "@proagency/automation";

export type RazorpayWebhookEvent = {
  event: string;
  payload: Record<string, unknown>;
  created_at: number;
  entity: string;
  contains?: string[];
};

export function verifyRazorpayWebhookSignature(input: {
  rawBody: string;
  signature: string | null;
}): void {
  const env = getEnv();
  if (!env.RAZORPAY_WEBHOOK_SECRET) throw new Error("Razorpay webhook not configured");
  if (!input.signature) throw new Error("Missing X-Razorpay-Signature header");

  const expected = createHmac("sha256", env.RAZORPAY_WEBHOOK_SECRET)
    .update(input.rawBody)
    .digest("hex");

  const a = Buffer.from(expected);
  const b = Buffer.from(input.signature);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    throw new Error("Invalid Razorpay signature");
  }
}

export async function processRazorpayEvent(event: RazorpayWebhookEvent): Promise<void> {
  await connectMongo();

  // V1: update plan/subscription on successful charge events where metadata carries workspaceId/planCode
  const payloadAny = event.payload as any;

  const payment = payloadAny?.payment?.entity;
  if (event.event === "payment.captured" && payment) {
    const workspaceId = payment.notes?.workspaceId;
    const planCode = payment.notes?.planCode as
      | "FREE"
      | "STARTER"
      | "PRO"
      | "AGENCY"
      | undefined;
    if (workspaceId && planCode) {
      await Workspace.updateOne({ _id: workspaceId }, { $set: { planCode } });
      await Subscription.updateOne(
        { workspaceId, provider: "RAZORPAY" },
        {
          $set: {
            workspaceId,
            provider: "RAZORPAY",
            status: "ACTIVE",
            planCode
          }
        },
        { upsert: true }
      );
    }

    await Payment.updateOne(
      { provider: "RAZORPAY", providerEventId: `${event.event}:${payment.id}` },
      {
        $set: {
          workspaceId: workspaceId ?? undefined,
          provider: "RAZORPAY",
          providerEventId: `${event.event}:${payment.id}`,
          providerPaymentId: payment.id,
          amount: Number(payment.amount ?? 0),
          currency: String(payment.currency ?? "INR").toLowerCase(),
          status: "SUCCEEDED",
          raw: { event: event.event, created_at: event.created_at }
        }
      },
      { upsert: true }
    );

    if (workspaceId) {
      await runAutomationTrigger({
        triggerType: "payment_success",
        ctx: {
          workspaceId,
          payload: {
            provider: "RAZORPAY",
            amount: Number(payment.amount ?? 0),
            currency: String(payment.currency ?? "INR").toLowerCase(),
            paymentId: payment.id
          }
        }
      });
    }
  }
}

