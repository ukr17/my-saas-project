import { NextResponse } from "next/server";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  getAccessCookieOptions,
  getDeleteCookieOptions,
  getRefreshCookieOptions
} from "@proagency/server";
import { getEnv } from "@proagency/config";

export function setSessionCookies(res: NextResponse, input: {
  accessToken: string;
  refreshToken: string;
  accessTtlSeconds: number;
  refreshTtlSeconds: number;
}) {
  const env = getEnv();
  res.cookies.set(ACCESS_COOKIE, input.accessToken, getAccessCookieOptions(env.NODE_ENV, input.accessTtlSeconds));
  res.cookies.set(REFRESH_COOKIE, input.refreshToken, getRefreshCookieOptions(env.NODE_ENV, input.refreshTtlSeconds));
}

export function clearSessionCookies(res: NextResponse) {
  const env = getEnv();
  res.cookies.set(ACCESS_COOKIE, "", getDeleteCookieOptions(env.NODE_ENV));
  res.cookies.set(REFRESH_COOKIE, "", getDeleteCookieOptions(env.NODE_ENV));
}

