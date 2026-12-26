import { NextResponse } from "next/server";
import type { z } from "zod";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

// These endpoints wrap parse errors but return schema errors directly.
export async function readMemorySettingsBody<T extends z.ZodTypeAny>(
  request: Request,
  schema: T
): Promise<{ data: z.infer<T> } | { response: NextResponse }> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return {
      response: NextResponse.json(
        { error: { message: "Invalid JSON body", details: [] } },
        { status: 400 }
      ),
    };
  }
  const validation = validateBody(schema, rawBody);
  if (isValidationFailure(validation)) {
    return { response: NextResponse.json(validation.error, { status: 400 }) };
  }
  return { data: validation.data };
}
