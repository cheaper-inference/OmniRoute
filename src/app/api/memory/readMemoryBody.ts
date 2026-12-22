import { NextResponse } from "next/server";
import type { z } from "zod";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

// Memory routes wrap JSON parse errors but return schema errors directly.
export async function readMemoryBody<TSchema extends z.ZodTypeAny>(
  request: Request,
  schema: TSchema
) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: { message: "Invalid JSON body", details: [] } },
      { status: 400 }
    );
  }
  const validation = validateBody(schema, rawBody);
  if (isValidationFailure(validation)) {
    return NextResponse.json(validation.error, { status: 400 });
  }
  return validation;
}
