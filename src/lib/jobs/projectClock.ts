import { resolveDataDir } from "@/lib/dataPaths";
import { getDbInstance } from "@/lib/db/core";
import { readSchedules } from "@/lib/db/projectSchedules";
import { sweepProjects } from "@/lib/jobRegistry/projectDispatch";
import type { JobRegistry } from "@/lib/jobRegistry/registry";

const CLOCK = "project:clock";

// The server assigns leases and records results. Only an explicitly started
// launcher can claim one. An installation with no schedules starts no timer.
export function registerProjectClock(registry: JobRegistry, start = false) {
  if (/^(1|true|yes|on)$/i.test(process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES?.trim() ?? ""))
    return;
  try {
    if (!readSchedules(getDbInstance()).length) return;
  } catch {
    console.warn(new Date().toISOString(), "WARNING", "Project schedules unavailable at startup");
    return;
  }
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
        if (!readSchedules(db).length) {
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
