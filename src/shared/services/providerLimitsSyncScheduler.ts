import {
  getProviderLimitsApiKeySyncIntervalMinutes,
  getProviderLimitsSchedulerTickIntervalMs,
  getProviderLimitsSyncIntervalMinutes,
} from "@/lib/usage/providerLimitsSync";
import {
  getDueProviderLimitsConnectionIds,
  markProviderLimitsSyncAttempted,
  syncAllProviderLimits,
} from "@/lib/usage/providerLimits";

const STARTUP_DELAY_MS = 5_000;

let schedulerTimer: NodeJS.Timeout | null = null;
let startupTimer: NodeJS.Timeout | null = null;
let isRunning = false;

export async function runProviderLimitsSyncCycle(): Promise<void> {
  if (isRunning) {
    console.log("[ProviderLimitsSync] Skipping cycle — previous run still in progress");
    return;
  }

  isRunning = true;
  const start = Date.now();

  try {
    const dueIds = await getDueProviderLimitsConnectionIds();
    if (dueIds.length === 0) {
      return;
    }

    try {
      const result = await syncAllProviderLimits({
        source: "scheduled",
        connectionIds: dueIds,
      });
      console.log(
        `[ProviderLimitsSync] Cycle complete: ${result.succeeded}/${result.total} synced in ${Date.now() - start}ms`
      );
    } catch (error) {
      console.warn("[ProviderLimitsSync] Cycle failed:", (error as Error).message);
    } finally {
      // Anchor the per-connection deadline to the cycle start, not to completion:
      // ticks fire on a fixed interval measured from that same start, so using the
      // completion time here would make the next tick arrive before the deadline
      // and skip the connection for a full extra tick.
      await markProviderLimitsSyncAttempted(dueIds, start);
    }
  } catch (error) {
    console.warn("[ProviderLimitsSync] Cycle failed:", (error as Error).message);
  } finally {
    isRunning = false;
  }
}

export function startProviderLimitsSyncScheduler(): void {
  if (schedulerTimer || startupTimer) {
    console.log("[ProviderLimitsSync] Scheduler already running — skipping start");
    return;
  }

  const tickIntervalMs = getProviderLimitsSchedulerTickIntervalMs();
  const apiKeyMinutes = getProviderLimitsApiKeySyncIntervalMinutes();
  const oauthMinutes = getProviderLimitsSyncIntervalMinutes();
  const tickMinutes = Math.min(apiKeyMinutes, oauthMinutes);

  console.log(
    `[ProviderLimitsSync] Scheduler started — interval: ${tickMinutes}m (api-key ${apiKeyMinutes}m, oauth ${oauthMinutes}m)`
  );

  startupTimer = setTimeout(() => {
    startupTimer = null;
    void runProviderLimitsSyncCycle();

    schedulerTimer = setInterval(() => {
      void runProviderLimitsSyncCycle();
    }, tickIntervalMs);
    schedulerTimer.unref?.();
  }, STARTUP_DELAY_MS);

  startupTimer.unref?.();
}
