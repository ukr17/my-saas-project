import mongoose, { type InferSchemaType } from "mongoose";

const automationRuleSchema = new mongoose.Schema(
  {
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true
    },
    name: { type: String, required: true },
    enabled: { type: Boolean, default: true, index: true },
    triggerType: {
      type: String,
      enum: ["lead_added", "payment_success"],
      required: true,
      index: true
    },
    conditions: { type: mongoose.Schema.Types.Mixed, default: {} },
    actions: { type: [mongoose.Schema.Types.Mixed], default: [] }
  },
  { timestamps: true }
);

automationRuleSchema.index({ workspaceId: 1, triggerType: 1, enabled: 1 });

export type AutomationRuleDoc = InferSchemaType<typeof automationRuleSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const AutomationRule =
  (mongoose.models.AutomationRule as mongoose.Model<AutomationRuleDoc>) ||
  mongoose.model<AutomationRuleDoc>("AutomationRule", automationRuleSchema);

