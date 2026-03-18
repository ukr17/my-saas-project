import { NextResponse } from "next/server";
import { processStripeEvent, verifyStripeWebhook } from "@proagency/billing";

export async function POST(req: Request) {
  const rawBody = await req.text();
  const sig = req.headers.get("stripe-signature");

  try {
    const event = await verifyStripeWebhook({ rawBody, stripeSignature: sig });
    await processStripeEvent(event);
    return NextResponse.json({ received: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Webhook error", message: err?.message ?? "unknown" },
      { status: 400 }
    );
  }
}

