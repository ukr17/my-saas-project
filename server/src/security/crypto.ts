import { createHash, randomBytes } from "node:crypto";

export function sha256Base64Url(input: string): string {
  const hash = createHash("sha256").update(input).digest("base64");
  return hash.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export function randomToken(bytes = 32): string {
  return randomBytes(bytes).toString("base64url");
}

