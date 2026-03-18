import { getEnv } from "@proagency/config";
import { sendEmail as resendSendEmail } from "@proagency/emails";

export async function sendEmail(input: { to: string; subject: string; html: string }) {
  const env = getEnv();
  if (!env.RESEND_API_KEY) {
    return { skipped: true, reason: "Resend not configured" } as const;
  }

  const from = "ProAgency <no-reply@proagency.local>";
  const res = await resendSendEmail({
    from,
    to: input.to,
    subject: input.subject,
    html: input.html
  });
  return { skipped: false, id: res.id } as const;
}

