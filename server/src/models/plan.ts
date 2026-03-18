import mongoose, { type InferSchemaType } from "mongoose";

const planSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      enum: ["FREE", "STARTER", "PRO", "AGENCY"],
      required: true,
      unique: true,
      index: true
    },
    name: { type: String, required: true },
    monthlyPriceInr: { type: Number, required: true },
    trialDays: { type: Number, default: 7 },
    limits: {
      maxTeamMembers: { type: Number, required: true },
      maxLeads: { type: Number, required: true },
      maxClients: { type: Number, required: true },
      maxDeals: { type: Number, required: true },
      whatsappAutomation: { type: Boolean, default: false },
      aiChatbot: { type: Boolean, default: false },
      automationRules: { type: Number, required: true }
    }
  },
  { timestamps: true }
);

export type PlanDoc = InferSchemaType<typeof planSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Plan =
  (mongoose.models.Plan as mongoose.Model<PlanDoc>) ||
  mongoose.model<PlanDoc>("Plan", planSchema);

