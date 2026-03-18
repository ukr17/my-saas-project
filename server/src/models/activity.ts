import mongoose, { type InferSchemaType } from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true
    },
    entityType: {
      type: String,
      enum: ["LEAD", "CLIENT", "DEAL", "BILLING", "AUTOMATION"],
      required: true,
      index: true
    },
    entityId: { type: mongoose.Schema.Types.ObjectId, index: true },
    action: { type: String, required: true, index: true },
    notes: { type: String },
    actorUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true }
  },
  { timestamps: true }
);

activitySchema.index({ workspaceId: 1, createdAt: -1 });

export type ActivityDoc = InferSchemaType<typeof activitySchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Activity =
  (mongoose.models.Activity as mongoose.Model<ActivityDoc>) ||
  mongoose.model<ActivityDoc>("Activity", activitySchema);

