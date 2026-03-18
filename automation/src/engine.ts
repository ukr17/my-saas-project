import { z } from "zod";
import { connectMongo, AutomationExecution, AutomationRule, Activity } from "@proagency/server";
import { actionSchema, conditionSchema, type AutomationAction, type RuleConditions, type TriggerType } from "./types";
import { sendWhatsApp } from "./actions/whatsapp";
import { sendEmail } from "./actions/email";

export type TriggerContext = {
  workspaceId: string;
  actorUserId?: string;
  payload: Record<string, unknown>;
};

export async function runAutomationTrigger(input: {
  triggerType: TriggerType;
  ctx: TriggerContext;
}): Promise<{ ran: number; skipped: number; failed: number }> {
  await connectMongo();

  const rules = await AutomationRule.find({
    workspaceId: input.ctx.workspaceId,
    enabled: true,
    triggerType: input.triggerType
  })
    .sort({ createdAt: 1 })
    .lean();

  let ran = 0;
  let skipped = 0;
  let failed = 0;

  for (const rule of rules) {
    const conditions = conditionSchema.parse(rule.conditions ?? {});
    const actions = z.array(actionSchema).parse(rule.actions ?? []);

    if (!matches(conditions, input.ctx.payload)) {
      skipped += 1;
      await AutomationExecution.create({
        workspaceId: input.ctx.workspaceId,
        ruleId: rule._id,
        triggerType: input.triggerType,
        status: "SKIPPED",
        payload: safePayload(input.ctx.payload)
      });
      continue;
    }

    try {
      for (const action of actions) {
        await executeAction(action);
      }

      ran += 1;
      await AutomationExecution.create({
        workspaceId: input.ctx.workspaceId,
        ruleId: rule._id,
        triggerType: input.triggerType,
        status: "SUCCEEDED",
        payload: safePayload(input.ctx.payload)
      });
      await Activity.create({
        workspaceId: input.ctx.workspaceId,
        entityType: "AUTOMATION",
        action: "automation.executed",
        notes: `Rule executed: ${rule.name}`,
        actorUserId: input.ctx.actorUserId
      });
    } catch (err: any) {
      failed += 1;
      await AutomationExecution.create({
        workspaceId: input.ctx.workspaceId,
        ruleId: rule._id,
        triggerType: input.triggerType,
        status: "FAILED",
        error: String(err?.message ?? err),
        payload: safePayload(input.ctx.payload)
      });
    }
  }

  return { ran, skipped, failed };
}

function matches(conditions: RuleConditions, payload: Record<string, unknown>): boolean {
  if (!conditions.equals) return true;
  for (const [key, expected] of Object.entries(conditions.equals)) {
    const actual = payload[key];
    if (actual !== expected) return false;
  }
  return true;
}

async function executeAction(action: AutomationAction): Promise<void> {
  if (action.type === "send_whatsapp") {
    await sendWhatsApp({ to: action.to, message: action.message });
    return;
  }
  if (action.type === "send_email") {
    await sendEmail({ to: action.to, subject: action.subject, html: action.html });
    return;
  }
}

function safePayload(payload: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(payload)) {
    if (typeof v === "string" || typeof v === "number" || typeof v === "boolean" || v === null) {
      out[k] = v;
    }
  }
  return out;
}

