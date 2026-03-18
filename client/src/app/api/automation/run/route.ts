import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAccess } from "@/lib/serverAuth";
import { runAutomationTrigger, triggerTypeSchema } from "@proagency/automation";

const bodySchema = z.object({
  triggerType: triggerTypeSchema,
  payload: z.record(z.string(), z.unknown()).default({})
});

export async function POST(req: Request) {
  const ctx = await requireAccess("ADMIN");
  if (!ctx.wid) return NextResponse.json({ error: "No workspace selected" }, { status: 400 });

  const body = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  const result = await runAutomationTrigger({
    triggerType: parsed.data.triggerType,
    ctx: { workspaceId: ctx.wid, actorUserId: ctx.sub, payload: parsed.data.payload }
  });
  return NextResponse.json({ ok: true, result });
}

