import { validateBuyerCostMicro } from "@omniroute/open-sse/utils/buyerCostMicro.ts";
import * as usageEvidence from "./storedUsageEvidence";
import {
  parseUpstreamHttp,
  UPSTREAM_HTTP_ATTEMPT,
  type UpstreamHttpSummary,
} from "@/shared/utils/upstreamHttp";
/**
 * Structured call log management.
 *
 * SQLite stores only summary metadata. Detailed request/response payloads live in
 * filesystem artifacts and are loaded only for explicit detail/export flows.
 */

import type { RequestPipelinePayloads } from "@omniroute/open-sse/utils/requestLogger.ts";
import { parsePhaseTiming } from "@omniroute/open-sse/utils/phaseTiming.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/errorSanitization.ts";
import { getDbInstance } from "../db/core";
import {
  buildCallLogFilterSql,
  CALL_LOG_ACCOUNT_JOIN,
  RESOLVED_ACCOUNT_SQL,
  type CallLogFilter,
} from "./callLogQuery";
import { getPricingForModel } from "../db/settings/pricing";
import {
  readCacheWriteUsage,
  storedCacheWriteUsage,
} from "@omniroute/open-sse/utils/cacheWriteUsage.ts";
import { estimateApiEquivalentCacheWrite } from "./cacheWriteEstimate";
import { readReasoningEffort } from "./reasoningEffort";
import { failPendingCallLogDetail, publishPendingCallLogDetail } from "../db/callLogDetails";
import { applyNodePrefix, resolveProviderDisplay } from "./callLogDisplay";
export { applyNodePrefix, resolveProviderDisplay } from "./callLogDisplay";
import { dashboardDetailIo, resolveCallLogDetail } from "./callLogDetailResolver";
import { shouldPersistToDisk } from "./migrations";
import { recordRequestMetrics } from "@/lib/metrics/prometheus";
import { markRequestPersistedById, updateRequestTokensById } from "./usageHistory";
import { getCallLogApiKeyContext } from "./callLogApiKeyContext";
import { getCallLogRequestTypeContext } from "./callLogRequestTypeContext";
import {
  serializeResilienceActions,
  resetResilienceActions,
  readQuotaMetadata,
} from "./resilienceActionsContext";
import { parseResilienceActions } from "./resilienceActionsParse";
import {
  seedPendingContinuationState,
  clearPendingContinuationState,
  type ContinuationPipeline,
} from "../db/responsesContinuationStore";
import {
  getLoggedInputTokens,
  getLoggedOutputTokens,
  getPromptCacheReadTokensOrNull,
  getReasoningTokensOrNull,
  getObservedReasoning,
} from "./tokenAccounting";
import {
  hasRenderedContent,
  isNonTextRequest,
  resolveUsageProvenance,
} from "./callContentProvenance";
import { isNoLog } from "../compliance/noLog";
import { isCallLogContentOff } from "../db/callLogContentSwitch";
import {
  parseStoredPayload,
  protectErrorPayloadForLogAsync,
  protectPayloadForLogAsync,
  protectRequestBodyForLogAsync,
} from "../logPayloads";
import { pickDisplayValue } from "@/shared/utils/maskEmail";
import {
  getCallLogsDir,
  hasRoomForCallLogArtifact,
  type CallLogArtifact,
  type CallLogDetailState,
} from "./callLogArtifacts";
import { closeCallLogArtifactWriter, writeCallArtifactAsync } from "./callLogArtifactWriter";
import { isWriteLockError, scheduleWriteRetry } from "./usageWriteRetry";
import {
  toNumber,
  toStringOrNull,
  normalizeDetailState,
  sanitizeErrorForLog,
  toStoredErrorSummary,
  protectPipelinePayloads,
  buildRequestSummary,
  classifyCallLogError,
  toStoredErrorType,
} from "./callLogs/format";
import {
  clearArtifactReference,
  cleanupOrphanCallLogFiles,
  cleanupOverflowCallLogFiles,
  deleteCallLogsBefore,
  trimCallLogsToMaxRows,
  rotateCallLogs,
  scheduleCallLogRotation,
} from "./callLogRotation";
import { cleanupCallLogArtifactsOverByteBudget } from "./callLogByteBudget";

function positiveInteger(value: number | undefined): number | undefined {
  return typeof value === "number" && Number.isInteger(value) && value > 0 ? value : undefined;
}

// Re-exported for existing importers (usageDb.ts, compliance/index.ts, purge-logs route,
// and the call-log rotation/cap test suite) — the implementation now lives in
// ./callLogRotation.ts (extracted to satisfy the file-size gate, #10125).
export {
  cleanupCallLogArtifactsOverByteBudget,
  cleanupOrphanCallLogFiles,
  cleanupOverflowCallLogFiles,
  deleteCallLogsBefore,
  trimCallLogsToMaxRows,
  rotateCallLogs,
  scheduleCallLogRotation,
};

type JsonRecord = Record<string, unknown>;

const pendingCallLogSaves = new Set<Promise<void>>();
let callLogSavesClosing = false;

type CallLogSummaryRow = {
  id: string;
  timestamp: string | null;
  method: string | null;
  path: string | null;
  status: number | null;
  model: string | null;
  requested_model: string | null;
  provider: string | null;
  account: string | null;
  connection_id: string | null;
  duration: number | null;
  ttft_ms: number | null;
  generation_ms: number | null;
  max_output_gap_ms: number | null;
  tokens_in: number | null;
  tokens_out: number | null;
  tokens_cache_read: number | null;
  tokens_cache_creation: number | null;
  tokens_cache_creation_5m?: number | null;
  tokens_cache_creation_1h?: number | null;
  cache_creation_tier_status?: string | null;
  cache_write_cost_usd?: number | null;
  cache_write_priced_tokens?: number | null;
  tokens_reasoning: number | null;
  tokens_compressed: number | null;
  reasoning_source?: string | null;
  reasoning_chars?: number | null;
  cache_source: string | null;
  request_type: string | null;
  source_format: string | null;
  target_format: string | null;
  api_key_id: string | null;
  api_key_name: string | null;
  combo_name: string | null;
  combo_step_id: string | null;
  combo_execution_key: string | null;
  error_summary: string | null;
  detail_state: string | null;
  artifact_relpath: string | null;
  artifact_size_bytes: number | null;
  artifact_sha256: string | null;
  has_request_body: number | null;
  has_response_body: number | null;
  has_pipeline_details: number | null;
  request_summary: string | null;
  provider_node_name?: string | null;
  provider_node_prefix?: string | null;
  resolved_account?: string | null;
  correlation_id?: string | null;
  model_pinned?: number | null;
  session_tag?: string | null;
  client_session_id?: string | null;
  resilience_actions?: string | null;
  quota_id?: string | null;
  quota_window?: string | null;
  retry_delay_ms?: number | null;
  reset_at?: number | null;
  has_content?: number | null;
  usage_provenance?: string | null;
  usage_evidence?: string | null;
  buyer_cost_micro?: number | null;
};

const CALL_LOG_ID_RETRY_LIMIT = 3;

function generateLogId() {
  return globalThis.crypto.randomUUID();
}

function isCallLogIdCollision(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const code = String((error as { code?: unknown }).code ?? "");
  const msg = String((error as { message?: unknown }).message ?? "");
  if (/SQLITE_CONSTRAINT_PRIMARYKEY/i.test(code)) return true;
  if (/SQLITE_CONSTRAINT_UNIQUE/i.test(code) && /call_logs\.id/i.test(msg)) return true;
  return /UNIQUE constraint failed: call_logs\.id/i.test(msg);
}

function toNullableTimingMs(value: unknown): number | null {
  const n = Number(value);
  return value != null && Number.isFinite(n) && n >= 0 ? Math.round(n) : null;
}

async function resolveAccountName(connectionId: string | null | undefined) {
  let account = connectionId ? connectionId.slice(0, 8) : "-";

  if (!connectionId) {
    return account;
  }

  try {
    // Point lookup of the label columns: no full-table proxy rebuild, no credential decrypt.
    const { getProviderConnectionDisplayMetadata } = await import("@/lib/db/providers");
    const [conn] = getProviderConnectionDisplayMetadata([connectionId]);
    if (conn) {
      account = pickDisplayValue([conn.name, conn.email], true, account);
    }
  } catch {
    // Best-effort lookup only.
  }

  return account;
}

async function resolveProviderPrefix(providerId: string): Promise<string | null> {
  if (!providerId) return null;
  try {
    const { getProviderNodeById } = await import("@/lib/db/providers");
    const node = await getProviderNodeById(providerId);
    if (node && typeof node.prefix === "string" && node.prefix.trim().length > 0) {
      return node.prefix.trim();
    }
  } catch {
    // Best-effort lookup only.
  }
  return null;
}

function isCompatibleProviderId(providerId: string | null): boolean {
  if (!providerId) return false;
  return (
    providerId.startsWith("openai-compatible-") || providerId.startsWith("anthropic-compatible-")
  );
}

function buildArtifact(
  logEntry: {
    id: string;
    timestamp: string;
    method: string;
    path: string;
    status: number;
    model: string;
    requestedModel: string | null;
    provider: string;
    account: string;
    connectionId: string | null;
    duration: number;
    tokensIn: number;
    tokensOut: number;
    tokensCacheRead: number | null;
    tokensCacheCreation: number | null;
    tokensReasoning: number | null;
    tokensCompressed: number | null;
    requestType: string | null;
    sourceFormat: string | null;
    targetFormat: string | null;
    apiKeyId: string | null;
    apiKeyName: string | null;
    comboName: string | null;
    comboStepId: string | null;
    comboExecutionKey: string | null;
  },
  requestBody: unknown,
  responseBody: unknown,
  error: unknown,
  pipelinePayloads: RequestPipelinePayloads | null,
  outboundRequestShape: CallLogArtifact["outboundRequestShape"]
): CallLogArtifact {
  return {
    schemaVersion: 5,
    summary: {
      id: logEntry.id,
      timestamp: logEntry.timestamp,
      method: logEntry.method,
      path: logEntry.path,
      status: logEntry.status,
      model: logEntry.model,
      requestedModel: logEntry.requestedModel,
      provider: logEntry.provider,
      account: logEntry.account,
      connectionId: logEntry.connectionId,
      duration: logEntry.duration,
      tokens: {
        in: logEntry.tokensIn,
        out: logEntry.tokensOut,
        cacheRead: logEntry.tokensCacheRead,
        cacheWrite: logEntry.tokensCacheCreation,
        reasoning: logEntry.tokensReasoning,
        compressed: logEntry.tokensCompressed,
      },
      requestType: logEntry.requestType,
      sourceFormat: logEntry.sourceFormat,
      targetFormat: logEntry.targetFormat,
      apiKeyId: logEntry.apiKeyId,
      apiKeyName: logEntry.apiKeyName,
      comboName: logEntry.comboName,
      comboStepId: logEntry.comboStepId,
      comboExecutionKey: logEntry.comboExecutionKey,
    },
    requestBody: requestBody ?? null,
    responseBody: responseBody ?? null,
    error: error ?? null,
    ...(outboundRequestShape ? { outboundRequestShape } : {}),
    ...(pipelinePayloads ? { pipeline: pipelinePayloads } : {}),
  };
}

// #6187: extract the assistant message from a chat-completion-shaped response
// body so we can inspect its reasoning_content / <think> content.
function extractAssistantMessage(responseBody: unknown): unknown {
  if (!responseBody || typeof responseBody !== "object") return responseBody;
  const choices = (responseBody as JsonRecord).choices;
  if (Array.isArray(choices) && choices.length > 0) {
    const first = choices[0] as JsonRecord;
    return first?.message ?? first?.delta ?? first;
  }
  return responseBody;
}

// #6187: decide the reasoning SOURCE and (char-only) count recorded alongside
// the usage-derived tokens_reasoning. Usage is authoritative when it reports
// non-zero reasoning tokens; otherwise we fall back to observed reasoning
// content so "reasoned but metered 0" stays distinguishable. reasoning_chars is
// a CHARACTER count, never a token count — it must not touch cost math.
//
// Encrypted-reasoning observability: an opaque Responses `reasoning` item
// (`encrypted_content` / signature / format, no readable summary) overrides
// every other source with 'encrypted'. The sink-side scan covers non-streaming
// snapshots and batch-completed-without-added payloads; the streaming path
// threads the same signal via `entry.reasoningMeta` (flag + wall-clock delta).
// NEVER inspect or persist the opaque blob itself — presence only.
function snapshotHasOpaqueReasoningItem(body: unknown): boolean {
  const record =
    body !== null && typeof body === "object" && !Array.isArray(body) ? (body as JsonRecord) : null;
  if (!record) return false;
  const nested =
    record.response !== null &&
    typeof record.response === "object" &&
    !Array.isArray(record.response)
      ? (record.response as JsonRecord)
      : null;
  // Array literals, not push(...): no-log attempts pass the live body, and a spread
  // into call arguments overflows the stack past roughly 125k items.
  const outputs: unknown[] = [
    ...(Array.isArray(record.output) ? record.output : []),
    ...(nested && Array.isArray(nested.output) ? nested.output : []),
  ];
  return outputs.some((item) => {
    const itemRecord =
      item !== null && typeof item === "object" && !Array.isArray(item)
        ? (item as JsonRecord)
        : null;
    if (!itemRecord || itemRecord.type !== "reasoning") return false;
    return (
      (typeof itemRecord.encrypted_content === "string" &&
        itemRecord.encrypted_content.length > 0) ||
      itemRecord.signature !== undefined ||
      itemRecord.format !== undefined
    );
  });
}

function resolveReasoningObservation(
  usageReasoning: number | null,
  responseBody: unknown,
  streamMeta?: {
    encryptedSeen?: boolean;
    snapshotSource?: string | null;
    snapshotChars?: number | null;
  } | null
): { source: string | null; chars: number | null } {
  if (
    streamMeta?.encryptedSeen === true ||
    streamMeta?.snapshotSource === "encrypted" ||
    snapshotHasOpaqueReasoningItem(responseBody)
  ) {
    return { source: "encrypted", chars: null };
  }
  if (usageReasoning != null && usageReasoning > 0) {
    return { source: "usage", chars: null };
  }
  // A no-log request keeps only scalars from its live response, not a cloned body.
  if (
    (streamMeta?.snapshotSource === "content" || streamMeta?.snapshotSource === "think") &&
    typeof streamMeta.snapshotChars === "number" &&
    streamMeta.snapshotChars > 0
  ) {
    return { source: streamMeta.snapshotSource, chars: streamMeta.snapshotChars };
  }
  const observed = getObservedReasoning(extractAssistantMessage(responseBody));
  if (observed.chars > 0) {
    return { source: observed.source, chars: observed.chars };
  }
  return { source: null, chars: null };
}

/**
 * Read numerical reasoning observations from the live response before a no-log
 * attempt drops its payload. Never retain content or encrypted reasoning blobs.
 */
export function captureReasoningSnapshotMeta(responseBody: unknown): {
  snapshotSource: string | null;
  snapshotChars: number | null;
} {
  const { source, chars } = resolveReasoningObservation(null, responseBody);
  return { snapshotSource: source, snapshotChars: chars };
}

function hasCallLogsColumn(columnName: string): boolean {
  // One PRAGMA per INSERT is wasteful; the cached answer is invalidated only
  // when a write fails with "no such column" (concurrent migration race).
  const cached = (hasCallLogsColumn as { cache?: Map<string, boolean> }).cache;
  if (cached?.has(columnName)) return cached.get(columnName) as boolean;
  try {
    const db = getDbInstance();
    const rows = db.prepare("PRAGMA table_info(call_logs)").all() as Array<{ name?: string }>;
    const found = rows.some((row) => row.name === columnName);
    const map = cached ?? new Map<string, boolean>();
    map.set(columnName, found);
    (hasCallLogsColumn as { cache?: Map<string, boolean> }).cache = map;
    return found;
  } catch {
    return false;
  }
}

export function invalidateCallLogsColumnCache(): void {
  (hasCallLogsColumn as { cache?: Map<string, boolean> }).cache = undefined;
}

export { parseResilienceActions };

/** #21831: the structured quota metadata of a rate-limited attempt, when one was recorded. */
function mapQuotaMetadata(row: CallLogSummaryRow) {
  if (!row.quota_id) return null;
  return {
    id: row.quota_id,
    window: row.quota_window ?? "unknown",
    retryDelayMs: row.retry_delay_ms != null ? toNumber(row.retry_delay_ms) : null,
    resetAtMs: row.reset_at != null ? toNumber(row.reset_at) : null,
  };
}

function parseRequestSummaryPhaseTiming(requestSummary: unknown) {
  const summary =
    requestSummary && typeof requestSummary === "object"
      ? (requestSummary as Record<string, unknown>)
      : null;
  return parsePhaseTiming(summary?.phaseTiming);
}

function mapRequestSummary(value: string | null): unknown {
  const summary = value ? parseStoredPayload(value) : null;
  if (
    !summary ||
    typeof summary !== "object" ||
    !Object.hasOwn(summary, "reasoningEffortAnswerObserved")
  ) {
    return summary;
  }
  const visible = { ...(summary as JsonRecord) };
  delete visible.reasoningEffortAnswerObserved;
  return Object.keys(visible).length > 0 ? visible : null;
}

function mapSummaryRow(row: CallLogSummaryRow) {
  const detailState = normalizeDetailState(row.detail_state);
  const provider = row.provider;
  const nodeName = row.provider_node_name ?? null;
  const nodePrefix = row.provider_node_prefix ?? null;
  const requestSummary = mapRequestSummary(row.request_summary);
  const upstreamHttp = parseUpstreamHttp(
    requestSummary && typeof requestSummary === "object"
      ? (requestSummary as Record<string, unknown>).upstreamHttp
      : null
  );
  const phaseTiming = parseRequestSummaryPhaseTiming(requestSummary);
  return {
    id: row.id,
    timestamp: row.timestamp,
    method: row.method,
    path: row.path,
    status: toNumber(row.status),
    model: row.model,
    requestedModel: applyNodePrefix(row.requested_model, provider, nodePrefix),
    provider,
    providerDisplay: resolveProviderDisplay(provider, nodeName, nodePrefix),
    account: row.resolved_account || row.account,
    connectionId: row.connection_id,
    duration: toNumber(row.duration),
    ttft: row.ttft_ms != null ? toNumber(row.ttft_ms) : null,
    generationMs: row.generation_ms ?? null,
    maxOutputGapMs: row.max_output_gap_ms ?? null,
    tokens: {
      in: toNumber(row.tokens_in),
      out: toNumber(row.tokens_out),
      cacheRead: row.tokens_cache_read != null ? toNumber(row.tokens_cache_read) : null,
      cacheWrite: row.tokens_cache_creation != null ? toNumber(row.tokens_cache_creation) : null,
      reasoning: row.tokens_reasoning != null ? toNumber(row.tokens_reasoning) : null,
      compressed: row.tokens_compressed != null ? toNumber(row.tokens_compressed) : null,
    },
    cacheSource: row.cache_source || "upstream",
    cacheWriteUsage: storedCacheWriteUsage(
      row.tokens_cache_creation,
      row.tokens_cache_creation_5m,
      row.tokens_cache_creation_1h,
      row.cache_creation_tier_status
    ),
    cacheWriteEstimate: {
      knownTierCostUsd: row.cache_write_cost_usd ?? null,
      pricedTokens: row.cache_write_priced_tokens ?? 0,
      source: "api-equivalent-estimate" as const,
    },
    // #6187/#13965: observed reasoning (source + CHARACTER count, never tokens) so the
    // detail view can tell "reasoned but not metered" apart from "did not reason".
    reasoningSource: row.reasoning_source ?? null,
    reasoningChars: row.reasoning_chars != null ? toNumber(row.reasoning_chars) : null,
    hasContent: row.has_content ?? null,
    ...usageEvidence.storedUsageEvidence(row),
    requestType: row.request_type,
    sourceFormat: row.source_format,
    targetFormat: row.target_format,
    apiKeyId: row.api_key_id,
    apiKeyName: row.api_key_name,
    comboName: row.combo_name,
    comboStepId: row.combo_step_id,
    comboExecutionKey: row.combo_execution_key,
    error: row.error_summary,
    detailState,
    artifactRelPath: row.artifact_relpath,
    artifactSizeBytes: row.artifact_size_bytes,
    artifactSha256: row.artifact_sha256,
    requestSummary,
    upstreamHttp,
    phaseTiming,
    hasRequestBody: toNumber(row.has_request_body) === 1,
    hasResponseBody: toNumber(row.has_response_body) === 1,
    hasPipelineDetails: toNumber(row.has_pipeline_details) === 1,
    correlationId: row.correlation_id || null,
    modelPinned: toNumber(row.model_pinned) === 1,
    sessionTag: row.session_tag || null,
    clientSessionId: row.client_session_id || null,
    resilienceActions: parseResilienceActions(row.resilience_actions ?? null),
    // #21831: the structured quota metadata of a rate-limited attempt, when one was recorded.
    quota: mapQuotaMetadata(row),
  };
}

async function saveCallLogOperation(entry: any, metadataOnly = false): Promise<void> {
  try {
    let prepared: PreparedCallLogRow;
    try {
      prepared = await buildCallLogRow(entry, metadataOnly);
    } catch (error) {
      logCallLogSaveFailure(error);
      return;
    }
    let inserted = false;
    try {
      insertCallLogRow(prepared);
      inserted = true;
    } catch (error) {
      if (!isWriteLockError(error)) {
        logCallLogSaveFailure(error);
        return;
      }
      const retry = scheduleWriteRetry(() => {
        insertCallLogRow(prepared);
        inserted = true;
      }, logCallLogSaveFailure);
      pendingCallLogSaves.add(retry);
      try {
        await retry;
      } finally {
        pendingCallLogSaves.delete(retry);
      }
    }
    if (!inserted) return;
    markRequestPersistedById(
      entry.pendingRequestId,
      entry.pendingRequestGeneration,
      String(prepared.logEntry.id)
    );
    try {
      await publishCallLogDetail(prepared);
    } catch (error) {
      logCallLogSaveFailure(error);
    }
  } finally {
    // Clear a temporary continuation even if the row or artifact cannot be written.
    // Metadata-only summaries must not invalidate a full response's bridge.
    if (!metadataOnly && typeof entry?.responseId === "string" && entry.responseId.length > 0) {
      clearPendingContinuationState(entry.responseId);
    }
  }
}

type PreparedCallLogRow = {
  metadataOnly: boolean;
  db: ReturnType<typeof getDbInstance>;
  logEntry: Record<string, unknown>;
  insertParams: Record<string, unknown>;
  hasResilienceColumn: boolean;
  /** All four #21831 quota columns are present (they ship in one migration). */
  hasQuotaColumns: boolean;
  /** Builds the artifact from the row's FINAL id; null when no detail is expected. */
  buildDetailArtifact: (() => ReturnType<typeof buildArtifact>) | null;
};

function logCallLogSaveFailure(error: unknown): void {
  if (String((error as Error)?.message ?? error).includes("no such column")) {
    invalidateCallLogsColumnCache();
  }
  console.error(
    "[callLogs] Failed to save call log:",
    sanitizeErrorMessage(error) || "Call log persistence failed"
  );
}

function buildMergedRequestSummary(
  legacySummary: string | null,
  upstreamHttp: ReturnType<typeof parseUpstreamHttp>,
  phaseTiming: ReturnType<typeof parsePhaseTiming>,
  reasoningEffortAnswerObserved: boolean,
  noLogEnabled: boolean
): string | null {
  if (noLogEnabled) return null;
  if (!upstreamHttp && !phaseTiming && !reasoningEffortAnswerObserved) return legacySummary;
  return JSON.stringify({
    ...(legacySummary ? JSON.parse(legacySummary) : {}),
    ...(upstreamHttp ? { upstreamHttp } : {}),
    ...(phaseTiming ? { phaseTiming } : {}),
    ...(reasoningEffortAnswerObserved ? { reasoningEffortAnswerObserved: true } : {}),
  });
}

async function buildCallLogRow(entry: any, metadataOnly = false): Promise<PreparedCallLogRow> {
  // Bind before any await: a reset must never redirect this request or its retry
  // into a replacement database (#12780). Closed handles fail normally.
  const db = getDbInstance();
  const apiKeyContext = getCallLogApiKeyContext();
  // An abort listener runs outside the tagged scope: fall back to the tag the request was
  // registered with. Absent for user traffic.
  const internalRequestType = getCallLogRequestTypeContext() || entry.internalRequestType || null;
  // `||` (not `??`): an empty-string apiKeyId/apiKeyName is "unattributed",
  // same as before this fallback existed — it must not be persisted verbatim
  // nor block the request-scoped context.
  const apiKeyId = entry.apiKeyId || apiKeyContext?.apiKeyId || null;
  const apiKeyName = entry.apiKeyName || apiKeyContext?.apiKeyName || null;
  const contextConnectionId =
    metadataOnly && entry.requestType === UPSTREAM_HTTP_ATTEMPT
      ? null
      : apiKeyContext?.connectionId;
  const connectionId = metadataOnly
    ? (entry.connectionId ?? contextConnectionId ?? null)
    : entry.connectionId || contextConnectionId || null;
  // Metadata-only rows carry no content, so they skip the switch reads.
  const noLogEnabled =
    Boolean(entry.noLog) ||
    (apiKeyId ? isNoLog(apiKeyId) : false) ||
    (!metadataOnly && isCallLogContentOff({ ...entry, connectionId }));

  const responseStatus = Number(entry.status);
  const failedResponse = Number.isFinite(responseStatus) && responseStatus >= 400;
  const protectedPipelinePayloads = noLogEnabled
    ? null
    : protectPipelinePayloads(
        entry.pipelinePayloads ?? entry.pipeline ?? null,
        failedResponse ? responseStatus : undefined
      );
  const protectedError = sanitizeErrorForLog(entry.error);

  // Bridges the window before this row's own artifact write (queued below,
  // async) lands with detail_state = 'ready': a client that fires its next
  // turn immediately -- normal in a tight tool-calling loop -- can reach
  // resolvePreviousResponseState before that write exists at all. Seeded
  // synchronously, before any await, from the same protected pipeline
  // payload the artifact will eventually hold (and the same
  // videoContentRemoved/fail-closed rules), so it is available the instant
  // this function is called. See responsesContinuationStore.ts.
  if (!metadataOnly && typeof entry.responseId === "string" && entry.responseId.length > 0) {
    seedPendingContinuationState(
      entry.responseId,
      apiKeyId,
      // The store's own contract, not a looser restatement of it: the inline shape
      // widened both fields to `unknown`, which does not assign to
      // ContinuationPipeline's typed members (TS2345 under typecheck:core).
      protectedPipelinePayloads as ContinuationPipeline | null,
      Boolean(entry.videoContentRemoved)
    );
  }

  // resilience resilience summary for this attempt (implicit ALS store opened
  // around the attempt; null outside a store or when nothing was noted).
  // Read BEFORE any await: the ALS context is synchronous and later awaits
  // (resolveAccountName, artifact write) may cross async boundaries.
  const resilienceActions = metadataOnly ? null : serializeResilienceActions();
  const hasResilienceColumn = hasCallLogsColumn("resilience_actions");
  // #21831: the attempt's structured quota metadata (429 quotaId / window / delay / ETA),
  // read here for the same reason as the counters above.
  const quotaMetadata = metadataOnly ? null : readQuotaMetadata();
  const hasQuotaColumns =
    quotaMetadata !== null &&
    hasCallLogsColumn("quota_id") &&
    hasCallLogsColumn("quota_window") &&
    hasCallLogsColumn("retry_delay_ms") &&
    hasCallLogsColumn("reset_at");

  const protectedRequestBody = noLogEnabled
    ? null
    : await protectRequestBodyForLogAsync(entry.requestBody);
  const protectedResponseBody = noLogEnabled
    ? null
    : failedResponse
      ? await protectErrorPayloadForLogAsync(entry.responseBody)
      : await protectPayloadForLogAsync(entry.responseBody);

  const account = await resolveAccountName(connectionId);
  const rawProvider: string = entry.provider || "-";
  const rawRequestedModel: string | null = entry.requestedModel || null;
  let resolvedRequestedModel = rawRequestedModel;
  if (rawRequestedModel && isCompatibleProviderId(rawProvider)) {
    const nodePrefix = await resolveProviderPrefix(rawProvider);
    resolvedRequestedModel = applyNodePrefix(rawRequestedModel, rawProvider, nodePrefix);
  }
  // #6187: usage-derived reasoning tokens stay UNCHANGED (cost math reads this),
  // while reasoning source/char-count are recorded separately for observability.
  const tokensReasoning = getReasoningTokensOrNull(entry.tokens);
  const streamReasoningMeta =
    entry.reasoningMeta !== null && typeof entry.reasoningMeta === "object"
      ? (entry.reasoningMeta as { encryptedSeen?: boolean; durationMs?: unknown })
      : null;
  const reasoningObservation = metadataOnly
    ? { source: null, chars: null }
    : resolveReasoningObservation(tokensReasoning, entry.responseBody, streamReasoningMeta);
  // Encrypted-reasoning observability (nullable, additive): stream-side
  // flag+duration win when present; the sink scan above already forced
  // source='encrypted' for opaque snapshots (duration NULL there).
  const streamDurationRaw = streamReasoningMeta?.durationMs;
  const streamDurationMs =
    typeof streamDurationRaw === "number" &&
    Number.isFinite(streamDurationRaw) &&
    streamDurationRaw >= 0 &&
    streamDurationRaw <= 86_400_000
      ? Math.round(streamDurationRaw)
      : null;
  const reasoningEncrypted =
    streamReasoningMeta?.encryptedSeen === true || reasoningObservation.source === "encrypted"
      ? 1
      : null;
  const reasoningDurationMs = reasoningObservation.source === "encrypted" ? streamDurationMs : null;
  const expandedEffortLogging =
    !metadataOnly && !noLogEnabled && process.env.OMNIROUTE_LOG_ALL_REASONING_EFFORT === "true";
  const recordEffort = reasoningObservation.source === "encrypted" || expandedEffortLogging;
  const reasoningEffortRequested = recordEffort
    ? readReasoningEffort(entry.clientRequestBody ?? entry.requestBody, expandedEffortLogging)
    : null;
  const reasoningEffortUpstream = recordEffort
    ? readReasoningEffort(entry.upstreamRequestBody, expandedEffortLogging)
    : null;
  const errorType = toStoredErrorType(
    classifyCallLogError(entry.status, entry.error, entry.provider)
  );
  const numericStatus = Number(entry.status);
  const isSuccess = Number.isFinite(numericStatus) && numericStatus >= 200 && numericStatus < 300;
  const clientVisibleBody =
    entry.clientResponse ??
    (entry.pipelinePayloads as { clientResponse?: unknown } | null | undefined)?.clientResponse ??
    (entry.pipeline as { clientResponse?: unknown } | null | undefined)?.clientResponse ??
    entry.responseBody;
  const measurableContent =
    isSuccess && !noLogEnabled && !isNonTextRequest(entry.requestType, entry.path ?? entry.method);
  const renderedContent = measurableContent ? hasRenderedContent(clientVisibleBody) : null;
  const hasContent = renderedContent === null ? null : renderedContent ? 1 : 0;
  const usageProvenance = metadataOnly
    ? null
    : resolveUsageProvenance({
        usageEstimated: entry.usageEstimated === true,
        tokens: entry.tokens,
        isSuccess,
      });
  const cacheWriteUsage = readCacheWriteUsage(entry.tokens);
  let cacheWriteEstimate = estimateApiEquivalentCacheWrite(null, cacheWriteUsage, {
    provider: rawProvider,
    model: entry.model || "",
  });
  if (cacheWriteUsage.fiveMinute !== null || cacheWriteUsage.oneHour !== null) {
    try {
      cacheWriteEstimate = estimateApiEquivalentCacheWrite(
        await getPricingForModel(rawProvider, entry.model || ""),
        cacheWriteUsage,
        {
          provider: rawProvider,
          model: entry.model || "",
          inputTokens: getLoggedInputTokens(entry.tokens),
        }
      );
    } catch {
      // Diagnostic pricing is optional; a lookup failure must not discard usage.
    }
  }
  const searchCostUsd = entry.requestType === "search" ? entry.costUsd : null;
  const logEntry = {
    id: typeof entry.id === "string" && entry.id.length > 0 ? entry.id : generateLogId(),
    timestamp: typeof entry.timestamp === "string" ? entry.timestamp : new Date().toISOString(),
    method: entry.method || "POST",
    path: entry.path || "/v1/chat/completions",
    status: entry.status || 0,
    errorType,
    model: entry.model || "-",
    requestedModel: resolvedRequestedModel,
    provider: rawProvider,
    account,
    connectionId,
    duration: entry.duration || 0,
    ttftMs: toNullableTimingMs(entry.ttftMs ?? entry.ttft),
    generationMs: toNullableTimingMs(entry.generationMs),
    maxOutputGapMs: toNullableTimingMs(entry.maxOutputGapMs),
    tokensIn: toNumber(getLoggedInputTokens(entry.tokens)),
    tokensOut: toNumber(getLoggedOutputTokens(entry.tokens)),
    tokensCacheRead: getPromptCacheReadTokensOrNull(entry.tokens),
    tokensCacheCreation: cacheWriteUsage.total,
    tokensCacheCreation5m: cacheWriteUsage.fiveMinute,
    tokensCacheCreation1h: cacheWriteUsage.oneHour,
    cacheCreationTierStatus: cacheWriteUsage.status,
    cacheWriteCostUsd: cacheWriteEstimate.knownTierCostUsd,
    cacheWritePricedTokens: cacheWriteEstimate.pricedTokens,
    tokensReasoning,
    reasoningSource: reasoningObservation.source,
    reasoningChars: reasoningObservation.chars,
    reasoningDurationMs,
    reasoningEffortRequested,
    reasoningEffortUpstream,
    reasoningEncrypted,
    tokensCompressed: entry.tokensCompressed != null ? toNumber(entry.tokensCompressed) : null,
    cacheSource: entry.cacheSource === "semantic" ? "semantic" : "upstream",
    // Internal test tags (model-test/combo-test) win over handler types such as "embeddings".
    // But upstream_http_attempt rows must keep their type — downstream stats, error
    // classification, and UI grouping all key off request_type = 'upstream_http_attempt'.
    requestType:
      entry.requestType === UPSTREAM_HTTP_ATTEMPT
        ? entry.requestType
        : internalRequestType || entry.requestType || null,
    costUsd:
      typeof searchCostUsd === "number" && Number.isFinite(searchCostUsd) && searchCostUsd >= 0
        ? searchCostUsd
        : null,
    // Attempt rows inside a model-test/combo-test get source_format='test' so the
    // hide-internal predicate (which matches source_format='test') catches them as
    // orphans of the hidden logical row. request_type stays 'upstream_http_attempt'.
    sourceFormat:
      entry.requestType === UPSTREAM_HTTP_ATTEMPT && internalRequestType
        ? entry.sourceFormat || "test"
        : entry.sourceFormat || null,
    targetFormat: entry.targetFormat || null,
    apiKeyId,
    apiKeyName,
    comboName: entry.comboName || null,
    comboStepId: toStringOrNull(entry.comboStepId),
    comboExecutionKey: toStringOrNull(entry.comboExecutionKey) || toStringOrNull(entry.comboStepId),
    correlationId: entry.correlationId || null,
    // Ms of pacing/park wait imposed before dispatch (null = none).
    addedWaitMs:
      typeof entry.addedWaitMs === "number" && Number.isFinite(entry.addedWaitMs)
        ? entry.addedWaitMs
        : null,
    addedWaitCause: toStringOrNull(entry.addedWaitCause),
    // Ms this execution waited from start to the first upstream dispatch
    // (migration 224). Null when nothing was dispatched (rejected before egress).
    buyerCostMicro: validateBuyerCostMicro(entry.buyerCostMicro),
    queueWaitMs:
      typeof entry.queueWaitMs === "number" &&
      Number.isFinite(entry.queueWaitMs) &&
      entry.queueWaitMs >= 0
        ? entry.queueWaitMs
        : null,
    modelPinned: entry.modelPinned ? 1 : 0,
    sessionTag: entry.sessionTag || null,
    // The client's own session id (call_logs.client_session_id, migration 214); NULL for
    // writers that have no client request to read it from.
    clientSessionId: toStringOrNull(entry.clientSessionId)?.slice(0, 128) || null,
    // OpenAI Responses API response id, when this attempt produced one --
    // indexed so a later request's `previous_response_id` can resolve
    // this row's artifact for OmniRoute-native continuation. See
    // src/lib/db/responsesContinuationStore.ts.
    responseId: typeof entry.responseId === "string" ? entry.responseId : null,
    // Second redaction surface for #12150: 1 when this request's persisted client snapshot had
    // its video transcript cues structurally redacted, so
    // resolvePreviousResponseState refuses to rehydrate it as continuation
    // history. See src/lib/db/responsesContinuationStore.ts.
    videoContentRemoved: entry.videoContentRemoved ? 1 : 0,
    hasContent,
    usageProvenance,
  };

  const legacySummary = buildRequestSummary(logEntry.requestType, protectedRequestBody);
  const upstreamHttp = parseUpstreamHttp(entry.upstreamHttp);
  const reasoningEffortAnswerObserved =
    expandedEffortLogging &&
    reasoningEncrypted !== 1 &&
    reasoningEffortRequested?.toLowerCase() === "none" &&
    isSuccess &&
    !entry.error &&
    (entry.upstreamTerminalObserved === true ||
      (entry.upstreamTerminalObserved === undefined && entry.responseBody?._streamed !== true));
  const phaseTiming = parsePhaseTiming(entry.phaseTiming);
  const requestSummary = buildMergedRequestSummary(
    legacySummary,
    upstreamHttp,
    phaseTiming,
    reasoningEffortAnswerObserved,
    noLogEnabled
  );
  const detailExpected =
    !metadataOnly &&
    !noLogEnabled &&
    (protectedRequestBody !== null ||
      protectedResponseBody !== null ||
      protectedError !== null ||
      protectedPipelinePayloads !== null);

  // The row is inserted BEFORE its artifact is written: the artifact path is
  // derived from (timestamp, id), so the id must be final — i.e. accepted by
  // the UNIQUE primary key — before any file is published. Writing first and
  // regenerating the id afterwards let a repeated explicit id + timestamp
  // overwrite an earlier row's artifact. Pending is a durable export barrier;
  // a failed or abandoned write becomes terminal missing instead.
  const detailState: CallLogDetailState = detailExpected ? "pending" : "none";
  const detailPendingUntil = detailExpected ? Date.now() + 5 * 60_000 : null;

  const insertParams = {
    ...logEntry,
    usageEvidence: metadataOnly ? null : usageEvidence.serializeUsageEvidence(entry.tokens),
    contextTokenCounts:
      !metadataOnly && isSuccess && entry.contextTokenCounts
        ? JSON.stringify(entry.contextTokenCounts)
        : null,
    // #23272: a caller may store a narrower summary than the detail error (see
    // appendUpstreamProviderName); it goes through the same sanitizer.
    errorSummary: toStoredErrorSummary(
      entry.errorSummary === undefined ? protectedError : entry.errorSummary
    ),
    detailState,
    detailPendingUntil,
    artifactRelPath: null,
    artifactSizeBytes: null,
    artifactSha256: null,
    hasRequestBody: protectedRequestBody !== null ? 1 : 0,
    hasResponseBody: protectedResponseBody !== null ? 1 : 0,
    resilienceActions,
    ...(hasQuotaColumns
      ? {
          quotaId: quotaMetadata?.quotaId ?? null,
          quotaWindow: quotaMetadata?.quotaWindow ?? null,
          retryDelayMs: quotaMetadata?.retryDelayMs ?? null,
          resetAt: quotaMetadata?.resetAtMs ?? null,
        }
      : {}),
    hasPipelineDetails: protectedPipelinePayloads ? 1 : 0,
    requestSummary,
  };
  return {
    metadataOnly,
    db,
    logEntry,
    insertParams,
    hasResilienceColumn,
    hasQuotaColumns,
    buildDetailArtifact: detailExpected
      ? () =>
          buildArtifact(
            logEntry,
            protectedRequestBody,
            protectedResponseBody,
            protectedError,
            protectedPipelinePayloads,
            entry.outboundRequestShape
          )
      : null,
  };
}

function insertCallLogRow(prepared: PreparedCallLogRow): void {
  const { db, logEntry, insertParams, hasResilienceColumn } = prepared;
  // Optional column (migration 191) — only fixed identifiers are spliced in.
  const resilienceCol = hasResilienceColumn ? ", resilience_actions" : "";
  const resilienceParam = hasResilienceColumn ? ", @resilienceActions" : "";
  // Optional columns (#21831, one migration) — reset_at is epoch ms like detail_pending_until.
  const quotaCol = prepared.hasQuotaColumns
    ? ", quota_id, quota_window, retry_delay_ms, reset_at"
    : "";
  const quotaParam = prepared.hasQuotaColumns
    ? ", @quotaId, @quotaWindow, @retryDelayMs, @resetAt"
    : "";
  const insertStmt = db.prepare(
    `
      INSERT INTO call_logs (
        id, timestamp, method, path, status, model, requested_model, provider,
        account, connection_id, duration, ttft_ms, generation_ms, max_output_gap_ms,
        tokens_in, tokens_out,
        tokens_cache_read, tokens_cache_creation, tokens_reasoning, tokens_compressed,
        tokens_cache_creation_5m, tokens_cache_creation_1h, cache_creation_tier_status,
        cache_write_cost_usd, cache_write_priced_tokens,
        reasoning_source, reasoning_chars,
        reasoning_duration_ms, reasoning_effort_requested, reasoning_effort_upstream,
        reasoning_encrypted,
        cache_source, request_type, cost_usd, source_format, target_format, api_key_id, api_key_name,
        combo_name, combo_step_id, combo_execution_key, error_summary, detail_state,
        detail_pending_until, artifact_relpath, artifact_size_bytes, artifact_sha256,
        has_request_body, has_response_body, has_pipeline_details, request_summary,
        correlation_id, model_pinned, session_tag, client_session_id, response_id, error_type,
        video_content_removed, has_content, usage_provenance, usage_evidence,
        added_wait_ms, added_wait_cause, queue_wait_ms, buyer_cost_micro, context_token_counts${resilienceCol}${quotaCol}
      )
      VALUES (
        @id, @timestamp, @method, @path, @status, @model, @requestedModel, @provider,
        @account, @connectionId, @duration, @ttftMs, @generationMs, @maxOutputGapMs,
        @tokensIn, @tokensOut,
        @tokensCacheRead, @tokensCacheCreation, @tokensReasoning, @tokensCompressed,
        @tokensCacheCreation5m, @tokensCacheCreation1h, @cacheCreationTierStatus,
        @cacheWriteCostUsd, @cacheWritePricedTokens,
        @reasoningSource, @reasoningChars,
        @reasoningDurationMs, @reasoningEffortRequested, @reasoningEffortUpstream,
        @reasoningEncrypted,
        @cacheSource, @requestType, @costUsd, @sourceFormat, @targetFormat, @apiKeyId, @apiKeyName,
        @comboName, @comboStepId, @comboExecutionKey, @errorSummary, @detailState,
        @detailPendingUntil, @artifactRelPath, @artifactSizeBytes, @artifactSha256,
        @hasRequestBody, @hasResponseBody, @hasPipelineDetails, @requestSummary,
        @correlationId, @modelPinned, @sessionTag, @clientSessionId, @responseId, @errorType,
        @videoContentRemoved, @hasContent, @usageProvenance, @usageEvidence,
        @addedWaitMs, @addedWaitCause, @queueWaitMs, @buyerCostMicro, @contextTokenCounts${resilienceParam}${quotaParam}
      )
    `
  );
  // #14451: a 6-char dashboard traceId (or any reused explicit id) can collide.
  // Regenerate logEntry.id too, so the artifact summary and path use the final id.
  for (let attempt = 0; ; attempt++) {
    try {
      insertStmt.run(insertParams);
      break;
    } catch (error) {
      if (!isCallLogIdCollision(error) || attempt >= CALL_LOG_ID_RETRY_LIMIT) throw error;
      insertParams.id = generateLogId();
      logEntry.id = insertParams.id;
    }
  }
  // sink note: the sink is the unique consumer — reset only after a successful
  // INSERT, so a failed write (or a second persistence of the same
  // attempt) keeps the summary instead of silently writing NULL.
  if (!prepared.metadataOnly) resetResilienceActions();
}

/** Write the inserted row's artifact and publish it, or make the row terminal missing. */
async function publishCallLogDetail(prepared: PreparedCallLogRow): Promise<void> {
  const { db, logEntry, buildDetailArtifact } = prepared;
  if (buildDetailArtifact) {
    const id = String(logEntry.id);
    let published = false;
    try {
      // A skipped write ends like a failed one: detail_state "missing" (see finally below).
      const artifactResult = hasRoomForCallLogArtifact()
        ? await writeCallArtifactAsync(buildDetailArtifact())
        : null;
      if (artifactResult) published = publishPendingCallLogDetail(db, id, artifactResult);
    } finally {
      // A null result, a thrown write or a publish that lost its pending window must not strand
      // the export cursor. A successful publish already left 'pending', so it needs no UPDATE.
      if (!published) failPendingCallLogDetail(db, id);
    }
  }

  scheduleCallLogRotation();
}

function observeMediaCallLog(entry: { path?: string; status: number; requestType?: string }) {
  const mediaWrites = getCallLogApiKeyContext()?.mediaWrites;
  // A primary media row can be metadata-only. Upstream HTTP traces are separate.
  if (
    mediaWrites &&
    entry.requestType !== UPSTREAM_HTTP_ATTEMPT &&
    entry.path === mediaWrites.endpoint &&
    entry.status >= 200 &&
    entry.status < 300
  ) {
    mediaWrites.callLog = true;
  }
}

export function saveCallLog(entry: any, metadataOnly = false): Promise<void> {
  // Opt-in Prometheus metrics (OMNIROUTE_PROMETHEUS_METRICS): one observation per logged call,
  // never for the extra upstream-attempt rows, whatever the disk setting is.
  if (!metadataOnly) recordRequestMetrics(entry);
  // Usage is also needed by the live dashboard when disk history is disabled.
  if (!metadataOnly && entry?.tokens && typeof entry.tokens === "object") {
    updateRequestTokensById(entry.pendingRequestId ?? entry.id, {
      ...usageEvidence.liveUsageEvidence(entry.tokens, entry.usageEstimated === true),
      in: getLoggedInputTokens(entry.tokens),
      out: getLoggedOutputTokens(entry.tokens),
      cacheRead: getPromptCacheReadTokensOrNull(entry.tokens),
      cacheCreation: readCacheWriteUsage(entry.tokens).total,
      reasoning: getReasoningTokensOrNull(entry.tokens),
      compressed: typeof entry.tokensCompressed === "number" ? entry.tokensCompressed : null,
    });
  }
  if (!shouldPersistToDisk || callLogSavesClosing) return Promise.resolve();

  observeMediaCallLog(entry);
  const operation = saveCallLogOperation(entry, metadataOnly);
  pendingCallLogSaves.add(operation);
  void operation.then(
    () => pendingCallLogSaves.delete(operation),
    () => pendingCallLogSaves.delete(operation)
  );
  return operation;
}

export function saveUpstreamHttpAttempt(entry: {
  timestamp: string;
  method: string;
  path: string;
  status: number;
  model: string;
  provider: string;
  connectionId: string | null;
  duration: number;
  error: string | null;
  correlationId: string;
  noLog: boolean;
  upstreamHttp: UpstreamHttpSummary;
  apiKeyId?: string | null;
  apiKeyName?: string | null;
  comboName?: unknown;
  internalRequestType?: string | null;
}): Promise<void> {
  return saveCallLog({ ...entry, requestType: UPSTREAM_HTTP_ATTEMPT }, true);
}

export async function waitForCallLogSaves(timeoutMs: number): Promise<boolean> {
  const deadline = Date.now() + Math.max(0, timeoutMs);
  while (pendingCallLogSaves.size > 0) {
    const remainingMs = deadline - Date.now();
    if (remainingMs <= 0) return false;

    let timeout: NodeJS.Timeout | undefined;
    const settled = await Promise.race([
      Promise.allSettled([...pendingCallLogSaves]).then(() => true),
      new Promise<false>((resolve) => {
        timeout = setTimeout(() => resolve(false), remainingMs);
        timeout.unref?.();
      }),
    ]);
    if (timeout) clearTimeout(timeout);
    if (!settled) return false;
  }
  return true;
}

export async function closeCallLogSaves(timeoutMs = 2_000): Promise<void> {
  callLogSavesClosing = true;
  const drained = await waitForCallLogSaves(timeoutMs);
  if (!drained) {
    await closeCallLogArtifactWriter(0);
  }

  // The admission gate above makes this a stable snapshot. After a forced worker
  // close, queued artifact promises have resolved fail-open and their SQLite
  // continuations can finish before the database is closed.
  await Promise.allSettled([...pendingCallLogSaves]);
  await closeCallLogArtifactWriter(0);
}

if (shouldPersistToDisk && process.env.NODE_ENV !== "test") {
  scheduleCallLogRotation();
}

export async function getCallLogs(filter: CallLogFilter = {}) {
  const db = getDbInstance();
  const { where, params } = buildCallLogFilterSql(filter);
  const limit = positiveInteger(filter.limit) ?? 200;
  const offset = positiveInteger(filter.offset) ?? 0;
  const sql = `
    SELECT cl.*,
      pn.name AS provider_node_name, pn.prefix AS provider_node_prefix,
      ${RESOLVED_ACCOUNT_SQL} AS resolved_account
    FROM call_logs cl
    LEFT JOIN provider_nodes pn ON pn.id = cl.provider
    ${CALL_LOG_ACCOUNT_JOIN}
    ${where}
    ORDER BY cl.timestamp DESC LIMIT @limit OFFSET @offset
  `;

  const rows = db.prepare(sql).all({ ...params, limit, offset }) as CallLogSummaryRow[];
  return rows.map(mapSummaryRow);
}

export async function getCallLogById(id: string, includeOutboundRequestShape = false) {
  const db = getDbInstance();
  const row = db
    .prepare(
      `SELECT cl.*,
        pn.name AS provider_node_name,
        pn.prefix AS provider_node_prefix,
        ${RESOLVED_ACCOUNT_SQL} AS resolved_account
       FROM call_logs cl
       LEFT JOIN provider_nodes pn ON pn.id = cl.provider
       LEFT JOIN provider_connections pc ON pc.id = cl.connection_id
       WHERE cl.id = ?`
    )
    .get(id) as CallLogSummaryRow | undefined;
  if (!row) return null;

  const entry = mapSummaryRow(row);
  return resolveCallLogDetail(db, entry, getCallLogsDir(), {
    io: dashboardDetailIo,
    includeOutboundRequestShape,
    onArtifactState(relativePath, state) {
      if (state === "missing") clearArtifactReference(relativePath, "missing");
      else db.prepare("UPDATE call_logs SET detail_state = ? WHERE id = ?").run("corrupt", id);
    },
  });
}

export async function exportCallLogsSince(since: string) {
  const db = getDbInstance();
  const ids = db
    .prepare("SELECT id FROM call_logs WHERE timestamp >= ? ORDER BY timestamp DESC")
    .all(since)
    .map((row) => String((row as { id: string }).id));

  const logs: unknown[] = [];
  for (const id of ids) {
    const log = await getCallLogById(id);
    if (log) logs.push(log);
  }
  return logs;
}

/**
 * Total number of call_logs rows with timestamp >= `since` — a cheap
 * aggregate query, no row hydration. Used by /api/logs/export to report
 * `totalAvailable` without paying the cost of hydrating every row (#13123).
 */
export function countCallLogsSince(since: string): number {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT COUNT(*) AS count FROM call_logs WHERE timestamp >= ?")
    .get(since) as { count: number };
  return row.count;
}

/**
 * Streams up to `limit` hydrated call logs with timestamp >= `since`, most
 * recent first, one at a time. Only fetches the id list eagerly (small — just
 * strings) and bounds it with SQL LIMIT; each full log entry (which can
 * include large request/response artifacts via `getCallLogById`) is only
 * hydrated and held in memory long enough to be yielded (#13123: the previous
 * `exportCallLogsSince()` + slice-after-fetch approach hydrated and buffered
 * every matching row — including rows beyond the cap — before the row cap
 * was ever applied, which is what left the peak V8 heap unchanged).
 */
export async function* iterateCallLogsSince(
  since: string,
  limit: number
): AsyncGenerator<unknown, void, void> {
  const db = getDbInstance();
  const ids = db
    .prepare("SELECT id FROM call_logs WHERE timestamp >= ? ORDER BY timestamp DESC LIMIT ?")
    .all(since, limit)
    .map((row) => String((row as { id: string }).id));

  for (const id of ids) {
    const log = await getCallLogById(id);
    if (log) yield log;
  }
}
