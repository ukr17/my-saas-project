import mongoose, { type InferSchemaType } from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true
    },
    provider: {
      type: String,
      enum: ["STRIPE", "RAZORPAY"],
      required: true,
      index: true
    },
    status: {
      type: String,
      enum: ["TRIALING", "ACTIVE", "PAST_DUE", "CANCELED"],
      required: true,
      index: true
    },
    planCode: {
      type: String,
      enum: ["FREE", "STARTER", "PRO", "AGENCY"],
      required: true,
      index: true
    },
    currentPeriodEnd: { type: Date, index: true },
    cancelAtPeriodEnd: { type: Boolean, default: false },

    providerRefs: {
      stripeSubscriptionId: { type: String, index: true },
      razorpaySubscriptionId: { type: String, index: true }
    }
  },
  { timestamps: true }
);

subscriptionSchema.index({ workspaceId: 1, provider: 1 }, { unique: true });

export type SubscriptionDoc = InferSchemaType<typeof subscriptionSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Subscription =
  (mongoose.models.Subscription as mongoose.Model<SubscriptionDoc>) ||
  mongoose.model<SubscriptionDoc>("Subscription", subscriptionSchema);

