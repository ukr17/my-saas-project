import mongoose from "mongoose";
import { getEnv } from "@proagency/config";

let connectionPromise: Promise<typeof mongoose> | undefined;

export async function connectMongo(): Promise<typeof mongoose> {
  if (mongoose.connection.readyState === 1) return mongoose;
  if (connectionPromise) return connectionPromise;

  const env = getEnv();
  connectionPromise = mongoose.connect(env.MONGODB_URI, {
    autoIndex: env.NODE_ENV !== "production"
  });

  return connectionPromise;
}

