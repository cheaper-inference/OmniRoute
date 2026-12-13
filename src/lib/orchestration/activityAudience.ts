import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";
import { logger } from "@omniroute/open-sse/utils/logger";
import { resolveDataDir } from "@/lib/dataPaths";
import type { ActivityResponse } from "@/shared/orchestration/activity";
import { isLoopbackRequest } from "@/shared/utils/apiAuth";
import {
  DASHBOARD_SESSION_COOKIE,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";
import { readLauncherSnapshot } from "./launcherActivity";

const log = logger("ACTIVITY_INBOX");

// The dashboard's generic management subject is shared. Prefer a stable
// verified identity, then isolate password-only sessions by their signed inbox scope.
function activityOwner(session: Awaited<ReturnType<typeof verifyDashboardSessionToken>>) {
  if (!session) return null;
  const scope =
    typeof session.inboxScope === "string" && session.inboxScope ? session.inboxScope : session.jti;
  const subject =
    typeof session.passkeyId === "string" && session.passkeyId
      ? ["passkey", session.passkeyId]
      : session.sub
        ? ["subject", session.iss, session.sub]
        : scope
          ? ["session", scope]
          : null;
  if (!subject) return null;
  return createHash("sha256")
    .update(JSON.stringify(["inbox-v1", ...subject]))
    .digest("hex")
    .slice(0, 32);
}

export async function dashboardActivity(request: Request): Promise<ActivityResponse> {
  const token = (request as NextRequest).cookies?.get(DASHBOARD_SESSION_COOKIE)?.value;
  const session = await verifyDashboardSessionToken(token);
  const owner = activityOwner(session);
  const local = !!owner && isLoopbackRequest(request);
  const response: ActivityResponse = { owner, local, events: [], unavailable: false };
  if (local && owner) {
    try {
      const { events, generation } = readLauncherSnapshot(resolveDataDir(), owner);
      response.events = events;
      if (generation !== undefined)
        response.snapshot = { version: 1, generation, count: events.length };
    } catch {
      log.warn("Local activity is unavailable", { at: new Date().toISOString() });
      response.unavailable = true;
    }
  }
  return response;
}
