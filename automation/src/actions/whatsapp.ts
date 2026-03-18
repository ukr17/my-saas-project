import { getEnv } from "@proagency/config";
import Twilio from "twilio";

export async function sendWhatsApp(input: { to: string; message: string }) {
  const env = getEnv();
  if (!env.TWILIO_ACCOUNT_SID || !env.TWILIO_AUTH_TOKEN || !env.TWILIO_WHATSAPP_FROM) {
    return { skipped: true, reason: "Twilio WhatsApp not configured" } as const;
  }

  const client = Twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN);
  const msg = await client.messages.create({
    from: env.TWILIO_WHATSAPP_FROM,
    to: input.to,
    body: input.message
  });
  return { skipped: false, sid: msg.sid } as const;
}

