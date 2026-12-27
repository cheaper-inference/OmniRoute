/**
 * Video Combo Strategy Execution
 *
 * Mirrors imageCombo for /v1/videos/generations: expands combo targets via
 * resolveComboTargets(), filters to video-capable targets (built-in registry
 * models plus custom OpenAI-compatible provider nodes tagged with the
 * "videos" endpoint — same coverage as the direct route), runs them through
 * handleVideoGeneration() one at a time in strategy order, and returns the
 * first success.
 *
 * Every failure advances to the next target, a missing prompt included: some
 * combo targets may be prompt-optional I2V models. When none succeeds, the
 * first 400/401/403 is reported ahead of the last failure because it names a
 * misconfiguration the operator can fix.
 */
import type { PrepareFalInput } from "../handlers/fal/compatibility.ts";
import { getComboByName, getCombos } from "@/lib/db/combos";
import { resolveComboTargets } from "@omniroute/open-sse/services/combo.ts";
import { getVideoProvider } from "@omniroute/open-sse/config/videoRegistry.ts";
import type { VideoMediaSink } from "@omniroute/open-sse/handlers/videoGeneration/job.ts";
import { resolveVideoCredentialProvider } from "@omniroute/open-sse/handlers/videoGeneration/googleFlow.ts";
import {
  getProviderCredentialsWithQuotaPreflight,
  clearRecoveredProviderState,
} from "@/sse/services/auth";
import { isAllRateLimitedCredentials } from "@/app/api/v1/_shared/rateLimit";
import {
  isKeyScopeBlockedCredentials,
  scopeComboTargetsForKey,
  type ComboKeyScope,
} from "@omniroute/open-sse/services/comboKeyScope.ts";
import { handleVideoGeneration } from "@omniroute/open-sse/handlers/videoGeneration.ts";
import {
  isMediaGenerationFailure,
  promptRequiredResponse,
  successfulMediaGenerationResponse,
} from "@/app/api/v1/_shared/mediaGenerationRoute";
import type { MediaGenerationResultLike } from "@/app/api/v1/_shared/mediaGenerationRoute";
import {
  isVideoPromptOptional,
  resolveLocalOverrideCredentials,
  resolveVideoModelTarget,
} from "@/app/api/v1/_shared/videoModelResolution";
import type { VideoModelTarget } from "@/app/api/v1/_shared/videoModelResolution";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import * as logger from "@/sse/utils/logger";
import { projectComboForEndpoint } from "./combo/endpointCapabilities.ts";
import { orderCapabilityTargets } from "./combo/capabilityTargetOrder.ts";

/**
 * Execute a full combo strategy for a video generation request.
 */
/** Resolve targets once and keep only the ones a video provider can serve. */
async function resolveVideoCapableTargets(targets: Array<{ modelStr?: string; weight?: number }>) {
  const videoTargets: Array<{ modelStr: string; weight?: number; resolved: VideoModelTarget }> = [];
  for (const t of targets) {
    if (!t.modelStr) continue;
    const resolved = await resolveVideoModelTarget(t.modelStr);
    if (resolved.provider) {
      videoTargets.push({ modelStr: t.modelStr, weight: t.weight, resolved });
    }
  }
  return videoTargets;
}

/** Load a combo, project it onto video generation and apply the caller key's scope. */
async function loadScopedVideoComboTargets(comboName: string, keyScope?: ComboKeyScope) {
  const combo = await getComboByName(comboName);
  if (!combo) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, `Combo not found: ${comboName}`);
  }

  const allCombos = await getCombos();
  const projected = projectComboForEndpoint(combo as never, allCombos as never, "videos");
  const resolvedTargets = resolveComboTargets(
    projected.combo as never,
    projected.allCombos as never
  );
  if (!resolvedTargets || resolvedTargets.length === 0) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, `Combo "${comboName}" has no usable targets`);
  }
  const scoped = await scopeComboTargetsForKey(resolvedTargets, keyScope, comboName);
  if (scoped.rejection) return scoped.rejection;
  return { projected, targets: scoped.targets, allowedConnections: scoped.allowedConnections };
}

/**
 * Clear the connection's old error after a success. The video is already paid
 * for, so a failed write is only logged: throwing would discard the result and
 * submit the request to the next target.
 */
async function clearOldConnectionError(credentials: unknown, log: typeof logger): Promise<void> {
  try {
    await clearRecoveredProviderState(credentials);
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    log.warn("VIDEO", `Could not clear the connection's old error: ${reason}`);
  }
}

export async function executeVideoCombo(
  comboName: string,
  body: Record<string, unknown>,
  auth: {
    prepareFalInput?: PrepareFalInput | null;
    generateVideo?: typeof handleVideoGeneration;
    request: Request;
    policy: { apiKeyInfo?: { id?: string; name?: string } | null };
    /** GHSA-3w2r: the caller key's scope; omitted = unrestricted (unchanged). */
    keyScope?: ComboKeyScope;
    /** #16372 — stores auth-gated job results; built by the route (owner + public origin). */
    mediaSink?: VideoMediaSink;
  },
  startTime: number,
  log: typeof logger
): Promise<Response> {
  // Every target gets the client's signal, so a disconnect stops each
  // target's local polling exactly like the single-provider route.
  const { generateVideo = handleVideoGeneration } = auth;
  const signal = auth.request.signal;
  if (signal.aborted) return errorResponse(499, "Request aborted");

  const prepared = await loadScopedVideoComboTargets(comboName, auth.keyScope);
  if (prepared instanceof Response) return prepared;
  const { projected, targets, allowedConnections } = prepared;

  // Resolve every target once — built-in registry first, then custom
  // OpenAI-compatible provider nodes tagged with the "videos" endpoint —
  // and filter to video-capable ones. Resolving up front (rather than in the
  // execution loop below) lets prompt validation run against the real
  // expanded target set instead of the unresolved combo name.
  const videoTargets = await resolveVideoCapableTargets(targets);

  if (videoTargets.length === 0) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `No video-capable targets in combo "${comboName}"`
    );
  }

  // 3. Run one target at a time; the next one starts only after the previous
  //    one failed.
  //
  //    A video submission is a paid job that keeps running upstream even when
  //    nobody reads the result. Starting several targets together bills all of
  //    them while only the winner reaches the caller and the key's budget. The
  //    price of this order is latency: a slow first target delays the next one
  //    until it fails or times out.
  let lastError: { status: number; error: string } | null = null;
  let terminalError: { status: number; error: string } | null = null;
  let fallbackCount = 0;
  let stopFallback = false;

  const runTarget = async (modelStr: string, resolved: VideoModelTarget): Promise<void> => {
    try {
      if (signal.aborted) return;
      const { provider: targetProvider, model: targetModel, isCustomModel } = resolved;
      if (!targetProvider) {
        lastError = { status: 400, error: `Invalid video model: ${modelStr}` };
        fallbackCount += 1;
        return;
      }

      // Prompt requirements are per-target: some combo targets (I2V models) are
      // prompt-optional and others are not, so a missing prompt only rules out
      // this target rather than the whole combo.
      if (!isVideoPromptOptional(resolved)) {
        const promptError = promptRequiredResponse(body);
        if (promptError) {
          lastError = { status: 400, error: `[${targetProvider}] Prompt is required` };
          fallbackCount += 1;
          return;
        }
      }

      // Local providers (authType "none") carry no credential by default, but a
      // configured per-connection override (e.g. a ComfyUI base URL) must still
      // be honored, exactly as the direct route treats them.
      const providerConfig = getVideoProvider(targetProvider);
      let credentials = null;
      if (providerConfig && providerConfig.authType !== "none") {
        try {
          credentials = await getProviderCredentialsWithQuotaPreflight(
            resolveVideoCredentialProvider(targetProvider),
            null,
            allowedConnections,
            null,
            { serviceKind: "video" }
          );
        } catch {
          lastError = { status: 502, error: `Failed to resolve credentials for ${targetProvider}` };
          fallbackCount += 1;
          return;
        }

        if (!credentials) {
          lastError = {
            status: 400,
            error: `No credentials for video provider: ${targetProvider}`,
          };
          fallbackCount += 1;
          return;
        }

        if (isKeyScopeBlockedCredentials(credentials)) {
          lastError = {
            status: 403,
            error: `[${targetProvider}] No connection allowed for this API key`,
          };
          fallbackCount += 1;
          return;
        }

        if (isAllRateLimitedCredentials(credentials)) {
          lastError = { status: 429, error: `[${targetProvider}] All accounts rate limited` };
          fallbackCount += 1;
          return;
        }
      } else if (isCustomModel) {
        try {
          credentials = await getProviderCredentialsWithQuotaPreflight(
            targetProvider,
            null,
            allowedConnections,
            targetModel,
            { serviceKind: "video" }
          );
        } catch {
          lastError = { status: 502, error: `Failed to resolve credentials for ${targetProvider}` };
          fallbackCount += 1;
          return;
        }

        if (!credentials) {
          lastError = {
            status: 400,
            error: `No credentials for custom video provider: ${targetProvider}`,
          };
          fallbackCount += 1;
          return;
        }

        if (isKeyScopeBlockedCredentials(credentials)) {
          lastError = {
            status: 403,
            error: `[${targetProvider}] No connection allowed for this API key`,
          };
          fallbackCount += 1;
          return;
        }

        if (isAllRateLimitedCredentials(credentials)) {
          lastError = { status: 429, error: `[${targetProvider}] All accounts rate limited` };
          fallbackCount += 1;
          return;
        }
      } else if (providerConfig?.authType === "none") {
        const local = await resolveLocalOverrideCredentials(
          targetProvider,
          allowedConnections,
          "video"
        );
        if (local.rejection) {
          lastError = {
            status: local.rejection.status,
            error: `[${targetProvider}] No connection allowed for this API key`,
          };
          fallbackCount += 1;
          return;
        }
        credentials = local.credentials;
      }

      const result: MediaGenerationResultLike = await generateVideo({
        prepareFalInput: auth.prepareFalInput,
        body: { ...body, model: modelStr },
        credentials,
        log,
        // Route-injected sink, so a job-preset result is servable exactly like the
        // fal targets' public URLs (#16372).
        mediaSink: auth.mediaSink,
        signal,
        ...(isCustomModel && { resolvedProvider: targetProvider }),
      });

      if (!isMediaGenerationFailure(result)) {
        await clearOldConnectionError(credentials, log);
        // Attach the selected provider/model to a shared closure so the
        // success path after the loop can construct the response.
        selectedProvider = targetProvider;
        selectedModel = modelStr;
        selectedResult = result;
        selectedFallbackCount = fallbackCount;
        return;
      }

      const status = (result as { status?: number }).status || 500;
      const error =
        typeof (result as { error?: unknown }).error === "string"
          ? (result as { error: string }).error
          : "Video generation failed";
      const failure = { status, error: `[${targetProvider}] ${error}` };
      lastError = failure;
      if ("stopFallback" in result && result.stopFallback === true) {
        terminalError = failure;
        stopFallback = true;
        return;
      }

      // Terminal failures (400 bad model, 401 missing key, 403 banned) are the
      // most actionable signal when every target fails — keep one aside so it
      // can surface instead of a generic 5xx/429.
      if (status === 400 || status === 401 || status === 403) {
        if (!terminalError) terminalError = failure;
      }
      fallbackCount += 1;
    } catch (err) {
      // A thrown failure counts as the last one, like a returned failure, and
      // the loop tries the next target.
      const message =
        err instanceof Error
          ? err.message
          : typeof err === "string"
            ? err
            : "Video generation failed";
      lastError = { status: 502, error: `[video combo] ${message}` };
      fallbackCount += 1;
    }
  };

  // Shared state for the first success captured inside runTarget
  let selectedProvider = "";
  let selectedModel = "";
  let selectedResult: MediaGenerationResultLike | null = null;
  let selectedFallbackCount = 0;

  const strategy = projected.combo.strategy || "priority";
  const orderedTargets = orderCapabilityTargets({
    comboName,
    endpoint: "videos",
    strategy,
    targets: videoTargets,
  });
  for (const { modelStr, resolved } of orderedTargets) {
    await runTarget(modelStr, resolved);
    if (selectedResult || stopFallback) break;
  }

  if (selectedResult) {
    return successfulMediaGenerationResponse({
      result: { data: selectedResult.data, costUsd: selectedResult.costUsd },
      billingMode: "video",
      provider: selectedProvider,
      model: selectedModel,
      startTime,
      duration: body.duration,
      strategy,
      fallbackAttempts: selectedFallbackCount,
      apiKeyId: auth.policy?.apiKeyInfo?.id,
    });
  }

  return allVideoTargetsFailedResponse(signal, terminalError ?? lastError);
}

/**
 * The combo response once no target succeeded: 499 when the client disconnected,
 * otherwise the terminal (400/401/403) error when one exists — the actionable
 * misconfiguration signal — falling back to the last failure.
 */
function allVideoTargetsFailedResponse(
  signal: AbortSignal,
  reportedError: { status: number; error: string } | null
): Response {
  if (signal.aborted) return errorResponse(499, "Request aborted");
  const errorPayload = toJsonErrorPayload(
    reportedError?.error || "All combo targets failed",
    "Video combo targets all failed"
  );
  return new Response(JSON.stringify(errorPayload), {
    status: reportedError?.status || 502,
    headers: { "Content-Type": "application/json" },
  });
}
