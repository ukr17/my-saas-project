import Stripe from "stripe";
import { getEnv } from "@proagency/config";

let stripeSingleton: Stripe | undefined;

export function getStripe(): Stripe {
  const env = getEnv();
  if (!env.STRIPE_SECRET_KEY) throw new Error("Stripe not configured");
  if (!stripeSingleton) {
    stripeSingleton = new Stripe(env.STRIPE_SECRET_KEY, {
      apiVersion: "2025-08-27.basil"
    });
  }
  return stripeSingleton;
}

