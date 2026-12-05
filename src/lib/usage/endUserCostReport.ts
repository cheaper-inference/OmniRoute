import { z } from "zod";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { readEndUserCostRows } from "@/lib/db/endUserCosts";
import { evaluateAccessTokenAuth } from "@/server/authz/accessTokenAuth";
import { opaqueUserId, readEndUserPolicy } from "./verifiedEndUser";

const utcTimestamp = z.iso
  .datetime({ precision: 3 })
  .refine((value) => Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value);
const query = z
  .object({ view: z.literal("endUserCosts"), startDate: utcTimestamp, endDate: utcTimestamp })
  .strict();
const maxWindowMs = 31 * 24 * 60 * 60 * 1000;
const maximumGroups = 1001; // Includes an optional unattributed group.
const cliTokenId = /^tok_[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function reply(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function reportError(status: number, message: string) {
  return reply(buildErrorBody(status, message), status);
}

function parsePeriod(url: URL) {
  // Strict keys and arity prevent repeated parameters or an injected key scope.
  const entries = [...url.searchParams.entries()];
  if (
    url.search.length > 256 ||
    entries.length !== 3 ||
    new Set(url.searchParams.keys()).size !== 3
  )
    return null;
  const result = query.safeParse(Object.fromEntries(entries));
  if (!result.success) return null;
  const { startDate, endDate } = result.data;
  const span = Date.parse(endDate) - Date.parse(startDate);
  return span > 0 && span <= maxWindowMs ? { startDate, endDate } : null;
}

type Group = {
  endUserId: string | null;
  requests: number;
  unpricedRequests: number;
  recordedCostUsd: number;
};

function groupCosts(rows: NonNullable<ReturnType<typeof readEndUserCostRows>>) {
  const groups = new Map<string | null, Group>();
  for (const row of rows) {
    const verifiedShape = opaqueUserId.safeParse(row.endUserId);
    const endUserId = verifiedShape.success ? verifiedShape.data : null;
    let group = groups.get(endUserId);
    if (!group) {
      if (groups.size === maximumGroups) return null;
      group = { endUserId, requests: 0, unpricedRequests: 0, recordedCostUsd: 0 };
      groups.set(endUserId, group);
    }
    group.requests++;
    const cost = row.recordedCostUsd;
    if (cost === null || !Number.isFinite(cost) || cost < 0) group.unpricedRequests++;
    else group.recordedCostUsd += cost;
    if (!Number.isFinite(group.recordedCostUsd)) return null;
  }
  return [...groups.values()].sort((a, b) => b.recordedCostUsd - a.recordedCostUsd);
}

/** A separately scoped report. It must not pass through the shared analytics cache. */
export function getEndUserCostReport(request: Request, url: URL): Response {
  const policy = readEndUserPolicy();
  const tokenId = process.env.OPENWEBUI_USAGE_REPORTING_TOKEN_ID;
  if (!policy || !tokenId || !cliTokenId.test(tokenId)) return reportError(404, "Not found");

  const auth = evaluateAccessTokenAuth(request, "read");
  if (auth.kind === "error") return reportError(503, "Reporting unavailable");
  if (auth.kind === "absent" || auth.kind === "invalid")
    return reportError(401, "Authentication required");
  if (auth.kind !== "ok" || auth.scope !== "read" || auth.id !== tokenId)
    return reportError(403, "Reporting access denied");
  const period = parsePeriod(url);
  if (!period) return reportError(400, "Invalid reporting period");

  try {
    const rows = readEndUserCostRows(policy.keyIds, period.startDate, period.endDate);
    const grouped = rows ? groupCosts(rows) : null;
    if (!grouped) return reportError(422, "Use a shorter reporting period");
    return reply({
      version: 1,
      currency: "USD",
      costBasis: "recorded",
      coverage: "retained-raw-rows",
      window: period,
      rows: grouped,
    });
  } catch {
    return reportError(503, "Reporting unavailable");
  }
}
