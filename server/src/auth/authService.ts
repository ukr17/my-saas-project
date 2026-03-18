import mongoose from "mongoose";
import { User } from "../models/user";
import { Workspace } from "../models/workspace";
import { Membership } from "../models/membership";
import { hashPassword, verifyPassword } from "./password";

export async function registerWithEmail(input: {
  email: string;
  name: string;
  password: string;
}): Promise<{ userId: string; workspaceId: string; role: "ADMIN" }> {
  const email = input.email.trim().toLowerCase();

  const existing = await User.findOne({ email });
  if (existing) throw new Error("Email already in use");

  const passwordHash = await hashPassword(input.password);
  const user = await User.create({
    email,
    name: input.name.trim(),
    passwordHash,
    status: "ACTIVE"
  });

  const workspace = await Workspace.create({
    name: `${user.name}'s Workspace`,
    ownerUserId: user._id,
    planCode: "FREE"
  });

  await Membership.create({
    userId: user._id,
    workspaceId: workspace._id,
    role: "ADMIN"
  });

  return { userId: String(user._id), workspaceId: String(workspace._id), role: "ADMIN" };
}

export async function loginWithEmail(input: {
  email: string;
  password: string;
}): Promise<{ userId: string; workspaceId?: string; role?: "ADMIN" | "MEMBER" }> {
  const email = input.email.trim().toLowerCase();
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");
  if (user.status === "BANNED") throw new Error("Account disabled");
  if (!user.passwordHash) throw new Error("Use Google sign-in");

  const ok = await verifyPassword(input.password, user.passwordHash);
  if (!ok) throw new Error("Invalid credentials");

  const membership = await Membership.findOne({ userId: user._id }).sort({ createdAt: 1 });
  return {
    userId: String(user._id),
    workspaceId: membership ? String(membership.workspaceId) : undefined,
    role: membership?.role
  };
}

export async function upsertGoogleUser(input: {
  sub: string;
  email?: string;
  emailVerified?: boolean;
  name?: string;
}): Promise<{ userId: string; workspaceId?: string; role?: "ADMIN" | "MEMBER" }> {
  const email = input.email?.trim().toLowerCase();

  const bySub = await User.findOne({ "oauth.google.sub": input.sub });
  if (bySub) {
    if (bySub.status === "BANNED") throw new Error("Account disabled");
    const membership = await Membership.findOne({ userId: bySub._id }).sort({ createdAt: 1 });
    return {
      userId: String(bySub._id),
      workspaceId: membership ? String(membership.workspaceId) : undefined,
      role: membership?.role
    };
  }

  let user = email ? await User.findOne({ email }) : null;
  if (user && user.status === "BANNED") throw new Error("Account disabled");

  if (!user) {
    user = await User.create({
      email: email ?? `google-${input.sub}@example.local`,
      name: input.name?.trim() || "User",
      oauth: { google: { sub: input.sub, email, emailVerified: input.emailVerified } },
      status: "ACTIVE"
    });

    const workspace = await Workspace.create({
      name: `${user.name}'s Workspace`,
      ownerUserId: user._id,
      planCode: "FREE"
    });
    await Membership.create({
      userId: user._id,
      workspaceId: workspace._id,
      role: "ADMIN"
    });

    return { userId: String(user._id), workspaceId: String(workspace._id), role: "ADMIN" };
  }

  user.oauth = user.oauth || ({} as any);
  (user.oauth as any).google = {
    sub: input.sub,
    email,
    emailVerified: input.emailVerified
  };
  await user.save();

  const membership = await Membership.findOne({ userId: user._id }).sort({ createdAt: 1 });
  return {
    userId: String(user._id),
    workspaceId: membership ? String(membership.workspaceId) : undefined,
    role: membership?.role
  };
}

export async function requireMembership(input: {
  userId: string;
  workspaceId: string;
}): Promise<{ role: "ADMIN" | "MEMBER" }> {
  const membership = await Membership.findOne({
    userId: new mongoose.Types.ObjectId(input.userId),
    workspaceId: new mongoose.Types.ObjectId(input.workspaceId)
  });
  if (!membership) throw new Error("Not a member of workspace");
  return { role: membership.role };
}

