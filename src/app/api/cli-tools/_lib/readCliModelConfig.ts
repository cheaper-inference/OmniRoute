import { NextResponse } from "next/server";
import { ensureCliConfigWriteAllowed } from "@/shared/services/cliRuntime";
import { cliModelConfigSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";

export async function readCliModelConfig(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: { message: "Invalid JSON body" } }, { status: 400 });
  }

  const writeGuard = ensureCliConfigWriteAllowed();
  if (writeGuard) {
    return NextResponse.json({ error: writeGuard }, { status: 403 });
  }

  // Extract keyId BEFORE Zod validation — Zod strips unknown fields
  const keyId =
    rawBody &&
    typeof rawBody === "object" &&
    "keyId" in rawBody &&
    typeof rawBody.keyId === "string"
      ? rawBody.keyId.trim()
      : null;

  const validation = validateBody(cliModelConfigSchema, rawBody);
  if (isValidationFailure(validation)) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }
  return { keyId, data: validation.data };
}
