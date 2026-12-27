// Codex Images API handler (dedicated generations/edits routes).
// Family: codex-responses | Provider: codex
//
// Under ChatGPT OAuth the Codex backend serves GPT Image models through two unary JSON
// routes that sit next to `/responses` — the typed Images client contract Codex CLI uses
// (openai/codex#23989):
//   POST {codex}/images/generations  {prompt, model, n, quality?, size?, background?}
//   POST {codex}/images/edits        {images: [{image_url}], prompt, model, n, ...}
//   -> {created, data: [{b64_json}], background, quality, size, output_format, usage}
// The Responses hosted `image_generation` tool ignores a requested image model (the
// backend echoes `gpt-image-2-codex` for every request) and needs a chat model to call
// it, which it can decline. These routes take `model` as a request field and have no
// chat model in the loop. They do not echo the model that served the image.

import { getCodexClientVersion, getCodexUserAgent } from "../../../config/codexClient.ts";
import { MAX_PROVIDER_COOLDOWN_MS, lockModel } from "../../../services/accountFallback.ts";
import { sanitizeErrorMessage } from "../../../utils/error.ts";
import { mapLegacyImageQualityToImageTool } from "../imagePayload.ts";
import { isCodexChatGptModelAccessError, sanitizeImageProviderError } from "../imageErrors.ts";
import { saveImageErrorResult, saveImageSuccessResult } from "../../imageResult.ts";
import {
  codexImagesUrl,
  executeCodexImagesTransport,
  formatCodexImagesEnvelope,
  isCodexImagesFailureOutcome,
  isCodexImagesTransportFailure,
  type CodexImagesOutcome,
  type CodexImagesTransportResult,
} from "./codexImagesTransport.ts";

export { codexImagesUrl };

type ImageLog = {
  info: (tag: string, message: string) => void;
  error: (tag: string, message: string) => void;
} | null;

function recordImageQuotaCooldown(
  provider: string,
  model: string,
  connectionId: unknown,
  outcomes: CodexImagesOutcome[]
): boolean {
  if (typeof connectionId !== "string" || !connectionId) return false;
  const now = Date.now();
  const resetTimes = outcomes.map((outcome) =>
    isCodexImagesFailureOutcome(outcome) ? (outcome.quotaResetAtMs ?? 0) : 0
  );
  const latestReset = Math.max(...resetTimes);
  if (latestReset <= now) return false;
  lockModel(provider, connectionId, model, "quota_exhausted", latestReset - now);
  // A fan-out with a success or an ambiguous failure must not repeat paid work.
  return resetTimes.every((reset) => reset > 0);
}

function saveCodexImagesFailure({
  provider,
  model,
  connectionId,
  startTime,
  logPath,
  transportResult,
}: {
  provider: string;
  model: string;
  connectionId: unknown;
  startTime: number;
  logPath: string;
  transportResult: Extract<CodexImagesTransportResult, { ok: false }>;
}) {
  if (transportResult.outcomes.length === 0) {
    return saveImageErrorResult({
      provider,
      model,
      status: transportResult.status,
      startTime,
      error: transportResult.error,
      path: logPath,
    });
  }
  const retryImageQuota = recordImageQuotaCooldown(
    provider,
    model,
    connectionId,
    transportResult.outcomes
  );
  return saveImageErrorResult({
    provider,
    model,
    status: transportResult.status,
    startTime,
    error: transportResult.error,
    metadataError: transportResult.logError,
    path: logPath,
    ...(transportResult.submissionState === "ambiguous"
      ? { submissionState: "ambiguous" as const, retryable: false }
      : transportResult.retryable || retryImageQuota
        ? { retryable: true }
        : {}),
  });
}

type HandleCodexImagesApiParams = {
  model: string;
  provider: string;
  baseUrl: string;
  body: Record<string, unknown>;
  token: string;
  workspaceId: unknown;
  connectionId?: unknown;
  requestedCount: number;
  referenceImages: Array<{ bytes: Buffer; mime?: string }>;
  startTime: number;
  log: ImageLog;
  signal: AbortSignal | null;
  logPath: string;
};

/**
 * Serve a Codex image generation or reference-image edit through the dedicated Images
 * routes. Called by handleCodexImageGeneration after its prompt, credential, and
 * free-plan guards, so account selection and retry semantics stay shared with the
 * hosted-tool path.
 */
export async function handleCodexImagesApi({
  model,
  provider,
  baseUrl,
  body,
  token,
  workspaceId,
  connectionId,
  requestedCount,
  referenceImages,
  startTime,
  log,
  signal,
  logPath,
}: HandleCodexImagesApiParams) {
  const transportResult = await executeCodexImagesTransport({
    provider,
    model,
    baseUrl,
    body,
    token,
    workspaceId,
    requestedCount,
    referenceImages,
    signal,
    clientVersion: getCodexClientVersion(),
    userAgent: getCodexUserAgent(),
    maxCooldownMs: MAX_PROVIDER_COOLDOWN_MS,
    mapQuality: mapLegacyImageQualityToImageTool,
    sanitizeError: sanitizeErrorMessage,
    sanitizeUpstreamError: sanitizeImageProviderError,
    isModelAccessRetryable: isCodexChatGptModelAccessError,
    onLogInfo: log ? (message) => log.info("IMAGE", message) : undefined,
    onLogError: log ? (message) => log.error("IMAGE", message) : undefined,
  });

  if (isCodexImagesTransportFailure(transportResult)) {
    return saveCodexImagesFailure({
      provider,
      model,
      connectionId,
      startTime,
      logPath,
      transportResult,
    });
  }

  recordImageQuotaCooldown(provider, model, connectionId, transportResult.outcomes);

  // Same envelope rules as the hosted-tool path (#12268): bytes in b64_json unless the
  // caller explicitly asked for `url`, in which case a data: URI is returned.
  const images = formatCodexImagesEnvelope({
    collected: transportResult.collected,
    outputFormat: transportResult.outputFormat,
    responseFormat: body.response_format,
  });

  const result = saveImageSuccessResult({
    provider,
    model,
    startTime,
    metadataOnly: true,
    created: transportResult.created,
    images,
    path: logPath,
  });
  // The Images routes report token usage in the OpenAI gpt-image-* `usage` shape; pass it
  // through so callers (and future usage accounting) see what the image actually cost.
  if (transportResult.usage) (result.data as Record<string, unknown>).usage = transportResult.usage;
  if (transportResult.partialCompletion) {
    (result.data as Record<string, unknown>).partial_completion = transportResult.partialCompletion;
  }
  return result;
}
