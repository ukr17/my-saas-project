import mongoose, { type InferSchemaType } from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },

    passwordHash: { type: String },

    oauth: {
      google: {
        sub: { type: String },
        email: { type: String },
        emailVerified: { type: Boolean }
      }
    },

    status: {
      type: String,
      enum: ["ACTIVE", "BANNED"],
      default: "ACTIVE",
      index: true
    }
  },
  { timestamps: true }
);

userSchema.index({ "oauth.google.sub": 1 }, { sparse: true });

export type UserDoc = InferSchemaType<typeof userSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const User =
  (mongoose.models.User as mongoose.Model<UserDoc>) ||
  mongoose.model<UserDoc>("User", userSchema);

