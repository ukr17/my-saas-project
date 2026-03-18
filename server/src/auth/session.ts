import { getEnv } from "@proagency/config";
import { sha256Base64Url, randomToken } from "../security/crypto";
import { signJwt } from "../security/jwt";
import { RefreshToken } from "../models/refreshToken";
import { Membership } from "../models/membership";
import mongoose from "mongoose";

export type SessionContext = {
  userId: string;
  workspaceId?: string;
  role?: "ADMIN" | "MEMBER";
};

export type IssuedSession = {
  accessToken: string;
  refreshToken: string;
  refreshTokenId: string;
  accessTtlSeconds: number;
  refreshTtlSeconds: number;
};

export async function issueSession(
  ctx: SessionContext,
  device?: { ip?: string; userAgent?: string }
): Promise<IssuedSession> {
  const env = getEnv();
  const accessTtlSeconds = env.JWT_ACCESS_TTL_SECONDS;
  const refreshTtlSeconds = env.JWT_REFRESH_TTL_SECONDS;

  const accessToken = await signJwt(
    {
      sub: ctx.userId,
      wid: ctx.workspaceId,
      role: ctx.role,
      kind: "access"
    },
    accessTtlSeconds
  );

  const refreshToken = randomToken(48);
  const tokenHash = sha256Base64Url(refreshToken);
  const expiresAt = new Date(Date.now() + refreshTtlSeconds * 1000);

  const doc = await RefreshToken.create({
    userId: new mongoose.Types.ObjectId(ctx.userId),
    workspaceId: ctx.workspaceId
      ? new mongoose.Types.ObjectId(ctx.workspaceId)
      : undefined,
    tokenHash,
    rotatedFromTokenHash: undefined,
    device: device ?? {},
    expiresAt
  });

  return {
    accessToken,
    refreshToken,
    refreshTokenId: String(doc._id),
    accessTtlSeconds,
    refreshTtlSeconds
  };
}

export async function rotateRefreshToken(
  refreshTokenRaw: string,
  device?: { ip?: string; userAgent?: string }
): Promise<{ newRefreshToken: string; userId: string; workspaceId?: string }> {
  const env = getEnv();
  const oldHash = sha256Base64Url(refreshTokenRaw);

  const oldDoc = await RefreshToken.findOne({
    tokenHash: oldHash,
    revokedAt: { $exists: false },
    expiresAt: { $gt: new Date() }
  });

  if (!oldDoc) throw new Error("Invalid refresh token");

  const newRefreshToken = randomToken(48);
  const newHash = sha256Base64Url(newRefreshToken);
  const expiresAt = new Date(Date.now() + env.JWT_REFRESH_TTL_SECONDS * 1000);

  await RefreshToken.create({
    userId: oldDoc.userId,
    workspaceId: oldDoc.workspaceId,
    tokenHash: newHash,
    rotatedFromTokenHash: oldHash,
    device: device ?? oldDoc.device ?? {},
    expiresAt
  });

  oldDoc.revokedAt = new Date();
  await oldDoc.save();

  return {
    newRefreshToken,
    userId: String(oldDoc.userId),
    workspaceId: oldDoc.workspaceId ? String(oldDoc.workspaceId) : undefined
  };
}

export async function refreshSession(input: {
  refreshToken: string;
  device?: { ip?: string; userAgent?: string };
}): Promise<IssuedSession> {
  const env = getEnv();
  const accessTtlSeconds = env.JWT_ACCESS_TTL_SECONDS;
  const refreshTtlSeconds = env.JWT_REFRESH_TTL_SECONDS;

  const rotated = await rotateRefreshToken(input.refreshToken, input.device);
  const membership = rotated.workspaceId
    ? await Membership.findOne({
        userId: new mongoose.Types.ObjectId(rotated.userId),
        workspaceId: new mongoose.Types.ObjectId(rotated.workspaceId)
      })
    : null;

  const accessToken = await signJwt(
    {
      sub: rotated.userId,
      wid: rotated.workspaceId,
      role: membership?.role,
      kind: "access"
    },
    accessTtlSeconds
  );

  return {
    accessToken,
    refreshToken: rotated.newRefreshToken,
    refreshTokenId: "",
    accessTtlSeconds,
    refreshTtlSeconds
  };
}

