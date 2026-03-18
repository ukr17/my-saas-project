import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACCESS_COOKIE, verifyJwt, type JwtClaims } from "@proagency/server";

export async function requirePageAccess(): Promise<JwtClaims> {
  const token = cookies().get(ACCESS_COOKIE)?.value;
  if (!token) redirect("/login");

  try {
    return await verifyJwt(token, "access");
  } catch {
    redirect("/login");
  }
}

