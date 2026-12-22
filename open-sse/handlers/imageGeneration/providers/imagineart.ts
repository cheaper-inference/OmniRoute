// ImagineArt (api.imagine.art) image generation.
// Family: imagineart-image | Provider: imagineart
//
// Async generation API: POST /v1/image/generate { model, input } -> 202
// { status: "success", data: { id, status } }; GET /v1/generations/<id>/status until
// data.status is "completed", then data.images holds the output URLs. The submit is
// sent exactly once: a second POST starts a second generation. Status reads are
// retried on 408/429/5xx and network errors with backoff (Retry-After honored).

import { sleep } from "../../../utils/sleep.ts";
import { clampPollIntervalMs, clampPollTimeoutMs } from "../../../utils/pollBounds.ts";
import { sanitizeErrorMessage } from "../../../utils/error.ts";
import { getConfiguredTimeout } from "../../../utils/fetchTimeout.ts";
import {
  normalizeProviderImagePayload,
  saveImageErrorResult,
  saveImageSuccessResult,
} from "../../imageGeneration.ts";
import {
  MAX_CONSECUTIVE_POLL_RETRIES,
  computePollRetryDelayMs,
  parseRetryAfterMs,
} from "../../videoGeneration/pollRetry.ts";
import {
  IMAGINEART_BASE_URL,
  IMAGINEART_IMAGE_SUBMIT_PATH,
  IMAGINEART_STATUS_PATH,
  extractImagineArtUrls,
  isRetryableImagineArtPollStatus,
  pickImagineArtInput,
  readImagineArtFailure,
  type ImagineArtFailure,
} from "../../mediaGeneration/imagineart.ts";

const DEFAULT_TIMEOUT_MS = 300_000;
const DEFAULT_POLL_INTERVAL_MS = 2000;

class ImagineArtImageError extends Error {
  status: number;
  /** The submit may have been accepted, so credential fallback must not replay it. */
  submissionAmbiguous: boolean;

  constructor(status: number, message: string, submissionAmbiguous = false) {
    super(message);
    this.status = status;
    this.submissionAmbiguous = submissionAmbiguous;
  }
}

/** The ImagineArt model input for an OpenAI-style image request. */
export function buildImagineArtImageInput(body: Record<string, unknown>): Record<string, unknown> {
  const input = pickImagineArtInput(body);
  input.prompt = typeof body.prompt === "string" ? body.prompt : String(body.prompt ?? "");
  return input;
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function upstreamErrorText(payload: unknown, fallback: string): string {
  const failure = readImagineArtFailure(payload);
  if (failure) return failure.message;
  if (typeof payload === "string") return payload || fallback;
  const message = (payload as { message?: unknown } | null)?.message;
  return typeof message === "string" && message ? message : fallback;
}

type SubmitResult = { id: string; payload: unknown };

function isAmbiguousSubmitStatus(status: number): boolean {
  return status === 408 || status === 409 || status >= 500;
}

function isAmbiguousEnvelopeFailure(failure: ImagineArtFailure): boolean {
  // An error envelope is a definite refusal unless its own code says the
  // submit may have been accepted (408/409/5xx); a code outside 400-599
  // (e.g. 1000) still maps to a 502 status but keeps account rotation.
  const code = failure.code;
  if (code === undefined) return isAmbiguousSubmitStatus(failure.status);
  return code === 408 || code === 409 || (code >= 500 && code <= 599);
}

function throwSubmitTransportError(err, signal, deadlineSignal, timeoutMs): never {
  if (!signal?.aborted && deadlineSignal.aborted) {
    throw new ImagineArtImageError(504, `ImagineArt request timed out after ${timeoutMs}ms`, true);
  }
  // A dropped connection may still have delivered the submit.
  if (!signal?.aborted && !(err instanceof ImagineArtImageError)) {
    throw new ImagineArtImageError(
      502,
      `ImagineArt request failed: ${sanitizeErrorMessage((err as Error)?.message || err)}`,
      true
    );
  }
  throw err;
}

function validateSubmitResponse(response: Response, payload: unknown): SubmitResult {
  if (!response.ok) {
    throw new ImagineArtImageError(
      response.status,
      upstreamErrorText(payload, `ImagineArt request failed (${response.status})`),
      isAmbiguousSubmitStatus(response.status)
    );
  }
  const failure = readImagineArtFailure(payload);
  if (failure) {
    throw new ImagineArtImageError(
      failure.status,
      failure.message,
      isAmbiguousEnvelopeFailure(failure)
    );
  }
  const id = (payload as { data?: { id?: unknown } } | null)?.data?.id;
  if (typeof id !== "string" || !id) {
    throw new ImagineArtImageError(502, "ImagineArt did not return a generation id", true);
  }
  return { id, payload };
}

async function submitImagineArtGeneration({
  url,
  token,
  model,
  input,
  timeoutMs,
  signal,
}): Promise<SubmitResult> {
  // Sent once, never retried; the timeout bounds both the response headers and the body read.
  const deadlineSignal = AbortSignal.timeout(timeoutMs);
  let response: Response;
  let payload: unknown;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ model, input }),
      signal: signal ? AbortSignal.any([signal, deadlineSignal]) : deadlineSignal,
    });
    payload = await readJson(response);
  } catch (err) {
    return throwSubmitTransportError(err, signal, deadlineSignal, timeoutMs);
  }
  return validateSubmitResponse(response, payload);
}

function generationStatus(payload: unknown): string {
  const status = (payload as { data?: { status?: unknown } } | null)?.data?.status;
  return typeof status === "string" ? status.toLowerCase() : "";
}

type PollState = {
  deadline: number;
  pollIntervalMs: number;
  transientFailures: number;
  delayMs: number;
};

function registerTransientFailure(state: PollState, error: ImagineArtImageError, retryAfterMs = 0) {
  if (state.transientFailures >= MAX_CONSECUTIVE_POLL_RETRIES) throw error;
  state.transientFailures += 1;
  // ImagineArt may ask for a wait past the shared 30s cap; honor it here
  // only, bounded by the time left before the poll deadline.
  state.delayMs = Math.max(
    computePollRetryDelayMs(state.pollIntervalMs, state.transientFailures, retryAfterMs),
    Math.min(retryAfterMs, Math.max(0, state.deadline - Date.now()))
  );
}

function throwStatusTransportError(err, signal, deadlineSignal, state: PollState): null {
  if (err instanceof ImagineArtImageError) throw err;
  if (signal?.aborted) throw new ImagineArtImageError(499, "Request aborted");
  if (deadlineSignal.aborted) return null;
  const message = sanitizeErrorMessage((err as Error)?.message || err);
  registerTransientFailure(
    state,
    new ImagineArtImageError(502, `ImagineArt status request failed: ${message}`)
  );
  return null;
}

/** One status read: { payload }, or null to keep polling (retry registered, or deadline hit). */
async function readStatusOnce({ url, token, signal, state }): Promise<{ payload: unknown } | null> {
  const deadlineSignal = AbortSignal.timeout(Math.max(0, state.deadline - Date.now()));
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      signal: signal ? AbortSignal.any([signal, deadlineSignal]) : deadlineSignal,
    });
    const payload = await readJson(response);
    if (response.ok) return { payload };
    const error = new ImagineArtImageError(
      response.status,
      upstreamErrorText(payload, `ImagineArt status request failed (${response.status})`)
    );
    if (!isRetryableImagineArtPollStatus(response.status)) throw error;
    registerTransientFailure(state, error, parseRetryAfterMs(response.headers.get("retry-after")));
    return null;
  } catch (err) {
    return throwStatusTransportError(err, signal, deadlineSignal, state);
  }
}

function handleEnvelopeFailure(state: PollState, failure: ImagineArtFailure) {
  const error = new ImagineArtImageError(failure.status, failure.message);
  if (!failure.transient) throw error;
  registerTransientFailure(state, error);
}

async function pollImagineArtGeneration({ url, token, body, log, signal }): Promise<string[]> {
  const timeoutMs = clampPollTimeoutMs(body.timeout_ms, DEFAULT_TIMEOUT_MS);
  const pollIntervalMs = clampPollIntervalMs(body.poll_interval_ms, DEFAULT_POLL_INTERVAL_MS);
  const state: PollState = {
    deadline: Date.now() + timeoutMs,
    pollIntervalMs,
    transientFailures: 0,
    delayMs: pollIntervalMs,
  };

  while (Date.now() < state.deadline) {
    await sleep(Math.min(state.delayMs, Math.max(0, state.deadline - Date.now())), signal);
    if (signal?.aborted) throw new ImagineArtImageError(499, "Request aborted");
    if (state.deadline - Date.now() <= 0) break;

    const read = await readStatusOnce({ url, token, signal, state });
    if (read === null) continue;
    const payload = read.payload;

    const failure = readImagineArtFailure(payload);
    if (failure) {
      handleEnvelopeFailure(state, failure);
      continue;
    }
    state.transientFailures = 0;
    state.delayMs = pollIntervalMs;

    if (generationStatus(payload) === "completed") {
      return extractImagineArtUrls(payload, "images");
    }
    if (log) {
      log.info("IMAGE", `imagineart polling status: ${generationStatus(payload) || "pending"}`);
    }
  }

  throw new ImagineArtImageError(504, `ImagineArt polling timed out after ${timeoutMs}ms`);
}

function imagineArtFailure(
  err: unknown,
  signal
): { status: number; message: string; error: string } {
  const ownError = err instanceof ImagineArtImageError;
  if (signal?.aborted) {
    const message = "Request aborted";
    return { status: 499, message, error: ownError ? message : `Image provider error: ${message}` };
  }
  const message = sanitizeErrorMessage((err as Error)?.message || err);
  if (ownError) return { status: (err as ImagineArtImageError).status, message, error: message };
  return { status: 502, message, error: `Image provider error: ${message}` };
}

async function imageOutputs({ submit, baseUrl, token, body, log, signal }): Promise<string[]> {
  // A generation that finished inside the submit response needs no polling.
  if (generationStatus(submit.payload) === "completed") {
    return extractImagineArtUrls(submit.payload, "images");
  }
  return pollImagineArtGeneration({
    url: `${baseUrl}${IMAGINEART_STATUS_PATH.replace("{taskId}", encodeURIComponent(submit.id))}`,
    token,
    body,
    log,
    signal,
  });
}

function saveImagineArtError({ err, signal, log, provider, model, startTime, input, submitted }) {
  const { status, message, error } = imagineArtFailure(err, signal);
  if (log) log.error("IMAGE", `${provider} error ${status}: ${String(message).slice(0, 200)}`);
  const ambiguous = submitted || (err instanceof ImagineArtImageError && err.submissionAmbiguous);
  return saveImageErrorResult({
    provider,
    model,
    status,
    startTime,
    error,
    requestBody: { model, input },
    ...(ambiguous ? { submissionState: "ambiguous" as const } : {}),
  });
}

export async function handleImagineArtImageGeneration({
  model,
  provider,
  providerConfig,
  body,
  credentials,
  log,
  signal = null,
}) {
  const startTime = Date.now();
  const token = credentials?.apiKey || credentials?.accessToken;
  if (!token) {
    return { success: false, status: 401, error: "ImagineArt API key is required" };
  }

  const baseUrl = (providerConfig?.baseUrl || IMAGINEART_BASE_URL).replace(/\/+$/, "");
  const input = buildImagineArtImageInput(body);

  if (log) {
    const promptPreview = String(input.prompt).slice(0, 60);
    log.info("IMAGE", `${provider}/${model} (imagineart) | prompt: "${promptPreview}..."`);
  }

  let submitted = false;
  try {
    const submit = await submitImagineArtGeneration({
      url: `${baseUrl}${IMAGINEART_IMAGE_SUBMIT_PATH}`,
      token,
      model,
      input,
      timeoutMs: Math.min(
        getConfiguredTimeout(),
        clampPollTimeoutMs(body.timeout_ms, DEFAULT_TIMEOUT_MS)
      ),
      signal,
    });
    submitted = true;
    const outputs = await imageOutputs({ submit, baseUrl, token, body, log, signal });

    const images = await normalizeProviderImagePayload({ data: outputs }, body, log, "url", signal);
    if (signal?.aborted) throw new ImagineArtImageError(499, "Request aborted", true);
    if (images.length === 0) {
      throw new ImagineArtImageError(502, "ImagineArt returned no image output");
    }
    return saveImageSuccessResult({
      provider,
      model,
      startTime,
      requestBody: { model, input },
      responseBody: { images_count: images.length },
      images,
    });
  } catch (err) {
    return saveImagineArtError({ err, signal, log, provider, model, startTime, input, submitted });
  }
}
