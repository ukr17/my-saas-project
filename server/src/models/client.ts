import mongoose, { type InferSchemaType } from "mongoose";

const clientSchema = new mongoose.Schema(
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
    company: { type: String },
    notes: { type: String }
  },
  { timestamps: true }
);

clientSchema.index({ workspaceId: 1, createdAt: -1 });

export type ClientDoc = InferSchemaType<typeof clientSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Client =
  (mongoose.models.Client as mongoose.Model<ClientDoc>) ||
  mongoose.model<ClientDoc>("Client", clientSchema);

