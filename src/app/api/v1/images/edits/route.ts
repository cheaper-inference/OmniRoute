import { getFalCompatibilityPreparer } from "@/lib/fal/compatibility";
import {
  handleAdobeFireflyImageGeneration,
  handleCodexImageEdit,
  handleImageGeneration,
  handleOpenAIImageEdit,
  handleOpenRouterImageEdit,
  handleSyntxImageGeneration,
} from "@omniroute/open-sse/handlers/imageGeneration.ts";
import { handleLunaRouteImageEdit } from "@omniroute/open-sse/handlers/imageGeneration/providers/lunaroute.ts";
import {
  falImageEditBody,
  falImageEditMaxReferences,
  handleFalAIImageEdit,
  isFalImageEditModel,
} from "@omniroute/open-sse/handlers/imageGeneration/providers/fal.ts";
import { handleLeonardoImageGeneration } from "@omniroute/open-sse/handlers/imageGeneration/providers/leonardo.ts";
import { handleLeonardoEditRequest } from "./leonardoEdit.ts";
import { GEMINI_IMAGE_MAX_REFERENCES } from "@omniroute/open-sse/handlers/imageGeneration/providers/geminiInline.ts";
import { resolveRequestedImageCount } from "@omniroute/open-sse/handlers/imageGeneration/fanOut.ts";
import { editSuccessResponse } from "@/lib/images/editCost";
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
import type { ComboRecord } from "@/domain/persistence/comboRepositories";
import { getCombos } from "@/lib/db/combos";
import { resolveComboTargets } from "@omniroute/open-sse/services/combo.ts";
import {
  runImageComboTargets,
  type ImageComboDispatchResult,
  type ImageComboTarget,
  type RunImageComboTargetsResult,
} from "@omniroute/open-sse/services/imageCombo.ts";
import {
  scopeComboTargetsForKey,
  type ComboKeyScope,
} from "@omniroute/open-sse/services/comboKeyScope.ts";
import {
  narrowMediaConnectionScope,
  pinnedConnectionIds,
} from "@omniroute/open-sse/services/mediaComboFallback.ts";
import { projectComboForEndpoint } from "@omniroute/open-sse/services/combo/endpointCapabilities.ts";
import { orderCapabilityTargets } from "@omniroute/open-sse/services/combo/capabilityTargetOrder.ts";
import { isAllRateLimitedCredentials } from "@/app/api/v1/_shared/rateLimit";
import { runImageRequestWithAccounting } from "@/lib/usage/imageRequestAccounting";
import {
  jsonResponse,
  editAccounting,
  imageEditPreflight,
  type EditAccountingBase,
} from "./editRequestHelpers.ts";
import * as log from "@/sse/utils/logger";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import {
  createComboTargetKeyGate,
  isKeyScopeBlockedCredentials,
  keyScopeBlockedResponse,
  resolveKeyConnectionScope,
} from "@/sse/services/keyConnectionScope";
import {
  resolveImageRouteModel,
  resolveImageModelPrefix,
  validateCodexImageEditReference,
  validateCodexImageEditReferences,
  MAX_CODEX_IMAGE_EDIT_TOTAL_BYTES,
  MAX_CODEX_IMAGE_EDIT_REFERENCES,
  MAX_CODEX_GPT_IMAGE_EDIT_REFERENCES,
} from "@/lib/images/imageRouteModel";
import { retiredProviderResponse } from "@/app/api/v1/_shared/retiredProvider";
import {
  assertMicrosoftDesignerWebProviderAvailable,
  isMicrosoftDesignerWebProviderRetiredError,
} from "@/shared/constants/designerWebRetirement";
import { resolveProxyForConnection } from "@/lib/db/settings";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import { resolveAndRunImageEditWithProxy } from "./editProxy.ts";
import {
  attachCodexImageQuotaHeaders,
  canExposeCodexImageQuota,
  type CodexImageQuotaSnapshot,
} from "@omniroute/open-sse/services/codexImageQuotaTelemetry.ts";
import { isCodexFreePlan } from "@omniroute/open-sse/executors/codex/tools.ts";
import { imageQuotaPreflightOptions } from "@/sse/services/imageQuotaSelectionPolicy";
import { RequestBodyTooLargeError } from "@/shared/middleware/bodySizeGuard";
import { EditComboLookupError, readEditBody, readEditInput, type EditInput } from "./editInput.ts";
import { enforceApiKeyPolicyWithScope } from "@/app/api/v1/_shared/keyScopedRoute";
import { serveMinimaxH3 } from "@/lib/images/minimaxH3Route";
import { isMinimaxH3 } from "@omniroute/open-sse/handlers/imageGeneration/providers/minimaxH3Request.ts";
import {
  agnesComboReferenceRejection,
  agnesEditValidationError,
  dispatchAgnesEdit,
  dispatchScopedAgnesComboBackup,
  isAgnesEditTarget,
  recoverAgnesEditState,
  type AgnesEditInput,
} from "./agnesEdit.ts";
import {
  dispatchBuiltinOpenAIEdit,
  isBuiltinOpenAIEditModel,
  isBuiltinOpenAIEditProvider,
  MAX_OPENAI_EDIT_REFERENCES,
  OPENAI_EDIT_REFERENCE_ERROR,
  readBuiltinOpenAIEditMask,
  runDirectBuiltinOpenAIEdit,
} from "./openAIEdit.ts";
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

/** Provider-specific decoded-byte cap, not malformed references or unsupported MIME. */
function isCodexEditSizeRejection(images: Array<{ bytes: Buffer; mime: string }>): boolean {
  return (
    images.reduce((total, image) => total + image.bytes.length, 0) >
      MAX_CODEX_IMAGE_EDIT_TOTAL_BYTES &&
    images.every((image) => !validateCodexImageEditReference(image, Number.POSITIVE_INFINITY))
  );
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
  accounting: EditAccountingBase;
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
    accounting,
  } = params;

  const preflight = await imageEditPreflight(parsed.provider, allowedConnections, resolvedModel);
  if (preflight instanceof Response) return preflight;
  const credentials = preflight.credentials;

  const dataUrls = buildAdobeFireflyEditDataUrls(images, imageBytes, imageMime);
  if (dataUrls.length === 0) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Missing required field: image");
  }

  // Same single-debit accounting as every other edit path: the bill this produces is
  // what editSuccessResponse reports (#18676).
  const result = await runImageRequestWithAccounting(
    editAccounting(accounting, parsed.provider, parsed.model, credentials),
    () =>
      handleSyntxImageGeneration({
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
      })
  );

  if ((result as { success?: boolean }).success) {
    await clearRecoveredProviderState(credentials);
    return editSuccessResponse(
      accounting,
      parsed.provider,
      parsed.model,
      (result as { data?: unknown }).data
    );
  }
  return jsonResponse(
    toJsonErrorPayload((result as { error?: unknown }).error, "Image edit provider error"),
    (result as { status?: number }).status ?? HTTP_STATUS.BAD_GATEWAY
  );
}

/** Reference/prompt payload an edit dispatch needs, shared by single + combo paths. */
interface ImageEditContext {
  controls: EditInput["controls"];
  options?: Record<string, unknown>;
  prompt: string;
  size: string | null;
  responseFormat: string | null;
  images: Array<{ bytes: Buffer; mime: string }>;
  imageBytes: Buffer | null;
  imageMime: string | null;
  imageInputCount: number;
  hasMask: boolean;
  request: Request;
  accounting: EditAccountingBase;
}

function usesOpenAIEditControls(config: ReturnType<typeof getImageProvider> | null) {
  return !config || config.format === "codex-responses" || config.id === "openrouter";
}

/** A combo target that resolved to an edit-capable provider/node. */
interface EditComboTarget extends ImageComboTarget {
  resolvedModel: string;
  weight?: number;
  parsed: ReturnType<typeof parseImageModel>;
  providerConfig: ReturnType<typeof getImageProvider> | null;
  /** Credential/connection lookup key (built-in provider id, or custom node id). */
  credKey: string;
}

const GEMINI_EDIT_MASK_UNSUPPORTED_ERROR = "Antigravity image edits do not support masks";

function isGeminiImageEditTarget(
  parsed: ReturnType<typeof parseImageModel>,
  providerConfig: ReturnType<typeof getImageProvider> | null
): boolean {
  return providerConfig?.format === "gemini-image" || parsed.provider === "antigravity";
}

function cleanOptionalEditOption(raw: unknown): unknown {
  if (raw === undefined || raw === null) return undefined;
  if (typeof raw !== "string") return raw;
  const trimmed = raw.trim();
  return trimmed || undefined;
}

function geminiEditBodyOptions(options?: Record<string, unknown>): Record<string, unknown> {
  const extra: Record<string, unknown> = {};
  const aspectRatio = cleanOptionalEditOption(options?.aspect_ratio);
  const imageSize = cleanOptionalEditOption(options?.image_size);
  if (aspectRatio !== undefined) extra.aspect_ratio = aspectRatio;
  if (imageSize !== undefined) extra.image_size = imageSize;
  return extra;
}

const DIRECT_EDIT_FORMATS = new Set([
  "codex-responses",
  "adobe-firefly-image",
  "syntx-image",
  "leonardo-image",
]);

function isSupportedBuiltinEditFormat(
  parsed: ReturnType<typeof parseImageModel>,
  providerConfig: NonNullable<ReturnType<typeof getImageProvider>>
): boolean {
  if (providerConfig.id === "openrouter") {
    const entry = getImageModelEntry(`${providerConfig.id}/${parsed.model}`);
    return entry !== null && entry.inputModalities.includes("image");
  }
  if (
    DIRECT_EDIT_FORMATS.has(providerConfig.format) ||
    isAgnesEditTarget(parsed, providerConfig) ||
    providerConfig.id === "lunaroute"
  ) {
    return true;
  }
  if (isGeminiImageEditTarget(parsed, providerConfig)) {
    return true;
  }
  return (
    providerConfig.format === "fal-ai" &&
    isFalImageEditModel(parsed.model, getFalCompatibilityPreparer() !== null)
  );
}

/** Resolve the credential key for targets with an edit-capable adapter. */
function classifyImageEditTarget(
  resolvedModel: string,
  parsed: ReturnType<typeof parseImageModel>,
  providerConfig: ReturnType<typeof getImageProvider> | null
): { credKey: string } | null {
  if (providerConfig) {
    if (isBuiltinOpenAIEditProvider(providerConfig)) {
      return isBuiltinOpenAIEditModel(parsed.model) ? { credKey: providerConfig.id } : null;
    }
    // Keep H3 until key scoping so it cannot silently fall through to another provider.
    if (
      isMinimaxH3(parsed.provider, parsed.model) ||
      isSupportedBuiltinEditFormat(parsed, providerConfig)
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

async function runDirectAgnesEdit(
  resolvedModel: string,
  parsed: ReturnType<typeof parseImageModel>,
  ctx: AgnesEditInput,
  allowedConnections: string[] | null,
  accounting: EditAccountingBase
): Promise<Response> {
  const validationError = agnesEditValidationError(ctx);
  if (validationError) return errorResponse(HTTP_STATUS.BAD_REQUEST, validationError);
  const preflight = await imageEditPreflight(parsed.provider, allowedConnections, resolvedModel);
  if (preflight instanceof Response) return preflight;
  if (isKeyScopeBlockedCredentials(preflight.credentials)) {
    return keyScopeBlockedResponse(parsed.provider, preflight.credentials);
  }
  const result = await runImageRequestWithAccounting(
    editAccounting(accounting, parsed.provider, parsed.model, preflight.credentials),
    () =>
      dispatchAgnesEdit(
        resolvedModel,
        preflight.credentials,
        ctx,
        accounting.apiKeyInfo?.id ?? undefined
      )
  );
  if (result.success) {
    await recoverAgnesEditState(preflight.credentials);
    return editSuccessResponse(accounting, parsed.provider, parsed.model, result.data);
  }
  return jsonResponse(
    toJsonErrorPayload(result.error, "Image edit provider error"),
    result.status || 502
  );
}

/** Dispatch a resolved edit-capable combo target through the native provider handler. */
async function dispatchImageEditTarget(
  target: EditComboTarget,
  credentials: unknown,
  ctx: ImageEditContext,
  requestApiKeyId: string | null,
  comboId: string | null,
  strictAgnesCombo: boolean,
  quotaOnlyFallback: boolean,
  openAIMask?: Buffer
): Promise<ImageComboDispatchResult> {
  const { parsed, providerConfig, resolvedModel: modelStr } = target;
  const { prompt, size, responseFormat, images, imageBytes, imageMime, request } = ctx;
  if (isAgnesEditTarget(parsed, providerConfig)) {
    return dispatchAgnesEdit(
      modelStr,
      credentials,
      ctx,
      ctx.accounting.apiKeyInfo?.id ?? undefined,
      comboId
    );
  }

  const refRejection = agnesComboReferenceRejection(
    quotaOnlyFallback,
    images.length,
    providerConfig
  );
  if (refRejection) return refRejection;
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
      return {
        success: false,
        status: HTTP_STATUS.BAD_REQUEST,
        error: imageValidationError,
        // A provider byte cap is local. Invalid MIME or signature stays terminal.
        ...(isCodexEditSizeRejection(images) ? { submissionState: "not-submitted" as const } : {}),
      };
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
        submissionState: "not-submitted",
      };
    }
    const connectionId =
      typeof credentialDetails.connectionId === "string" ? credentialDetails.connectionId : null;
    const editImage = () =>
      handleCodexImageEdit({
        controls: ctx.controls,
        provider: parsed.provider,
        model: parsed.model,
        providerConfig,
        body: {
          prompt,
          n: ctx.options?.n,
          size: size ?? undefined,
          response_format: responseFormat ?? undefined,
        },
        referenceImages: images,
        credentials: credentials as never,
        log,
        signal: request.signal,
      });
    return resolveAndRunImageEditWithProxy(connectionId, editImage, {
      apiKeyId: strictAgnesCombo ? (ctx.accounting.apiKeyInfo?.id ?? undefined) : undefined,
      strictComboId: strictAgnesCombo ? comboId : undefined,
    }) as Promise<ImageComboDispatchResult>;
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
      requireAllReferences: true,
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

  if (providerConfig?.id === "lunaroute") {
    return (await handleLunaRouteImageEdit({
      model: parsed.model,
      prompt,
      images,
      credentials: credentials as { apiKey?: string; accessToken?: string },
      size,
      responseFormat,
      options: ctx.options,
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
        submissionState: "not-submitted",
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
      requestApiKeyId,
    })) as ImageComboDispatchResult;
  }

  if (providerConfig?.id === "openrouter") {
    return (await handleOpenRouterImageEdit({
      controls: ctx.controls,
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

  if (isGeminiImageEditTarget(parsed, providerConfig)) {
    if (ctx.hasMask) {
      return {
        success: false,
        status: HTTP_STATUS.BAD_REQUEST,
        error: GEMINI_EDIT_MASK_UNSUPPORTED_ERROR,
      };
    }
    if (ctx.imageInputCount > GEMINI_IMAGE_MAX_REFERENCES) {
      return {
        success: false,
        status: HTTP_STATUS.BAD_REQUEST,
        error: `Antigravity image edit supports at most ${GEMINI_IMAGE_MAX_REFERENCES} reference images`,
      };
    }
    return (await handleImageGeneration({
      prepareFalInput,
      body: {
        model: modelStr,
        prompt,
        size: size ?? undefined,
        response_format: responseFormat ?? undefined,
        ...geminiEditBodyOptions(ctx.options),
        n: 1,
        imageBytes,
        imageMime,
        referenceImages: images,
      },
      credentials: credentials as never,
      log,
      signal: request.signal,
    })) as ImageComboDispatchResult;
  }

  if (isBuiltinOpenAIEditProvider(providerConfig)) {
    return dispatchBuiltinOpenAIEdit(
      parsed.model,
      providerConfig.baseUrl,
      credentials,
      ctx,
      ctx.accounting.apiKeyInfo?.id ?? undefined,
      openAIMask,
      strictAgnesCombo ? comboId : undefined
    );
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
    controls: ctx.controls,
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
      modelStr: raw,
      resolvedModel: resolved,
      weight: t.weight,
      connectionId: t.connectionId,
      allowedConnectionIds: t.allowedConnectionIds,
      parsed,
      providerConfig,
      credKey: capability.credKey,
    });
  }
  return editTargets;
}

/**
 * Only a built-in OpenAI target sends the mask upstream (dispatchBuiltinOpenAIEdit). A masked
 * Combo that has one never falls back to a target that would edit without the mask; a Combo
 * without one keeps ignoring the mask for legacy targets (e.g. OpenRouter, #21031), while
 * excluding Antigravity/Gemini edit targets that explicitly reject masks.
 */
function maskHonoringEditTargets(targets: EditComboTarget[], hasMask: boolean): EditComboTarget[] {
  if (!hasMask) return targets;
  const honoring = targets.filter(({ providerConfig }) =>
    isBuiltinOpenAIEditProvider(providerConfig)
  );
  if (honoring.length > 0) return honoring;
  return targets.filter(
    ({ parsed, providerConfig }) => !isGeminiImageEditTarget(parsed, providerConfig)
  );
}

function prepareOpenAIComboEdit(
  orderedTargets: EditComboTarget[],
  ctx: ImageEditContext
): Buffer | Response | undefined {
  if (orderedTargets.length === 0) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, OPENAI_EDIT_REFERENCE_ERROR);
  }

  return orderedTargets.some(({ providerConfig }) => isBuiltinOpenAIEditProvider(providerConfig))
    ? readBuiltinOpenAIEditMask(ctx)
    : undefined;
}

/**
 * Request-level combo rejections, checked before any target runs so they never fall back:
 * a mask that no target honors, or a malformed client control on a target that forwards it.
 */
function rejectComboEditRequest(
  ctx: ImageEditContext,
  editTargets: EditComboTarget[],
  maskFilteredTargets: EditComboTarget[]
): Response | null {
  if (ctx.hasMask && maskFilteredTargets.length === 0) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, GEMINI_EDIT_MASK_UNSUPPORTED_ERROR);
  }
  // A malformed client control must not become a target-local error and trigger fallback.
  if (
    "error" in ctx.controls &&
    editTargets.some(
      ({ providerConfig }) =>
        usesOpenAIEditControls(providerConfig) || providerConfig?.format === "adobe-firefly-image"
    )
  ) {
    return errorResponse(ctx.controls.status, ctx.controls.error);
  }
  return null;
}

function filterAgnesCompatibleEditTargets(
  targets: EditComboTarget[],
  ctx: ImageEditContext
): EditComboTarget[] | Response {
  const validationError = agnesEditValidationError(ctx);
  if (!validationError) return targets;
  const compatible = targets.filter(
    ({ parsed, providerConfig }) => !isAgnesEditTarget(parsed, providerConfig)
  );
  return compatible.length > 0
    ? compatible
    : errorResponse(HTTP_STATUS.BAD_REQUEST, validationError);
}

async function runDirectH3Edit(request: Request, input: EditInput, startTime: number) {
  const { provider, model, multipart } = input.h3;
  const scope = await enforceApiKeyPolicyWithScope(request, input.model);
  if (scope.rejection) return scope.rejection;
  return serveMinimaxH3({
    request,
    provider,
    model,
    operation: "edits",
    scope,
    startTime,
    body: input.options,
    files: multipart ? input.images : undefined,
  });
}

async function resolveScopedEditCombo(request: Request, comboName: string, combo: ComboRecord) {
  const policy = await enforceApiKeyPolicy(request, comboName, { comboRouting: "exact" });
  if (policy.rejection) return policy.rejection;
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;
  const keyScope: ComboKeyScope = {
    allowedConnections: scope.allowedConnections,
    isTargetAllowed: createComboTargetKeyGate(policy, comboName),
  };
  let allCombos: ComboRecord[];
  try {
    allCombos = await getCombos();
  } catch (cause) {
    throw new EditComboLookupError("Failed to resolve combo", { cause });
  }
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
  const scoped = await scopeComboTargetsForKey(editTargets, keyScope, comboName);
  if (scoped.rejection) return scoped.rejection;
  if (scoped.targets.some(({ parsed }) => isMinimaxH3(parsed.provider, parsed.model))) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      "Use a direct MiniMax H3 image model outside a combo"
    );
  }
  const resolveCredentials = (_provider: string, target: EditComboTarget) =>
    getProviderCredentialsWithQuotaPreflight(
      target.credKey,
      null,
      narrowMediaConnectionScope(scoped.allowedConnections, pinnedConnectionIds(target)),
      target.resolvedModel,
      imageQuotaPreflightOptions(target.credKey)
    );
  return {
    comboName,
    projected,
    editTargets,
    scoped,
    resolveCredentials,
    apiKeyInfo: policy.apiKeyInfo,
  };
}

async function executeImageEditCombo(
  resolved: Exclude<Awaited<ReturnType<typeof resolveScopedEditCombo>>, Response>,
  ctx: ImageEditContext
): Promise<Response> {
  const { comboName, projected, editTargets, scoped, resolveCredentials } = resolved;
  const compatibleTargets = filterAgnesCompatibleEditTargets(scoped.targets, ctx);
  if (compatibleTargets instanceof Response) return compatibleTargets;
  const maskFilteredTargets = maskHonoringEditTargets(compatibleTargets, ctx.hasMask);
  const requestRejection = rejectComboEditRequest(ctx, editTargets, maskFilteredTargets);
  if (requestRejection) return requestRejection;

  const orderedTargets = orderCapabilityTargets({
    comboName,
    endpoint: "image-edits",
    strategy: projected.combo.strategy,
    targets: maskFilteredTargets.filter(
      ({ providerConfig }) =>
        !isBuiltinOpenAIEditProvider(providerConfig) ||
        ctx.imageInputCount <= MAX_OPENAI_EDIT_REFERENCES
    ),
  });
  const openAIMask = prepareOpenAIComboEdit(orderedTargets, ctx);
  if (openAIMask instanceof Response) return openAIMask;

  const strictAgnesCombo = scoped.targets.some((target) => target.parsed.provider === "agnes");
  const quotaOnlyFallback = orderedTargets.some((target) => target.parsed.provider === "agnes");
  const run = await runImageComboTargets(orderedTargets, {
    signal: ctx.request.signal,
    quotaOnlyFallback,
    resolveProvider: (target) => ({ provider: target.credKey, model: target.parsed.model }),
    requestedImageCount: resolveRequestedImageCount(ctx.options?.n),
    resolveCredentials,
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
        (requestApiKeyId) =>
          dispatchScopedAgnesComboBackup(
            target,
            credentials,
            strictAgnesCombo ? (projected.combo.id ?? null) : undefined,
            ctx.accounting.apiKeyInfo?.id ?? undefined,
            () =>
              dispatchImageEditTarget(
                target,
                credentials,
                ctx,
                requestApiKeyId,
                projected.combo.id ?? null,
                strictAgnesCombo,
                quotaOnlyFallback,
                openAIMask
              )
          )
      ),
    onSuccess: async (credentials, target) => {
      if (isAgnesEditTarget(target.parsed, target.providerConfig))
        await recoverAgnesEditState(credentials);
      else await clearRecoveredProviderState(credentials as never);
    },
    failureLabel: "Image edit failed",
  });
  return editComboResponse(run, ctx.accounting);
}

function editComboResponse(run: RunImageComboTargetsResult, accounting: EditAccountingBase) {
  if (run.outcome === "terminal") {
    return errorResponse(run.status, `[${run.provider}] ${run.error}`);
  }
  if (run.outcome === "success") {
    // Match the single-model edit path: the provider payload, priced to the target used.
    return editSuccessResponse(accounting, run.provider, run.model, run.data);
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

function invalidEditBody() {
  return errorResponse(
    HTTP_STATUS.BAD_REQUEST,
    "Invalid request body. Send multipart/form-data or JSON with an image or Leonardo image_ref."
  );
}

async function readRoutedEditInput(request: Request) {
  try {
    const body = await readEditBody(request);
    if (!body) return invalidEditBody();
    // #12547: authorize the stored combo and its targets before resolving any
    // reference URLs. Use this same selection for parsing and dispatch.
    const combo = body.combo ? await resolveScopedEditCombo(request, body.model, body.combo) : null;
    if (combo instanceof Response) return combo;
    const input = await readEditInput(request, body);
    return input ? { input, combo } : invalidEditBody();
  } catch (err) {
    if (err instanceof EditComboLookupError) {
      log.error("IMAGE", "Combo resolution failed for image edit");
      return errorResponse(HTTP_STATUS.SERVER_ERROR, "Failed to resolve combo");
    }
    if (err instanceof RequestBodyTooLargeError) {
      return errorResponse(
        413,
        `Image edit request body exceeds the ${Math.floor(err.limit / (1024 * 1024))} MiB limit`
      );
    }
    throw err;
  }
}

async function resolveDirectEditModel(model: string) {
  if (model.indexOf("/") > 0) return resolveImageRouteModel(model);
  // The full resolver looks up bare combos again. A combo added during a reference
  // download must not be flattened to its first target outside the combo policy.
  const resolved = await resolveImageModelPrefix(model);
  assertMicrosoftDesignerWebProviderAvailable(resolved);
  return resolved;
}

async function postHandler(request: Request, _context?: unknown) {
  const startTime = Date.now();
  const routed = await readRoutedEditInput(request);
  if (routed instanceof Response) return routed;
  const { input, combo } = routed;
  const {
    imageRef,
    hasImageRefConflict,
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
  if (hasImageRefConflict) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      "Use image_ref without image files, URLs, or masks"
    );
  }
  if (imageInputCount !== images.length) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid reference image");
  }
  if (input.h3) return runDirectH3Edit(request, input, startTime);
  if (imageRef === undefined && (!imageBytes || imageBytes.length === 0)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Missing required field: image");
  }
  if (!model) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Missing required field: model");
  }

  const fullModel = model;

  if (combo) {
    if (imageRef !== undefined) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        "image_ref requires a Leonardo model, not a combo"
      );
    }
    return executeImageEditCombo(combo, {
      ...input,
      request,
      accounting: { apiKeyInfo: combo.apiKeyInfo, startTime },
    });
  }

  // Check retirement before direct API-key policy so explicit requests retain their 410.
  let resolvedModel: string;
  try {
    resolvedModel = await resolveDirectEditModel(fullModel);
  } catch (error) {
    const retired = retiredProviderResponse(error);
    if (retired) return retired;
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
  if (imageRef !== undefined && providerConfig?.format !== "leonardo-image") {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "image_ref requires a Leonardo model");
  }
  if ("error" in input.controls && usesOpenAIEditControls(providerConfig)) {
    return errorResponse(input.controls.status, input.controls.error);
  }
  const prepareFalInput = getFalCompatibilityPreparer();
  const falNative = prepareFalInput !== null;
  if (isBuiltinOpenAIEditProvider(providerConfig)) {
    if (!isBuiltinOpenAIEditModel(parsed.model)) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `Unsupported OpenAI image edit model: ${resolvedModel}`
      );
    }
    const result = await runDirectBuiltinOpenAIEdit(
      parsed.model,
      providerConfig.baseUrl,
      input,
      allowedConnections,
      resolvedModel,
      editAccounting(accounting, providerConfig.id, parsed.model, null)
    );
    if (result instanceof Response) return result;
    if (result.success) {
      return editSuccessResponse(accounting, parsed.provider, parsed.model, result.data);
    }
    return jsonResponse(
      toJsonErrorPayload(result.error, "Image edit provider error"),
      result.status
    );
  }

  // Firefly nano/gpt-image, fal edit models and Antigravity Gemini image accept multiple
  // reference images; other non-Codex stay at 1.
  const isGeminiImageEdit = isGeminiImageEditTarget(parsed, providerConfig);
  if (isGeminiImageEdit && hasMask) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, GEMINI_EDIT_MASK_UNSUPPORTED_ERROR);
  }
  if (isAgnesEditTarget(parsed, providerConfig)) {
    return runDirectAgnesEdit(
      resolvedModel,
      parsed,
      { ...input, request },
      allowedConnections,
      accounting
    );
  }
  const maxRefsForProvider =
    providerConfig?.format === "adobe-firefly-image"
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
    const credentialDetails = credentials as { providerSpecificData?: unknown };
    if (isCodexFreePlan(credentialDetails.providerSpecificData)) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        "Codex image editing requires a paid ChatGPT/Codex plan"
      );
    }

    const { credentials: finalCreds, result } = await executeImageWithCredentialFallback({
      provider: parsed.provider,
      requestedModel: resolvedModel,
      credentials,
      allowedConnections,
      execute: async (attemptCredentials) => {
        const connectionId =
          typeof (attemptCredentials as { connectionId?: unknown } | null)?.connectionId ===
          "string"
            ? (attemptCredentials as { connectionId: string }).connectionId
            : null;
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
            editAccounting(accounting, parsed.provider, parsed.model, attemptCredentials),
            () =>
              handleCodexImageEdit({
                controls: input.controls,
                provider: parsed.provider,
                model: parsed.model,
                providerConfig,
                body: {
                  prompt,
                  n: input.options?.n,
                  size: size ?? undefined,
                  response_format: responseFormat ?? undefined,
                },
                referenceImages: images,
                credentials: attemptCredentials,
                log,
                signal: request.signal,
              })
          );
        return connectionId
          ? runWithProxyContext(proxyInfo?.proxy || null, editImage).catch(() => ({
              success: false as const,
              status: HTTP_STATUS.SERVICE_UNAVAILABLE,
              error: "Image edit proxy error",
            }))
          : editImage();
      },
    });

    if (result.success === true) {
      if (finalCreds) await clearRecoveredProviderState(finalCreds);
      const response = await editSuccessResponse(
        accounting,
        parsed.provider,
        parsed.model,
        result.data
      );
      attachCodexImageQuotaHeaders(
        response.headers,
        (result as { telemetry?: { codexQuota?: CodexImageQuotaSnapshot } }).telemetry?.codexQuota,
        canExposeCodexImageQuota(parsed.provider, request.headers, policy.apiKeyInfo?.scopes)
      );
      return response;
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
      return editSuccessResponse(accounting, parsed.provider, parsed.model, result.data);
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
      accounting,
    });
  }

  // #18671 / #18798: upload a file, or reuse a generated image on its original account.
  if (providerConfig?.format === "leonardo-image") {
    return handleLeonardoEditRequest({
      parsed,
      providerConfig,
      allowedConnections,
      resolvedModel,
      imageRef,
      apiKeyId: policy.apiKeyInfo?.id ?? null,
      prompt,
      size,
      images,
      accounting,
    });
  }

  // Built-in OpenRouter uses its unified Image API for reference-image
  // edits: POST /api/v1/images with input_references. Forward through the
  // provider-specific adapter (#10197), rather than the multipart
  // /images/edits path used by custom OpenAI-compatible nodes.
  if (providerConfig?.id === "openrouter") {
    const editModelEntry = getImageModelEntry(resolvedModel);
    if (editModelEntry && !editModelEntry.inputModalities.includes("image")) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `Model ${resolvedModel} does not support image edits`
      );
    }
    const preflight = await imageEditPreflight(parsed.provider, allowedConnections, resolvedModel);
    if (preflight instanceof Response) return preflight;
    const { credentials } = preflight;

    const result = await runImageRequestWithAccounting(
      editAccounting(accounting, parsed.provider, parsed.model, credentials),
      () =>
        handleOpenRouterImageEdit({
          controls: input.controls,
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
      return editSuccessResponse(accounting, parsed.provider, parsed.model, result.data);
    }
    return jsonResponse(
      toJsonErrorPayload(result.error, "Image edit provider error"),
      result.status
    );
  }

  // LunaRoute edits are stateful: upload the source bytes first, then send the
  // resulting image ids to its JSON /v1/images/edits endpoint.
  if (providerConfig?.id === "lunaroute") {
    const preflight = await imageEditPreflight(parsed.provider, allowedConnections, resolvedModel);
    if (preflight instanceof Response) return preflight;
    const { credentials } = preflight;

    const result = await runImageRequestWithAccounting(
      editAccounting(accounting, parsed.provider, parsed.model, credentials),
      () =>
        handleLunaRouteImageEdit({
          model: parsed.model,
          prompt,
          images,
          credentials: credentials as { apiKey?: string; accessToken?: string },
          size,
          responseFormat,
          options: input.options,
          signal: request.signal,
        })
    );
    if (result.success === true) {
      await clearRecoveredProviderState(credentials);
      return editSuccessResponse(accounting, parsed.provider, parsed.model, result.data);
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
      // Each credential attempt is billed on its own result; a failed attempt records nothing.
      execute: (creds) =>
        runImageRequestWithAccounting(
          editAccounting(accounting, parsed.provider, resolvedModel, creds),
          () =>
            handleImageGeneration({
              prepareFalInput,
              body: {
                model: resolvedModel,
                prompt,
                size: size ?? undefined,
                response_format: responseFormat ?? undefined,
                ...(isGeminiImageEdit ? geminiEditBodyOptions(input.options) : {}),
                n: 1,
                imageBytes,
                imageMime,
                referenceImages: images,
              },
              credentials: creds,
              log,
              signal: request.signal,
            })
        ),
    });

    if (result.success) {
      if (finalCreds) await clearRecoveredProviderState(finalCreds);
      return editSuccessResponse(accounting, parsed.provider, parsed.model, result.data);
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
        `Use openai, adobe-firefly, syntx, codex, leonardo, or a custom OpenAI-compatible image provider.`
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
        controls: input.controls,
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
    return editSuccessResponse(accounting, customProviderId, customModel, (result as any).data);
  }
  return jsonResponse(
    toJsonErrorPayload((result as any).error, "Image edit provider error"),
    (result as any).status
  );
}

export async function POST(request: Request, context?: unknown) {
  const authRejection = await enforceClientApiRouteAuth(request);
  return authRejection ?? postHandler(request, context);
}
