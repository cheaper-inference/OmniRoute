import { serializeUsageEvidence } from "./storedUsageEvidence";
import { resolveUsageProvenance } from "./callContentProvenance";
/**
 * Deferred retry for usage writes blocked by a locked database.
 *
 * The hot-path writers here are best-effort: the database caps a contended
 * write at 2 s (`busy_timeout = 2000` in `src/lib/db/core.ts`) so a busy disk
 * cannot freeze the event loop. When a write still meets a lock, the first
 * failure is swallowed silently and the entry is attempted again after a
 * short delay, off the request path (`setTimeout`, never awaited). The generic
 * scheduler runs one retry. A usage row is billing data, so its writer keeps
 * retrying on a backoff (`USAGE_RETRY_DELAYS_MS`, about 31 s in all, for a
 * second writer process that holds the lock longer than one retry). After the
 * last retry the existing log line is written and the row is dropped. Any
 * other error keeps the current behaviour: logged at once, never retried. If
 * the server stops during the wait the row is lost as before, on a
 * best-effort basis (the timer never keeps the loop alive).
 *
 * @module lib/usage/usageWriteRetry
 */

import { moneyForWrite } from "./moneyRound";
import { getDbInstance } from "../db/core";
import { resolveBillingTeamIdForApiKeyAt } from "../db/teams";
import { resolveProviderId } from "@/shared/constants/providers";
import { recordPersistedUsageMetrics } from "@/lib/observability/usageMetrics";
import {
  resolveOrphanedUsageAccountIdentity,
  resolveUsageAccountIdentity,
} from "./accountIdentity";
import { normalizeServiceTier } from "./usageHistory/helpers";
import { readReportedCost } from "./creditMeteredProviders";
import { emitUsageRecorded } from "./usageEvents";
import {
  getLoggedInputTokens,
  getLoggedOutputTokens,
  getPromptCacheCreationTokensOrNull,
  getPromptCacheReadTokensOrNull,
  getReasoningTokens,
} from "./tokenAccounting";
import { backfillDuplicateUsageEntry } from "./usageHistory/duplicateEntry";
import { recordAgentSession } from "./usageHistory/agentSessionUsage";
import { saveSessionTurn } from "./usageHistory/sessionTurn";
import type { AgentSessionUsage } from "../db/agentSessions";
import type { UsageEntry } from "./usageHistory";

/** Delay before the single deferred attempt. Internal, not user-facing. */
const RETRY_DELAY_MS = 1000;

/** Waits before each retry of a locked usage write: 5 retries, about 31 s in all. */
export const USAGE_RETRY_DELAYS_MS: readonly number[] = [1000, 2000, 4000, 8000, 16000];

/**
 * True when the error is a database lock, in any shape the supported drivers
 * report it. Restricted to locks: only a lock is expected to clear within the
 * retry delay. Lock classification mirrors the lock subset of the probe
 * classifier and the busy checker (drivers report plain "database is locked"
 * while better-sqlite3 carries the name in `code` and node:sqlite the numeric
 * primary code in `errcode`, extended codes in the high bits).
 */
export function isWriteLockError(error: unknown): boolean {
  const details = error as { code?: unknown; errcode?: unknown; message?: unknown } | null;
  const code = details?.code ?? details?.errcode;
  if (typeof code === "string" && isLockCodeName(code)) return true;
  if (typeof code === "number" && isLockCodeNumber(code)) return true;
  const message = error instanceof Error ? error.message : String(details?.message ?? error);
  return isLockMessage(message);
}

function isLockCodeName(code: string): boolean {
  return /^SQLITE_(BUSY|LOCKED)/.test(code);
}

function isLockCodeNumber(code: number): boolean {
  const primary = code & 0xff;
  return primary === 5 || primary === 6;
}

function isLockMessage(message: string): boolean {
  return /database(?: table| schema)? is (?:locked|busy)|SQLITE_BUSY|SQLITE_LOCKED/i.test(message);
}

/**
 * Legacy natural-key dedup stays on unless the caller owns a physical attempt.
 * `agentSession` holds the request's agent-session counters, priced by the caller before
 * the write; the session is upserted in the same transaction as the row it is linked to.
 * `sessionTurn` is the redacted turn transcript stored on that session, when it may be logged.
 */
export type UsageWriteOptions = {
  deduplicate?: boolean;
  agentSession?: AgentSessionUsage | null;
  sessionTurn?: SessionTurn;
};

type SessionTurn = Parameters<typeof saveSessionTurn>[2];

/**
 * Single write attempt. Throws on failure so the caller decides between a
 * deferred retry (lock) and an immediate log (anything else).
 *
 * `deduplicate: false` is the image-attempt opt-out: two real upstream calls
 * can share every natural-key field, including the millisecond timestamp.
 */
export function attemptWrite(entry: UsageEntry, options: UsageWriteOptions = {}): void {
  const db = getDbInstance();
  const prepared = prepareEntry(db, entry, options);
  let inserted = false;
  const deduplicate = options.deduplicate !== false;

  db.transaction(() => {
    if (!deduplicate) {
      insertEntry(db, prepared);
      inserted = true;
      return;
    }
    inserted = insertUnlessDuplicate(db, prepared);
  })();

  // Decoupled via the event bus so usageHistory never imports providerLimits
  // (which would pull the executors/translator graph into the type-check surface).
  // Only emit when a row was actually inserted — not on dedup no-ops.
  if (inserted) {
    emitUsageRecorded(entry.provider, entry.connectionId);
    recordPersistedUsageMetrics(entry, prepared.serviceTier);
  }
}

type PreparedEntry = {
  entry: UsageEntry;
  timestamp: string;
  serviceTier: string;
  billingTeamId: string | null;
  tokensInput: number;
  tokensOutput: number;
  agentSession: AgentSessionUsage | null;
  sessionTurn: SessionTurn;
  accountIdentity: {
    accountKey: string | null;
    accountLabel: string | null;
    accountLabelPriority: number;
  };
};

function prepareEntry(
  db: ReturnType<typeof getDbInstance>,
  entry: UsageEntry,
  options: UsageWriteOptions
): PreparedEntry {
  const timestamp = entry.timestamp || new Date().toISOString();
  const connection = entry.connectionId
    ? (db.prepare("SELECT * FROM provider_connections WHERE id = ?").get(entry.connectionId) as
        Record<string, unknown> | undefined)
    : undefined;
  return {
    entry,
    timestamp,
    serviceTier: normalizeServiceTier(entry.serviceTier ?? entry.service_tier),
    // Ordinary terminal writes always resolve ownership from effective history.
    // Historical snapshot restoration belongs to the authenticated JSON importer.
    billingTeamId: resolveBillingTeamIdForApiKeyAt(entry.apiKeyId, timestamp),
    tokensInput: getLoggedInputTokens(entry.tokens),
    tokensOutput: getLoggedOutputTokens(entry.tokens),
    agentSession: options.agentSession ?? null,
    sessionTurn: options.sessionTurn ?? null,
    accountIdentity: connection
      ? resolveUsageAccountIdentity(connection)
      : resolveOrphanedUsageAccountIdentity(entry.provider, entry.connectionId),
  };
}

// Dedup guard: skip INSERT when an identical row already exists in the same
// second. This prevents double-counting when onRequestSuccess fires more
// than once (e.g. combo routing calling the callback from both the
// streaming and non-streaming paths for the same underlying request).
// Keyed on the natural identity of a request: timestamp + provider + model
// + connectionId + apiKeyId + token counts. If only the endpoint is missing
// on the existing row, fill it in rather than inserting a duplicate.
function insertUnlessDuplicate(
  db: ReturnType<typeof getDbInstance>,
  prepared: PreparedEntry
): boolean {
  const { entry, timestamp, tokensInput, tokensOutput } = prepared;
  if (backfillDuplicateUsageEntry(db, entry, timestamp, tokensInput, tokensOutput)) {
    return false;
  }

  insertEntry(db, prepared);
  return true;
}

function insertEntry(db: ReturnType<typeof getDbInstance>, prepared: PreparedEntry): void {
  const {
    entry,
    timestamp,
    serviceTier,
    billingTeamId,
    tokensInput,
    tokensOutput,
    accountIdentity,
  } = prepared;
  const { providerCredits, providerCostUsd } = readReportedCost(entry.provider, entry.tokens);
  // Only a row that is actually inserted counts toward its session (dedup no-ops do not).
  // A lock fails the whole write, so the deferred retry replays the row and its session.
  const agentSessionId = recordAgentSession(db, prepared.agentSession, isWriteLockError);
  saveSessionTurn(db, agentSessionId, prepared.sessionTurn, entry, timestamp);
  db.prepare(
    `
    INSERT INTO usage_history (provider, model, connection_id, account_key, account_label,
      account_label_priority, api_key_id, api_key_name, billing_team_id,
      tokens_input, tokens_output, tokens_cache_read, tokens_cache_creation, tokens_reasoning,
      service_tier, status, success, latency_ms, ttft_ms, error_code, combo_strategy, endpoint,
      cpa_auth_index, agent_session_id, timestamp, provider_credits, provider_cost_usd,
      calculated_cost_usd, billing_unit, billing_quantity, billing_unit_price_usd, usage_evidence, usage_provenance)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `
  ).run(
    entry.provider ? resolveProviderId(entry.provider) : null,
    entry.model || null,
    entry.connectionId || null,
    accountIdentity.accountKey,
    accountIdentity.accountLabel,
    accountIdentity.accountLabelPriority,
    entry.apiKeyId || null,
    entry.apiKeyName || null,
    billingTeamId,
    tokensInput,
    tokensOutput,
    getPromptCacheReadTokensOrNull(entry.tokens),
    getPromptCacheCreationTokensOrNull(entry.tokens),
    getReasoningTokens(entry.tokens),
    serviceTier,
    entry.status || null,
    entry.success === false ? 0 : 1,
    toFinite(entry.latencyMs),
    toFirstToken(entry),
    entry.errorCode || null,
    entry.comboStrategy || entry.combo_strategy || null,
    entry.endpoint || null,
    entry.cpaAuthIndex || null,
    agentSessionId,
    timestamp,
    providerCredits,
    moneyOrNull(providerCostUsd),
    moneyOrNull(nonNegativeOrNull(entry.calculatedCostUsd)),
    entry.billingUnit || null,
    nonNegativeOrNull(entry.billingQuantity),
    moneyOrNull(nonNegativeOrNull(entry.billingUnitPriceUsd)),
    serializeUsageEvidence(entry.tokens),
    resolveUsageProvenance({
      tokens: entry.tokens,
      usageEstimated: false,
      isSuccess: entry.success !== false,
    })
  );
}

/** USD amounts follow the opt-in 8-decimal rule (OMNIROUTE_MONEY_ROUND_8DP); null stays null. */
function moneyOrNull(value: number | null): number | null {
  return value === null ? null : moneyForWrite(value);
}

function nonNegativeOrNull(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}

function toFinite(value: unknown): number {
  return Number.isFinite(Number(value)) ? Number(value) : 0;
}

function toFirstToken(entry: UsageEntry): number | null {
  if (entry.timeToFirstTokenMs === null) return null;
  if (Number.isFinite(Number(entry.timeToFirstTokenMs))) return Number(entry.timeToFirstTokenMs);
  return toFinite(entry.latencyMs);
}

/**
 * Schedule a deferred retry, off the request path. The task form runs once
 * and, on failure, reports to `onFinalFailure` and stops. The entry form is
 * the usage writer: it retries a lock on the `USAGE_RETRY_DELAYS_MS` backoff
 * and writes the existing log line after the last retry.
 */
export function scheduleWriteRetry(
  task: () => void,
  onFinalFailure: (error: unknown) => void,
  delayMs?: number
): Promise<void>;
export function scheduleWriteRetry(entry: UsageEntry, options?: UsageWriteOptions): void;
export function scheduleWriteRetry(
  taskOrEntry: (() => void) | UsageEntry,
  optionsOrFailure?: UsageWriteOptions | ((error: unknown) => void),
  delayMs: number = RETRY_DELAY_MS
): Promise<void> | void {
  if (typeof taskOrEntry !== "function") {
    retryUsageWrite(taskOrEntry, typeof optionsOrFailure === "object" ? optionsOrFailure : {}, 0);
    return;
  }
  const task = taskOrEntry;
  const fail = typeof optionsOrFailure === "function" ? optionsOrFailure : () => {};
  return new Promise<void>((resolve) => {
    const timer = setTimeout(() => {
      try {
        task();
      } catch (retryError) {
        fail(retryError);
      } finally {
        resolve();
      }
    }, delayMs);
    // Allow Node.js to exit naturally even if the timer is still pending
    // (avoids keeping the event loop alive for a stray retry).
    detachTimer(timer);
  });
}

function retryUsageWrite(entry: UsageEntry, options: UsageWriteOptions, attempt: number): void {
  void scheduleWriteRetry(
    () => attemptWrite(entry, options),
    (retryError) => {
      if (isWriteLockError(retryError) && attempt + 1 < USAGE_RETRY_DELAYS_MS.length) {
        retryUsageWrite(entry, options, attempt + 1);
        return;
      }
      console.error("Failed to save usage stats:", retryError);
    },
    USAGE_RETRY_DELAYS_MS[attempt]
  );
}

type DetachableTimer = { unref?: () => void };

function detachTimer(timer: DetachableTimer): void {
  timer.unref?.();
}
