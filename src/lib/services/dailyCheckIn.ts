import {
  claimCodeBuddyCnDailyCredit,
  claimQoderDailyCredit,
  claimWorkbuddyDailyCredit,
  getQoderCheckInMachineId,
} from "@omniroute/open-sse/services/usage/dailyCheckIn.ts";
import { logger } from "@omniroute/open-sse/utils/logger.ts";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import {
  dailyCheckInDay,
  finishDailyCheckIn,
  getEnabledDailyCheckInProviders,
  maySendDailyCheckIn,
  reserveDailyCheckIn,
} from "@/lib/db/dailyCheckIn";
import { isExclusiveConnectionActivelyLeased } from "@/lib/db/exclusiveConnectionLeases";
import { getProviderConnections } from "@/lib/db/providers";
import { resolveProxyForConnection } from "@/lib/db/settings";
import { isBackgroundServicesDisabled } from "@/lib/env/backgroundServices";
import type { DailyCheckInOutcome, DailyCheckInProvider } from "@/shared/constants/dailyCheckIn";
import { isBannedTestStatus } from "@/shared/utils/parkedStatus";

const CHECK_IN_INTERVAL_MS = 5 * 60 * 1000;
const log = logger("DAILY_CHECK_IN");
const claims = {
  "codebuddy-cn": claimCodeBuddyCnDailyCredit,
  qoder: claimQoderDailyCredit,
  workbuddy: claimWorkbuddyDailyCredit,
};
let running = false;
let timer: ReturnType<typeof setInterval> | undefined;

type Connection = Awaited<ReturnType<typeof getProviderConnections>>[number];

function readCheckInCredentials(connection: Connection, provider: DailyCheckInProvider) {
  const { accessToken, providerSpecificData } = connection;
  const data =
    typeof providerSpecificData === "object" && providerSpecificData !== null
      ? (providerSpecificData as Record<string, unknown>)
      : undefined;
  if (typeof accessToken !== "string" || !accessToken.trim()) return null;
  if (provider === "qoder" && !getQoderCheckInMachineId(data)) return null;
  return { accessToken: accessToken.trim(), providerSpecificData: data };
}

async function checkInConnection(connection: Connection, provider: DailyCheckInProvider) {
  const id = connection.id;
  if (typeof id !== "string" || isExclusiveConnectionActivelyLeased(id)) return;
  const credentials = readCheckInCredentials(connection, provider);
  if (!credentials) return;
  const day = dailyCheckInDay();
  if (!reserveDailyCheckIn(id, provider, day)) return;

  const canSend = () =>
    maySendDailyCheckIn(id, provider, day) && !isExclusiveConnectionActivelyLeased(id);
  let outcome: DailyCheckInOutcome = "failed";
  try {
    const proxy = await resolveProxyForConnection(id);
    outcome = await runWithProxyContext(proxy?.proxy ?? null, () =>
      claims[provider](credentials, canSend)
    );
  } catch {
    // Transport errors are ambiguous: keep the reservation when the request may have reached the provider.
    log.warn("Daily credit request failed", { provider, connectionId: id });
  }
  finishDailyCheckIn(id, day, outcome);
}

export async function runDailyCheckIn(): Promise<void> {
  if (running || isBackgroundServicesDisabled()) return;
  running = true;
  try {
    for (const provider of getEnabledDailyCheckInProviders()) {
      const connections = await getProviderConnections({
        provider,
        isActive: true,
        authType: "oauth",
      });
      for (const connection of connections) {
        if (isBannedTestStatus(connection.testStatus)) continue;
        await checkInConnection(connection, provider);
      }
    }
  } finally {
    running = false;
  }
}

export function startDailyCheckIn(): void {
  if (timer || isBackgroundServicesDisabled()) return;
  const tick = () => {
    void runDailyCheckIn().catch(() => log.warn("Could not complete daily credit check-in"));
  };
  timer = setInterval(tick, CHECK_IN_INTERVAL_MS);
  timer.unref();
  tick();
}
