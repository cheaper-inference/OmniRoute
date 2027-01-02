import type {
  getImageProvider,
  parseImageModel,
} from "@omniroute/open-sse/config/imageRegistry.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { handleImageGeneration } from "@omniroute/open-sse/handlers/imageGeneration.ts";
import {
  findKieImageEditRefusal,
  getKieImageEditSupport,
} from "@omniroute/open-sse/handlers/kieMedia/image.ts";
import { MAX_KIE_UPLOAD_TOTAL_BYTES } from "@omniroute/open-sse/handlers/kieMedia/source.ts";
import type { ImageComboDispatchResult } from "@omniroute/open-sse/services/imageCombo.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { editSuccessResponse } from "@/lib/images/editCost";
import { runImageRequestWithAccounting } from "@/lib/usage/imageRequestAccounting";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import { clearRecoveredProviderState } from "@/sse/services/auth";
import {
  isKeyScopeBlockedCredentials,
  keyScopeBlockedResponse,
} from "@/sse/services/keyConnectionScope";
import * as log from "@/sse/utils/logger";
import {
  editAccounting,
  imageEditPreflight,
  jsonResponse,
  type EditAccountingBase,
} from "./editRequestHelpers.ts";
import { resolveAndRunImageEditWithProxy } from "./editProxy.ts";
import type { EditInput } from "./editInput.ts";

export type EditTarget = {
  parsed: ReturnType<typeof parseImageModel>;
  providerConfig: ReturnType<typeof getImageProvider> | null;
};

export type KieEditInput = Pick<
  EditInput,
  "prompt" | "size" | "images" | "imageInputCount" | "hasMask" | "options"
> & { request: Request };

export function isKieImageProvider(providerConfig: EditTarget["providerConfig"]): boolean {
  return providerConfig?.format === "kie-image";
}

function kieEditSupport({ parsed, providerConfig }: EditTarget) {
  return isKieImageProvider(providerConfig) ? getKieImageEditSupport(parsed.model) : null;
}

/** A KIE model whose own fields take the photo that every image edit carries. */
export function isKieEditTarget(target: EditTarget): boolean {
  return kieEditSupport(target) !== null;
}

/** A KIE model that sends the caller's mask upstream. */
export function isKieMaskEditTarget(target: EditTarget): boolean {
  return kieEditSupport(target)?.mask === true;
}

/** Refuse before credentials, uploads or a paid job. */
function kieEditValidationError(target: EditTarget, input: KieEditInput): string | null {
  const support = kieEditSupport(target);
  const model = target.parsed.model;
  if (!support) return `KIE model ${model} does not take a reference image`;
  if (input.imageInputCount > support.maxPhotos) {
    return `KIE model ${model} accepts at most ${support.maxPhotos} reference image(s)`;
  }
  // Checked on the raw bytes: the handler takes data URLs, and encoding a huge photo is costly.
  if (input.images.reduce((sum, { bytes }) => sum + bytes.length, 0) > MAX_KIE_UPLOAD_TOTAL_BYTES) {
    return "KIE reference images exceed 30 MiB in one request";
  }
  if (input.hasMask !== support.mask) {
    return support.mask
      ? `KIE model ${model} requires a mask`
      : `KIE model ${model} does not support masks`;
  }
  return findKieImageEditRefusal(
    model,
    input.images.map(({ bytes }) => bytes),
    kieEditOptions(input)
  );
}

/**
 * Leave out of a combo the KIE targets that would refuse this request: their 400 would end the
 * combo, or hide the failure of the provider before them. When nothing else is left they stay,
 * so the client reads why.
 */
export function withoutRefusingKieTargets<T extends EditTarget>(
  targets: T[],
  input: KieEditInput
): T[] {
  const able = targets.filter(
    (target) =>
      !isKieImageProvider(target.providerConfig) || kieEditValidationError(target, input) === null
  );
  return able.length > 0 ? able : targets;
}

/** A multipart form can only carry `input` as text. The handler validates the parsed value. */
function readInputOption(value: unknown): unknown {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function kieEditOptions({ options }: KieEditInput) {
  return {
    n: options?.n,
    input: readInputOption(options?.input),
    mask: options?.mask,
    mask_url: options?.mask_url,
  };
}

function kieEditBody(resolvedModel: string, input: KieEditInput) {
  return {
    model: resolvedModel,
    prompt: input.prompt,
    size: input.size ?? undefined,
    ...kieEditOptions(input),
    image_urls: input.images.map(
      ({ mime, bytes }) => `data:${mime};base64,${bytes.toString("base64")}`
    ),
  };
}

/** Run one KIE edit through the connection's proxy, unless the caller already resolved it. */
export async function dispatchKieEdit(
  target: EditTarget & { resolvedModel: string },
  credentials: unknown,
  input: KieEditInput,
  { apiKeyId, proxyResolved = false }: { apiKeyId?: string; proxyResolved?: boolean }
): Promise<ImageComboDispatchResult> {
  const error = kieEditValidationError(target, input);
  if (error) {
    return {
      success: false,
      status: HTTP_STATUS.BAD_REQUEST,
      error,
      submissionState: "not-submitted",
    };
  }
  const editImage = async () =>
    (await handleImageGeneration({
      body: kieEditBody(target.resolvedModel, input),
      credentials: credentials as never,
      log,
      signal: input.request.signal,
      logPath: "/v1/images/edits",
    })) as ImageComboDispatchResult;
  if (proxyResolved) return editImage();
  const connectionId = (credentials as { connectionId?: unknown } | null)?.connectionId;
  return resolveAndRunImageEditWithProxy(
    typeof connectionId === "string" ? connectionId : null,
    editImage,
    { apiKeyId, errorLabel: "KIE image edit" }
  );
}

/** Single-model /v1/images/edits request for a KIE model. */
export async function handleKieEditRequest(
  target: EditTarget & { resolvedModel: string },
  input: KieEditInput,
  allowedConnections: string[] | null,
  accounting: EditAccountingBase
): Promise<Response> {
  const { parsed, resolvedModel } = target;
  const validationError = kieEditValidationError(target, input);
  if (validationError) return errorResponse(HTTP_STATUS.BAD_REQUEST, validationError);
  const preflight = await imageEditPreflight(parsed.provider, allowedConnections, resolvedModel);
  if (preflight instanceof Response) return preflight;
  if (isKeyScopeBlockedCredentials(preflight.credentials)) {
    return keyScopeBlockedResponse(parsed.provider, preflight.credentials);
  }
  const result = await runImageRequestWithAccounting(
    editAccounting(accounting, parsed.provider, parsed.model, preflight.credentials),
    () =>
      dispatchKieEdit(target, preflight.credentials, input, {
        apiKeyId: accounting.apiKeyInfo?.id ?? undefined,
      })
  );
  if (result.success) {
    await clearRecoveredProviderState(preflight.credentials as never);
    return editSuccessResponse(accounting, parsed.provider, parsed.model, result.data);
  }
  return jsonResponse(
    toJsonErrorPayload(result.error, "Image edit provider error"),
    result.status ?? HTTP_STATUS.BAD_GATEWAY
  );
}
