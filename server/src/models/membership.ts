import mongoose, { type InferSchemaType } from "mongoose";

const membershipSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true
    },
    role: {
      type: String,
      enum: ["ADMIN", "MEMBER"],
      required: true,
      index: true
    }
  },
  { timestamps: true }
);

membershipSchema.index({ userId: 1, workspaceId: 1 }, { unique: true });

export type MembershipDoc = InferSchemaType<typeof membershipSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Membership =
  (mongoose.models.Membership as mongoose.Model<MembershipDoc>) ||
  mongoose.model<MembershipDoc>("Membership", membershipSchema);

