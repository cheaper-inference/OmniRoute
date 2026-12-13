import { getDbInstance } from "./core";

interface StatementLike<TRow = unknown> {
  all: (...params: unknown[]) => TRow[];
  get: (...params: unknown[]) => TRow | undefined;
  run: (...params: unknown[]) => { changes?: number };
}

interface DbLike {
  prepare: <TRow = unknown>(sql: string) => StatementLike<TRow>;
}

interface QuotaObservation {
  resetAt: string | null;
  remainingPercentage: number | null;
}

interface ResetEventInput {
  provider: string;
  connectionId: string;
  windowKey: string;
  currentResetAt: string | null;
  currentRemainingPercentage: number | null;
  previousObservation?: QuotaObservation | null;
  observedAt?: string;
}

interface ResetEventWindowRow {
  windowStartedAt: string;
  windowResetsAt: string;
  observedAt: string;
}

interface QuotaSnapshotObservationRow {
  nextResetAt: string | null;
  remainingPercentage: number | null;
}

interface QuotaSnapshotWindowRow {
  nextResetAt: string | null;
  remainingPercentage: number | null;
  createdAt: string | null;
}

/** Reset events are recorded for weekly windows only (`isPrimaryWeeklyWindow`). */
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export interface ProviderQuotaWindowStart {
  windowStartIso: string;
  source: "recorded_reset_event" | "observed_snapshot_reset";
}

function toNumberOrNull(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function clampPercent(value: number | null): number | null {
  if (value === null || !Number.isFinite(value)) return null;
  return Math.max(0, Math.min(100, value));
}

function usedPercent(remainingPercentage: number | null): number | null {
  const remaining = clampPercent(remainingPercentage);
  return remaining === null ? null : Math.max(0, Math.min(100, 100 - remaining));
}

function isResetDrop(
  previousUsedPercentage: number | null,
  currentUsedPercentage: number
): boolean {
  if (previousUsedPercentage === null) return false;
  const droppedToResetFloor =
    currentUsedPercentage <= 1 && previousUsedPercentage > currentUsedPercentage;
  const significantDrop = previousUsedPercentage - currentUsedPercentage >= 5;
  return droppedToResetFloor || significantDrop;
}

function parseResetIso(value: string | null): string | null {
  if (!value) return null;
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed)) return null;
  return new Date(parsed).toISOString();
}

function resetDay(value: string | null): string | null {
  const iso = parseResetIso(value);
  return iso ? iso.slice(0, 10) : null;
}

function normalizeWindowKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function isPrimaryWeeklyWindow(windowKey: string): boolean {
  const normalized = normalizeWindowKey(windowKey);
  return (
    (normalized.includes("weekly") || normalized.includes("7d")) && !normalized.includes("sonnet")
  );
}

function getLatestSnapshotObservation(
  connectionId: string,
  windowKey: string
): QuotaObservation | null {
  const db = getDbInstance() as unknown as DbLike;
  try {
    const row = db
      .prepare<QuotaSnapshotObservationRow>(
        `
        SELECT
          next_reset_at as nextResetAt,
          remaining_percentage as remainingPercentage
        FROM quota_snapshots
        WHERE connection_id = ?
          AND LOWER(window_key) = LOWER(?)
          AND next_reset_at IS NOT NULL
        ORDER BY created_at DESC, id DESC
        LIMIT 1
      `
      )
      .get(connectionId, windowKey);
    if (!row) return null;
    return {
      resetAt: row.nextResetAt,
      remainingPercentage: toNumberOrNull(row.remainingPercentage),
    };
  } catch (error: unknown) {
    if (error instanceof Error && error.message.includes("no such table")) return null;
    throw error;
  }
}

/**
 * When a weekly window that restarted ahead of its schedule began: by the time the reset was
 * observed, and no later than one week before its new reset (a poll sees a reset after it
 * happened). This covers a window restarted early (a reset the account redeems upstream) and
 * a rolling window nobody has used yet, whose reset time slides forward with the clock.
 */
function earlyWindowStart(observedAt: string, newResetIso: string): string {
  const latestStartMs = Date.parse(newResetIso) - WEEK_MS;
  return Number.isFinite(latestStartMs) && latestStartMs < Date.parse(observedAt)
    ? new Date(latestStartMs).toISOString()
    : observedAt;
}

/**
 * When a window whose reset time moved forward began. On a scheduled rollover the previous
 * window ended at its reset time, so the new one began there (polls see it later). Otherwise
 * the previous reset time is still in the future and the window restarted ahead of schedule.
 */
function movedWindowStart(
  previousResetIso: string,
  observedAt: string,
  newResetIso: string
): string {
  return Date.parse(previousResetIso) <= Date.parse(observedAt)
    ? previousResetIso
    : earlyWindowStart(observedAt, newResetIso);
}

export function recordProviderQuotaResetEventIfChanged(input: ResetEventInput): void {
  if (!input.connectionId || !input.windowKey || !isPrimaryWeeklyWindow(input.windowKey)) return;

  const currentResetIso = parseResetIso(input.currentResetAt);
  if (!currentResetIso) return;

  const previous =
    input.previousObservation ?? getLatestSnapshotObservation(input.connectionId, input.windowKey);
  const previousResetIso = parseResetIso(previous?.resetAt ?? null);
  if (!previousResetIso) return;

  const previousResetMs = Date.parse(previousResetIso);
  const currentResetMs = Date.parse(currentResetIso);
  if (!Number.isFinite(previousResetMs) || !Number.isFinite(currentResetMs)) return;

  const previousRemaining = clampPercent(toNumberOrNull(previous?.remainingPercentage));
  const currentRemaining = clampPercent(toNumberOrNull(input.currentRemainingPercentage));
  const observedAt = parseResetIso(input.observedAt ?? null) ?? new Date().toISOString();
  const previousUsed = usedPercent(previousRemaining);
  const currentUsed = usedPercent(currentRemaining);
  const resetMovedForward =
    currentResetMs > previousResetMs && resetDay(previousResetIso) !== resetDay(currentResetIso);
  const resetObservedWithinSameResetAt =
    resetDay(previousResetIso) === resetDay(currentResetIso) &&
    currentUsed !== null &&
    isResetDrop(previousUsed, currentUsed);

  if (!resetMovedForward && !resetObservedWithinSameResetAt) return;

  const windowStartedAt = resetMovedForward
    ? movedWindowStart(previousResetIso, observedAt, currentResetIso)
    : observedAt;

  try {
    const db = getDbInstance() as unknown as DbLike;
    const insertResult = db
      .prepare(
        `
      INSERT OR IGNORE INTO provider_quota_reset_events
        (provider, connection_id, window_key, window_started_at, window_resets_at,
         observed_at, previous_remaining_percentage, new_remaining_percentage,
         previous_used_percentage, new_used_percentage, raw_data)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `
      )
      .run(
        input.provider,
        input.connectionId,
        input.windowKey,
        windowStartedAt,
        currentResetIso,
        observedAt,
        previousRemaining,
        currentRemaining,
        previousUsed,
        currentUsed,
        null
      ) as { changes?: number } | undefined;

    if ((insertResult?.changes ?? 0) > 0) {
      try {
        db.prepare(
          `UPDATE provider_connections
           SET rate_limited_until = NULL,
               error_code = NULL,
               last_error = NULL,
               last_error_at = NULL
           WHERE id = ? AND rate_limited_until IS NOT NULL`
        ).run(input.connectionId);
      } catch {
        // Best-effort cooldown invalidation; provider_connections may not exist in isolated unit DBs
      }
    }
  } catch (error: unknown) {
    if (error instanceof Error && error.message.includes("no such table")) return;
    throw error;
  }
}

/**
 * A recorded refill is positive recovery evidence only if it was observed after
 * the particular 429. A regular usage poll is not a replacement for this proof.
 * Do not reuse events from a previous cooldown or another connection.
 */
export function hasObservedClaudeQuotaResetAfter(
  connectionId: string,
  cooldownWrittenAt: string | null | undefined,
  nowMs = Date.now()
): boolean {
  const afterMs = Date.parse(cooldownWrittenAt ?? "");
  if (!connectionId || !Number.isFinite(afterMs) || afterMs > nowMs) return false;
  try {
    const db = getDbInstance() as unknown as DbLike;
    const rows = db
      .prepare<{ observedAt: string }>(
        `SELECT observed_at AS observedAt FROM provider_quota_reset_events
       WHERE connection_id = ? AND LOWER(provider) = 'claude'
         -- Only the global weekly window can prove that the account-wide 429
         -- recovered. A model-specific Opus/Haiku weekly refill is insufficient.
         AND LOWER(TRIM(window_key)) IN ('weekly', 'weekly (7d)', '7d')
         AND previous_remaining_percentage IS NOT NULL
         AND new_remaining_percentage > previous_remaining_percentage
         AND new_remaining_percentage > 0
         AND observed_at > ? AND observed_at <= ?
       ORDER BY observed_at DESC, id DESC LIMIT 1`
      )
      .all(connectionId, new Date(afterMs).toISOString(), new Date(nowMs).toISOString());
    return rows.some((row) => {
      const time = Date.parse(row.observedAt);
      return Number.isFinite(time) && time > afterMs && time <= nowMs;
    });
  } catch (error: unknown) {
    if (error instanceof Error && error.message.includes("no such table")) return false;
    throw error;
  }
}

/**
 * A recorded window start. A start after its own observation can only come from a version that
 * dated an early-restarted window from the previous, still future, reset time; such a row is
 * read with the rule that records it now.
 */
function recordedWindowStartIso(row: ResetEventWindowRow): string | null {
  const startedAt = parseResetIso(row.windowStartedAt);
  const observedAt = parseResetIso(row.observedAt);
  const resetsAt = parseResetIso(row.windowResetsAt);
  if (!startedAt || !observedAt || !resetsAt || Date.parse(startedAt) <= Date.parse(observedAt))
    return startedAt;
  return earlyWindowStart(observedAt, resetsAt);
}

function getRecordedQuotaWindowStartIso(
  connectionId: string,
  targetResetAtIso: string,
  nowMs = Date.now()
): string | null {
  if (!connectionId || !targetResetAtIso) return null;
  const targetDay = resetDay(targetResetAtIso);
  if (!targetDay) return null;

  const db = getDbInstance() as unknown as DbLike;
  const nowIso = new Date(nowMs).toISOString();

  try {
    const rows = db
      .prepare<ResetEventWindowRow>(
        `
        SELECT
          window_started_at as windowStartedAt,
          window_resets_at as windowResetsAt,
          observed_at as observedAt
        FROM provider_quota_reset_events
        WHERE connection_id = @connectionId
          AND LOWER(window_key) LIKE '%weekly%'
          AND LOWER(window_key) NOT LIKE '%sonnet%'
          AND observed_at <= @nowIso
        ORDER BY observed_at DESC, id DESC
      `
      )
      .all({ connectionId, nowIso });

    for (const row of rows) {
      if (resetDay(row.windowResetsAt) === targetDay) return recordedWindowStartIso(row);
    }
    return null;
  } catch (error: unknown) {
    if (error instanceof Error && error.message.includes("no such table")) return null;
    throw error;
  }
}

function getObservedQuotaWindowStartIso(
  connectionId: string,
  targetResetAtIso: string,
  nowMs = Date.now()
): { windowStartIso: string; resetDrop: boolean } | null {
  if (!connectionId || !targetResetAtIso) return null;
  const targetDay = resetDay(targetResetAtIso);
  if (!targetDay) return null;

  const db = getDbInstance() as unknown as DbLike;
  const nowIso = new Date(nowMs).toISOString();

  try {
    const rows = db
      .prepare<QuotaSnapshotWindowRow>(
        `
        SELECT
          next_reset_at as nextResetAt,
          remaining_percentage as remainingPercentage,
          created_at as createdAt
        FROM quota_snapshots
        WHERE connection_id = @connectionId
          AND LOWER(window_key) LIKE '%weekly%'
          AND LOWER(window_key) NOT LIKE '%sonnet%'
          AND created_at <= @nowIso
        ORDER BY created_at ASC, id ASC
      `
      )
      .all({ connectionId, nowIso });

    let firstObservedIso: string | null = null;
    let resetDropIso: string | null = null;
    let previousUsedPercentage: number | null = null;

    for (const row of rows) {
      const createdIso = parseResetIso(row.createdAt);
      if (!createdIso || resetDay(row.nextResetAt) !== targetDay) continue;

      if (!firstObservedIso) firstObservedIso = createdIso;

      const currentUsedPercentage = usedPercent(clampPercent(row.remainingPercentage));
      if (currentUsedPercentage !== null) {
        if (isResetDrop(previousUsedPercentage, currentUsedPercentage)) {
          resetDropIso = createdIso;
        }
        previousUsedPercentage = currentUsedPercentage;
      }
    }

    if (resetDropIso) return { windowStartIso: resetDropIso, resetDrop: true };
    if (firstObservedIso) return { windowStartIso: firstObservedIso, resetDrop: false };
    return null;
  } catch (error: unknown) {
    if (error instanceof Error && error.message.includes("no such table")) return null;
    throw error;
  }
}

/**
 * When the weekly window that resets at `targetResetAtIso` began, from the recorded reset
 * events or, failing those, the snapshot history.
 */
export function getProviderQuotaWindowStart(
  connectionId: string,
  targetResetAtIso: string,
  nowMs = Date.now()
): ProviderQuotaWindowStart | null {
  const recordedIso = getRecordedQuotaWindowStartIso(connectionId, targetResetAtIso, nowMs);
  const observed = getObservedQuotaWindowStartIso(connectionId, targetResetAtIso, nowMs);

  if (!recordedIso && !observed) return null;
  if (!recordedIso && observed) {
    return { windowStartIso: observed.windowStartIso, source: "observed_snapshot_reset" };
  }
  if (recordedIso && !observed) {
    return { windowStartIso: recordedIso, source: "recorded_reset_event" };
  }

  const recordedMs = Date.parse(recordedIso!);
  const observedMs = Date.parse(observed!.windowStartIso);
  if (
    observed!.resetDrop &&
    Number.isFinite(recordedMs) &&
    Number.isFinite(observedMs) &&
    observedMs > recordedMs
  ) {
    return { windowStartIso: observed!.windowStartIso, source: "observed_snapshot_reset" };
  }

  return { windowStartIso: recordedIso!, source: "recorded_reset_event" };
}

/** `getProviderQuotaWindowStart` as an ISO timestamp, or null when the start is unknown. */
export function getProviderQuotaWindowStartIso(
  connectionId: string,
  targetResetAtIso: string,
  nowMs = Date.now()
): string | null {
  return getProviderQuotaWindowStart(connectionId, targetResetAtIso, nowMs)?.windowStartIso ?? null;
}
