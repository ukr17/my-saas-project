import mongoose, { type InferSchemaType } from "mongoose";

const refreshTokenSchema = new mongoose.Schema(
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
      index: true
    },

    tokenHash: { type: String, required: true, unique: true, index: true },
    rotatedFromTokenHash: { type: String, index: true },

    device: {
      ip: { type: String },
      userAgent: { type: String }
    },

    expiresAt: { type: Date, required: true, index: true },
    revokedAt: { type: Date }
  },
  { timestamps: true }
);

refreshTokenSchema.index(
  { userId: 1, revokedAt: 1, expiresAt: 1 },
  { name: "refreshToken_user_active" }
);

export type RefreshTokenDoc = InferSchemaType<typeof refreshTokenSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const RefreshToken =
  (mongoose.models.RefreshToken as mongoose.Model<RefreshTokenDoc>) ||
  mongoose.model<RefreshTokenDoc>("RefreshToken", refreshTokenSchema);

