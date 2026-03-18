import type { PlanCode } from "./plans";
import { PLANS } from "./plans";

export type Feature =
  | "crm"
  | "team"
  | "billing"
  | "automation"
  | "whatsappAutomation"
  | "aiChatbot";

export function can(planCode: PlanCode, feature: Feature): boolean {
  const plan = PLANS[planCode];
  if (!plan) return false;

  switch (feature) {
    case "crm":
    case "billing":
      return true;
    case "team":
      return plan.limits.maxTeamMembers > 1;
    case "automation":
      return plan.limits.automationRules > 0;
    case "whatsappAutomation":
      return plan.limits.whatsappAutomation;
    case "aiChatbot":
      return plan.limits.aiChatbot;
    default:
      return false;
  }
}

