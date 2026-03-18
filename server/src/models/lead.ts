import mongoose, { type InferSchemaType } from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true
    },
    name: { type: String, required: true },
    email: { type: String },
    phone: { type: String },
    status: {
      type: String,
      enum: ["NEW", "CONTACTED", "QUALIFIED", "LOST", "WON"],
      default: "NEW",
      index: true
    },
    source: { type: String },
    assignedToUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

leadSchema.index({ workspaceId: 1, createdAt: -1 });

export type LeadDoc = InferSchemaType<typeof leadSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Lead =
  (mongoose.models.Lead as mongoose.Model<LeadDoc>) ||
  mongoose.model<LeadDoc>("Lead", leadSchema);

