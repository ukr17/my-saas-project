import { NextResponse } from "next/server";
import { PLANS } from "@proagency/billing";

export async function GET() {
  return NextResponse.json({ plans: Object.values(PLANS) });
}

