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
    if (!signal?.aborted && deadlineSignal.aborted) {
      throw new ImagineArtImageError(
        504,
        `ImagineArt request timed out after ${timeoutMs}ms`,
        true
      );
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

  if (!response.ok) {
    const ambiguous = response.status === 408 || response.status === 409 || response.status >= 500;
    throw new ImagineArtImageError(
      response.status,
      upstreamErrorText(payload, `ImagineArt request failed (${response.status})`),
      ambiguous
    );
  }
  const failure = readImagineArtFailure(payload);
  if (failure) {
    // An error envelope is a definite refusal unless its own code says the
    // submit may have been accepted (408/409/5xx); a code outside 400-599
    // (e.g. 1000) still maps to a 502 status but keeps account rotation.
    const code = failure.code;
    const ambiguous =
      code !== undefined
        ? code === 408 || code === 409 || (code >= 500 && code <= 599)
        : failure.status === 408 || failure.status === 409 || failure.status >= 500;
    throw new ImagineArtImageError(failure.status, failure.message, ambiguous);
  }

  const id = (payload as { data?: { id?: unknown } } | null)?.data?.id;
  if (typeof id !== "string" || !id) {
    throw new ImagineArtImageError(502, "ImagineArt did not return a generation id", true);
  }
  return { id, payload };
}

function generationStatus(payload: unknown): string {
  const status = (payload as { data?: { status?: unknown } } | null)?.data?.status;
  return typeof status === "string" ? status.toLowerCase() : "";
}

async function pollImagineArtGeneration({ url, token, body, log, signal }): Promise<string[]> {
  const timeoutMs = clampPollTimeoutMs(body.timeout_ms, DEFAULT_TIMEOUT_MS);
  const pollIntervalMs = clampPollIntervalMs(body.poll_interval_ms, DEFAULT_POLL_INTERVAL_MS);
  const deadline = Date.now() + timeoutMs;
  let transientFailures = 0;
  let delayMs = pollIntervalMs;

  while (Date.now() < deadline) {
    await sleep(Math.min(delayMs, Math.max(0, deadline - Date.now())), signal);
    if (signal?.aborted) throw new ImagineArtImageError(499, "Request aborted");
    const remainingMs = deadline - Date.now();
    if (remainingMs <= 0) break;

    const deadlineSignal = AbortSignal.timeout(remainingMs);
    let payload: unknown;
    let retryAfterMs = 0;
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
        signal: signal ? AbortSignal.any([signal, deadlineSignal]) : deadlineSignal,
      });
      payload = await readJson(response);
      if (!response.ok) {
        const error = new ImagineArtImageError(
          response.status,
          upstreamErrorText(payload, `ImagineArt status request failed (${response.status})`)
        );
        if (!isRetryableImagineArtPollStatus(response.status)) throw error;
        retryAfterMs = parseRetryAfterMs(response.headers.get("retry-after"));
        if (transientFailures >= MAX_CONSECUTIVE_POLL_RETRIES) throw error;
        transientFailures += 1;
        // ImagineArt may ask for a wait past the shared 30s cap; honor it
        // here only, bounded by the time left before the poll deadline.
        delayMs = Math.max(
          computePollRetryDelayMs(pollIntervalMs, transientFailures, retryAfterMs),
          Math.min(retryAfterMs, Math.max(0, deadline - Date.now()))
        );
        continue;
      }
    } catch (err) {
      if (err instanceof ImagineArtImageError) throw err;
      if (signal?.aborted) throw new ImagineArtImageError(499, "Request aborted");
      if (deadlineSignal.aborted) break;
      const message = sanitizeErrorMessage((err as Error)?.message || err);
      const error = new ImagineArtImageError(502, `ImagineArt status request failed: ${message}`);
      if (transientFailures >= MAX_CONSECUTIVE_POLL_RETRIES) throw error;
      transientFailures += 1;
      delayMs = computePollRetryDelayMs(pollIntervalMs, transientFailures, 0);
      continue;
    }

    const failure = readImagineArtFailure(payload);
    if (failure) {
      const error = new ImagineArtImageError(failure.status, failure.message);
      if (!failure.transient || transientFailures >= MAX_CONSECUTIVE_POLL_RETRIES) throw error;
      transientFailures += 1;
      delayMs = computePollRetryDelayMs(pollIntervalMs, transientFailures, 0);
      continue;
    }
    transientFailures = 0;
    delayMs = pollIntervalMs;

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
    // A generation that finished inside the submit response needs no polling.
    const outputs =
      generationStatus(submit.payload) === "completed"
        ? extractImagineArtUrls(submit.payload, "images")
        : await pollImagineArtGeneration({
            url: `${baseUrl}${IMAGINEART_STATUS_PATH.replace(
              "{taskId}",
              encodeURIComponent(submit.id)
            )}`,
            token,
            body,
            log,
            signal,
          });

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
}
