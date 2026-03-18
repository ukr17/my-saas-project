import { getEnv } from "@proagency/config";
import { connectMongo, Payment, Subscription, Workspace } from "@proagency/server";
import { getStripe } from "../providers/stripe";
import type Stripe from "stripe";
import { runAutomationTrigger } from "@proagency/automation";

export async function verifyStripeWebhook(input: {
  rawBody: string;
  stripeSignature: string | null;
}): Promise<Stripe.Event> {
  const env = getEnv();
  if (!env.STRIPE_WEBHOOK_SECRET) throw new Error("Stripe webhook not configured");
  if (!input.stripeSignature) throw new Error("Missing Stripe-Signature header");
  const stripe = getStripe();
  return stripe.webhooks.constructEvent(
    input.rawBody,
    input.stripeSignature,
    env.STRIPE_WEBHOOK_SECRET
  );
}

export async function processStripeEvent(event: Stripe.Event): Promise<void> {
  await connectMongo();

  // Minimal v1: keep internal state in sync from key events
  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const workspaceId = session.metadata?.workspaceId;
      const planCode = session.metadata?.planCode as
        | "FREE"
        | "STARTER"
        | "PRO"
        | "AGENCY"
        | undefined;
      const stripeSubscriptionId =
        typeof session.subscription === "string" ? session.subscription : undefined;

      if (workspaceId && planCode) {
        await Workspace.updateOne({ _id: workspaceId }, { $set: { planCode } });
        if (stripeSubscriptionId) {
          await Subscription.updateOne(
            { workspaceId, provider: "STRIPE" },
            {
              $set: {
                workspaceId,
                provider: "STRIPE",
                status: "ACTIVE",
                planCode,
                providerRefs: { stripeSubscriptionId }
              }
            },
            { upsert: true }
          );
        }
      }
      break;
    }

    case "invoice.paid":
    case "payment_intent.succeeded": {
      const obj = event.data.object as any;
      const workspaceId =
        obj?.metadata?.workspaceId || obj?.lines?.data?.[0]?.metadata?.workspaceId;
      const amount = Number(obj.amount_received ?? obj.amount_paid ?? 0);
      const currency = String(obj.currency ?? "inr");
      if (workspaceId && amount > 0) {
        await Payment.updateOne(
          { provider: "STRIPE", providerEventId: event.id },
          {
            $set: {
              workspaceId,
              provider: "STRIPE",
              providerEventId: event.id,
              providerPaymentId: obj.id,
              amount,
              currency,
              status: "SUCCEEDED",
              raw: sanitizeRaw(event)
            }
          },
          { upsert: true }
        );

        await runAutomationTrigger({
          triggerType: "payment_success",
          ctx: {
            workspaceId,
            payload: { provider: "STRIPE", amount, currency, eventId: event.id }
          }
        });
      }
      break;
    }

    case "customer.subscription.deleted":
    case "customer.subscription.updated": {
      const sub = event.data.object as Stripe.Subscription;
      const workspaceId = sub.metadata?.workspaceId;
      const planCode = sub.metadata?.planCode as
        | "FREE"
        | "STARTER"
        | "PRO"
        | "AGENCY"
        | undefined;
      if (workspaceId) {
        const currentPeriodEndUnix = (sub as any).current_period_end as
          | number
          | undefined;
        await Subscription.updateOne(
          { workspaceId, provider: "STRIPE" },
          {
            $set: {
              workspaceId,
              provider: "STRIPE",
              status:
                sub.status === "active"
                  ? "ACTIVE"
                  : sub.status === "trialing"
                    ? "TRIALING"
                    : sub.status === "past_due"
                      ? "PAST_DUE"
                      : "CANCELED",
              planCode: planCode ?? "FREE",
              currentPeriodEnd: currentPeriodEndUnix
                ? new Date(currentPeriodEndUnix * 1000)
                : undefined,
              cancelAtPeriodEnd: Boolean(sub.cancel_at_period_end),
              providerRefs: { stripeSubscriptionId: sub.id }
            }
          },
          { upsert: true }
        );
      }
      break;
    }

    default:
      break;
  }
}

function sanitizeRaw(event: Stripe.Event) {
  return {
    id: event.id,
    type: event.type,
    created: event.created
  };
}

