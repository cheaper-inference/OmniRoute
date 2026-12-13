import { resolveDataDir } from "@/lib/dataPaths";
import { getDbInstance } from "@/lib/db/core";
import { readSchedules, pendingDeliveries } from "@/lib/db/projectSchedules";
import { syncProjectActivity } from "@/lib/jobRegistry/projectActivity";
import { sweepProjects } from "@/lib/jobRegistry/projectDispatch";
import type { JobRegistry } from "@/lib/jobRegistry/registry";

const CLOCK = "project:clock";
function hasWork(db: ReturnType<typeof getDbInstance>) {
  return readSchedules(db).length > 0 || pendingDeliveries(db, 1).length > 0;
}

// The server assigns leases and records results. Only an explicitly started
// launcher can claim one. An installation with no schedules starts no timer.
export function registerProjectClock(registry: JobRegistry, start = false) {
  if (/^(1|true|yes|on)$/i.test(process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES?.trim() ?? ""))
    return;
  try {
    const db = getDbInstance();
    syncProjectActivity(db, resolveDataDir());
    if (!hasWork(db)) {
      registry.stop(CLOCK);
      return;
    }
    startClock(registry, start);
  } catch {
    console.warn(new Date().toISOString(), "WARNING", "Project schedules unavailable at startup");
    registry.retryStart(CLOCK, () => registerProjectClock(registry, true), 10000);
  }
}

function startClock(registry: JobRegistry, start: boolean) {
  const timestamp = new Date().toISOString();
  registry.register({
    id: CLOCK,
    type: "interval",
    cron: null,
    intervalMs: 10000,
    enabled: true,
    envFlag: null,
    config: {},
    createdAt: timestamp,
    updatedAt: timestamp,
    handler: async () => {
      try {
        const db = getDbInstance();
        if (!hasWork(db)) {
          registry.stop(CLOCK);
          return { success: true };
        }
        return { success: true, recordsAffected: sweepProjects(db, resolveDataDir(), Date.now()) };
      } catch {
        return { success: false, error: "Project clock unavailable" };
      }
    },
  });
  if (start) registry.start(CLOCK);
}
