import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { resolveDataDir } from "@/lib/dataPaths";
import { getDbInstance } from "@/lib/db/core";
import { readSchedules } from "@/lib/db/projectSchedules";
import { getJobRegistry } from "@/lib/jobRegistry";
import { changeSchedule, mutationSchema } from "@/lib/jobRegistry/projectDispatch";
import { readGrants } from "@/lib/jobRegistry/projectInbox";
import { scheduleTimes, scopeId } from "@/lib/jobRegistry/projectPlan";
import { registerProjectClock } from "@/lib/jobs/projectClock";
import { isLoopbackRequest } from "@/shared/utils/apiAuth";
import {
  DASHBOARD_SESSION_COOKIE,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };
const reply = (body: unknown) => NextResponse.json(body, { headers });
const fail = (status: number, message: string) =>
  NextResponse.json(buildErrorBody(status, message), { status, headers });
const preview = z
  .object({
    action: z.literal("preview"),
    cron: z.string().max(80),
    timezone: z.string().min(1).max(64),
  })
  .strict();

// Derive exactly the same private audience as the version 1 activity inbox.
// Management keys and a client-supplied owner never authorize project access.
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

async function audience(request: NextRequest) {
  if (!isLoopbackRequest(request)) return null;
  const session = await verifyDashboardSessionToken(
    request.cookies.get(DASHBOARD_SESSION_COOKIE)?.value
  );
  return activityOwner(session);
}

export async function GET(request: NextRequest) {
  const owner = await audience(request);
  if (!owner) return fail(403, "Sign in on the local dashboard");
  try {
    const schedules = readSchedules(getDbInstance(), owner);
    const id = request.nextUrl.searchParams.get("evidence");
    if (id !== null) {
      const evidence =
        scopeId.safeParse(id).success &&
        schedules.flatMap((row) => row.history).find((report) => report.id === id);
      return evidence ? reply(evidence) : fail(404, "Result unavailable");
    }
    return reply({ owner, schedules, grants: readGrants(resolveDataDir(), owner, Date.now()) });
  } catch {
    return fail(503, "Project schedules unavailable");
  }
}

export async function POST(request: NextRequest) {
  const owner = await audience(request);
  if (!owner) return fail(403, "Sign in on the local dashboard");
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return fail(415, "Expected JSON");
  if (Number(request.headers.get("content-length")) > 32768) return fail(413, "Request too large");
  try {
    const body = await request.text();
    if (body.length > 32768) return fail(413, "Request too large");
    const value: unknown = JSON.parse(body);
    const now = Date.now();
    const check = preview.safeParse(value);
    if (check.success)
      return reply({ times: scheduleTimes(check.data.cron, check.data.timezone, now) });
    const action = mutationSchema.safeParse(value);
    if (!action.success) return fail(400, "Check the schedule and approval");
    const row = changeSchedule(getDbInstance(), resolveDataDir(), owner, action.data, now);
    if (row && !row.paused) registerProjectClock(getJobRegistry(), true);
    return reply({ id: row?.id ?? null });
  } catch {
    return fail(409, "Check the schedule, refresh the runner and retry");
  }
}
