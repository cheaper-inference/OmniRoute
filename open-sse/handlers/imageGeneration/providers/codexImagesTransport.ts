import { randomUUID } from "crypto";
import { parseCodexUsageLimitResetDelay } from "../../../services/retryAfterJson.ts";
import { checkCodexOutputFormat } from "./codexOutputFormat.ts";

export const MAX_CODEX_IMAGES_PER_REQUEST = 10;
const DEFAULT_MAX_COOLDOWN_MS = 30 * 60 * 1000;

export const CODEX_IMAGE_OUTPUT_MIME_BY_FORMAT: Readonly<Record<string, string>> = {
  png: "image/png",
  jpeg: "image/jpeg",
  webp: "image/webp",
};

export type CodexReferenceImage = {
  bytes: Buffer;
  mime?: string;
};

export type CodexImagesSuccessOutcome = {
  ok: true;
  images: string[];
  created: number | null;
  outputFormat: string | null;
  usage: unknown;
};

export type CodexImagesFailureOutcome = {
  ok: false;
  status: number;
  error: unknown;
  logError: string;
  retryable: boolean;
  quotaResetAtMs?: number;
  ambiguous?: boolean;
};

export type CodexImagesOutcome = CodexImagesSuccessOutcome | CodexImagesFailureOutcome;

export interface CodexImagesRequestBuildParams {
  baseUrl: string;
  model: string;
  body: Record<string, unknown>;
  token: string;
  workspaceId?: unknown;
  requestedCount: number;
  referenceImages: CodexReferenceImage[];
  clientVersion?: string;
  userAgent?: string;
  mapQuality?: (quality: string) => string;
}

export interface CodexImagesPreparedRequest {
  url: string;
  isEdit: boolean;
  prompt: string;
  upstreamBody: Record<string, unknown>;
  requestBodyForLog: Record<string, unknown>;
  headers: Record<string, string>;
}

export type CodexImagesRequestBuildResult =
  { ok: true; request: CodexImagesPreparedRequest } | { ok: false; status: 400; error: string };

export interface CodexImagesTransportParams extends CodexImagesRequestBuildParams {
  provider: string;
  signal?: AbortSignal | null;
  fetchFn?: typeof fetch;
  maxCooldownMs?: number;
  sanitizeError?: (err: unknown) => string;
  sanitizeUpstreamError?: (raw: string) => unknown;
  isModelAccessRetryable?: (status: number, raw: string, model: string) => boolean;
  onLogInfo?: (message: string) => void;
  onLogError?: (message: string) => void;
}

export type CodexImagesFailureResult = {
  ok: false;
  status: number;
  error: unknown;
  logError?: string;
  retryable: boolean;
  outcomes: CodexImagesOutcome[];
  requestBodyForLog?: Record<string, unknown>;
  submissionState?: "ambiguous";
};

export type CodexImagesPartialCompletion = {
  requested_count: number;
  successful_slots: number[];
  failures: Array<{ index: number; status: number; submission_ambiguous: boolean }>;
};

export type CodexImagesTransportResult =
  | {
      ok: true;
      outcomes: CodexImagesOutcome[];
      collected: string[];
      created: number | null;
      outputFormat: string | null;
      usage: unknown;
      partialCompletion?: CodexImagesPartialCompletion;
      requestBodyForLog: Record<string, unknown>;
    }
  | CodexImagesFailureResult;

export function isCodexImagesTransportFailure(
  result: CodexImagesTransportResult
): result is CodexImagesFailureResult {
  return result.ok === false;
}

export function isCodexImagesFailureOutcome(
  outcome: CodexImagesOutcome
): outcome is CodexImagesFailureOutcome {
  return outcome.ok === false;
}

function defaultSanitizeError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || "Unknown error");
  return raw.split(/\r?\n/)[0].slice(0, 200);
}

function defaultSanitizeUpstreamError(raw: string): string {
  return defaultSanitizeError(raw);
}

/** `https://chatgpt.com/backend-api/codex/responses` -> `.../backend-api/codex/images/<route>`. */
export function codexImagesUrl(responsesUrl: string, route: "generations" | "edits"): string {
  const base = String(responsesUrl || "")
    .replace(/\/+$/, "")
    .replace(/\/responses$/, "");
  return `${base}/images/${route}`;
}

/** Sum two upstream `usage` blocks field by field (n>1 fans out into one call per image). */
export function sumCodexImagesUsage(total: unknown, next: unknown): unknown {
  if (total === undefined || total === null) return next;
  if (next === undefined || next === null) return total;
  if (typeof total === "number" && typeof next === "number") return total + next;
  if (typeof total !== "object" || typeof next !== "object") return total;
  const merged: Record<string, unknown> = { ...(total as Record<string, unknown>) };
  for (const [key, value] of Object.entries(next as Record<string, unknown>)) {
    merged[key] = sumCodexImagesUsage(merged[key], value);
  }
  return merged;
}

export function readCodexImagesResponse(raw: string): CodexImagesOutcome {
  let parsed: Record<string, unknown> | null = null;
  try {
    const value = JSON.parse(raw);
    if (value && typeof value === "object" && !Array.isArray(value)) {
      parsed = value as Record<string, unknown>;
    }
  } catch {
    parsed = null;
  }
  const data = Array.isArray(parsed?.data) ? parsed.data : [];
  const images = data
    .map((item) =>
      item && typeof item === "object" ? (item as Record<string, unknown>).b64_json : null
    )
    .filter((b64): b64 is string => typeof b64 === "string" && b64.length > 0);
  if (!parsed || images.length === 0) {
    return {
      ok: false,
      status: 502,
      error: "Codex Images API returned no b64_json image",
      logError: "Codex Images response contained no image",
      retryable: false,
      ambiguous: true,
    };
  }
  return {
    ok: true,
    images,
    created: typeof parsed.created === "number" ? parsed.created : null,
    outputFormat: typeof parsed.output_format === "string" ? parsed.output_format : null,
    usage: parsed.usage && typeof parsed.usage === "object" ? parsed.usage : undefined,
  };
}

export function getCodexImageQuotaResetAtMs(
  status: number,
  raw: string,
  maxCooldownMs = DEFAULT_MAX_COOLDOWN_MS
): number | undefined {
  if (status !== 429) return undefined;
  const now = Date.now();
  const delay = parseCodexUsageLimitResetDelay(raw, maxCooldownMs);
  return delay === null ? undefined : now + delay;
}

function buildCodexImagesBodyAndLog({
  model,
  body,
  referenceImages,
  forwardFormat,
  mapQuality,
}: {
  model: string;
  body: Record<string, unknown>;
  referenceImages: CodexReferenceImage[];
  forwardFormat?: string;
  mapQuality: (quality: string) => string;
}): {
  isEdit: boolean;
  prompt: string;
  upstreamBody: Record<string, unknown>;
  requestBodyForLog: Record<string, unknown>;
} {
  const isEdit = referenceImages.length > 0;
  const prompt = String(body.prompt);
  // One image per call, same as Codex CLI; n>1 fans out in transport execution.
  const upstreamBody: Record<string, unknown> = { prompt, model, n: 1 };
  if (typeof body.size === "string" && body.size.trim()) upstreamBody.size = body.size.trim();
  if (typeof body.quality === "string" && body.quality.trim()) {
    upstreamBody.quality = mapQuality(body.quality.trim());
  }
  if (typeof body.background === "string" && body.background.trim()) {
    upstreamBody.background = body.background.trim();
  }
  if (forwardFormat) upstreamBody.output_format = forwardFormat;
  if (isEdit) {
    upstreamBody.images = referenceImages.map((image) => ({
      image_url: `data:${image.mime || "image/png"};base64,${image.bytes.toString("base64")}`,
    }));
  }
  // Never log reference image bytes; record MIME/size only (matching the hosted path).
  const { prompt: _prompt, images: _images, ...loggedOptions } = upstreamBody;
  const requestBodyForLog = isEdit
    ? {
        ...loggedOptions,
        prompt_chars: prompt.length,
        reference_images: referenceImages.map((image) => ({
          mime: image.mime || "image/png",
          bytes: image.bytes.length,
        })),
      }
    : upstreamBody;

  return { isEdit, prompt, upstreamBody, requestBodyForLog };
}

export function buildCodexImagesRequest({
  baseUrl,
  model,
  body,
  token,
  workspaceId,
  requestedCount,
  referenceImages,
  clientVersion = "0.0.0",
  userAgent = "omniroute-codex-images",
  mapQuality = (quality) => quality,
}: CodexImagesRequestBuildParams): CodexImagesRequestBuildResult {
  if (requestedCount > MAX_CODEX_IMAGES_PER_REQUEST) {
    return {
      ok: false,
      status: 400,
      error: `n must be between 1 and ${MAX_CODEX_IMAGES_PER_REQUEST} for Codex image generation`,
    };
  }
  const formatCheck = checkCodexOutputFormat(body);
  if (!formatCheck.ok) {
    return { ok: false, status: 400, error: formatCheck.error };
  }
  const { isEdit, prompt, upstreamBody, requestBodyForLog } = buildCodexImagesBodyAndLog({
    model,
    body,
    referenceImages,
    forwardFormat: formatCheck.forward,
    mapQuality,
  });
  const url = codexImagesUrl(baseUrl, isEdit ? "edits" : "generations");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
    Version: clientVersion,
    "User-Agent": userAgent,
    originator: "codex_cli_rs",
  };
  if (typeof workspaceId === "string" && workspaceId) headers["chatgpt-account-id"] = workspaceId;

  return {
    ok: true,
    request: { url, isEdit, prompt, upstreamBody, requestBodyForLog, headers },
  };
}

async function fetchSingleCodexImage({
  url,
  headers,
  serializedBody,
  model,
  signal,
  fetchFn,
  maxCooldownMs,
  sanitizeError,
  sanitizeUpstreamError,
  isModelAccessRetryable,
  onLogError,
}: {
  url: string;
  headers: Record<string, string>;
  serializedBody: string;
  model: string;
  signal: AbortSignal | null;
  fetchFn: typeof fetch;
  maxCooldownMs: number;
  sanitizeError: (err: unknown) => string;
  sanitizeUpstreamError: (raw: string) => unknown;
  isModelAccessRetryable: (status: number, raw: string, model: string) => boolean;
  onLogError?: (message: string) => void;
}): Promise<CodexImagesOutcome> {
  let response: Response;
  try {
    response = await fetchFn(url, {
      method: "POST",
      headers: { ...headers, "x-codex-image-turn-id": randomUUID() },
      body: serializedBody,
      ...(signal ? { signal } : {}),
    });
  } catch (err) {
    const message = sanitizeError(err);
    onLogError?.("Codex Images upstream fetch error");
    return {
      ok: false,
      status: 502,
      error: `Image provider error: ${message}`,
      logError: "Codex Images upstream fetch error",
      retryable: false,
      ambiguous: true,
    };
  }
  let raw: string;
  try {
    raw = await response.text();
  } catch (err) {
    const message = sanitizeError(err);
    onLogError?.("Codex Images upstream response read error");
    return {
      ok: false,
      status: 502,
      error: `Image provider response error: ${message}`,
      logError: "Codex Images upstream response read error",
      retryable: false,
      ambiguous: true,
    };
  }
  if (!response.ok) {
    return codexImagesHttpFailure(
      response.status,
      raw,
      model,
      maxCooldownMs,
      sanitizeUpstreamError,
      isModelAccessRetryable,
      onLogError
    );
  }
  return readCodexImagesResponse(raw);
}

function codexImagesHttpFailure(
  status: number,
  raw: string,
  model: string,
  maxCooldownMs: number,
  sanitizeUpstreamError: (raw: string) => unknown,
  isModelAccessRetryable: (status: number, raw: string, model: string) => boolean,
  onLogError?: (message: string) => void
): CodexImagesFailureOutcome {
  const safeError = sanitizeUpstreamError(raw);
  onLogError?.(`Codex Images upstream HTTP error (${status})`);
  return {
    ok: false,
    status,
    error: safeError,
    logError: "Codex Images upstream HTTP error",
    retryable: status !== 429 && isModelAccessRetryable(status, raw, model),
    ambiguous: status >= 500,
    quotaResetAtMs: getCodexImageQuotaResetAtMs(status, raw, maxCooldownMs),
  };
}

function selectCodexImagesBatchFailure(
  failures: CodexImagesFailureOutcome[],
  outcomes: CodexImagesOutcome[],
  requestBodyForLog: Record<string, unknown>
): CodexImagesFailureResult {
  const ambiguous = failures.some((failure) => failure.ambiguous);
  const isAccountRejection = (failure: CodexImagesFailureOutcome) =>
    !failure.ambiguous &&
    (failure.retryable || failure.status === 401 || (failure.quotaResetAtMs ?? 0) > 0);
  const safeToReplay = !ambiguous && failures.every(isAccountRejection);
  const failure =
    failures.find((candidate) => candidate.ambiguous) ||
    failures.find((candidate) => !isAccountRejection(candidate)) ||
    failures[0];
  return {
    ok: false,
    status: failure.status,
    error: failure.error,
    logError: failure.logError,
    retryable: safeToReplay && failure.retryable,
    ...(ambiguous ? { submissionState: "ambiguous" as const } : {}),
    outcomes,
    requestBodyForLog,
  };
}

export async function executeCodexImagesTransport(
  params: CodexImagesTransportParams
): Promise<CodexImagesTransportResult> {
  const prepared = buildCodexImagesRequest(params);
  if (prepared.ok === false) {
    const failed = prepared as { ok: false; status: number; error: string };
    return {
      ok: false,
      status: failed.status,
      error: failed.error,
      retryable: false,
      outcomes: [],
    };
  }
  const { url, isEdit, upstreamBody, requestBodyForLog, headers } = (
    prepared as { ok: true; request: CodexImagesPreparedRequest }
  ).request;
  params.onLogInfo?.(
    `${params.provider}/${params.model} (codex-images) | submitting ${isEdit ? "edit" : "generation"}`
  );

  const serializedBody = JSON.stringify(upstreamBody);
  const fetchFn = params.fetchFn ?? globalThis.fetch;
  const sanitizeError = params.sanitizeError ?? defaultSanitizeError;
  const sanitizeUpstreamError = params.sanitizeUpstreamError ?? defaultSanitizeUpstreamError;
  const isModelAccessRetryable = params.isModelAccessRetryable ?? (() => false);
  const maxCooldownMs = params.maxCooldownMs ?? DEFAULT_MAX_COOLDOWN_MS;

  const outcomes = await Promise.all(
    Array.from({ length: params.requestedCount }, () =>
      fetchSingleCodexImage({
        url,
        headers,
        serializedBody,
        model: params.model,
        signal: params.signal ?? null,
        fetchFn,
        maxCooldownMs,
        sanitizeError,
        sanitizeUpstreamError,
        isModelAccessRetryable,
        onLogError: params.onLogError,
      })
    )
  );

  const failures = outcomes.filter(isCodexImagesFailureOutcome);
  if (failures.length > 0 && failures.length === outcomes.length) {
    return selectCodexImagesBatchFailure(failures, outcomes, requestBodyForLog);
  }

  return collectCodexImagesBatch(outcomes, params.requestedCount, requestBodyForLog);
}

function collectCodexImagesBatch(
  outcomes: CodexImagesOutcome[],
  requestedCount: number,
  requestBodyForLog: Record<string, unknown>
): CodexImagesTransportResult {
  const collected: string[] = [];
  const successfulSlots: number[] = [];
  const failedSlots: CodexImagesPartialCompletion["failures"] = [];
  let created: number | null = null;
  let outputFormat: string | null = null;
  let usage: unknown = undefined;
  for (const [index, outcome] of outcomes.entries()) {
    if (isCodexImagesFailureOutcome(outcome)) {
      failedSlots.push({
        index,
        status: outcome.status,
        submission_ambiguous: outcome.ambiguous === true,
      });
      continue;
    }
    collected.push(...outcome.images);
    successfulSlots.push(...outcome.images.map(() => index));
    created = created ?? outcome.created;
    outputFormat = outputFormat ?? outcome.outputFormat;
    usage = sumCodexImagesUsage(usage, outcome.usage);
  }
  const partialCompletion = failedSlots.length
    ? {
        requested_count: requestedCount,
        successful_slots: successfulSlots,
        failures: failedSlots,
      }
    : undefined;

  return {
    ok: true,
    outcomes,
    collected,
    created,
    outputFormat,
    usage,
    ...(partialCompletion ? { partialCompletion } : {}),
    requestBodyForLog,
  };
}

export function formatCodexImagesEnvelope({
  collected,
  outputFormat,
  responseFormat,
}: {
  collected: string[];
  outputFormat: string | null;
  responseFormat?: unknown;
}): Array<{ b64_json: string } | { url: string }> {
  const mime = CODEX_IMAGE_OUTPUT_MIME_BY_FORMAT[outputFormat || "png"] || "image/png";
  return responseFormat === "url"
    ? collected.map((b64) => ({ url: `data:${mime};base64,${b64}` }))
    : collected.map((b64) => ({ b64_json: b64 }));
}
