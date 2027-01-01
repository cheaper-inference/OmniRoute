/**
 * Wrap a single-model dispatch with a per-target timeout that aborts and falls back.
 *
 * Extracted from handleComboChat's `handleSingleModelWithTimeout` closure (combo.ts).
 * A locally expired timer aborts that target and returns a typed 504 response so the Combo
 * can fall back without treating OmniRoute's own deadline as a provider-connection failure.
 * The per-model abort signal originates at the target (`target.modelAbortSignal`) and is combined
 * with the local timeout so hedge cancellation can remain linked through response validation.
 *
 * See _tasks/superpowers/plans/2026-07-03-blocoJ-combo-hotpath-decomposition.md (Task 1).
 */
import { buildErrorBody, errorResponse, sanitizeErrorMessage } from "../../utils/error.ts";
import { markLocalExecutionFailureResponse } from "../../utils/localExecutionFailureResponse.ts";
import { DECLARED_FIRST_OUTPUT_WAIT_CAP_MS } from "../comboConfig.ts";
import { requestMediaRequirements, nonImageMediaFailures } from "./mediaCompatibility.ts";
import { isLocalExecutionFailureError } from "./comboPredicates.ts";
import { parseModel } from "../model.ts";
import {
  COMBO_HEDGE_CANCELLED_REASON,
  COMBO_PER_MODEL_TIMEOUT_REASON,
} from "./comboAbortReasons.ts";
import {
  MIN_FIRST_OUTPUT_BUDGET_MS,
  awaitFirstOutput,
  isEventStreamResponse,
} from "./firstOutputStream.ts";
import { holdComboReasoning } from "./reasoningHoldback.ts";
import type { ReasoningHoldbackRequest } from "./reasoningCheckpoint.ts";
import type { ComboFirstOutputHook } from "./nonStreamFirstOutput.ts";
import { attachResolvedModel } from "./timeoutModelLockout.ts";
import type { HandleSingleModel, SingleModelTarget, ComboLogger } from "./types.ts";

/**
 * The per-target budget timer and the first-output hook handed to the target.
 *
 * A non-streamed target only returns once its whole answer is assembled, so the budget would cut
 * any answer that takes longer to write. The dispatch reports the upstream's first output through
 * `hook.onFirstOutput` (nonStreamFirstOutput.ts); from then on the target is writing, not
 * stalled, and the timer stops. If that account then fails and another account is tried for the
 * same target, `hook.onAttemptStart` re-arms the full budget until the new attempt's own first
 * output. A streamed target returns at its headers and is held by gateFirstOutput instead.
 */
function normalizeConnectionId(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function getTargetConnectionId(target?: SingleModelTarget): string | null {
  if (!target || !("connectionId" in target)) return null;
  return normalizeConnectionId(target.connectionId);
}

function createTargetBudget(opts: {
  timeoutMs: number;
  modelStr: string;
  startedAt: number;
  log: ComboLogger;
  initialConnectionId?: string | null;
  onExpire: () => void;
}) {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  let expired = false;
  let settled = false;
  let firstOutputAt = 0;
  let selectedConnectionId = normalizeConnectionId(opts.initialConnectionId);
  let selectedModel: string | null = null;
  const arm = () => {
    timeoutId = setTimeout(() => {
      if (settled) return;
      expired = true;
      opts.onExpire();
    }, opts.timeoutMs);
  };
  arm();
  const hook: ComboFirstOutputHook = {
    onFirstOutput: () => {
      if (expired || settled || firstOutputAt) return;
      firstOutputAt = Date.now();
      clearTimeout(timeoutId);
      opts.log.info(
        "COMBO",
        `Model ${opts.modelStr} produced its first output after ${firstOutputAt - opts.startedAt}ms — the ${opts.timeoutMs}ms target budget no longer applies to this non-streamed answer`
      );
    },
    onAttemptStart: () => {
      if (expired || settled || !firstOutputAt) return;
      firstOutputAt = 0;
      arm();
      opts.log.info(
        "COMBO",
        `Model ${opts.modelStr} is trying another account after a failed answer — the ${opts.timeoutMs}ms target budget applies again until it produces output`
      );
    },
    onConnectionSelected: (connectionId: string, resolvedModel?: string | null) => {
      if (expired || settled) return;
      const normalized = normalizeConnectionId(connectionId);
      if (!normalized) return;
      selectedConnectionId = normalized;
      selectedModel = resolvedModel || null;
    },
  };
  return {
    hook,
    isExpired: () => expired,
    getSelectedConnectionId: () => selectedConnectionId,
    getSelectedModel: () => selectedModel,
    settle: () => {
      settled = true;
      clearTimeout(timeoutId);
    },
  };
}

/** Stable internal classification for OmniRoute's own combo per-target timer. */
export const COMBO_TARGET_TIMEOUT_CODE = "combo_target_timeout";

/**
 * Diagnostic: track recent combo-per-model-timeout abort errors so an
 * unhandledRejection handler can attribute the stack trace to a specific model
 * and timeout value. Ring buffer of 4 — concurrent per-model timeouts are rare
 * but possible (e.g. hedge + per-target timeout on different targets).
 */
const CONTEXT_RING_SIZE = 4;
const lastTimeoutContexts: Array<{
  modelStr: string;
  timeoutMs: number;
  abortError: Error;
  timestamp: number;
}> = [];
let contextRingIndex = 0;

function recordTimeoutContext(ctx: {
  modelStr: string;
  timeoutMs: number;
  abortError: Error;
  timestamp: number;
}): void {
  if (lastTimeoutContexts.length < CONTEXT_RING_SIZE) {
    lastTimeoutContexts.push(ctx);
  } else {
    lastTimeoutContexts[contextRingIndex] = ctx;
    contextRingIndex = (contextRingIndex + 1) % CONTEXT_RING_SIZE;
  }
}

/** Retrieve (and clear) all pending combo-per-model-timeout diagnostic contexts. */
export function drainLastTimeoutContexts(): typeof lastTimeoutContexts {
  const out = lastTimeoutContexts.splice(0);
  contextRingIndex = 0;
  return out;
}

/**
 * Install a persistent unhandledRejection listener that logs combo-per-model-timeout
 * diagnostics. Call once at module load. The listener stays installed permanently —
 * it only acts on combo-per-model-timeout rejections and returns early for everything
 * else, so there is no handler leak and no remove/re-install race window.
 */
let diagnosticInstalled = false;
function ensureDiagnosticListener(): void {
  if (diagnosticInstalled) return;
  diagnosticInstalled = true;
  process.on("unhandledRejection", (reason: unknown) => {
    try {
      const isComboTimeout =
        reason instanceof Error && reason.message === COMBO_PER_MODEL_TIMEOUT_REASON;
      if (!isComboTimeout) return;
      const contexts = drainLastTimeoutContexts();
      // Log the full stack trace so the next production incident is diagnosable.
      // Without this, Node's default unhandledRejection warning shows only
      // "Error: combo-per-model-timeout" with no caller context.
      const summary =
        contexts.length > 0
          ? contexts.map((c) => `  model=${c.modelStr} timeout=${c.timeoutMs}ms`).join("\n")
          : "  (no context recorded)";
      console.error(
        "[COMBO-TIMEOUT-DIAGNOSTIC] unhandledRejection from combo per-model timeout.\n" +
          `${summary}\n` +
          `  abortError stack:\n${reason.stack ?? reason}`
      );
    } catch {
      // Diagnostic logging failed — never let this break the process.
    }
  });
}

/** The synthetic 504 a combo sees when its per-target budget runs out. */
function targetTimeoutResponse(
  modelStr: string,
  connectionId: string | null,
  resolvedModel: string | null
): Response {
  // HTTP 504 (not proprietary 524): this is OmniRoute's own per-target timer.
  // Typed as combo_target_timeout so request-scoped classification can keep the
  // connection eligible for fallback instead of treating it like Cloudflare 524
  // or a genuine upstream gateway timeout.
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const selectedId = normalizeConnectionId(connectionId);
  if (selectedId) headers["X-OmniRoute-Selected-Connection-Id"] = selectedId;
  const response = new Response(
    JSON.stringify(
      buildErrorBody(504, sanitizeErrorMessage(`Model ${modelStr} timed out`), undefined, {
        type: COMBO_TARGET_TIMEOUT_CODE,
        code: COMBO_TARGET_TIMEOUT_CODE,
      })
    ),
    {
      status: 504,
      headers,
    }
  );
  return attachResolvedModel(response, resolvedModel);
}

/**
 * The 502 a combo sees when its dispatch rejected. A thrown local execution error
 * (missing CLI binary, broken pipe, executor contract violation) is ours, not the
 * upstream's: brand the Response so the crash-storm breaker can tell it apart from an
 * upstream 5xx that merely reads like one (utils/localExecutionFailureResponse.ts).
 */
function dispatchRejectionResponse(err: unknown): Response {
  const message =
    typeof err === "string" && err
      ? err
      : (err as { message?: string } | null | undefined)?.message;
  const response = errorResponse(502, message ?? "Upstream model error");
  return isLocalExecutionFailureError(err) ? markLocalExecutionFailureResponse(response) : response;
}

/**
 * A declared budget may lengthen the first-output wait, up to DECLARED_FIRST_OUTPUT_WAIT_CAP_MS;
 * it never shortens it, and the cap never lowers a floor that is already longer.
 */
export function resolveFirstOutputWaitMs(floorMs: number, declaredMs: number | undefined): number {
  if (typeof declaredMs !== "number" || !Number.isFinite(declaredMs)) return floorMs;
  return Math.max(floorMs, Math.min(declaredMs, DECLARED_FIRST_OUTPUT_WAIT_CAP_MS));
}

interface FirstOutputGateParams {
  dispatched: Response;
  modelStr: string;
  target?: SingleModelTarget;
  effectiveTimeoutMs: number;
  startedAt: number;
  timeoutController: AbortController;
  signal: AbortSignal;
  connectionId?: string | null;
  resolvedModel: string | null;
  resolveDeclaredTargetBudgetMs?: (
    target?: SingleModelTarget
  ) => Promise<number | undefined> | number | undefined;
  log: ComboLogger;
  /** Hold the stream back while it carries only reasoning (see reasoningHoldback.ts). */
  reasoningHoldback?: ReasoningHoldbackRequest;
}

function resolveTimeoutConnectionId(params: FirstOutputGateParams): string | null {
  return (
    normalizeConnectionId(params.dispatched.headers?.get("X-OmniRoute-Selected-Connection-Id")) ??
    normalizeConnectionId(params.connectionId)
  );
}

/**
 * Reasoning-holdback variant of the first-output wait: the stream is held until it carries
 * something other than reasoning, within the same remaining budget. A target abandoned during
 * reasoning is handed to the combo as a failed attempt, with its draft attached.
 */
async function holdReasoningUntilAnswer(
  params: FirstOutputGateParams,
  firstOutputBudgetMs: number
): Promise<Response> {
  const { dispatched, modelStr, startedAt, timeoutController, signal, log } = params;
  const remainingMs = Math.max(
    firstOutputBudgetMs - (Date.now() - startedAt),
    MIN_FIRST_OUTPUT_BUDGET_MS
  );
  const timeoutConnectionId = resolveTimeoutConnectionId(params);
  const held = await holdComboReasoning(dispatched, {
    maxBytes: params.reasoningHoldback!.maxBytes,
    deadlineAt: Date.now() + remainingMs,
    signal,
    timeoutResponse: () =>
      targetTimeoutResponse(modelStr, timeoutConnectionId, params.resolvedModel),
  });
  if (held.kind === "commit") return held.response;
  // Cancelled from outside (hedge winner, client disconnect): not the target's fault, so the
  // response goes back with its body unread, as the plain gate does.
  if (held.kind === "cancelled") return dispatched;

  const size = held.checkpoint
    ? `${held.checkpoint.reasoning.length} chars of reasoning`
    : "no draft";
  if (held.reason === "deadline") {
    const stallErr = new Error(COMBO_PER_MODEL_TIMEOUT_REASON);
    recordTimeoutContext({
      modelStr,
      timeoutMs: firstOutputBudgetMs,
      abortError: stallErr,
      timestamp: Date.now(),
    });
    timeoutController.abort(stallErr);
    log.warn(
      "COMBO",
      `Model ${modelStr} produced no answer within ${Date.now() - startedAt}ms of dispatch (first-output budget ${firstOutputBudgetMs}ms) while holding its reasoning (${size}) — falling back`
    );
  } else {
    timeoutController.abort(new Error(COMBO_HEDGE_CANCELLED_REASON));
    log.info(
      "COMBO",
      `Model ${modelStr} held reasoning ended without an answer (${held.reason}, ${size}) — falling back`
    );
  }
  return held.response;
}

/**
 * The dispatch settles as soon as the upstream sends headers, so its budget says nothing
 * about whether the body will produce a single token. Hold a successful stream until it
 * carries output; otherwise a target that only holds the socket open keeps the combo
 * waiting until the client gives up.
 */
async function gateFirstOutput(params: FirstOutputGateParams): Promise<Response> {
  const {
    dispatched,
    modelStr,
    target,
    effectiveTimeoutMs,
    startedAt,
    timeoutController,
    signal,
    resolveDeclaredTargetBudgetMs,
    log,
  } = params;
  if (!dispatched.ok || !isEventStreamResponse(dispatched)) return dispatched;

  const firstOutputBudgetMs = resolveFirstOutputWaitMs(
    effectiveTimeoutMs,
    await resolveDeclaredTargetBudgetMs?.(target)
  );
  if (params.reasoningHoldback) return holdReasoningUntilAnswer(params, firstOutputBudgetMs);
  const gate = await awaitFirstOutput(
    dispatched,
    firstOutputBudgetMs - (Date.now() - startedAt),
    signal
  );
  if (gate.kind === "output") return gate.response;
  if (gate.kind === "reasoning") {
    log.info(
      "COMBO",
      `first-output gate: upstream thinking from ${modelStr} (${gate.frameKind}), ending the first-output wait`
    );
    return gate.response;
  }

  if (gate.reason !== "budget") {
    // Cancelled from outside (hedge winner, client disconnect) or the body closed empty.
    // Neither is the target's fault, so the response goes back with its body unread and the
    // existing empty/cancel handling classifies it — never as combo_target_timeout.
    log.debug?.(
      "COMBO",
      `Model ${modelStr} stream ended before output (${gate.reason}) after ${Date.now() - startedAt}ms — not counted as a timeout`
    );
    return dispatched;
  }

  const stallErr = new Error(COMBO_PER_MODEL_TIMEOUT_REASON);
  recordTimeoutContext({
    modelStr,
    timeoutMs: firstOutputBudgetMs,
    abortError: stallErr,
    timestamp: Date.now(),
  });
  timeoutController.abort(stallErr);
  log.warn(
    "COMBO",
    `Model ${modelStr} opened a stream but produced no output within ${Date.now() - startedAt}ms of dispatch (first-output budget ${firstOutputBudgetMs}ms) — falling back`
  );
  return targetTimeoutResponse(modelStr, resolveTimeoutConnectionId(params), params.resolvedModel);
}

/** Reject incompatible media before starting a target timer or provider request. */
function incompatibleMediaResponse(
  b: Record<string, unknown>,
  modelStr: string,
  target?: SingleModelTarget
): Response | null {
  const media = requestMediaRequirements(b);
  if (Object.values(media).some(Boolean)) {
    // Use the resolved target's own identity when it has one: the combo filter already
    // matched declarations against it, and re-parsing `modelStr` alone loses the node id
    // of custom providers (their bare model ids carry no provider prefix).
    const resolved = target && "providerId" in target ? target : null;
    const parsed = parseModel(modelStr);
    const failures = nonImageMediaFailures(
      {
        modelStr: resolved?.modelStr ?? modelStr,
        provider: resolved?.provider ?? parsed.provider ?? "unknown",
        providerId: resolved?.providerId ?? parsed.provider,
        connectionId: resolved?.connectionId ?? null,
      },
      media
    );
    if (failures.length)
      return errorResponse(
        400,
        `Selected model does not support required input: ${failures.join(", ")}`
      );
  }
  return null;
}

export function buildTargetTimeoutRunner(deps: {
  handleSingleModel: HandleSingleModel;
  comboTargetTimeoutMs: number;
  log: ComboLogger;
  resolveTargetTimeoutMs?: (
    target?: SingleModelTarget
  ) => Promise<number | undefined> | number | undefined;
  /**
   * The target's own declared budget, consulted only for the first-output wait. It can only
   * lengthen that wait past the dispatch budget (up to DECLARED_FIRST_OUTPUT_WAIT_CAP_MS),
   * never shorten it.
   */
  resolveDeclaredTargetBudgetMs?: (
    target?: SingleModelTarget
  ) => Promise<number | undefined> | number | undefined;
}): (
  b: Record<string, unknown>,
  modelStr: string,
  target?: SingleModelTarget
) => Promise<Response> {
  const {
    handleSingleModel,
    comboTargetTimeoutMs,
    log,
    resolveTargetTimeoutMs,
    resolveDeclaredTargetBudgetMs,
  } = deps;
  ensureDiagnosticListener();
  return async (
    b: Record<string, unknown>,
    modelStr: string,
    target?: SingleModelTarget
  ): Promise<Response> => {
    // The holdback request is for this runner only; the dispatch never sees it.
    const reasoningHoldback =
      target && "reasoningHoldback" in target ? target.reasoningHoldback : undefined;
    if (reasoningHoldback) {
      const { reasoningHoldback: _consumed, ...rest } = target as Record<string, unknown>;
      target = rest as SingleModelTarget;
    }
    // Also cover pipeline stages, nested dispatch and late tool attachments,
    // which can bypass the ordinary combo candidate prefilter.
    const incompatible = incompatibleMediaResponse(b, modelStr, target);
    if (incompatible) return incompatible;
    const resolvedTimeoutMs = await resolveTargetTimeoutMs?.(target);
    const effectiveTimeoutMs =
      typeof resolvedTimeoutMs === "number" && Number.isFinite(resolvedTimeoutMs)
        ? resolvedTimeoutMs
        : comboTargetTimeoutMs;
    if (effectiveTimeoutMs <= 0) {
      // G3 (silent-stop fix): a disabled per-model timeout means a hung upstream
      // stalls the target until the combo loop safety timer (COMBO_LOOP_SAFETY_TIMEOUT_MS)
      // force-terminates — surface that dependency instead of silently running bare.
      log.warn(
        "COMBO",
        `Per-model combo timeout is DISABLED (effectiveTimeoutMs=${effectiveTimeoutMs}) for ${modelStr} — a hung upstream will hang this target until the combo loop safety timeout`
      );
      if (reasoningHoldback) {
        // The hold is bounded by this target's remaining budget, and there is none: say so
        // instead of silently streaming the reasoning the combo asked to retain.
        log.warn(
          "COMBO",
          `Reasoning holdback is not applied to ${modelStr}: it needs the per-model timeout to bound the hold and that timeout is disabled — reasoning streams to the client as it arrives`
        );
      }
      return handleSingleModel(b, modelStr, target).catch((err) => dispatchRejectionResponse(err));
    }

    const startedAt = Date.now();
    const timeoutController = new AbortController();
    let resolveTimeout: (response: Response) => void = () => {};
    const timeoutPromise = new Promise<Response>((resolve) => {
      resolveTimeout = resolve;
    });
    const budget = createTargetBudget({
      timeoutMs: effectiveTimeoutMs,
      modelStr,
      startedAt,
      log,
      initialConnectionId: getTargetConnectionId(target),
      onExpire: () => {
        const abortErr = new Error(COMBO_PER_MODEL_TIMEOUT_REASON);
        recordTimeoutContext({
          modelStr,
          timeoutMs: effectiveTimeoutMs,
          abortError: abortErr,
          timestamp: Date.now(),
        });
        log.warn(
          "COMBO",
          `Model ${modelStr} exceeded ${effectiveTimeoutMs}ms timeout — falling back`
        );
        timeoutController.abort(abortErr);
        resolveTimeout(
          targetTimeoutResponse(
            modelStr,
            budget.getSelectedConnectionId(),
            budget.getSelectedModel()
          )
        );
      },
    });
    const parentHedgeSignal = target?.modelAbortSignal ?? null;
    const targetSignal = parentHedgeSignal
      ? AbortSignal.any([timeoutController.signal, parentHedgeSignal])
      : timeoutController.signal;
    const targetWithSignal = {
      ...(target ?? {}),
      // Keep the caller's abort linked after headers are returned: the attempt's
      // response-quality peek may still be consuming this target's stream.
      modelAbortSignal: targetSignal,
      comboFirstOutput: budget.hook,
    };
    // Both branches of the race resolve (never reject): the inner handleSingleModel call has a
    // .catch() that converts rejections into responses, and timeoutPromise always resolves. The
    // outer .catch() guards the .catch() handler itself (e.g. a broken Error.prototype.message
    // getter), which would otherwise surface as a tagged unhandledRejection.
    let dispatched: Response;
    try {
      dispatched = await Promise.race([
        handleSingleModel(b, modelStr, targetWithSignal).catch((err) => {
          if (budget.isExpired()) {
            // Inner call rejected because we aborted it. The synthetic 504 from timeoutPromise
            // already won the race; resolve cleanly without leaking err.message.
            return new Response(null, { status: 599 });
          }
          return dispatchRejectionResponse(err);
        }),
        timeoutPromise,
      ]).catch((raceErr) => {
        // Defensive: should never fire — both race branches always resolve.
        const detail = raceErr instanceof Error ? raceErr.message : String(raceErr);
        log.error?.(
          "COMBO",
          `Unexpected rejection in combo timeout race for ${modelStr}: ${detail}`
        );
        return errorResponse(502, `Combo timeout dispatch error: ${detail}`);
      });
    } finally {
      budget.settle();
    }

    return gateFirstOutput({
      dispatched,
      modelStr,
      target,
      effectiveTimeoutMs,
      startedAt,
      timeoutController,
      signal: targetSignal,
      connectionId: budget.getSelectedConnectionId(),
      resolvedModel: budget.getSelectedModel(),
      resolveDeclaredTargetBudgetMs,
      log,
      reasoningHoldback,
    });
  };
}
