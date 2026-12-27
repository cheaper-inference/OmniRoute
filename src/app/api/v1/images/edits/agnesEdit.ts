import { getFalCompatibilityPreparer } from "@/lib/fal/compatibility";
import { getImageLongJobOptions } from "@/lib/images/imageGenerationLongJobs";
import { resolveAndRunImageEditWithProxy } from "./editProxy.ts";
import { isBuiltinOpenAIEditProvider } from "./openAIEdit.ts";
import { handleImageGeneration } from "@omniroute/open-sse/handlers/imageGeneration.ts";
import type { ImageComboDispatchResult } from "@omniroute/open-sse/services/imageCombo.ts";
import * as log from "@/sse/utils/logger";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { clearRecoveredProviderState } from "@/sse/services/auth";
import type {
  parseImageModel,
  getImageProvider,
} from "@omniroute/open-sse/config/imageRegistry.ts";
import { resolveRequestedImageCount } from "@omniroute/open-sse/handlers/imageGeneration/fanOut.ts";
import { prepareAgnesOutputOptions } from "@omniroute/open-sse/handlers/imageGeneration/providerOutputOptions.ts";
import type { EditInput } from "./editInput.ts";

const AGNES_MAX_EDIT_REFERENCES = 2;

export function isAgnesEditTarget(
  parsed: ReturnType<typeof parseImageModel>,
  providerConfig: ReturnType<typeof getImageProvider> | null
): boolean {
  return providerConfig?.format === "agnes-image" && parsed.model === "agnes-image-2.5-flash";
}

/** In the new Agnes combo, cover every remaining adapter before it can upload or submit. */
export function dispatchScopedAgnesComboBackup(
  target: {
    parsed: ReturnType<typeof parseImageModel>;
    providerConfig: ReturnType<typeof getImageProvider> | null;
  },
  credentials: unknown,
  strictComboId: string | null | undefined,
  apiKeyId: string | undefined,
  edit: () => Promise<ImageComboDispatchResult>
) {
  const { parsed, providerConfig } = target;
  // Native Agnes, Codex and OpenAI already resolve their own strict proxy context.
  if (
    strictComboId === undefined ||
    isAgnesEditTarget(parsed, providerConfig) ||
    providerConfig?.format === "codex-responses" ||
    isBuiltinOpenAIEditProvider(providerConfig)
  )
    return edit();
  const connectionId = (credentials as { connectionId?: unknown } | null)?.connectionId;
  return resolveAndRunImageEditWithProxy(
    typeof connectionId === "string" ? connectionId : null,
    edit,
    { strictComboId, apiKeyId }
  );
}

/** Legacy single-reference adapters must not discard references in Agnes-bearing combos. */
export function agnesComboReferenceRejection(
  hasEligibleAgnes: boolean,
  referenceCount: number,
  providerConfig: ReturnType<typeof getImageProvider> | null
): ImageComboDispatchResult | null {
  if (
    !hasEligibleAgnes ||
    referenceCount <= 1 ||
    (providerConfig && providerConfig.id !== "openrouter")
  )
    return null;
  return {
    success: false,
    status: HTTP_STATUS.BAD_REQUEST,
    error: "This image edit provider currently supports only one reference image",
    submissionState: "not-submitted",
  };
}

export type AgnesEditInput = Pick<
  EditInput,
  "prompt" | "size" | "responseFormat" | "images" | "hasMask" | "options"
> & { request: Request };

/** Validate without credentials or network traffic, before a combo considers dispatch. */
export function agnesEditValidationError(
  ctx: Pick<AgnesEditInput, "hasMask" | "images" | "options">
): string | null {
  if (ctx.hasMask) return "Agnes image edits do not support masks";
  if (ctx.images.length < 1 || ctx.images.length > AGNES_MAX_EDIT_REFERENCES) {
    return "Agnes image edits support one or two reference images";
  }
  if (ctx.images.some((image) => !["image/png", "image/jpeg", "image/webp"].includes(image.mime))) {
    return "Unsupported Agnes reference image type";
  }
  if (resolveRequestedImageCount(ctx.options?.n) > 1) {
    return "Agnes image edits support only one output image";
  }
  return null;
}

function agnesNestedInlineFlag(value: unknown): boolean | null | undefined {
  if (value === "true") return true;
  if (value === "false") return false;
  if (value === null) return null;
  return typeof value === "boolean" ? value : undefined;
}

/** Only native output controls are allowed: never forward extra references or other request fields. */
function agnesEditNestedOutputOptions(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const extra = value as Record<string, unknown>;
  const format = Object.hasOwn(extra, "response_format") ? extra.response_format : undefined;
  const flag = Object.hasOwn(extra, "return_base64") ? extra.return_base64 : undefined;
  return {
    response_format: typeof format === "string" || format === null ? format : undefined,
    return_base64: agnesNestedInlineFlag(flag),
  };
}

/** The native builder selects ratio over aspect_ratio, preserving explicit null. */
function agnesEditBody(modelStr: string, ctx: AgnesEditInput) {
  const extraBody = agnesEditNestedOutputOptions(ctx.options?.extra_body);
  const output = prepareAgnesOutputOptions({
    response_format: ctx.responseFormat || undefined,
    return_base64: ctx.options?.return_base64,
    extra_body: extraBody,
  });
  // Avoid contradictory duplicate flags. The native builder overwrites nested response_format.
  if (output.return_base64 !== undefined) delete extraBody.return_base64;
  return {
    model: modelStr,
    prompt: ctx.prompt,
    size: !ctx.size || ctx.size === "auto" ? "1024x1024" : ctx.size,
    ratio: ctx.options?.ratio,
    aspect_ratio: ctx.options?.aspect_ratio,
    image_urls: ctx.images.map(
      ({ mime, bytes }) => `data:${mime};base64,${bytes.toString("base64")}`
    ),
    extra_body: extraBody,
    ...output,
    n: resolveRequestedImageCount(ctx.options?.n),
  };
}

/** Dispatch all validated references using the chosen connection's assigned proxy. */
export async function dispatchAgnesEdit(
  modelStr: string,
  credentials: unknown,
  ctx: AgnesEditInput,
  apiKeyId?: string,
  comboId: string | null = null
): Promise<ImageComboDispatchResult> {
  const editImage = async () =>
    (await handleImageGeneration({
      prepareFalInput: getFalCompatibilityPreparer(),
      body: agnesEditBody(modelStr, ctx),
      credentials: credentials as never,
      log,
      signal: ctx.request.signal,
      longJobs: getImageLongJobOptions(),
      logPath: "/v1/images/edits",
    })) as ImageComboDispatchResult;
  const connectionId = (credentials as { connectionId?: unknown } | null)?.connectionId;
  return resolveAndRunImageEditWithProxy(
    typeof connectionId === "string" ? connectionId : null,
    editImage,
    { apiKeyId, strictComboId: comboId, errorLabel: "Agnes image edit" }
  );
}

/** A completed edit is authoritative; health bookkeeping must not discard it or clear newer errors. */
export async function recoverAgnesEditState(credentials: unknown): Promise<void> {
  const state = credentials as {
    testStatus?: string | null;
    lastErrorAt?: string | null;
    rateLimitedUntil?: string | null;
    lastError?: string | null;
    errorCode?: string | number | null;
    lastErrorType?: string | null;
    lastErrorSource?: string | null;
  } | null;
  if (!state || state.lastErrorAt === undefined) return;
  const hasError =
    (state.testStatus && state.testStatus !== "active") ||
    state.lastError ||
    state.rateLimitedUntil ||
    state.errorCode ||
    state.lastErrorType ||
    state.lastErrorSource;
  if (!hasError) return;

  try {
    await clearRecoveredProviderState(credentials, {
      testStatus: state.testStatus ?? null,
      lastErrorAt: state.lastErrorAt,
      rateLimitedUntil: state.rateLimitedUntil ?? null,
    });
  } catch {
    log.warn("IMAGE_EDIT", "Agnes image completed but connection recovery failed");
  }
}
