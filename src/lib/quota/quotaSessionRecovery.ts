/** Opt-in, durable recovery of non-streaming turns after definitive quota failure. */
import {
  expireQuotaRecoveryTickets,
  listDueQuotaRecoveryTickets,
  purgeFinishedQuotaRecoveryTickets,
  reconcileInterruptedQuotaRecoveries,
  reconcileStaleRunningQuotaRecoveries,
} from "@/lib/db/quotaRecoveryTickets";
import { dispatchQuotaRecoveryTicket } from "./quotaRecoveryDispatch";

// Pure policy helpers, enqueue, and ticket dispatch live in leaf modules
// (./quotaRecoveryPolicy, ./quotaRecoveryEnqueue, ./quotaRecoveryDispatch).
// Re-exported here so existing importers keep working; routes import the
// enqueue leaf directly so no route path reaches dispatch statically.
export {
  isSafeQuotaRecoveryBody,
  isTerminalQuotaResponse,
  quotaRecoveryDelayMs,
} from "./quotaRecoveryPolicy";
export {
  maybeQueueQuotaSessionRecovery,
  quotaRecoveryMaxTicketsPerKey,
} from "./quotaRecoveryEnqueue";
export { dispatchQuotaRecoveryTicket } from "./quotaRecoveryDispatch";

const POLL_INTERVAL_MS = 60_000;
const TICKET_TTL_MS = 24 * 60 * 60_000;

let recoveryTimer: ReturnType<typeof setInterval> | null = null;
let tickRunning = false;

export async function runQuotaSessionRecoveryTick(now = new Date()): Promise<void> {
  if (tickRunning) return;
  tickRunning = true;
  try {
    expireQuotaRecoveryTickets(now);
    reconcileStaleRunningQuotaRecoveries(now);
    purgeFinishedQuotaRecoveryTickets(now, TICKET_TTL_MS);
    for (const ticket of listDueQuotaRecoveryTickets(now)) {
      await dispatchQuotaRecoveryTicket(ticket);
    }
  } finally {
    tickRunning = false;
  }
}

export function startQuotaSessionRecovery(): void {
  if (recoveryTimer) return;
  // A restart loses the in-process knowledge of whether the upstream accepted
  // a `running` dispatch. Preserve it for the owner to explicitly resolve.
  reconcileInterruptedQuotaRecoveries();
  recoveryTimer = setInterval(() => {
    void runQuotaSessionRecoveryTick().catch((error) => {
      console.error(
        "[QUOTA_RECOVERY] Poll failed:",
        error instanceof Error ? error.message : error
      );
    });
  }, POLL_INTERVAL_MS);
  recoveryTimer.unref?.();
  void runQuotaSessionRecoveryTick().catch(() => {});
}
