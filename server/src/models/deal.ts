import mongoose, { type InferSchemaType } from "mongoose";

const dealSchema = new mongoose.Schema(
  {
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true
    },
    title: { type: String, required: true },
    valueInr: { type: Number, default: 0 },
    stage: {
      type: String,
      enum: ["NEW", "PROPOSAL", "NEGOTIATION", "WON", "LOST"],
      default: "NEW",
      index: true
    },
    leadId: { type: mongoose.Schema.Types.ObjectId, ref: "Lead" },
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
    ownerUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

dealSchema.index({ workspaceId: 1, createdAt: -1 });

export type DealDoc = InferSchemaType<typeof dealSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Deal =
  (mongoose.models.Deal as mongoose.Model<DealDoc>) ||
  mongoose.model<DealDoc>("Deal", dealSchema);

