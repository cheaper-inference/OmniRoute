import { getFalCompatibilityPreparer } from "@/lib/fal/compatibility";
import {
  handleAdobeFireflyImageGeneration,
  handleCodexImageEdit,
  handleImageGeneration,
  handleOpenAIImageEdit,
  handleOpenRouterImageEdit,
  handleSyntxImageGeneration,
  resolveKieMarketUpstreamModelId,
} from "@omniroute/open-sse/handlers/imageGeneration.ts";
import { KIE_IMAGE_MEDIA_CONTRACTS } from "@omniroute/open-sse/config/providers/registry/kie/mediaInputs.ts";
import {
  falImageEditBody,
  falImageEditMaxReferences,
  handleFalAIImageEdit,
  isFalImageEditModel,
} from "@omniroute/open-sse/handlers/imageGeneration/providers/fal.ts";
import { handleLeonardoImageGeneration } from "@omniroute/open-sse/handlers/imageGeneration/providers/leonardo.ts";
import { GEMINI_IMAGE_MAX_REFERENCES } from "@omniroute/open-sse/handlers/imageGeneration/providers/geminiInline.ts";
import { createInjectionGuard } from "@/middleware/promptInjectionGuard";
import {
  buildAdobeFireflyEditDataUrls,
  handleAdobeFireflyEditRequest,
} from "@/lib/images/adobeFireflyEdit";
import {
  getProviderCredentialsWithQuotaPreflight,
  clearRecoveredProviderState,
  isCodexPoolPlanIneligibleForModel,
} from "@/sse/services/auth";
import { executeImageWithCredentialFallback } from "@/sse/services/imageCredentialRetry";
import {
  parseImageModel,
  getImageProvider,
  getImageModelEntry,
} from "@omniroute/open-sse/config/imageRegistry.ts";
import { errorResponse, unavailableResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { getComboByName, getCombos } from "@/lib/db/combos";
import { resolveComboTargets } from "@omniroute/open-sse/services/combo.ts";
import {
  runImageComboTargets,
  type ImageComboDispatchResult,
} from "@omniroute/open-sse/services/imageCombo.ts";
import { projectComboForEndpoint } from "@omniroute/open-sse/services/combo/endpointCapabilities.ts";
import { orderCapabilityTargets } from "@omniroute/open-sse/services/combo/capabilityTargetOrder.ts";
import { isAllRateLimitedCredentials } from "@/app/api/v1/_shared/rateLimit";
import {
  runImageRequestWithAccounting,
  type ImageRequestAccounting,
} from "@/lib/usage/imageRequestAccounting";
import * as log from "@/sse/utils/logger";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import {
  resolveImageRouteModel,
  resolveImageModelPrefix,
  validateCodexImageEditReferences,
  MAX_CODEX_IMAGE_EDIT_REFERENCES,
  MAX_CODEX_GPT_IMAGE_EDIT_REFERENCES,
} from "@/lib/images/imageRouteModel";
import { isMicrosoftDesignerWebProviderRetiredError } from "@/shared/constants/designerWebRetirement";
import { resolveProxyForConnection } from "@/lib/db/settings";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { isCodexFreePlan } from "@omniroute/open-sse/executors/codex/tools.ts";
import { imageQuotaPreflightOptions } from "@/sse/services/imageQuotaSelectionPolicy";
import { RequestBodyTooLargeError } from "@/shared/middleware/bodySizeGuard";
import { readEditInput, type EditInput } from "./editInput.ts";
import {
  CHATGPT_WEB_RETIRED_ERROR_CODE,
  isCommonChatGptWebRetirementError,
} from "@/shared/constants/chatgptWebRetirement";
/**
 * /v1/images/edits — OpenAI-compatible image-edit endpoint.
 *
 * Supported upstream shapes include:
 *  - **custom OpenAI-compatible providers** (#3214/#3215): forward a multipart edit to
 *    the node's `{base_url}/images/edits`, mirroring how generations forwards.
 *
 * Input is accepted as multipart/form-data (Open WebUI's "Image Edit" toggle) or as JSON
 * with data-URL images (`images: [{ image_url: "data:..." }]`), since some OpenAI-compatible
 * clients send the latter. The model may be a built-in id, a `provider/model`, a custom
 * provider prefix, or a combo/alias name — all resolved the same as generations.
 *
 * Without this route, multipart bodies trip Next.js's Server Action handler (which
 * intercepts ALL multipart POSTs) and the client gets a confusing 500.
 */

export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}

const MAX_NON_CODEX_IMAGE_EDIT_REFERENCES = 1;

/**
 * KIE models that take a source picture: the Market models with a documented
 * image field (kie/mediaInputs.ts) plus the dedicated Flux Kontext API (one
 * `inputImage`). Returns how many reference pictures the model accepts, or null
 * when the model cannot edit.
 */
function kieImageEditMaxReferences(
  providerConfig: ReturnType<typeof getImageProvider> | null,
  model: string
): number | null {
  if (providerConfig?.format !== "kie-image") return null;
  const entry = providerConfig.models?.find((m) => m.id === model);
  if (entry?.kieFluxKontextModel) return 1;
  const images = KIE_IMAGE_MEDIA_CONTRACTS.get(resolveKieMarketUpstreamModelId(model))?.images;
  if (!images) return null;
  return images.shape === "string" ? 1 : (images.max ?? 1);
}

function kieImageEditBody(
  modelStr: string,
  prompt: string,
  size: string | null,
  images: Array<{ bytes: Buffer; mime: string }>,
  options: Record<string, unknown> | undefined
): Record<string, unknown> {
  return {
    model: modelStr,
    prompt,
    size: size ?? undefined,
    n: 1,
    referenceImages: images,
    ...(options?.mask !== undefined ? { mask: options.mask } : {}),
    ...(options?.mask_url !== undefined ? { mask_url: options.mask_url } : {}),
    ...(options?.input !== undefined ? { input: options.input } : {}),
  };
}

/** Keep the legacy hosted-tool bound while matching the documented GPT Image edit cap. */
function validateCodexReferencesForModel(
  images: Array<{ bytes: Buffer; mime: string }>,
  model: string
): string | null {
  const maxReferences = /^gpt-image-/i.test(model.trim())
    ? MAX_CODEX_GPT_IMAGE_EDIT_REFERENCES
    : MAX_CODEX_IMAGE_EDIT_REFERENCES;
  return validateCodexImageEditReferences(images, maxReferences);
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

/** Key + start time every edit attempt is attributed to (call_logs + usage_history). */
type EditAccountingBase = Pick<ImageRequestAccounting, "apiKeyInfo" | "startTime">;

function editAccounting(
  base: EditAccountingBase,
  provider: string,
  model: string | null | undefined,
  credentials: unknown,
  comboStrategy?: string
): ImageRequestAccounting {
  return { ...base, endpoint: "/v1/images/edits", provider, model, credentials, comboStrategy };
}

async function syntxEditPreflight(
  provider: string,
  allowedConnections: string[] | null,
  resolvedModel: string
): Promise<{ credentials: unknown } | Response> {
  const credentials = await getProviderCredentialsWithQuotaPreflight(
    provider,
    null,
    allowedConnections,
    resolvedModel,
    { serviceKind: "image" }
  );
  if (!credentials) {
    return errorResponse(HTTP_STATUS.UNAUTHORIZED, `No credentials for provider: ${provider}`);
  }
  const rateLimit = credentials as {
    allRateLimited?: boolean;
    retryAfter?: string | number | Date | null;
    retryAfterHuman?: string;
  };
  if (rateLimit.allRateLimited) {
    return unavailableResponse(
      HTTP_STATUS.RATE_LIMITED,
      `[${provider}] All accounts rate limited`,
      rateLimit.retryAfter,
      rateLimit.retryAfterHuman
    );
  }
  return { credentials };
}

async function handleSyntxEditRequest(params: {
  parsed: ReturnType<typeof parseImageModel>;
  providerConfig: NonNullable<ReturnType<typeof getImageProvider>>;
  allowedConnections: string[] | null;
  resolvedModel: string;
  prompt: string;
  size: string | null;
  responseFormat: string | null;
  images: Array<{ bytes: Buffer; mime: string }>;
  imageBytes: Buffer | null;
  imageMime: string | null;
  signal: AbortSignal | null;
}): Promise<Response> {
  const {
    parsed,
    providerConfig,
    allowedConnections,
    resolvedModel,
    prompt,
    size,
    responseFormat,
    images,
    imageBytes,
    imageMime,
    signal,
  } = params;

  const preflight = await syntxEditPreflight(parsed.provider, allowedConnections, resolvedModel);
  if (preflight instanceof Response) return preflight;
  const credentials = preflight.credentials;

  const dataUrls = buildAdobeFireflyEditDataUrls(images, imageBytes, imageMime);
  if (dataUrls.length === 0) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Missing required field: image");
  }

  const result = await handleSyntxImageGeneration({
    provider: parsed.provider,
    model: parsed.model,
    providerConfig,
    body: {
      prompt,
      size: size ?? undefined,
      response_format: responseFormat ?? undefined,
      n: 1,
      image_url: dataUrls,
      image: dataUrls.length === 1 ? dataUrls[0] : dataUrls,
      image_urls: dataUrls,
    },
    credentials: credentials as Parameters<typeof handleSyntxImageGeneration>[0]["credentials"],
    log,
    signal,
  });

  if ((result as { success?: boolean }).success) {
    await clearRecoveredProviderState(credentials);
    return jsonResponse((result as { data?: unknown }).data);
  }
  return jsonResponse(
    toJsonErrorPayload((result as { error?: unknown }).error, "Image edit provider error"),
    (result as { status?: number }).status ?? HTTP_STATUS.BAD_GATEWAY
  );
}

/** Reference/prompt payload an edit dispatch needs, shared by single + combo paths. */
interface ImageEditContext {
  options?: Record<string, unknown>;
  prompt: string;
  size: string | null;
  responseFormat: string | null;
  images: Array<{ bytes: Buffer; mime: string }>;
  imageBytes: Buffer | null;
  imageMime: string | null;
  imageInputCount: number;
  hasMask: boolean;
  allowedConnections: string[] | null;
  request: Request;
  accounting: EditAccountingBase;
}

/** A combo target that resolved to an edit-capable provider/node. */
interface EditComboTarget {
  modelStr: string;
  weight?: number;
  parsed: ReturnType<typeof parseImageModel>;
  providerConfig: ReturnType<typeof getImageProvider> | null;
  /** Credential/connection lookup key (built-in provider id, or custom node id). */
  credKey: string;
}

/**
 * Decide whether a prefix-resolved combo target can service an image edit, and
 * return the credential key to resolve it with. Mirrors postHandler's provider
 * branches: codex-responses, fal-ai edit models, adobe-firefly, syntx, leonardo,
 * built-in openrouter, and custom OpenAI-compatible nodes are edit-capable; every other
 * built-in provider is not (it exposes no OpenAI-compatible edit endpoint).
 */
function classifyImageEditTarget(
  resolvedModel: string,
  parsed: ReturnType<typeof parseImageModel>,
  providerConfig: ReturnType<typeof getImageProvider> | null
): { credKey: string } | null {
  if (providerConfig) {
    if (
      providerConfig.format === "codex-responses" ||
      providerConfig.format === "adobe-firefly-image" ||
      providerConfig.format === "syntx-image" ||
      providerConfig.format === "leonardo-image" ||
      (providerConfig.format === "fal-ai" &&
        isFalImageEditModel(parsed.model, getFalCompatibilityPreparer() !== null)) ||
      providerConfig.id === "openrouter" ||
      kieImageEditMaxReferences(providerConfig, parsed.model) !== null
    ) {
      return parsed.provider ? { credKey: parsed.provider } : null;
    }
    // Other built-in providers do not expose an OpenAI-compatible edit endpoint.
    return null;
  }
  // Custom OpenAI-compatible node: prefix already rewritten to `<nodeId>/model`.
  const slash = resolvedModel.indexOf("/");
  if (slash > 0 && slash < resolvedModel.length - 1) {
    return { credKey: resolvedModel.slice(0, slash) };
  }
  return null;
}

/**
 * Dispatch a single edit-capable target with already-resolved credentials, and
 * return a normalized {success,data,status,error}. Reuses the same provider
 * handlers postHandler uses for the single-model path.
 */
async function dispatchImageEditTarget(
  target: EditComboTarget,
  credentials: unknown,
  ctx: ImageEditContext
): Promise<ImageComboDispatchResult> {
  const { parsed, providerConfig, modelStr } = target;
  const { prompt, size, responseFormat, images, imageBytes, imageMime, request } = ctx;

  // Built-in Codex — native Responses hosted tool for reference-image edits.
  if (providerConfig?.format === "codex-responses") {
    if (parsed.model === "gpt-6.1-sol" && ctx.hasMask) {
      return { success: false, status: 400, error: "Sol hosted image edits do not support masks" };
    }
    const modelEntry = getImageModelEntry(modelStr);
    if (!modelEntry || modelEntry.provider !== "codex" || modelEntry.model !== parsed.model) {
      return {
        success: false,
        status: HTTP_STATUS.BAD_REQUEST,
        error: `Unsupported Codex image edit model: ${modelStr}`,
      };
    }
    const imageValidationError = validateCodexReferencesForModel(images, parsed.model);
    if (imageValidationError) {
      return { success: false, status: HTTP_STATUS.BAD_REQUEST, error: imageValidationError };
    }
    const credentialDetails = credentials as {
      connectionId?: unknown;
      providerSpecificData?: unknown;
    };
    if (isCodexFreePlan(credentialDetails.providerSpecificData)) {
      return {
        success: false,
        status: HTTP_STATUS.BAD_REQUEST,
        error: "Codex image editing requires a paid ChatGPT/Codex plan",
      };
    }
    const connectionId =
      typeof credentialDetails.connectionId === "string" ? credentialDetails.connectionId : null;
    let proxyInfo = null;
    if (connectionId) {
      try {
        proxyInfo = await resolveProxyForConnection(connectionId);
      } catch {
        log.debug("PROXY", `Failed to resolve proxy for image provider: ${parsed.provider}`);
      }
    }
    const editImage = () =>
      handleCodexImageEdit({
        provider: parsed.provider,
        model: parsed.model,
        providerConfig,
        body: {
          prompt,
          size: size ?? undefined,
          response_format: responseFormat ?? undefined,
        },
        referenceImages: images,
        credentials: credentials as never,
        log,
        signal: request.signal,
      });
    return (await (connectionId
      ? runWithProxyContext(proxyInfo?.proxy || null, editImage).catch(() => ({
          success: false as const,
          status: HTTP_STATUS.SERVICE_UNAVAILABLE,
          error: "Image edit proxy error",
        }))
      : editImage())) as ImageComboDispatchResult;
  }

  const prepareFalInput = getFalCompatibilityPreparer();
  const falNative = prepareFalInput !== null;
  if (providerConfig?.format === "fal-ai" && isFalImageEditModel(parsed.model, falNative)) {
    return (await handleFalAIImageEdit({
      prepareFalInput,
      provider: parsed.provider,
      model: parsed.model,
      providerConfig,
      body: falImageEditBody(parsed.model, falNative, ctx.options, {
        prompt,
        size,
        responseFormat,
      }),
      images,
      credentials: credentials as never,
      log,
      signal: request.signal,
    })) as ImageComboDispatchResult;
  }

  if (providerConfig?.format === "adobe-firefly-image") {
    const dataUrls = buildAdobeFireflyEditDataUrls(images, imageBytes, imageMime);
    if (dataUrls.length === 0) {
      return {
        success: false,
        status: HTTP_STATUS.BAD_REQUEST,
        error: "Missing required field: image",
      };
    }
    return (await handleAdobeFireflyImageGeneration({
      provider: parsed.provider,
      model: parsed.model,
      providerConfig,
      body: {
        prompt,
        size: size ?? undefined,
        response_format: responseFormat ?? undefined,
        n: 1,
        image_url: dataUrls[0],
        image: dataUrls.length === 1 ? dataUrls[0] : dataUrls,
        image_urls: dataUrls,
        images: dataUrls,
      },
      credentials: credentials as never,
      log,
    })) as ImageComboDispatchResult;
  }

  if (providerConfig?.format === "syntx-image") {
    const dataUrls = buildAdobeFireflyEditDataUrls(images, imageBytes, imageMime);
    if (dataUrls.length === 0) {
      return {
        success: false,
        status: HTTP_STATUS.BAD_REQUEST,
        error: "Missing required field: image",
      };
    }
    return (await handleSyntxImageGeneration({
      provider: parsed.provider,
      model: parsed.model,
      providerConfig,
      body: {
        prompt,
        size: size ?? undefined,
        response_format: responseFormat ?? undefined,
        n: 1,
        image_url: dataUrls,
        image: dataUrls.length === 1 ? dataUrls[0] : dataUrls,
        image_urls: dataUrls,
      },
      credentials: credentials as never,
      log,
      signal: request.signal,
    })) as ImageComboDispatchResult;
  }

  // #18671: Leonardo uploads the reference as an init image and runs image-to-image.
  if (providerConfig?.format === "leonardo-image") {
    // One init image per generation: reject extra references as the single-model path does,
    // rather than editing with the first and dropping the rest.
    if (images.length > 1) {
      return {
        success: false,
        status: HTTP_STATUS.BAD_REQUEST,
        error: "This image edit provider currently supports only one reference image",
      };
    }
    return (await handleLeonardoImageGeneration({
      provider: parsed.provider,
      model: parsed.model,
      providerConfig,
      body: { prompt, size: size ?? undefined },
      credentials: credentials as never,
      log,
      initImage: images[0] ?? null,
    })) as ImageComboDispatchResult;
  }

  const kieMaxRefs = kieImageEditMaxReferences(providerConfig, parsed.model);
  if (kieMaxRefs !== null) {
    if (images.length > kieMaxRefs) {
      return {
        success: false,
        status: HTTP_STATUS.BAD_REQUEST,
        error: `KIE ${parsed.model} image edit supports at most ${kieMaxRefs} reference image(s)`,
      };
    }
    return (await handleImageGeneration({
      body: kieImageEditBody(modelStr, prompt, size, images, ctx.options),
      credentials: credentials as never,
      log,
    })) as ImageComboDispatchResult;
  }

  if (providerConfig?.id === "openrouter") {
    return (await handleOpenRouterImageEdit({
      provider: parsed.provider,
      model: parsed.model,
      baseUrl: providerConfig.baseUrl,
      credentials: credentials as never,
      preferences: ctx.options?.provider,
      prompt,
      imageBytes,
      imageMime,
      size: size ?? undefined,
      n: 1,
      log,
    })) as ImageComboDispatchResult;
  }

  // Custom OpenAI-compatible node: forward to {base_url}/images/edits.
  const slash = modelStr.indexOf("/");
  const customProviderId = slash > 0 ? modelStr.slice(0, slash) : null;
  const customModel = slash > 0 ? modelStr.slice(slash + 1) : null;
  if (!customProviderId || !customModel) {
    return {
      success: false,
      status: HTTP_STATUS.BAD_REQUEST,
      error: `Unknown image provider for model "${modelStr}"`,
    };
  }
  return (await handleOpenAIImageEdit({
    provider: customProviderId,
    model: customModel,
    credentials: credentials as never,
    prompt,
    imageBytes,
    imageMime,
    size,
    responseFormat,
    n: 1,
    log,
  })) as ImageComboDispatchResult;
}

/**
 * #12547: run an image-edit request whose model is a bare combo/alias name over
 * the combo's edit-capable targets, mirroring how /v1/images/generations diverts
 * bare combos to executeImageCombo (#9239). A combo whose first target isn't
 * edit-capable (or lacks credentials) now falls through to a later edit-capable
 * target instead of flattening to the first target and hard-erroring.
 */
/**
 * Build the edit-capable target list (prefix-resolved). Non-edit-capable and
 * retired targets are skipped here so the loop only iterates dispatchable ones.
 */
async function resolveEditComboTargets(
  targets: NonNullable<ReturnType<typeof resolveComboTargets>>
): Promise<EditComboTarget[]> {
  const editTargets: EditComboTarget[] = [];
  for (const t of targets) {
    const raw =
      typeof (t as { modelStr?: unknown }).modelStr === "string"
        ? ((t as { modelStr: string }).modelStr as string)
        : "";
    if (!raw.trim()) continue;
    let resolved: string;
    try {
      resolved = await resolveImageModelPrefix(raw);
    } catch {
      // retired provider / prefix — skip this target
      continue;
    }
    const parsed = parseImageModel(resolved);
    const providerConfig = parsed.provider ? getImageProvider(parsed.provider) : null;
    const capability = classifyImageEditTarget(resolved, parsed, providerConfig);
    if (!capability) continue;
    editTargets.push({
      modelStr: resolved,
      weight: t.weight,
      parsed,
      providerConfig,
      credKey: capability.credKey,
    });
  }
  return editTargets;
}

async function executeImageEditCombo(comboName: string, ctx: ImageEditContext): Promise<Response> {
  const combo = await getComboByName(comboName);
  if (!combo) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, `Combo not found: ${comboName}`);
  }
  const allCombos = await getCombos();
  const projected = projectComboForEndpoint(combo as never, allCombos as never, "image-edits");
  const targets = resolveComboTargets(projected.combo as never, projected.allCombos as never);
  if (!targets || targets.length === 0) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, `Combo "${comboName}" has no usable targets`);
  }

  const editTargets = await resolveEditComboTargets(targets);
  if (editTargets.length === 0) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `No image-edit-capable targets in combo "${comboName}"`
    );
  }

  const orderedTargets = orderCapabilityTargets({
    comboName,
    endpoint: "image-edits",
    strategy: projected.combo.strategy,
    targets: editTargets,
  });
  const run = await runImageComboTargets(orderedTargets, {
    resolveProvider: (target) => ({ provider: target.credKey, model: target.parsed.model }),
    resolveCredentials: (_provider, target) =>
      getProviderCredentialsWithQuotaPreflight(
        target.credKey,
        null,
        ctx.allowedConnections,
        target.modelStr,
        imageQuotaPreflightOptions(target.credKey)
      ),
    isRateLimited: isAllRateLimitedCredentials,
    dispatch: ({ target, credentials }) =>
      runImageRequestWithAccounting(
        editAccounting(
          ctx.accounting,
          target.parsed.provider || target.credKey,
          target.parsed.model,
          credentials,
          projected.combo.strategy || "priority"
        ),
        () => dispatchImageEditTarget(target, credentials, ctx)
      ),
    onSuccess: async (credentials) => {
      await clearRecoveredProviderState(credentials as never);
    },
    failureLabel: "Image edit failed",
  });

  if (run.outcome === "terminal") {
    return errorResponse(run.status, `[${run.provider}] ${run.error}`);
  }
  if (run.outcome === "success") {
    // Match the single-model edit path: return the provider payload directly.
    return jsonResponse(run.data);
  }
  const errorPayload = toJsonErrorPayload(
    run.lastError?.error || "All combo targets failed",
    "Image edit combo targets all failed"
  );
  return new Response(JSON.stringify(errorPayload), {
    status: run.lastError?.status || HTTP_STATUS.BAD_GATEWAY,
    headers: { "Content-Type": "application/json" },
  });
}

async function postHandler(request: Request, _context?: unknown) {
  const startTime = Date.now();
  let input: EditInput | null;
  try {
    input = await readEditInput(request);
  } catch (err) {
    if (err instanceof RequestBodyTooLargeError) {
      return errorResponse(
        413,
        `Image edit request body exceeds the ${Math.floor(err.limit / (1024 * 1024))} MiB limit`
      );
    }
    throw err;
  }
  if (!input) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      "Invalid request body. Send multipart/form-data or JSON with a data-URL image."
    );
  }

  const {
    prompt,
    model,
    size,
    responseFormat,
    imageBytes,
    imageMime,
    images,
    imageInputCount,
    hasMask,
  } = input;
  if (!prompt) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Missing required field: prompt");
  }
  const injectionDecision = createInjectionGuard()({ prompt });
  if (injectionDecision.blocked) {
    return jsonResponse(
      {
        error: {
          message: "Request blocked: potential prompt injection detected",
          type: "injection_detected",
          code: "SECURITY_001",
          detections: injectionDecision.result.detections.length,
        },
      },
      HTTP_STATUS.BAD_REQUEST
    );
  }
  if (imageInputCount !== images.length) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid reference image");
  }
  if (!imageBytes || imageBytes.length === 0) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Missing required field: image");
  }
  if (!model) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Missing required field: model");
  }

  const fullModel = model;

  // #12547: a bare combo/alias name iterates the combo's edit-capable targets
  // (mirrors generations' #9239 diversion, which runs before resolveImageRouteModel).
  // Without this, resolveImageRouteModel flattens the combo to its first target, so a
  // combo whose first target isn't edit-capable hard-errors even when a later target is.
  if (!fullModel.includes("/")) {
    let combo: unknown = null;
    try {
      combo = await getComboByName(fullModel);
    } catch {
      combo = null;
    }
    if (combo) {
      const comboPolicy = await enforceApiKeyPolicy(request, fullModel);
      if (comboPolicy.rejection) return comboPolicy.rejection;
      const comboAllowedConnections =
        comboPolicy.apiKeyInfo?.allowedConnections &&
        comboPolicy.apiKeyInfo.allowedConnections.length > 0
          ? comboPolicy.apiKeyInfo.allowedConnections
          : null;
      return executeImageEditCombo(fullModel, {
        options: input.options,
        prompt,
        size,
        responseFormat,
        images,
        imageBytes,
        imageMime,
        imageInputCount,
        hasMask,
        allowedConnections: comboAllowedConnections,
        request,
        accounting: { apiKeyInfo: comboPolicy.apiKeyInfo, startTime },
      });
    }
  }

  // Resolve combo/alias, custom-provider prefix, and built-in ids consistently with
  // /v1/images/generations (#3215). Retirement is resolved before API-key policy
  // so the same explicit provider request always receives the deterministic 410.
  let resolvedModel: string;
  try {
    resolvedModel = await resolveImageRouteModel(fullModel);
  } catch (error) {
    if (isCommonChatGptWebRetirementError(error)) {
      return errorResponse(error.status, error.message, {
        type: "provider_error",
        code: CHATGPT_WEB_RETIRED_ERROR_CODE,
      });
    }
    if (isMicrosoftDesignerWebProviderRetiredError(error)) {
      return errorResponse(HTTP_STATUS.GONE, error.message);
    }
    throw error;
  }

  const policy = await enforceApiKeyPolicy(request, fullModel);
  if (policy.rejection) return policy.rejection;

  const allowedConnections =
    policy.apiKeyInfo?.allowedConnections && policy.apiKeyInfo.allowedConnections.length > 0
      ? policy.apiKeyInfo.allowedConnections
      : null;
  const accounting: EditAccountingBase = { apiKeyInfo: policy.apiKeyInfo, startTime };

  const parsed = parseImageModel(resolvedModel);
  const providerConfig = parsed.provider ? getImageProvider(parsed.provider) : null;
  const prepareFalInput = getFalCompatibilityPreparer();
  const falNative = prepareFalInput !== null;
  // Firefly nano/gpt-image, fal edit models and Antigravity Gemini image accept multiple
  // reference images; other non-Codex stay at 1.
  const isGeminiImageEdit =
    providerConfig?.format === "gemini-image" || parsed.provider === "antigravity";
  const kieMaxRefs = kieImageEditMaxReferences(providerConfig, parsed.model);
  const maxRefsForProvider =
    kieMaxRefs !== null
      ? kieMaxRefs
      : providerConfig?.format === "adobe-firefly-image"
        ? 4
        : providerConfig?.format === "codex-responses"
          ? Number.POSITIVE_INFINITY
          : providerConfig?.format === "fal-ai" && isFalImageEditModel(parsed.model, falNative)
            ? falImageEditMaxReferences(parsed.model)
            : isGeminiImageEdit
              ? GEMINI_IMAGE_MAX_REFERENCES
              : MAX_NON_CODEX_IMAGE_EDIT_REFERENCES;
  if (providerConfig?.format !== "codex-responses" && imageInputCount > maxRefsForProvider) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      providerConfig?.format === "adobe-firefly-image"
        ? "Adobe Firefly image edit supports at most 4 reference images"
        : isGeminiImageEdit
          ? `Antigravity image edit supports at most ${GEMINI_IMAGE_MAX_REFERENCES} reference images`
          : kieMaxRefs !== null
            ? `KIE ${parsed.model} image edit supports at most ${kieMaxRefs} reference image(s)`
            : "This image edit provider currently supports only one reference image"
    );
  }
  // Built-in Codex uses its native Responses hosted tool for stateless reference-image edits.
  if (providerConfig?.format === "codex-responses") {
    if (parsed.model === "gpt-6.1-sol" && hasMask) {
      return errorResponse(400, "Sol hosted image edits do not support masks");
    }
    const modelEntry = getImageModelEntry(resolvedModel);
    if (!modelEntry || modelEntry.provider !== "codex" || modelEntry.model !== parsed.model) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `Unsupported Codex image edit model: ${resolvedModel}`
      );
    }
    const imageValidationError = validateCodexReferencesForModel(images, parsed.model);
    if (imageValidationError) {
      return errorResponse(HTTP_STATUS.BAD_REQUEST, imageValidationError);
    }

    const credentials = await getProviderCredentialsWithQuotaPreflight(
      parsed.provider,
      null,
      allowedConnections,
      resolvedModel,
      imageQuotaPreflightOptions(parsed.provider)
    );
    // Paid-only Codex models skip Free/Go accounts during selection; a pool made only of
    // them still gets the explicit paid-plan answer instead of "no credentials".
    if (
      !credentials &&
      (await isCodexPoolPlanIneligibleForModel(resolvedModel, allowedConnections, "image"))
    ) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        "Codex image editing requires a paid ChatGPT/Codex plan"
      );
    }
    if (!credentials) {
      return errorResponse(
        HTTP_STATUS.UNAUTHORIZED,
        `No credentials for provider: ${parsed.provider}`
      );
    }
    // The credential resolver returns a union of fifteen shapes; only the
    // rate-limited one carries these fields. Same narrowing the call sites above use.
    const rateLimitInfo = credentials as {
      allRateLimited?: boolean;
      retryAfter?: string | number | Date | null;
      retryAfterHuman?: string;
    };
    if (rateLimitInfo.allRateLimited) {
      return unavailableResponse(
        HTTP_STATUS.RATE_LIMITED,
        `[${parsed.provider}] All accounts rate limited`,
        rateLimitInfo.retryAfter,
        rateLimitInfo.retryAfterHuman
      );
    }
    const credentialDetails = credentials as {
      connectionId?: unknown;
      providerSpecificData?: unknown;
    };
    if (isCodexFreePlan(credentialDetails.providerSpecificData)) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        "Codex image editing requires a paid ChatGPT/Codex plan"
      );
    }

    const connectionId =
      typeof credentialDetails.connectionId === "string" ? credentialDetails.connectionId : null;
    let proxyInfo = null;
    if (connectionId) {
      try {
        proxyInfo = await resolveProxyForConnection(connectionId);
      } catch {
        log.debug("PROXY", `Failed to resolve proxy for image provider: ${parsed.provider}`);
      }
    }

    const editImage = () =>
      runImageRequestWithAccounting(
        editAccounting(
          accounting,
          parsed.provider,
          parsed.model,
          credentials as { apiKey?: string; accessToken?: string }
        ),
        () =>
          handleCodexImageEdit({
            provider: parsed.provider,
            model: parsed.model,
            providerConfig,
            body: {
              prompt,
              size: size ?? undefined,
              response_format: responseFormat ?? undefined,
            },
            referenceImages: images,
            credentials,
            log,
            signal: request.signal,
          })
      );

    const result = await (connectionId
      ? runWithProxyContext(proxyInfo?.proxy || null, editImage).catch(() => ({
          success: false as const,
          status: HTTP_STATUS.SERVICE_UNAVAILABLE,
          error: "Image edit proxy error",
        }))
      : editImage());

    if (result.success === true) {
      await clearRecoveredProviderState(credentials);
      return jsonResponse(result.data);
    }
    return jsonResponse(
      toJsonErrorPayload(result.error, "Image edit provider error"),
      result.status
    );
  }

  if (providerConfig?.format === "fal-ai" && isFalImageEditModel(parsed.model, falNative)) {
    const credentials = await getProviderCredentialsWithQuotaPreflight(
      parsed.provider,
      null,
      allowedConnections,
      resolvedModel,
      { serviceKind: "image" }
    );
    if (!credentials) {
      return errorResponse(
        HTTP_STATUS.UNAUTHORIZED,
        `No credentials for provider: ${parsed.provider}`
      );
    }
    // The credential resolver returns a union of fifteen shapes; only the
    // rate-limited one carries these fields. Same narrowing the call sites above use.
    const rateLimitInfo = credentials as {
      allRateLimited?: boolean;
      retryAfter?: string | number | Date | null;
      retryAfterHuman?: string;
    };
    if (rateLimitInfo.allRateLimited) {
      return unavailableResponse(
        HTTP_STATUS.RATE_LIMITED,
        `[${parsed.provider}] All accounts rate limited`,
        rateLimitInfo.retryAfter,
        rateLimitInfo.retryAfterHuman
      );
    }

    const result = await runImageRequestWithAccounting(
      editAccounting(accounting, parsed.provider, parsed.model, credentials),
      () =>
        handleFalAIImageEdit({
          prepareFalInput,
          provider: parsed.provider,
          model: parsed.model,
          providerConfig,
          body: falImageEditBody(parsed.model, falNative, input.options, {
            prompt,
            size,
            responseFormat,
          }),
          images,
          credentials: credentials as Record<string, unknown>,
          log,
          signal: request.signal,
        })
    );

    // Both members declare `success: boolean`, so that is not a discriminant; the
    // presence of `data` is.
    if ("data" in result) {
      await clearRecoveredProviderState(credentials);
      return jsonResponse(result.data);
    }
    return jsonResponse(
      toJsonErrorPayload(result.error, "Image edit provider error"),
      result.status
    );
  }

  // Adobe Firefly: edit = storage upload + generate-async referenceBlobs (same as i2i generate).
  if (providerConfig?.format === "adobe-firefly-image") {
    return handleAdobeFireflyEditRequest({
      parsed,
      providerConfig,
      allowedConnections,
      resolvedModel,
      prompt,
      size,
      responseFormat,
      images,
      imageBytes,
      imageMime,
      accounting,
    });
  }

  if (providerConfig?.format === "syntx-image") {
    return handleSyntxEditRequest({
      parsed,
      providerConfig,
      allowedConnections,
      resolvedModel,
      prompt,
      size,
      responseFormat,
      images,
      imageBytes,
      imageMime,
      signal: request.signal,
    });
  }

  // #18671: Leonardo uploads the reference as an init image and runs image-to-image.
  if (providerConfig?.format === "leonardo-image") {
    const preflight = await syntxEditPreflight(parsed.provider, allowedConnections, resolvedModel);
    if (preflight instanceof Response) return preflight;
    const result = await runImageRequestWithAccounting(
      editAccounting(accounting, parsed.provider, parsed.model, preflight.credentials),
      () =>
        handleLeonardoImageGeneration({
          provider: parsed.provider,
          model: parsed.model,
          providerConfig,
          body: { prompt, size: size ?? undefined },
          credentials: preflight.credentials as never,
          log,
          initImage: images[0] ?? null,
        })
    );
    if (result.success) {
      await clearRecoveredProviderState(preflight.credentials);
      return jsonResponse(result.data);
    }
    return jsonResponse(
      toJsonErrorPayload(result.error, "Image edit provider error"),
      result.status ?? HTTP_STATUS.BAD_GATEWAY
    );
  }

  // Built-in OpenRouter uses its unified Image API for reference-image
  // edits: POST /api/v1/images with input_references. Forward through the
  // provider-specific adapter (#10197), rather than the multipart
  // /images/edits path used by custom OpenAI-compatible nodes.
  if (providerConfig?.id === "openrouter") {
    const credentials = await getProviderCredentialsWithQuotaPreflight(
      parsed.provider,
      null,
      allowedConnections,
      resolvedModel,
      { serviceKind: "image" }
    );
    if (!credentials) {
      return errorResponse(
        HTTP_STATUS.UNAUTHORIZED,
        `No credentials for provider: ${parsed.provider}`
      );
    }
    // The credential resolver returns a union of fifteen shapes; only the
    // rate-limited one carries these fields. Same narrowing the call sites above use.
    const rateLimitInfo = credentials as {
      allRateLimited?: boolean;
      retryAfter?: string | number | Date | null;
      retryAfterHuman?: string;
    };
    if (rateLimitInfo.allRateLimited) {
      return unavailableResponse(
        HTTP_STATUS.RATE_LIMITED,
        `[${parsed.provider}] All accounts rate limited`,
        rateLimitInfo.retryAfter,
        rateLimitInfo.retryAfterHuman
      );
    }

    const result = await runImageRequestWithAccounting(
      editAccounting(accounting, parsed.provider, parsed.model, credentials),
      () =>
        handleOpenRouterImageEdit({
          provider: parsed.provider,
          model: parsed.model,
          baseUrl: providerConfig.baseUrl,
          credentials: credentials as { apiKey?: string; accessToken?: string },
          preferences: input.options?.provider,
          prompt,
          imageBytes,
          imageMime,
          size: size ?? undefined,
          n: 1,
          log,
        })
    );

    if (result.success) {
      await clearRecoveredProviderState(credentials);
      return jsonResponse(result.data);
    }
    return jsonResponse(
      toJsonErrorPayload(result.error, "Image edit provider error"),
      result.status
    );
  }

  // KIE: the kie-image handler uploads the pictures to KIE's file store and sends
  // them in the field each Market model documents (kie/mediaInputs.ts).
  if (kieMaxRefs !== null) {
    const credentials = await getProviderCredentialsWithQuotaPreflight(
      parsed.provider,
      null,
      allowedConnections,
      resolvedModel,
      { serviceKind: "image" }
    );
    if (!credentials) {
      return errorResponse(
        HTTP_STATUS.UNAUTHORIZED,
        `No credentials for provider: ${parsed.provider}`
      );
    }
    if (isAllRateLimitedCredentials(credentials)) {
      const limited = credentials as { retryAfter?: string; retryAfterHuman?: string };
      return unavailableResponse(
        HTTP_STATUS.RATE_LIMITED,
        `[${parsed.provider}] All accounts rate limited`,
        limited.retryAfter,
        limited.retryAfterHuman
      );
    }
    const { credentials: finalCreds, result } = await executeImageWithCredentialFallback({
      provider: parsed.provider,
      requestedModel: resolvedModel,
      credentials,
      allowedConnections,
      execute: (creds) =>
        handleImageGeneration({
          body: kieImageEditBody(resolvedModel, prompt, size, images, input.options),
          credentials: creds,
          log,
        }),
    });
    if (result.success) {
      if (finalCreds) await clearRecoveredProviderState(finalCreds);
      return jsonResponse(result.data);
    }
    return jsonResponse(
      toJsonErrorPayload(result.error, "Image edit provider error"),
      result.status
    );
  }

  // Antigravity Gemini Image-to-Image editing support; Muse Image (muse-code) edits ride
  // the same handleImageGeneration path, which posts imageBytes to Meta's /images/edits.
  if (isGeminiImageEdit || providerConfig?.format === "muse-image") {
    const credentials = await getProviderCredentialsWithQuotaPreflight(
      parsed.provider,
      null,
      allowedConnections,
      resolvedModel,
      { serviceKind: "image" }
    );
    if (!credentials) {
      return errorResponse(
        HTTP_STATUS.UNAUTHORIZED,
        `No credentials for provider: ${parsed.provider}`
      );
    }
    const creds = credentials as {
      allRateLimited?: boolean;
      retryAfter?: string;
      retryAfterHuman?: string;
      apiKey?: string | null;
      accessToken?: string | null;
      connectionId?: string | null;
      providerSpecificData?: Record<string, unknown> | null;
    };
    if (creds.allRateLimited) {
      return unavailableResponse(
        HTTP_STATUS.RATE_LIMITED,
        `[${parsed.provider}] All accounts rate limited`,
        creds.retryAfter,
        creds.retryAfterHuman
      );
    }

    const { credentials: finalCreds, result } = await executeImageWithCredentialFallback({
      provider: parsed.provider,
      requestedModel: resolvedModel,
      credentials,
      // GHSA-3w2r: account fallback stays inside the key's connection scope.
      allowedConnections,
      execute: (creds) =>
        handleImageGeneration({
          prepareFalInput,
          body: {
            model: resolvedModel,
            prompt,
            size: size ?? undefined,
            response_format: responseFormat ?? undefined,
            n: 1,
            imageBytes,
            imageMime,
            referenceImages: images,
          },
          credentials: creds,
          log,
        }),
    });

    if (result.success) {
      if (finalCreds) await clearRecoveredProviderState(finalCreds);
      return jsonResponse(result.data);
    }
    return jsonResponse(
      toJsonErrorPayload(result.error, "Image edit provider error"),
      result.status
    );
  }

  // Other built-in providers do not expose an OpenAI-compatible edit endpoint.
  if (providerConfig) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `Image edit is not supported for built-in provider "${parsed.provider}". ` +
        `Use adobe-firefly, syntx, codex, leonardo, a KIE image-to-image/edit model, or a custom OpenAI-compatible image provider.`
    );
  }

  // Custom OpenAI-compatible node (no built-in config): forward to {base_url}/images/edits.
  const slash = resolvedModel.indexOf("/");
  const customProviderId = slash > 0 ? resolvedModel.slice(0, slash) : null;
  const customModel = slash > 0 ? resolvedModel.slice(slash + 1) : null;
  if (!customProviderId || !customModel) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `Unknown image provider for model "${fullModel}". Use provider/model, a custom ` +
        `provider prefix, or a combo/alias name.`
    );
  }

  const credentials = await getProviderCredentialsWithQuotaPreflight(
    customProviderId,
    null,
    allowedConnections,
    resolvedModel,
    { serviceKind: "image" }
  );
  if (!credentials) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `No credentials for custom image provider: ${customProviderId}`
    );
  }
  // The credential resolver returns a union of fifteen shapes; only the
  // rate-limited one carries these fields. Same narrowing the call sites above use.
  const rateLimitInfo = credentials as {
    allRateLimited?: boolean;
    retryAfter?: string | number | Date | null;
    retryAfterHuman?: string;
  };
  if (rateLimitInfo.allRateLimited) {
    return unavailableResponse(
      HTTP_STATUS.RATE_LIMITED,
      `[${customProviderId}] All accounts rate limited`,
      rateLimitInfo.retryAfter,
      rateLimitInfo.retryAfterHuman
    );
  }

  const result = await runImageRequestWithAccounting(
    editAccounting(
      accounting,
      customProviderId,
      customModel,
      credentials as {
        apiKey?: string;
        accessToken?: string;
        baseUrl?: unknown;
        providerSpecificData?: { baseUrl?: unknown };
      }
    ),
    () =>
      handleOpenAIImageEdit({
        provider: customProviderId,
        model: customModel,
        credentials: credentials as {
          apiKey?: string;
          accessToken?: string;
          baseUrl?: unknown;
          providerSpecificData?: { baseUrl?: unknown };
        },
        prompt,
        imageBytes,
        imageMime,
        size,
        responseFormat,
        n: 1,
        log,
      })
  );

  if (result.success) {
    await clearRecoveredProviderState(credentials);
    return jsonResponse((result as any).data);
  }
  return jsonResponse(
    toJsonErrorPayload((result as any).error, "Image edit provider error"),
    (result as any).status
  );
}

export const POST = postHandler;
