import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { passkeyCredentialIdSchema, passkeyRenameSchema } from "@/shared/validation/passkeySchemas";
import {
  countRemotePasskeys,
  deletePasskey,
  getPasskeyById,
  isRemotePasskeyRp,
  renamePasskey,
} from "@/lib/db/passkeys";
import { getSettings } from "@/lib/db/settings";
import { parseStoredPasskeyMode } from "@/lib/auth/passkeyMode";
import {
  isPasskeyError,
  passkeyError,
  passkeyJson,
  readJsonBody,
  requirePasskeySession,
} from "@/lib/auth/passkeyHttp";
import { sanitizePasskeyName } from "@/lib/auth/passkey";
import { logAuditEvent } from "@/lib/compliance/index";

export const dynamic = "force-dynamic";

const LAST_REMOTE =
  "The last passkey registered on a non-localhost domain cannot be removed while passkey-only login is enabled.";

async function authorizedId(
  request: Request,
  params: Promise<{ id: string }>
): Promise<{ id: string } | { response: Response }> {
  const session = await requirePasskeySession(request);
  if ("response" in session) return session;
  const { id } = await params;
  const parsed = passkeyCredentialIdSchema.safeParse(id);
  if (!parsed.success) return { response: passkeyError(400, "Invalid passkey id.") };
  return { id: parsed.data };
}

/** PATCH /api/auth/passkey/credentials/[id] — rename. Session required. */
export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const auth = await authorizedId(request, context.params);
    if ("response" in auth) return auth.response;
    const body = await readJsonBody(request);
    if (isPasskeyError(body)) return body;
    const validation = validateBody(passkeyRenameSchema, body);
    if (isValidationFailure(validation)) return passkeyError(400, "Invalid passkey name.");
    const renamed = renamePasskey(auth.id, sanitizePasskeyName(validation.data.name));
    if (!renamed) return passkeyError(404, "Passkey not found.");
    const passkey = getPasskeyById(auth.id);
    return passkeyJson({
      passkey: passkey
        ? {
            id: passkey.id,
            name: passkey.name,
            rpId: passkey.rpId,
            deviceType: passkey.deviceType,
            backedUp: passkey.backedUp,
            createdAt: passkey.createdAt,
            lastUsedAt: passkey.lastUsedAt,
          }
        : null,
    });
  } catch (error) {
    console.error("[AUTH] Passkey rename failed:", error instanceof Error ? error.name : "unknown");
    return passkeyError(500, "Internal server error");
  }
}

/**
 * DELETE /api/auth/passkey/credentials/[id].
 * The last remote passkey stays while the STORED mode is `only`, even if an
 * env override has loosened the effective mode. Localhost passkeys can go.
 * Deleting the row ends sessions that carry its id (the verifier fails closed).
 */
export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const auth = await authorizedId(request, context.params);
    if ("response" in auth) return auth.response;
    const existing = getPasskeyById(auth.id);
    if (!existing) return passkeyError(404, "Passkey not found.");

    const settings = await getSettings();
    if (
      parseStoredPasskeyMode(settings.passkeyMode) === "only" &&
      isRemotePasskeyRp(existing.rpId) &&
      countRemotePasskeys() <= 1
    ) {
      return passkeyError(409, LAST_REMOTE);
    }

    deletePasskey(auth.id);
    logAuditEvent({
      action: "auth.passkey.delete",
      actor: "admin",
      target: "dashboard-auth",
      resourceType: "auth_session",
      status: "success",
      metadata: { passkeyId: auth.id, rpId: existing.rpId },
    });
    return passkeyJson({ success: true });
  } catch (error) {
    console.error("[AUTH] Passkey delete failed:", error instanceof Error ? error.name : "unknown");
    return passkeyError(500, "Internal server error");
  }
}
