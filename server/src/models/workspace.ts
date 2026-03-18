import mongoose, { type InferSchemaType } from "mongoose";

const workspaceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    ownerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    planCode: {
      type: String,
      enum: ["FREE", "STARTER", "PRO", "AGENCY"],
      default: "FREE",
      index: true
    },
    billing: {
      stripeCustomerId: { type: String },
      razorpayCustomerId: { type: String }
    }
  },
  { timestamps: true }
);

export type WorkspaceDoc = InferSchemaType<typeof workspaceSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Workspace =
  (mongoose.models.Workspace as mongoose.Model<WorkspaceDoc>) ||
  mongoose.model<WorkspaceDoc>("Workspace", workspaceSchema);

