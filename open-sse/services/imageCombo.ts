/**
 * Image Combo Strategy Execution
 *
 * Executes a full Combo strategy for image generation requests. Expands combo
 * targets via resolveComboTargets(), filters to images-capable targets, runs
 * each target via handleImageGeneration() using a priority strategy, provides
 * per-credential resolution, and returns the first success or last failure.
 *
 * #9239
 */
import type { PrepareFalInput } from "../handlers/fal/compatibility.ts";
import { getComboByName, getCombos } from "@/lib/db/combos";
import { resolveComboTargets } from "@omniroute/open-sse/services/combo.ts";
import { getImageModelEntry, parseImageModel } from "@omniroute/open-sse/config/imageRegistry.ts";
import { getProviderCredentialsWithQuotaPreflight } from "@/sse/services/auth";
import { isAllRateLimitedCredentials } from "@/app/api/v1/_shared/rateLimit";
import { imageQuotaPreflightOptions } from "@/sse/services/imageQuotaSelectionPolicy";
import {
  isKeyScopeBlockedCredentials,
  scopeComboTargetsForKey,
  type ComboKeyScope,
} from "@omniroute/open-sse/services/comboKeyScope.ts";
import { imageDispatchFallbackClassification } from "@omniroute/open-sse/handlers/imageGeneration/fallbackClassification.ts";
import {
  extractImageInputs,
  handleImageGeneration,
} from "@omniroute/open-sse/handlers/imageGeneration.ts";
import { resolveRequestedImageCount } from "@omniroute/open-sse/handlers/imageGeneration/fanOut.ts";
import { attachOmniRouteMetaHeaders } from "@/domain/omnirouteResponseMeta";
import { generateRequestId } from "@/shared/utils/requestId";
import {
  imageRequestBill,
  runImageRequestWithAccounting,
} from "@/lib/usage/imageRequestAccounting";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import * as logger from "@/sse/utils/logger";
import {
  isTerminalMediaFailure,
  narrowMediaConnectionScope,
  pinnedConnectionIds,
} from "./mediaComboFallback.ts";
import { projectComboForEndpoint } from "./combo/endpointCapabilities.ts";
import { orderCapabilityTargets } from "./combo/capabilityTargetOrder.ts";
import { clearErrorAfterMediaSuccess } from "./mediaRecovery.ts";
import { isMinimaxH3 } from "../handlers/imageGeneration/providers/minimaxH3Request.ts";

/**
 * Caller-facing shape of handleImageGeneration(). The handler is untyped and
 * returns a wide inferred union across providers, so we narrow it to the two
 * discriminated arms this strategy actually consumes.
 */
type ImageGenerationResult =
  | { success: true; data?: unknown; status?: number; error?: string }
  | { success: false; data?: unknown; status?: number; error?: string };

/** Minimum shape a combo target must expose to be iterated. */
export interface ImageComboTarget {
  modelStr: string;
  connectionId?: string | null;
  allowedConnectionIds?: string[] | null;
}

/** Normalized per-target dispatch result (success or classified failure). */
export interface ImageComboDispatchResult {
  success: boolean;
  data?: unknown;
  status?: number;
  error?: unknown;
  /** Stop on a potentially billed job, regardless of HTTP status. */
  stopFallback?: boolean;
  /** Set not-submitted only for a verified rejection before an image upload or edit submission. */
  submissionState?: "not-submitted" | "ambiguous" | "definitive-failure";
}

/**
 * Outcome of iterating a combo's targets.
 * - `success`: a target produced an image; `data` is the handler payload.
 * - `terminal`: a target failed with a terminal status (400/401/403); the caller
 *   should surface it as a hard error and stop.
 * - `exhausted`: every target was skipped or failed non-terminally, or the client
 *   cancelled the request (`lastError` is then {@link ABORTED}).
 */
export type RunImageComboTargetsResult =
  | { outcome: "success"; provider: string; model: string; data: unknown; fallbackCount: number }
  | { outcome: "terminal"; provider: string; status: number; error: string; fallbackCount: number }
  | {
      outcome: "exhausted";
      fallbackCount: number;
      lastError: { status: number; error: string } | null;
    };

/** What a cancelled request reports, unless the running target already ended the combo. */
const ABORTED = { status: 499, error: "Request aborted" };

export interface RunImageComboTargetsOptions<T extends ImageComboTarget> {
  /** The client's signal. Once it aborts, no other target is started. */
  signal?: AbortSignal | null;
  /** Map a target to its `{ provider, model }`. An empty provider skips the target. */
  resolveProvider: (target: T) => { provider: string | null; model: string | null };
  /** Resolve credentials for a target. Throwing is treated as a transient skip. */
  resolveCredentials: (provider: string, target: T) => Promise<unknown>;
  /** Rate-limit predicate; defaults to isAllRateLimitedCredentials. */
  isRateLimited?: (credentials: unknown) => boolean;
  /** Perform the actual per-target work (generation or edit) with resolved credentials. */
  dispatch: (ctx: {
    target: T;
    provider: string;
    model: string;
    credentials: unknown;
  }) => Promise<ImageComboDispatchResult>;
  /** Invoked once on the winning target's credentials (e.g. clear recovered state). */
  onSuccess?: (credentials: unknown, target: T) => Promise<void>;
  /** Default error text when a dispatch failure carries no string error. */
  failureLabel?: string;
  /**
   * Images the caller asked for (`n`, default 1). An ambiguous paid submission stops the
   * combo only when more than one image was requested; a single image tries the next target.
   */
  requestedImageCount?: number;
  /** Opt in to quota-only transitions involving an Agnes edit target. */
  quotaOnlyFallback?: boolean;
}

/** Explicit local failures before image upload or edit submission; never infer from status. */
function isLocalImageRejection(result: ImageComboDispatchResult): boolean {
  return (
    [400, 401, 422, 503].includes(result.status ?? 0) && result.submissionState === "not-submitted"
  );
}

/** Never replay an ambiguous submission or policy refusal in an Agnes-backed plan. */
function isQuotaOnlyFallbackTerminal(
  result: ImageComboDispatchResult,
  opts: Pick<
    RunImageComboTargetsOptions<ImageComboTarget>,
    "quotaOnlyFallback" | "requestedImageCount"
  >
): boolean {
  if (!opts.quotaOnlyFallback) return false;
  // A model-capability 422 is also safe only when the adapter explicitly
  // proved it rejected before upload or generation; an upstream 422 is not.
  const localRejection = isLocalImageRejection(result);
  if (!localRejection && (result.status !== 429 || result.submissionState === "ambiguous"))
    return true;
  // Multi-slot failures without a definitive result may have discarded a paid success.
  if (
    !localRejection &&
    (opts.requestedImageCount ?? 1) > 1 &&
    result.submissionState !== "definitive-failure"
  )
    return true;
  const classification = imageDispatchFallbackClassification(result);
  if (classification === "blocked") return true;
  return !localRejection && classification !== "quota";
}
/** A multi-image job that may have been submitted: another target could be billed twice. */
function isAmbiguousImageBatch(result: ImageComboDispatchResult, requested = 1): boolean {
  return result.submissionState === "ambiguous" && requested > 1;
}
/** Preserve ordinary fallback while disallowing unsafe transitions into or out of Agnes. */
function classifyImageComboFailure<T extends ImageComboTarget>(
  result: ImageComboDispatchResult,
  provider: string,
  target: T,
  credentials: unknown,
  laterTargets: T[],
  opts: RunImageComboTargetsOptions<T>,
  agnesBlocked: boolean
): { terminal: boolean; agnesBlocked: boolean } {
  if (result.stopFallback) return { terminal: true, agnesBlocked };
  let remaining = laterTargets.map((candidate) => ({
    target: candidate,
    provider: opts.resolveProvider(candidate).provider,
  }));
  // Never reach Agnes indirectly through a later quota failure.
  if (agnesBlocked) remaining = remaining.filter((candidate) => candidate.provider !== "agnes");
  const agnesStep =
    opts.quotaOnlyFallback === true &&
    (provider === "agnes" || remaining.some((candidate) => candidate.provider === "agnes"));
  if (agnesStep && isQuotaOnlyFallbackTerminal(result, opts)) {
    if (provider === "agnes") return { terminal: true, agnesBlocked };
    agnesBlocked = true;
    remaining = remaining.filter((candidate) => candidate.provider !== "agnes");
    if (!remaining.some((candidate) => candidate.provider)) return { terminal: true, agnesBlocked };
  }
  const localRejection = agnesStep && isLocalImageRejection(result);
  const status = result.status || 500;
  const terminal =
    isAmbiguousImageBatch(result, opts.requestedImageCount) ||
    isTerminalMediaFailure({
      // A proven local proxy rejection is account-specific.
      status: status === 503 && localRejection ? 400 : status,
      allowExplicitConnectionSets: localRejection,
      provider,
      credentials,
      target,
      remaining,
    });
  return { terminal, agnesBlocked };
}

type ImageComboPreparation =
  | { outcome: "ready"; provider: string; model: string; credentials: unknown }
  | { outcome: "skip"; failure?: { status: number; error: string } }
  | { outcome: "terminal"; provider: string; status: number; error: string };

function skipImageComboTarget(status: number, error: string): ImageComboPreparation {
  return { outcome: "skip", failure: { status, error } };
}

async function prepareImageComboTarget<T extends ImageComboTarget>(
  target: T,
  opts: RunImageComboTargetsOptions<T>,
  isRateLimited: (credentials: unknown) => boolean,
  agnesBlocked: boolean
): Promise<ImageComboPreparation> {
  const { provider, model } = opts.resolveProvider(target);
  // A combo cannot safely retry a non-idempotent H3 job, including on a
  // different provider. Require the caller to choose the regional model.
  if (isMinimaxH3(provider, model)) {
    return {
      outcome: "terminal",
      provider,
      status: 400,
      error: "Use a direct MiniMax H3 image model outside a combo",
    };
  }
  if (!provider) return skipImageComboTarget(400, `Invalid image model: ${target.modelStr}`);
  // Skipping a blocked Agnes target preserves the previous failure.
  if (agnesBlocked && provider === "agnes") return { outcome: "skip" };

  let credentials: unknown;
  try {
    credentials = await opts.resolveCredentials(provider, target);
  } catch {
    return skipImageComboTarget(502, `Failed to resolve credentials for ${provider}`);
  }
  if (!credentials) {
    return skipImageComboTarget(400, `No credentials for image provider: ${provider}`);
  }
  // GHSA-3w2r: every connection of this provider is outside the caller key's
  // scope — the sentinel carries no secret and must never be dispatched.
  if (isKeyScopeBlockedCredentials(credentials)) {
    return skipImageComboTarget(403, `[${provider}] No connection allowed for this API key`);
  }
  if (isRateLimited(credentials)) {
    return skipImageComboTarget(429, `[${provider}] All accounts rate limited`);
  }
  return { outcome: "ready", provider, model: model ?? "", credentials };
}

/**
 * Iterate combo targets in priority order, applying the shared skip / terminal
 * classification that both /v1/images/generations and /v1/images/edits rely on:
 *
 *  - missing credentials, DB errors, and rate-limited accounts are skipped
 *    (fall through to the next target) rather than terminating the request;
 *  - a 400/401/403 from an actual dispatch attempt advances only when a later
 *    target uses a distinct provider/account; otherwise it is terminal;
 *  - any other dispatch failure (429/5xx) is non-terminal (try the next target);
 *  - the first success wins;
 *  - a cancelled request starts no other target: it could bill an image nobody awaits.
 *
 * The only generation-vs-edit differences are injected via `resolveProvider`,
 * `resolveCredentials`, and `dispatch`, so both routes share one loop (#12547).
 */
export async function runImageComboTargets<T extends ImageComboTarget>(
  targets: T[],
  opts: RunImageComboTargetsOptions<T>
): Promise<RunImageComboTargetsResult> {
  const { signal } = opts;
  const isRateLimited = opts.isRateLimited ?? isAllRateLimitedCredentials;
  const failureLabel = opts.failureLabel ?? "Image generation failed";
  let lastError: { status: number; error: string } | null = null;
  let fallbackCount = 0;
  let agnesBlocked = false;

  for (let targetIndex = 0; targetIndex < targets.length && !signal?.aborted; targetIndex += 1) {
    const target = targets[targetIndex];
    const prepared = await prepareImageComboTarget(target, opts, isRateLimited, agnesBlocked);
    if (prepared.outcome === "terminal") return { ...prepared, fallbackCount };
    if (prepared.outcome === "skip") {
      lastError = prepared.failure ?? lastError;
      fallbackCount += 1;
      continue;
    }

    const { provider, model, credentials } = prepared;
    // Selecting the account can take a while, and not every provider receives the signal.
    if (signal?.aborted) break;
    const result = await opts.dispatch({ target, provider, model, credentials });

    if (result.success) {
      if (opts.onSuccess) await opts.onSuccess(credentials, target);
      return { outcome: "success", provider, model, data: result.data, fallbackCount };
    }

    // Classify the failure
    const status = result.status || 500;
    const error = typeof result.error === "string" ? result.error : failureLabel;

    const decision = classifyImageComboFailure(
      result,
      provider,
      target,
      credentials,
      targets.slice(targetIndex + 1),
      opts,
      agnesBlocked
    );
    agnesBlocked = decision.agnesBlocked;
    if (decision.terminal) {
      return { outcome: "terminal", provider, status, error, fallbackCount };
    }

    lastError = { status, error: `[${provider}] ${error}` };
    fallbackCount += 1;
  }

  return { outcome: "exhausted", fallbackCount, lastError: signal?.aborted ? ABORTED : lastError };
}

/** Credentials for one image combo target, honouring the key scope and the target's account pin. */
function resolveImageTargetCredentials(
  provider: string,
  target: ImageComboTarget,
  allowedConnections: string[] | null
) {
  return getProviderCredentialsWithQuotaPreflight(
    provider,
    null,
    narrowMediaConnectionScope(allowedConnections, pinnedConnectionIds(target)),
    parseImageModel(target.modelStr).model,
    imageQuotaPreflightOptions(provider)
  );
}

/**
 * Steps 1–2 of {@link executeImageCombo}: the combo's images-capable targets the
 * caller key may use, with the key's connection scope — or the error response.
 */
async function resolveImageComboTargets(
  comboName: string,
  keyScope: ComboKeyScope | undefined,
  body: Record<string, unknown> = {}
) {
  const combo = await getComboByName(comboName);
  if (!combo) {
    // Model name is not a combo; the caller should handle this as a direct model
    return { response: errorResponse(HTTP_STATUS.BAD_REQUEST, `Combo not found: ${comboName}`) };
  }

  const allCombos = await getCombos();
  const hasImageInput = Boolean(extractImageInputs(body).imageUrl);
  const projected = projectComboForEndpoint(
    combo as never,
    allCombos as never,
    "images",
    Date.now(),
    { hasImageInput }
  );
  const targets = resolveComboTargets(projected.combo as never, projected.allCombos as never);
  if (!targets || targets.length === 0) {
    const message =
      Array.isArray(combo.models) && combo.models.length > 0
        ? `No images-capable targets in combo "${comboName}"`
        : `Combo "${comboName}" has no usable targets`;
    return {
      response: errorResponse(HTTP_STATUS.BAD_REQUEST, message),
    };
  }

  // Images-capable targets, then those the caller key's model policy admits.
  const capableTargets = targets.filter((t) => {
    if (!t.modelStr) return false;
    const entry = getImageModelEntry(t.modelStr);
    return entry !== null;
  });
  const scoped = await scopeComboTargetsForKey(capableTargets, keyScope, comboName);
  if (scoped.rejection) return { response: scoped.rejection };

  if (scoped.targets.length === 0) {
    return {
      response: errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `No images-capable targets in combo "${comboName}"`
      ),
    };
  }
  return {
    targets: orderCapabilityTargets({
      comboName,
      endpoint: "images",
      strategy: projected.combo.strategy,
      targets: scoped.targets,
    }),
    allowedConnections: scoped.allowedConnections,
    strategy: projected.combo.strategy || "priority",
  };
}

/** Preserve the public image payload and report the winning combo target. */
function imageComboSuccessResponse(
  run: Extract<RunImageComboTargetsResult, { outcome: "success" }>,
  strategy: string,
  startTime: number
): Response {
  const selectedProvider = run.provider;
  const selectedModel = run.model;
  // handleImageGeneration() already returns the public OpenAI images payload
  // ({ created, data: [...] }); count the images at that level (#12268).
  const payload = run.data as { created?: number; data?: unknown[] } | unknown[];
  const bill = imageRequestBill(payload);
  const costUsd = bill?.costUsd ?? null;

  const headers = new Headers({ "Content-Type": "application/json" });
  attachOmniRouteMetaHeaders(headers, {
    provider: selectedProvider,
    model: selectedModel,
    costUsd,
    latencyMs: Date.now() - startTime,
    requestId: bill?.requestId || generateRequestId(),
    strategy,
    fallbackAttempts: run.fallbackCount,
  });
  if (costUsd === null) headers.delete("X-OmniRoute-Response-Cost");
  headers.set("X-OmniRoute-Cost-Status", costUsd === null ? "unknown" : "known");

  // Return the handler payload unchanged so the combo path matches the
  // direct-model path byte-for-byte; re-wrap only if a handler ever yields
  // a bare array (#12268).
  const responseBody = Array.isArray(payload)
    ? { created: Math.floor(Date.now() / 1000), data: payload }
    : payload;
  return new Response(JSON.stringify(responseBody), { status: 200, headers });
}

/**
 * Execute a full combo strategy for an image generation request.
 *
 * 1. Resolve combo targets via resolveComboTargets.
 * 2. Filter to images-capable targets (those with an entry in the image registry).
 * 3. Iterate targets in priority order; for each target, resolve credentials and
 *    call handleImageGeneration. Return the first success or the last failure.
 * 4. Attach combo name, selected target, and fallback count to response headers.
 */
export async function executeImageCombo(
  comboName: string,
  body: Record<string, unknown>,
  auth: {
    prepareFalInput?: PrepareFalInput | null;
    request: Request;
    policy: { apiKeyInfo?: { id?: string; name?: string } | null };
    /** GHSA-3w2r: the caller key's scope; omitted = unrestricted (unchanged). */
    keyScope?: ComboKeyScope;
  },
  startTime: number,
  log: typeof logger
): Promise<Response> {
  // 1–2. Resolve combo targets, filtered to images-capable ones the key may use
  const resolved = await resolveImageComboTargets(comboName, auth.keyScope, body);
  if ("response" in resolved) return resolved.response;
  const { targets: imageTargets, allowedConnections, strategy } = resolved;

  // 3. Iterate targets in priority order (first healthy target wins).
  //    The skip / terminal classification lives in the shared runImageComboTargets
  //    loop; generation only injects its own dispatch (handleImageGeneration) so
  //    /v1/images/edits can reuse the exact same iteration semantics (#12547).
  const run = await runImageComboTargets(imageTargets, {
    signal: auth.request?.signal,
    // Agnes was already a generation target before native reference edits.
    // Keep generation recovery unchanged; the quota-only gate is opt-in for
    // edit plans that introduce a newly reachable Agnes reference target.
    resolveProvider: (target) => parseImageModel(target.modelStr),
    requestedImageCount: resolveRequestedImageCount(body.n),
    resolveCredentials: (provider, target) =>
      resolveImageTargetCredentials(provider, target, allowedConnections),
    dispatch: async ({ target, provider, model, credentials }) =>
      (await runImageRequestWithAccounting(
        {
          endpoint: "/v1/images/generations",
          provider,
          model,
          apiKeyInfo: auth.policy?.apiKeyInfo,
          credentials,
          startTime,
          comboStrategy: strategy,
        },
        (requestApiKeyId) =>
          handleImageGeneration({
            prepareFalInput: auth.prepareFalInput,
            requestApiKeyId,
            body: { ...body, model: target.modelStr },
            credentials,
            log,
            signal: auth.request?.signal || null,
          })
      )) as ImageGenerationResult,
    onSuccess: async (credentials) => {
      await clearErrorAfterMediaSuccess(credentials, "IMAGE", log);
    },
    failureLabel: "Image generation failed",
  });

  // Terminal failure (400 bad model, 401/403 banned, etc.) — surface as a hard error.
  if (run.outcome === "terminal") {
    return errorResponse(run.status, `[${run.provider}] ${run.error}`);
  }

  if (run.outcome === "success") return imageComboSuccessResponse(run, strategy, startTime);

  // All targets failed — return the last error
  const errorPayload = toJsonErrorPayload(
    run.lastError?.error || "All combo targets failed",
    "Image combo targets all failed"
  );
  return new Response(JSON.stringify(errorPayload), {
    status: run.lastError?.status || 502,
    headers: { "Content-Type": "application/json" },
  });
}
