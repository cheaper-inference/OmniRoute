import type {
  ActivityAttempt,
  ActivityCoverage,
  ActivityRequest,
  ActivityScope,
  OrchestrationActivityQuery,
  OrchestrationActivitySnapshot,
} from "@omniroute/open-sse/services/orchestrationActivityTypes.ts";
import { resolveCallLogRetentionDays } from "@/lib/usage/callLogRetention";
import { getDbInstance, isBuildPhase, isCloud } from "./core";
import {
  activityRef,
  createActivityRequest,
  mergeActivityAttempt,
  type ActivityAttemptObservation,
  type ActivityRequestFinish,
  type ActivityRequestStart,
} from "./orchestrationActivityRecords";
import {
  readOwnedOrchestrationTaskBudget,
  supportsSharedOrchestrationDatabase,
} from "./orchestrationTasks";

type ActivityDb = ReturnType<typeof getDbInstance>;
type RequestRow = {
  request_id: string;
  owner_id: string;
  binding_id: string | null;
  started_at: number;
  updated_at: number;
  metadata_json: string;
};
type AttemptRow = { request_id: string; updated_at: number; metadata_json: string };
type ActivitySelection = {
  ownerId: string;
  bindingId?: string;
  requestId?: string;
  oldest: number;
};

const MAX_REQUEST_PAGE = 30;
const MAX_ATTEMPT_PAGE = 200;
const DAY_MS = 86_400_000;

export function activityRetentionCutoff(now: number): number {
  return now - resolveCallLogRetentionDays() * DAY_MS;
}

export function recordOrchestrationActivityRequest(input: ActivityRequestStart): void {
  if (isCloud || isBuildPhase || input.noLog) return;
  if (!activityRef(input.requestId) || !activityRef(input.ownerId)) return;
  const row = createActivityRequest(input);
  getDbInstance()
    .prepare(
      `INSERT OR IGNORE INTO orchestration_activity_requests
         (request_id, owner_id, binding_id, started_at, updated_at, metadata_json)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(
      row.id,
      input.ownerId,
      activityRef(input.bindingId),
      row.startedAt,
      row.startedAt,
      JSON.stringify(row)
    );
}

export function finishOrchestrationActivityRequest(
  ownerId: string,
  requestId: string,
  result: ActivityRequestFinish
): void {
  if (isCloud || isBuildPhase) return;
  const db = getDbInstance();
  db.prepare(
    `UPDATE orchestration_activity_requests
       SET ended_at = @endedAt, updated_at = max(updated_at, @endedAt),
           metadata_json = json_set(metadata_json, '$.endedAt', @endedAt, '$.status', @status,
             '$.outcome', @outcome, '$.gatewayCache', @gatewayCache)
       WHERE request_id = @requestId AND owner_id = @ownerId AND ended_at IS NULL`
  ).run({
    ownerId,
    requestId,
    endedAt: result.endedAt,
    status: result.status ?? null,
    outcome: result.outcome ?? "completed",
    gatewayCache: result.gatewayCache ?? "unknown",
  });
}

/** Update one existing ledger attempt's display metadata. No reservation state is written here. */
export function recordOrchestrationActivityAttempt(input: ActivityAttemptObservation): void {
  if (isCloud || isBuildPhase || !activityRef(input.attemptId)) return;
  const db = getDbInstance();
  db.transaction(() => {
    const owner = db
      .prepare(
        "SELECT owner_id FROM orchestration_activity_requests WHERE request_id = ? AND owner_id = ?"
      )
      .get(input.requestId, input.ownerId);
    if (!owner) return;
    const existing = db
      .prepare(
        `SELECT metadata_json FROM orchestration_activity_attempts
       WHERE request_id = ? AND attempt_id = ?`
      )
      .get(input.requestId, input.attemptId) as { metadata_json: string } | undefined;
    const previous = existing ? (JSON.parse(existing.metadata_json) as ActivityAttempt) : undefined;
    const attempt = mergeActivityAttempt(input, previous);
    db.prepare(
      `INSERT INTO orchestration_activity_attempts
         (attempt_id, request_id, started_at, updated_at, ended_at, metadata_json)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(attempt_id) DO UPDATE SET
         updated_at = excluded.updated_at, ended_at = excluded.ended_at, metadata_json = excluded.metadata_json
       WHERE orchestration_activity_attempts.request_id = excluded.request_id`
    ).run(
      attempt.id,
      input.requestId,
      attempt.startedAt,
      Date.now(),
      attempt.endedAt,
      JSON.stringify(attempt)
    );
  })();
}

export function linkOrchestrationActivityCallLog(
  callLogId: string,
  requestId: string,
  ownerId: string
): void {
  if (isCloud || isBuildPhase) return;
  getDbInstance()
    .prepare(
      `INSERT OR IGNORE INTO orchestration_activity_call_logs (call_log_id, request_id)
       SELECT logs.id, activity.request_id FROM orchestration_activity_requests AS activity
       JOIN call_logs AS logs ON logs.id = ?
       WHERE activity.request_id = ? AND activity.owner_id = ?`
    )
    .run(callLogId, requestId, ownerId);
}

export function getCallLogOrchestrationActivityId(callLogId: string): string | undefined {
  if (isCloud || isBuildPhase) return undefined;
  try {
    const row = getDbInstance()
      .prepare(
        `SELECT a.request_id FROM orchestration_activity_call_logs l
       JOIN orchestration_activity_requests a ON a.request_id = l.request_id
       WHERE l.call_log_id = ? AND a.started_at >= ?`
      )
      .get(callLogId, activityRetentionCutoff(Date.now())) as
      Pick<RequestRow, "request_id"> | undefined;
    return row?.request_id;
  } catch {
    return undefined;
  }
}

function readRequest(db: ActivityDb, requestId: string, oldest: number): RequestRow | undefined {
  return db
    .prepare(
      `SELECT * FROM orchestration_activity_requests WHERE request_id = ? AND started_at >= ?`
    )
    .get(requestId, oldest) as RequestRow | undefined;
}

function pageLimit(limit: number | undefined): number {
  return Number.isInteger(limit) && limit && limit > 0 ? Math.min(MAX_REQUEST_PAGE, limit) : 20;
}

function readCursor(value: string | undefined): { timestamp: number; id: string } | null {
  if (!value) return null;
  const [stamp, ...rest] = value.split(".");
  const id = rest.join(".");
  const timestamp = Number(stamp);
  return rest.length === 1 && activityRef(id) && Number.isSafeInteger(timestamp) && timestamp > 0
    ? { timestamp, id }
    : null;
}

function selectRequests(
  db: ActivityDb,
  selection: ActivitySelection,
  query: OrchestrationActivityQuery
) {
  const cursor = readCursor(query.cursor);
  const limit = pageLimit(query.limit);
  const rows = db
    .prepare(
      `SELECT * FROM orchestration_activity_requests
     WHERE owner_id = @ownerId AND started_at >= @oldest
       AND ((@bindingId IS NOT NULL AND binding_id = @bindingId) OR request_id = @requestId)
       AND (@before IS NULL OR (started_at, request_id) < (@before, @beforeId))
     ORDER BY started_at DESC, request_id DESC LIMIT @limit`
    )
    .all({
      ownerId: selection.ownerId,
      oldest: selection.oldest,
      bindingId: selection.bindingId ?? null,
      requestId: selection.requestId ?? null,
      before: cursor?.timestamp ?? null,
      beforeId: cursor?.id ?? null,
      limit: limit + 1,
    }) as RequestRow[];
  const page = rows.slice(0, limit);
  const last = page.at(-1);
  return {
    page,
    nextCursor: last && rows.length > limit ? `${last.started_at}.${last.request_id}` : null,
  };
}

function selectAttempts(db: ActivityDb, page: RequestRow[]): AttemptRow[] {
  return db
    .prepare(
      `SELECT request_id, updated_at, metadata_json FROM orchestration_activity_attempts
     WHERE request_id IN (SELECT value FROM json_each(?))
     ORDER BY started_at DESC, attempt_id DESC LIMIT ?`
    )
    .all(JSON.stringify(page.map((row) => row.request_id)), MAX_ATTEMPT_PAGE + 1) as AttemptRow[];
}

function readUsageCoverage(db: ActivityDb, selection: ActivitySelection): ActivityCoverage {
  const row = db
    .prepare(
      `WITH scoped_requests AS (
       SELECT request_id FROM orchestration_activity_requests
       WHERE owner_id = @ownerId AND started_at >= @oldest
         AND ((@bindingId IS NOT NULL AND binding_id = @bindingId) OR request_id = @requestId)
     )
     SELECT (SELECT count(*) FROM scoped_requests) AS requests, count(*) AS attempts,
       count(json_extract(a.metadata_json, '$.usage')) AS knownUsageAttempts,
       count(json_extract(a.metadata_json, '$.costUsd')) AS knownCostAttempts,
       sum(json_extract(a.metadata_json, '$.usage.inputTokens')) AS inputTokens,
       sum(json_extract(a.metadata_json, '$.usage.outputTokens')) AS outputTokens,
       sum(json_extract(a.metadata_json, '$.usage.cacheReadTokens')) AS cacheReadTokens,
       sum(json_extract(a.metadata_json, '$.usage.cacheWriteTokens')) AS cacheWriteTokens,
       sum(json_extract(a.metadata_json, '$.usage.reasoningTokens')) AS reasoningTokens,
       sum(json_extract(a.metadata_json, '$.costUsd')) AS knownCostUsd
     FROM orchestration_activity_attempts a JOIN scoped_requests USING (request_id)`
    )
    .get({
      ownerId: selection.ownerId,
      oldest: selection.oldest,
      bindingId: selection.bindingId ?? null,
      requestId: selection.requestId ?? null,
    }) as Omit<ActivityCoverage, "knownUsage"> & ActivityCoverage["knownUsage"];
  const {
    inputTokens,
    outputTokens,
    cacheReadTokens,
    cacheWriteTokens,
    reasoningTokens,
    ...counts
  } = row;
  return {
    ...counts,
    knownUsage: { inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens, reasoningTokens },
  };
}

const NO_SHARED_BUDGET = {
  mode: null,
  deadlineAt: null,
  maxUpstreamCalls: null,
  maxConcurrentAttempts: null,
  maxEstimatedCostUsd: null,
  attemptsConsumed: null,
  attemptsReserved: null,
  activeLeases: null,
  knownCostAttempts: null,
  knownCostUsd: null,
  unknownCostAttempts: null,
  outstandingEstimateUsd: null,
};

function activityScope(
  db: ActivityDb,
  selection: ActivitySelection,
  requests: ActivityRequest[]
): ActivityScope {
  const budget =
    selection.bindingId && supportsSharedOrchestrationDatabase(db)
      ? readOwnedOrchestrationTaskBudget(selection.ownerId, selection.bindingId)
      : null;
  const shared = budget ?? NO_SHARED_BUDGET;
  return {
    id: selection.bindingId ?? selection.requestId ?? "",
    kind: selection.bindingId ? "binding" : "request",
    state: budget?.state ?? requests[0]?.outcome ?? "unavailable",
    mode: shared.mode,
    deadlineAt: shared.deadlineAt,
    maxUpstreamCalls: shared.maxUpstreamCalls,
    maxConcurrentAttempts: shared.maxConcurrentAttempts,
    maxEstimatedCostUsd: shared.maxEstimatedCostUsd,
    attemptsConsumed: shared.attemptsConsumed,
    attemptsReserved: shared.attemptsReserved,
    activeLeases: shared.activeLeases,
    knownCostAttempts: shared.knownCostAttempts,
    knownCostUsd: shared.knownCostAttempts ? shared.knownCostUsd : null,
    unknownCostAttempts: shared.unknownCostAttempts,
    outstandingEstimateUsd: shared.outstandingEstimateUsd,
  };
}

function assembleRequests(page: RequestRow[], attempts: AttemptRow[]): ActivityRequest[] {
  const grouped = new Map<string, ActivityAttempt[]>();
  for (const row of attempts.slice(0, MAX_ATTEMPT_PAGE)) {
    const items = grouped.get(row.request_id) ?? [];
    items.push(JSON.parse(row.metadata_json) as ActivityAttempt);
    grouped.set(row.request_id, items);
  }
  return page.map((row) => ({
    ...(JSON.parse(row.metadata_json) as Omit<ActivityRequest, "attempts">),
    attempts: grouped.get(row.request_id) ?? [],
  }));
}

function buildActivitySnapshot(
  db: ActivityDb,
  selection: ActivitySelection,
  query: OrchestrationActivityQuery,
  now: number
): OrchestrationActivitySnapshot | null {
  const { page, nextCursor } = selectRequests(db, selection, query);
  const attempts = selectAttempts(db, page);
  const requests = assembleRequests(page, attempts);
  const scope = activityScope(db, selection, requests);
  if (!page.length && scope.mode === null) return null;
  return {
    scope,
    requests,
    coverage: readUsageCoverage(db, selection),
    serverTime: now,
    updatedAt: Math.max(
      0,
      ...page.map((row) => row.updated_at),
      ...attempts.map((row) => row.updated_at)
    ),
    nextCursor,
    attemptsTruncated: attempts.length > MAX_ATTEMPT_PAGE,
  };
}

function readActivity(query: OrchestrationActivityQuery, ownerId?: string) {
  const hasBinding = Boolean(activityRef(query.bindingId));
  const hasRequest = Boolean(activityRef(query.requestId));
  if (hasBinding === hasRequest || (query.cursor && !readCursor(query.cursor))) return null;
  const db = getDbInstance();
  const now = Date.now();
  const oldest = activityRetentionCutoff(now);
  return db.transaction(() => {
    const request = query.requestId ? readRequest(db, query.requestId, oldest) : undefined;
    if (query.requestId && (!request || (ownerId !== undefined && ownerId !== request.owner_id)))
      return null;
    const resolvedOwner = ownerId ?? request?.owner_id;
    if (!resolvedOwner) return null;
    const selection = {
      ownerId: resolvedOwner,
      bindingId: query.bindingId ?? request?.binding_id ?? undefined,
      requestId: query.requestId,
      oldest,
    };
    return buildActivitySnapshot(db, selection, query, now);
  })();
}

export function readOwnedOrchestrationActivity(
  ownerId: string,
  query: OrchestrationActivityQuery
): OrchestrationActivitySnapshot | null {
  return activityRef(ownerId) ? readActivity(query, ownerId) : null;
}

/** Management request log details are already protected by the management route guard. */
export function readOrchestrationActivityForLog(
  requestId: string,
  options: Pick<OrchestrationActivityQuery, "limit" | "cursor"> = {}
): OrchestrationActivitySnapshot | null {
  return readActivity({ ...options, requestId });
}
