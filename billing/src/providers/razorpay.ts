import Razorpay from "razorpay";
import { getEnv } from "@proagency/config";

let razorpaySingleton: Razorpay | undefined;

export function getRazorpay(): Razorpay {
  const env = getEnv();
  if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
    throw new Error("Razorpay not configured");
  }
  if (!razorpaySingleton) {
    razorpaySingleton = new Razorpay({
      key_id: env.RAZORPAY_KEY_ID,
      key_secret: env.RAZORPAY_KEY_SECRET
    });
  }
  return razorpaySingleton;
}

