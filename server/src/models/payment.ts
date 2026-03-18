import mongoose, { type InferSchemaType } from "mongoose";

const paymentSchema = new mongoose.Schema(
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
    providerEventId: { type: String, index: true },
    providerPaymentId: { type: String, index: true },
    amount: { type: Number, required: true },
    currency: { type: String, required: true },
    status: {
      type: String,
      enum: ["SUCCEEDED", "FAILED", "PENDING"],
      required: true,
      index: true
    },
    raw: { type: mongoose.Schema.Types.Mixed }
  },
  { timestamps: true }
);

paymentSchema.index({ workspaceId: 1, createdAt: -1 });
paymentSchema.index({ provider: 1, providerEventId: 1 }, { unique: true, sparse: true });

export type PaymentDoc = InferSchemaType<typeof paymentSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Payment =
  (mongoose.models.Payment as mongoose.Model<PaymentDoc>) ||
  mongoose.model<PaymentDoc>("Payment", paymentSchema);

