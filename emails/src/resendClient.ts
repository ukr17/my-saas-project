import { Resend } from "resend";
import { getEnv } from "@proagency/config";

let resendSingleton: Resend | undefined;

export function getResend(): Resend {
  const env = getEnv();
  if (!env.RESEND_API_KEY) throw new Error("Resend not configured");
  if (!resendSingleton) resendSingleton = new Resend(env.RESEND_API_KEY);
  return resendSingleton;
}

