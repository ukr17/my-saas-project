import { getResend } from "./resendClient";

export async function sendEmail(input: {
  from: string;
  to: string;
  subject: string;
  html: string;
}): Promise<{ id: string }> {
  const resend = getResend();
  const res = await resend.emails.send({
    from: input.from,
    to: input.to,
    subject: input.subject,
    html: input.html
  });
  if (res.error) throw new Error(res.error.message);
  return { id: res.data?.id ?? "" };
}

