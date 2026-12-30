import { NextResponse } from "next/server";
import type { z } from "zod";
import { CORS_HEADERS } from "@/shared/utils/cors";

export async function parseGamificationBody<T extends z.ZodType>(
  request: Request,
  schema: T
): Promise<{ data: z.output<T> } | NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", details: parsed.error.issues },
      { status: 400, headers: CORS_HEADERS }
    );
  }
  return { data: parsed.data };
}
