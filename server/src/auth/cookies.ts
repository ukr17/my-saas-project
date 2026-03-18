import type { SerializeOptions as CookieSerializeOptions } from "cookie";

export const ACCESS_COOKIE = "pa_access";
export const REFRESH_COOKIE = "pa_refresh";
export const CSRF_COOKIE = "pa_csrf";

export function getBaseCookieOptions(
  nodeEnv: string
): CookieSerializeOptions {
  const isProd = nodeEnv === "production";
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/"
  };
}

export function getAccessCookieOptions(
  nodeEnv: string,
  ttlSeconds: number
): CookieSerializeOptions {
  return { ...getBaseCookieOptions(nodeEnv), maxAge: ttlSeconds };
}

export function getRefreshCookieOptions(
  nodeEnv: string,
  ttlSeconds: number
): CookieSerializeOptions {
  return { ...getBaseCookieOptions(nodeEnv), maxAge: ttlSeconds };
}

export function getDeleteCookieOptions(nodeEnv: string): CookieSerializeOptions {
  return { ...getBaseCookieOptions(nodeEnv), maxAge: 0 };
}

