/**
 * What a request learns about an account: cooldown, last error, recovery.
 *
 * A VACUUM blocks these writes until it ends. The request has to go on meanwhile (to the next
 * account, or back to the client with its answer), so the state is saved afterwards without
 * anyone waiting for it.
 */
import { persistCodexChildCooldown as saveCodexCooldown } from "@omniroute/open-sse/services/codexAccount/index.ts";
import { getActiveVacuum, retryAfterVacuum } from "@omniroute/open-sse/utils/activeVacuum.ts";
import { updateProviderConnection as saveConnection } from "@/lib/db/providers";
import * as log from "../utils/logger";

/** The write runs again from the start after a VACUUM, so it must be safe to repeat. */
export async function saveNowOrAfterVacuum(write: () => Promise<unknown>): Promise<void> {
  const saved = retryAfterVacuum(write);
  if (!getActiveVacuum()) {
    await saved;
    return;
  }
  saved.catch((error: unknown) => log.warn("AUTH", `Account state not saved: ${error}`));
}

export function updateProviderConnection(
  ...args: Parameters<typeof saveConnection>
): Promise<void> {
  return saveNowOrAfterVacuum(() => saveConnection(...args));
}

export function persistCodexChildCooldown(
  ...args: Parameters<typeof saveCodexCooldown>
): Promise<void> {
  return saveNowOrAfterVacuum(() => saveCodexCooldown(...args));
}
