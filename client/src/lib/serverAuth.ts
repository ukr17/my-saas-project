import { cookies, headers } from "next/headers";
import { verifyJwt, type JwtClaims, assertRole } from "@proagency/server";
import { ACCESS_COOKIE } from "@proagency/server";

export type AuthedRequestContext = JwtClaims & {
  ip?: string;
  userAgent?: string;
};

export async function requireAccess(requiredRole?: "ADMIN" | "MEMBER") {
  const token = cookies().get(ACCESS_COOKIE)?.value;
  if (!token) throw new Error("Unauthorized");

  const claims = await verifyJwt(token, "access");
  if (requiredRole) assertRole({ role: claims.role }, requiredRole);

  const h = headers();
  return {
    ...claims,
    ip: h.get("x-forwarded-for") ?? undefined,
    userAgent: h.get("user-agent") ?? undefined
  } satisfies AuthedRequestContext;
}

