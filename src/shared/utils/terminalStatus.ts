import {
  isKimiAccountRestricted,
  matchesSelectedKimiConnection,
} from "@omniroute/open-sse/services/kimiAccountPolicy.ts";
import { getCachedSettings } from "@/lib/db/readCache";
import { shouldAutoDisableBannedConnection } from "./autoDisableBanned";
import { getProviderConnectionById, updateProviderConnection } from "@/lib/db/providers";
import type { ConnectionAuthFailureContext } from "@/lib/webhooks/connectionAuthFailed";
import { shouldIsolateProbeFailures } from "@/shared/utils/probeOrigin";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/errorSanitization.ts";

type Patch = {
  testStatus: string;
  isActive?: boolean;
  lastError?: string | null;
  errorCode?: string | null;
  lastErrorType?: string | null;
  lastErrorAt?: string | null;
};
const TERMINAL = new Set(["banned", "expired", "deactivated", "credits_exhausted"]);

async function shouldDisableRestrictedKimiAccount(
  provider: string | undefined,
  connectionId: string
) {
  // Persist the upstream restriction even if the configuration store is unavailable.
  const settings = await getCachedSettings().catch(() => null);
  if (settings?.autoDisableBannedAccounts !== true) return false;
  const connection = await getProviderConnectionById(connectionId).catch(() => null);
  if (!connection || !matchesSelectedKimiConnection(provider, connectionId, connection))
    return false;
  return shouldAutoDisableBannedConnection({
    enabled: true,
    scope: settings.autoDisableBannedScope,
    authType: connection.authType,
    providerId: connection.provider,
  });
}

function sanitizePersistedLastError(lastError: string | null | undefined): string | null {
  if (lastError == null) return null;
  return sanitizeErrorMessage(lastError) || "Provider request failed";
}

async function writeRestrictedKimiStatus(
  connectionId: string,
  provider: string | undefined,
  update: Record<string, unknown>,
  authFailure?: ConnectionAuthFailureContext
): Promise<void> {
  const disable = await shouldDisableRestrictedKimiAccount(provider, connectionId);
  if (disable) update.isActive = false;
  await updateProviderConnection(connectionId, update, {
    permanentBan: disable,
    ...(authFailure ? { authFailure } : {}),
  });
}

export async function writeTerminalStatus(
  connectionId: string,
  patch: Patch,
  origin: "probe" | "production",
  authFailure?: ConnectionAuthFailureContext,
  provider?: string
): Promise<void> {
  const isTerminal = TERMINAL.has(patch.testStatus.toLowerCase());
  const persistedLastError = sanitizePersistedLastError(patch.lastError);
  // Double gate: AsyncLocalStorage probe + explicit origin "probe" — fail-safe ON
  const probeIsolated = await shouldIsolateProbeFailures();
  if ((origin === "probe" || probeIsolated) && isTerminal) {
    // record-only: never remove from pool
    await updateProviderConnection(connectionId, {
      lastError: persistedLastError,
      lastErrorAt: new Date().toISOString(),
      lastErrorType: patch.lastErrorType ?? null,
      errorCode: patch.errorCode ?? null,
    });
    return;
  }
  // Never auto-flip isActive on health flaps / temporary unpaid /
  // ban-looking errors. Callers that truly need deactivation must pass
  // isActive explicitly AND gate it behind autoDisableBannedAccounts.
  // credits_exhausted in particular must stay is_active=1 so unpaid→renew
  // recovers without a UI re-enable (fill-first balance-403 hop path).
  const update: Record<string, unknown> = {
    testStatus: patch.testStatus,
    lastError: persistedLastError,
    lastErrorAt: new Date().toISOString(),
    lastErrorType: patch.lastErrorType ?? null,
    errorCode: patch.errorCode ?? null,
  };
  if (patch.isActive === false && isKimiAccountRestricted(provider, patch.testStatus)) {
    await writeRestrictedKimiStatus(connectionId, provider, update, authFailure);
    return;
  }
  if (typeof patch.isActive === "boolean") {
    update.isActive = patch.isActive;
  }
  await updateProviderConnection(connectionId, update, authFailure ? { authFailure } : undefined);
}
