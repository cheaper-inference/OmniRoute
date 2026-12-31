import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
// Import through the module index, NOT "@/lib/memory/manager" directly: the index's
// import-time side effect is what calls memoryManager.register(sqliteBackend). Importing
// the bare manager gives an EMPTY registry, so every handler here threw
// `Primary backend "sqlite" not registered` and returned 500 (#8752).
import { memoryManager } from "@/lib/memory";
import { isMemoryKeyConflictError } from "@/lib/memory/errors";
import { getApiKeyById } from "@/lib/db/apiKeys";
import { SYNTHETIC_ENV_API_KEY_ID, isSyntheticApiKeyId } from "@/shared/constants/apiKeyIdentities";
import { MemoryUpdatePutSchema } from "@/shared/schemas/memory";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { readMemoryBody } from "../readMemoryBody";

export async function DELETE(request: Request, props: { params: Promise<{ id: string }> }) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { id } = await props.params;
    const success = await memoryManager.delete(id);
    if (!success) {
      return NextResponse.json({ error: "Memory not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    return NextResponse.json({ error: { message } }, { status: 500 });
  }
}

export async function GET(request: Request, props: { params: Promise<{ id: string }> }) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { id } = await props.params;
    const memory = await memoryManager.get(id);
    if (!memory) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ memory });
  } catch (err: unknown) {
    const message = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    return NextResponse.json({ error: { message } }, { status: 500 });
  }
}

export async function PUT(request: Request, props: { params: Promise<{ id: string }> }) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const validation = await readMemoryBody(request, MemoryUpdatePutSchema);
  if (validation instanceof NextResponse) return validation;

  try {
    const { id } = await props.params;
    const existing = await memoryManager.get(id);
    if (!existing) {
      return NextResponse.json({ error: { message: "Memory not found" } }, { status: 404 });
    }

    const { apiKeyId: targetApiKeyId, ...otherUpdates } = validation.data;
    const isOwnershipChange = targetApiKeyId !== undefined && targetApiKeyId !== existing.apiKeyId;
    if (isOwnershipChange) {
      const isKnownKey =
        targetApiKeyId === SYNTHETIC_ENV_API_KEY_ID ||
        (!isSyntheticApiKeyId(targetApiKeyId) &&
          Boolean(await getApiKeyById(targetApiKeyId, { readOnly: true })));
      if (!isKnownKey) {
        return NextResponse.json({ error: { message: "API key not found" } }, { status: 400 });
      }
    }

    // Strip unchanged apiKeyId so a concurrent valid assignment cannot be overwritten by a stale
    // payload that bypassed the key-existence check above.
    const updates = isOwnershipChange ? validation.data : otherUpdates;
    await memoryManager.update(id, updates);
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    if (isMemoryKeyConflictError(err)) {
      return NextResponse.json(
        {
          error: {
            code: err.code,
            message: sanitizeErrorMessage(err.message),
            conflictingId: err.conflictingId,
          },
        },
        { status: 409 }
      );
    }
    const message = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    return NextResponse.json({ error: { message } }, { status: 500 });
  }
}
