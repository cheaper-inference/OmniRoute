import { TERMINAL_TEST_STATUSES as TERMINAL } from "@/shared/utils/parkedStatus";
import { getProviderConnectionById, updateProviderConnection } from "@/lib/db/providers";
import type { ConnectionAuthFailureContext } from "@/lib/webhooks/connectionAuthFailed";
import { readBanAutoDisablePolicy } from "@/shared/utils/banAutoDisablePolicy";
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

export async function writeTerminalStatus(
  connectionId: string,
  patch: Patch,
  origin: "probe" | "production",
  authFailure?: ConnectionAuthFailureContext,
  opts: { permanentBan?: boolean } = {}
): Promise<void> {
  const isTerminal = TERMINAL.has(patch.testStatus.toLowerCase());
  const persistedLastError =
    patch.lastError == null
      ? null
      : sanitizeErrorMessage(patch.lastError) || "Provider request failed";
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
  if (typeof patch.isActive === "boolean") {
    update.isActive = patch.isActive;
  }
  if (opts.permanentBan) {
    // A refusal is not a cooldown: nothing that waits for one to end may touch this account.
    update.rateLimitedUntil = null;
    update.backoffLevel = 0;
  }
  await updateProviderConnection(connectionId, update, {
    ...opts,
    ...(authFailure ? { authFailure } : {}),
  });
}

async function operatorWantsSwitchOff(connectionId: string): Promise<boolean> {
  try {
    const connection = await getProviderConnectionById(connectionId);
    const { switchOff } = await readBanAutoDisablePolicy({
      provider: connection?.provider as string | undefined,
      authType: connection?.authType as string | undefined,
    });
    return switchOff;
  } catch (error) {
    console.warn(
      `[provider] Node ${connectionId} auto-disable setting could not be read, leaving the connection on:`,
      error
    );
    return false;
  }
}

/**
 * Records that the upstream refused the whole account. The status alone keeps the account out of
 * routing. The on/off switch belongs to the operator, so it only moves when the "auto-disable
 * banned accounts" setting and its scope cover this connection. A connection left on is stored as
 * `banned`, the status every routing filter knows, and marked so that the periodic credential test
 * does not bring it back by itself.
 *
 * @returns Whether the connection was switched off.
 */
export async function writeRefusedAccountStatus(
  connectionId: string,
  patch: Omit<Patch, "isActive">,
  origin: "probe" | "production"
): Promise<boolean> {
  const switchOff = await operatorWantsSwitchOff(connectionId);
  await writeTerminalStatus(
    connectionId,
    switchOff ? { ...patch, isActive: false } : { ...patch, testStatus: "banned" },
    origin,
    undefined,
    { permanentBan: !switchOff }
  );
  return switchOff && origin !== "probe";
}
