import { inheritModelAvailabilityEvidence } from "../../services/modelAvailabilityEvidence.ts";
import type { HttpAttemptSelection } from "../../utils/providerHttpAttempts.ts";
/**
 * Flush-empty-retry loop, extracted from chatCore so the credential swap
 * and its rollback live in one place (#14715).
 *
 * The loop retries an empty upstream turn on a different connection. The
 * original connection must survive a retry that is rejected: the caller
 * keeps the original response in that case, so later usage, call-log, and
 * rate-limit writes have to stay on the connection that produced it.
 */
import { getProviderCredentials as defaultGetProviderCredentials } from "@/sse/services/auth";
import { convertJsonBodyWithinCap } from "./jsonBodyToSse.ts";
import { ensureStreamReadiness } from "../../utils/streamReadiness.ts";
import {
  CHATGPT_QUOTA_RETRY_REASON,
  formatBufferedVerdictLog,
  judgeBufferedTurn,
  readBoundedResponseOutcome,
  FLUSH_EMPTY_RETRY_MAX_BYTES,
  pickEmptyTurnRetryCredentials,
  type RetryRouting,
} from "../../utils/emptyTurnRetry.ts";
import { noteBufferedVerdictOutcome } from "./emptyTurnResilienceNotes.ts";
import { hasTrustedEmptyTurn } from "../../utils/emptyTurnPolicy.ts";
import { recordEmptyTurn } from "../../utils/emptyTurnStats.ts";
import { STREAM_RECOVERY } from "../../config/constants.ts";
import { TRANSIENT_FINISH_RETRY_REASON } from "../../utils/geminiTransientFinish.ts";
import { FORMATS } from "../../translator/formats.ts";
import { isPublicOpenAIConnection } from "./targetFormat.ts";
import {
  notePhaseClassifierRun,
  notePhaseRetryDecision,
  notePhaseSelectedAttempt,
  phaseAttemptRefFromSelection,
} from "../../utils/phaseTiming.ts";

type LoggerLike = {
  info?: (...args: unknown[]) => void;
  warn?: (...args: unknown[]) => void;
  debug?: (...args: unknown[]) => void;
} | null;

type Verdict = ReturnType<typeof judgeBufferedTurn>;

type Timeouts = { timeoutMs: number; maxTimeoutMs: number };

export interface EmptyTurnRetryDeps {
  automaticOpenAIResponses?: boolean;
  upstreamHttpSelection?: HttpAttemptSelection | null;
  providerResponse: Response;
  credentials: Record<string, unknown>;
  provider: string;
  currentModel: string;
  model: string;
  targetFormat: string;
  clientResponseFormat: string;
  /** Re-read on every iteration: the client can disconnect between retries. */
  isAborted: () => boolean;
  timeoutMs: number;
  maxTimeoutMs: number;
  /** Window for the connection currently in `credentials`; called after each swap. */
  resolveTimeouts?: () => Timeouts;
  maxRetries?: number;
  translatedBody: unknown;
  /** The body already captured for the original request; returned unchanged when no retry is adopted. */
  finalBody: unknown;
  providerUrl: string;
  providerHeaders: Record<string, string>;
  correlationId: string | null;
  traceId: string | null;
  log: LoggerLike;
  getProviderCredentials?: typeof defaultGetProviderCredentials;
  /**
   * Routing constraints of the original selection (#14715): a managed lease or a
   * pinned connection replays itself, and the key's connection allowlist bounds
   * the retry. Absent = no constraint (the connection that served the turn is
   * still excluded first).
   */
  routing?: RetryRouting;
  /** Connections already marked failover-only in this request; never replay them (#23766). */
  usedConnectionIds?: ReadonlySet<string> | readonly string[] | null;
  /** The provider bills per request: an account that already answered this turn is not asked again. */
  otherAccountsOnly?: boolean;
  executeProviderRequest: (model: string, allowDedup: boolean) => Promise<unknown>;
  /** Pauses the account in `credentials`, whose plan is spent, before the next one is picked (#23854). */
  onAccountSpent?: (refused: Response) => unknown;
  noteOutcome?: typeof noteBufferedVerdictOutcome;
  logTargetRequest: (url: string, headers: Record<string, string>, body: unknown) => void;
  captureBody: (body: unknown) => unknown;
}

export interface EmptyTurnRetryResult {
  upstreamHttpSelection?: HttpAttemptSelection | null;
  providerResponse: Response;
  finalBody: unknown;
  adopted: boolean;
}

export async function runEmptyTurnRetryLoop(
  deps: EmptyTurnRetryDeps
): Promise<EmptyTurnRetryResult> {
  const maxRetries = deps.maxRetries ?? STREAM_RECOVERY.EMPTY_TURN_RETRY_MAX;
  const note = deps.noteOutcome ?? noteBufferedVerdictOutcome;
  // Named `getProviderCredentials` so the hard-session-lease inventory still sees this call site.
  const getProviderCredentials = deps.getProviderCredentials ?? defaultGetProviderCredentials;
  let providerResponse = deps.providerResponse;
  let upstreamHttpSelection = deps.upstreamHttpSelection ?? null;
  let finalBody: unknown = deps.finalBody;
  let adopted = false;
  let timeouts: Timeouts = { timeoutMs: deps.timeoutMs, maxTimeoutMs: deps.maxTimeoutMs };
  const spentAccounts = new Set<string>();

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const classifierStartedAt = Date.now();
    const read = await readBoundedResponseOutcome(
      providerResponse,
      FLUSH_EMPTY_RETRY_MAX_BYTES,
      timeouts.timeoutMs,
      {
        targetFormat: deps.targetFormat,
        sourceFormat: FORMATS.OPENAI,
        maxTotalMs: timeouts.maxTimeoutMs,
      }
    );
    const verdict: Verdict =
      read.kind === "text" && !deps.isAborted() && hasTrustedEmptyTurn(providerResponse)
        ? { kind: "pass", why: "native execution completed normally" }
        : judgeBufferedTurn(read, deps.targetFormat, deps.clientResponseFormat, deps.isAborted());
    noteClassifierPhase(deps, verdict, upstreamHttpSelection, classifierStartedAt);
    if (verdict.kind === "pass") {
      notePass(deps, note, verdict);
      break;
    }
    // Use the model ID threaded into the SSE transform for both counters.
    recordEmptyTurn({ model: deps.model, source: "buffered_retry" });
    if (attempt >= retryBudget(verdict, maxRetries)) {
      noteBudgetExhausted(deps, note, verdict);
      break;
    }
    const retryNumber = attempt + 1;
    noteRetryDecisionPhase(retryNumber, verdict);
    if (isSpentAccount(verdict)) await pauseSpentAccount(deps, providerResponse, spentAccounts);
    if (deps.otherAccountsOnly) spentAccounts.add(String(deps.credentials.connectionId));
    const adoptedRetry = await attemptRetry(
      deps,
      providerResponse,
      getProviderCredentials,
      note,
      verdict,
      spentAccounts
    );
    if (!adoptedRetry) break;
    providerResponse = adoptedRetry.response;
    upstreamHttpSelection = adoptedRetry.upstreamHttpSelection ?? null;
    noteSelectedAttemptPhase(upstreamHttpSelection);
    finalBody = adoptedRetry.body;
    timeouts = adoptedRetry.timeouts;
    adopted = true;
  }

  return { providerResponse, finalBody, adopted, upstreamHttpSelection };
}

function noteClassifierPhase(
  deps: EmptyTurnRetryDeps,
  verdict: Verdict,
  selection: HttpAttemptSelection | null,
  startedAt: number
): void {
  notePhaseClassifierRun({
    startedAt,
    endedAt: Date.now(),
    verdict: verdict.kind,
    reason: verdict.kind === "pass" ? verdict.why : verdict.reason,
    attempt: phaseAttemptRefFromSelection(selection),
    connectionId:
      typeof deps.credentials.connectionId === "string" ? deps.credentials.connectionId : null,
  });
}

function noteRetryDecisionPhase(retry: number, verdict: Verdict): void {
  notePhaseRetryDecision({
    retry,
    decidedAt: Date.now(),
    reason: "reason" in verdict ? verdict.reason : "empty turn",
  });
}

function noteSelectedAttemptPhase(selection: HttpAttemptSelection | null): void {
  notePhaseSelectedAttempt(phaseAttemptRefFromSelection(selection));
}

/** A transient upstream finish is replayed once; an empty turn gets the whole budget. */
function retryBudget(verdict: Verdict, maxRetries: number): number {
  const transient = verdict.kind === "retry" && verdict.reason === TRANSIENT_FINISH_RETRY_REASON;
  return transient ? Math.min(1, maxRetries) : maxRetries;
}

function isSpentAccount(verdict: Verdict): boolean {
  return verdict.kind === "retry" && verdict.reason === CHATGPT_QUOTA_RETRY_REASON;
}

/** Records the pause first, so that the selection below and other requests skip the account. */
async function pauseSpentAccount(
  deps: EmptyTurnRetryDeps,
  refused: Response,
  spentAccounts: Set<string>
): Promise<void> {
  spentAccounts.add(String(deps.credentials.connectionId));
  try {
    await deps.onAccountSpent?.(refused);
  } catch {
    // The set above still keeps this request away from the account.
    deps.log?.warn?.("FLUSH_EMPTY_RETRY", "could not record the pause of the spent account");
  }
}

function notePass(
  deps: EmptyTurnRetryDeps,
  note: typeof noteBufferedVerdictOutcome,
  verdict: Verdict
): void {
  const line = formatBufferedVerdictLog(verdict, deps.correlationId ?? "", deps.traceId ?? "");
  deps.log?.[line.level]?.("FLUSH_EMPTY_RETRY", line.line);
  note(verdict, null, false);
}

function noteBudgetExhausted(
  deps: EmptyTurnRetryDeps,
  note: typeof noteBufferedVerdictOutcome,
  verdict: Verdict
): void {
  deps.log?.warn?.("FLUSH_EMPTY_RETRY", "retry budget exhausted, falling back to current behavior");
  note(verdict, null, true);
}

interface AdoptedRetry {
  upstreamHttpSelection?: HttpAttemptSelection | null;
  response: Response;
  body: unknown;
  timeouts: Timeouts;
}

async function attemptRetry(
  deps: EmptyTurnRetryDeps,
  currentResponse: Response,
  getProviderCredentials: typeof defaultGetProviderCredentials,
  note: typeof noteBufferedVerdictOutcome,
  verdict: Verdict,
  spentAccounts: Set<string>
): Promise<AdoptedRetry | null> {
  deps.log?.warn?.(
    "FLUSH_EMPTY_RETRY",
    `${"reason" in verdict ? verdict.reason : "empty turn"}, bounded retry through the normal credential path`
  );
  note(
    verdict,
    { level: "warn", line: "reason" in verdict ? verdict.reason : "empty turn" },
    false
  );

  // A direct getProviderCredentials call (not a bare reference) keeps this site in the
  // hard-session-lease inventory; the retry is fenced by executeProviderRequest().
  const selectRetryCredentials = (
    provider: string,
    excludeConnectionId: string | null,
    allowedConnections: string[] | null,
    requestedModel: string | null,
    options?: { excludeConnectionIds?: string[] | null }
  ) =>
    getProviderCredentials(
      provider,
      excludeConnectionId,
      allowedConnections,
      requestedModel,
      options
    );
  const nextCreds = (await pickEmptyTurnRetryCredentials(selectRetryCredentials, {
    ...(deps.routing ?? { leased: false, forcedConnectionId: null, apiKey: null }),
    provider: deps.provider,
    model: deps.currentModel,
    current: deps.credentials,
    // The pause of a spent account may not be stored, so the selection is told to skip it.
    usedConnectionIds: [...(deps.usedConnectionIds ?? []), ...spentAccounts],
  })) as { connectionId?: string; providerSpecificData?: unknown } | null;
  // A spent or billed account is never asked again: one account, a pinned one or a lease ends here.
  if (!nextCreds?.connectionId || spentAccounts.has(nextCreds.connectionId)) return null;
  if (deps.automaticOpenAIResponses && !isPublicOpenAIConnection(nextCreds.providerSpecificData))
    return null;

  const snapshot = { ...deps.credentials };
  // Swap, not merge: a key only the old connection defines (routing, lease, a Copilot session
  // token) must not ride along to the next connection. restoreCredentials is the reverse swap.
  restoreCredentials(deps.credentials, nextCreds as Record<string, unknown>);
  const retryConnectionId = String(nextCreds.connectionId);
  deps.log?.info?.("FLUSH_EMPTY_RETRY", `retrying on ${retryConnectionId}`);

  const prepared = await sendRetry(deps, currentResponse, isSpentAccount(verdict));
  if (!prepared) {
    restoreCredentials(deps.credentials, snapshot);
    return null;
  }
  return prepared;
}

/**
 * Sends the retry and discards the response it replaces. A plan refusal is complete and small, so
 * it is kept until the other account answers: it is what the client gets if that account fails.
 */
async function sendRetry(
  deps: EmptyTurnRetryDeps,
  currentResponse: Response,
  keepUntilAnswered: boolean
): Promise<AdoptedRetry | null> {
  if (!keepUntilAnswered) await discardResponse(currentResponse);
  const prepared = await runRetryRequest(deps);
  if (keepUntilAnswered && prepared) await discardResponse(currentResponse);
  return prepared;
}

function restoreCredentials(
  credentials: Record<string, unknown>,
  snapshot: Record<string, unknown>
): void {
  for (const key of Object.keys(credentials)) {
    if (!(key in snapshot)) delete credentials[key];
  }
  Object.assign(credentials, snapshot);
}

/**
 * Cancel the response this iteration judged (the original on the first retry, the
 * previously adopted retry afterwards), not always the original one.
 */
async function discardResponse(response: Response): Promise<void> {
  await response.body?.cancel().catch(() => {});
}

async function runRetryRequest(deps: EmptyTurnRetryDeps): Promise<AdoptedRetry | null> {
  let retryResult: unknown = null;
  try {
    retryResult = await deps.executeProviderRequest(deps.currentModel, false);
  } catch {
    return null;
  }
  const retryResponse = (retryResult as { response?: Response })?.response;
  if (!retryResponse?.ok || !retryResponse.body) {
    if (retryResponse) await retryResponse.body?.cancel().catch(() => {});
    return null;
  }
  const { response: prepared } = await convertJsonBodyWithinCap(retryResponse, {
    log: deps.log,
    provider: deps.provider,
    model: deps.model,
  });
  const timeouts = deps.resolveTimeouts?.() ?? {
    timeoutMs: deps.timeoutMs,
    maxTimeoutMs: deps.maxTimeoutMs,
  };
  const ready = prepared.ok
    ? await ensureStreamReadiness(prepared, {
        timeoutMs: timeouts.timeoutMs,
        maxTimeoutMs: timeouts.maxTimeoutMs,
        provider: deps.provider,
        model: deps.model,
        log: deps.log,
      })
    : null;
  const preparedStream = ready && ready.ok ? ready.response : null;
  if (!preparedStream) {
    await retryResponse.body?.cancel().catch(() => {});
    return null;
  }
  const body = deps.captureBody(
    (retryResult as { transformedBody?: unknown })?.transformedBody ?? deps.translatedBody
  );
  deps.logTargetRequest(deps.providerUrl, deps.providerHeaders, body);
  return {
    response: inheritModelAvailabilityEvidence(retryResponse, preparedStream),
    body,
    timeouts,
    upstreamHttpSelection:
      (retryResult as { upstreamHttpSelection?: HttpAttemptSelection | null })
        ?.upstreamHttpSelection ?? null,
  };
}
