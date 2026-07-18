import { NextResponse } from "next/server";
import { learningEventSchema } from "@/lib/analytics-schema";
import { insertLearningEvent } from "@/lib/analytics-server";
import { appEnv } from "@/lib/env";

export async function POST(request: Request) {
  if (!appEnv.analyticsEnabled) {
    return new NextResponse(null, { status: 204 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "INVALID_EVENT" },
      { status: 400 }
    );
  }

  const parsed = learningEventSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "INVALID_EVENT" },
      { status: 400 }
    );
  }

  const result = await insertLearningEvent(parsed.data);
  if (!result.ok) {
    console.error("[api/events] insert failed:", result.error);
    return new NextResponse(null, { status: 204 });
  }

  return new NextResponse(null, { status: 204 });
}
