import { NextResponse } from "next/server";
import {
  processRazorpayEvent,
  verifyRazorpayWebhookSignature,
  type RazorpayWebhookEvent
} from "@proagency/billing";

export async function POST(req: Request) {
  const rawBody = await req.text();
  const sig = req.headers.get("x-razorpay-signature");

  try {
    verifyRazorpayWebhookSignature({ rawBody, signature: sig });
    const event = JSON.parse(rawBody) as RazorpayWebhookEvent;
    await processRazorpayEvent(event);
    return NextResponse.json({ received: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Webhook error", message: err?.message ?? "unknown" },
      { status: 400 }
    );
  }
}

