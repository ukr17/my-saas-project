import { SignJWT, jwtVerify } from "jose";
import { getEnv } from "@proagency/config";

export type JwtKind = "access" | "refresh";

export type JwtClaims = {
  sub: string; // userId
  wid?: string; // workspaceId
  role?: "ADMIN" | "MEMBER";
  kind: JwtKind;
};

function getSecret(kind: JwtKind): Uint8Array {
  const env = getEnv();
  const secret =
    kind === "access" ? env.JWT_ACCESS_SECRET : env.JWT_REFRESH_SECRET;
  return new TextEncoder().encode(secret);
}

export async function signJwt(
  claims: JwtClaims,
  ttlSeconds: number
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  return await new SignJWT({ ...claims })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt(now)
    .setExpirationTime(now + ttlSeconds)
    .setSubject(claims.sub)
    .sign(getSecret(claims.kind));
}

export async function verifyJwt(
  token: string,
  expectedKind: JwtKind
): Promise<JwtClaims> {
  const { payload } = await jwtVerify(token, getSecret(expectedKind), {
    algorithms: ["HS256"]
  });
  const kind = payload.kind;
  if (kind !== expectedKind) throw new Error("Invalid token kind");

  return {
    sub: String(payload.sub),
    wid: payload.wid ? String(payload.wid) : undefined,
    role: payload.role === "ADMIN" || payload.role === "MEMBER" ? payload.role : undefined,
    kind: expectedKind
  };
}

