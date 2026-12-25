import { PASSKEY_MAX, getPasskeys } from "@/lib/db/passkeys";
import { getPasskeyLoginState } from "@/lib/auth/passkeyMode";
import { passkeyError, passkeyJson, requirePasskeySession } from "@/lib/auth/passkeyHttp";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/passkey/credentials — management route.
 * Lists passkeys without public keys, counters, or transports.
 */
export async function GET(request: Request) {
  try {
    const session = await requirePasskeySession(request);
    if ("response" in session) return session.response;
    const state = await getPasskeyLoginState();
    return passkeyJson({
      mode: state.mode,
      effectiveMode: state.effectiveMode,
      reason: state.reason,
      max: PASSKEY_MAX,
      passkeys: getPasskeys(),
    });
  } catch (error) {
    console.error("[AUTH] Passkey list failed:", error instanceof Error ? error.name : "unknown");
    return passkeyError(500, "Internal server error");
  }
}
