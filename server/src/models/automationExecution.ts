import mongoose, { type InferSchemaType } from "mongoose";

const automationExecutionSchema = new mongoose.Schema(
  {
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true
    },
    ruleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AutomationRule",
      required: true,
      index: true
    },
    triggerType: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: ["SUCCEEDED", "FAILED", "SKIPPED"],
      required: true,
      index: true
    },
    error: { type: String },
    payload: { type: mongoose.Schema.Types.Mixed }
  },
  { timestamps: true }
);

automationExecutionSchema.index({ workspaceId: 1, createdAt: -1 });

export type AutomationExecutionDoc = InferSchemaType<
  typeof automationExecutionSchema
> & {
  _id: mongoose.Types.ObjectId;
};

export const AutomationExecution =
  (mongoose.models.AutomationExecution as mongoose.Model<AutomationExecutionDoc>) ||
  mongoose.model<AutomationExecutionDoc>(
    "AutomationExecution",
    automationExecutionSchema
  );

