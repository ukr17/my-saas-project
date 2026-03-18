import { z } from "zod";

export const triggerTypeSchema = z.enum(["lead_added", "payment_success"]);
export type TriggerType = z.infer<typeof triggerTypeSchema>;

export const conditionSchema = z
  .object({
    equals: z
      .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
      .optional()
  })
  .default({});
export type RuleConditions = z.infer<typeof conditionSchema>;

export const actionSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("send_whatsapp"),
    to: z.string().min(1),
    message: z.string().min(1)
  }),
  z.object({
    type: z.literal("send_email"),
    to: z.string().email(),
    subject: z.string().min(1),
    html: z.string().min(1)
  })
]);
export type AutomationAction = z.infer<typeof actionSchema>;

export const ruleSchema = z.object({
  name: z.string().min(1),
  enabled: z.boolean().default(true),
  triggerType: triggerTypeSchema,
  conditions: conditionSchema,
  actions: z.array(actionSchema).default([])
});
export type RuleInput = z.infer<typeof ruleSchema>;

