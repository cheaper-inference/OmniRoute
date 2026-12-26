import {
  PROXY_FETCH_NO_REPLAY,
  RequiredProxyNoProxyConflictError,
} from "../../utils/proxyFetchTransportSupport.ts";
import { normalizeImageOutput } from "./outputFormat.ts";
import { HTTP_STATUS } from "../../config/constants.ts";
import { parseUpstreamError, sanitizeErrorMessage } from "../../utils/error.ts";
import { isDigitalOceanPausedKey } from "../../utils/digitaloceanError.ts";
import { isJsonObject } from "../../utils/kieTask.ts";
import { buildImageEndpointSuccess, type ImageEndpointResult } from "./result.ts";

type ImageFetchLog = {
  info?: (scope: string, message: string) => void;
  error?: (scope: string, message: string) => void;
  warn?: (scope: string, message: string) => void;
} | null;

type ImageFetchFailure = Extract<ImageEndpointResult, { success: false }>;

export type ImageFetchOptions = {
  /** Deadline for the whole exchange — response headers AND body read. Always set by the caller. */
  timeoutMs: number;
  /** Committed paid requests must not replay after an ambiguous transport failure. */
  noReplay?: boolean;
  /**
   * Container the caller asked for explicitly via `output_format`. Only then is the response
   * labelled with the detected `mime_type`/`output_format`; otherwise it passes through as-is.
   */
  requestedOutputFormat?: string;
  /**
   * Caller cancellation. Only passed with IMAGE_GENERATION_LONG_JOBS on (#16260): an abort
   * then ends the request with 499 instead of waiting for the upstream job.
   */
  signal?: AbortSignal | null;
};

function cancelledImageResult(provider: string, log: ImageFetchLog): ImageFetchFailure {
  log?.info?.("IMAGE", `${provider} image request cancelled by caller`);
  return { success: false, status: 499, error: "Image generation request cancelled" };
}

function isAbortError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    (error as { name?: unknown }).name === "AbortError"
  );
}

function hasUsableImage(items: unknown[]): boolean {
  return items.some(
    (item) =>
      isJsonObject(item) &&
      ((typeof item.b64_json === "string" && item.b64_json.length > 0) ||
        (typeof item.url === "string" && item.url.length > 0))
  );
}

async function readImageResponse(
  response: Response,
  provider: string,
  log: ImageFetchLog,
  requestedOutputFormat?: string
): Promise<ImageEndpointResult> {
  if (!response.ok) {
    if (provider === "digitalocean") {
      const { message } = await parseUpstreamError(response, provider);
      return {
        success: false,
        status: response.status,
        error: sanitizeErrorMessage(message),
        upstreamHeaders: response.headers,
        retryable: isDigitalOceanPausedKey(provider, response.status, message),
      };
    }
    const errorText = await response.text();
    log?.error?.("IMAGE", `${provider} error ${response.status}: ${errorText.slice(0, 200)}`);
    return { success: false, status: response.status, error: errorText };
  }

  const data = await response.json();
  // Normalize response to OpenAI format
  const items = Array.isArray(data?.data) ? data.data : [];
  // Some providers return HTTP 2xx with an empty or malformed image payload. Treating that as
  // success makes image-combo strategies stop on the first leg and hand an image-less 200 to
  // the client, so an empty 2xx surfaces as a retryable 502 and combos fall back.
  if (!hasUsableImage(items)) {
    log?.warn?.(
      "IMAGE",
      `${provider} returned 200 without a usable image payload; treating as retryable 502`
    );
    return {
      success: false,
      status: HTTP_STATUS.BAD_GATEWAY,
      error: sanitizeErrorMessage(
        "Image provider returned a success status without an image payload"
      ),
    };
  }
  if (typeof requestedOutputFormat !== "string") return buildImageEndpointSuccess(data, items);
  const normalized = normalizeImageOutput(data, items, requestedOutputFormat, log?.warn?.bind(log));
  return buildImageEndpointSuccess(data, normalized.items, normalized.outputFormat);
}

/** Map a failed image fetch (network error, header/body deadline) to a 502/504 result. */
function imageFetchFailure(
  error: unknown,
  ctx: { url: string; provider: string; log: ImageFetchLog; timedOut: boolean; timeoutMs: number }
): ImageEndpointResult {
  const message = ctx.timedOut
    ? `Request to ${ctx.url} timed out after ${ctx.timeoutMs}ms`
    : error instanceof Error
      ? error.message
      : String(error);
  ctx.log?.error?.("IMAGE", `${ctx.provider} fetch error: ${message}`);
  return {
    success: false,
    status:
      ctx.timedOut || isAbortError(error) ? HTTP_STATUS.GATEWAY_TIMEOUT : HTTP_STATUS.BAD_GATEWAY,
    error: `Image provider error: ${sanitizeErrorMessage(message || error)}`,
  };
}

/**
 * Fetch a single OpenAI-compatible image endpoint and normalize the response.
 *
 * The deadline stays armed until the response BODY has been read: a `fetchWithTimeout` timer
 * is cleared once headers arrive, so an upstream that sends headers and then stalls the body
 * used to hang the request forever. A deadline hit (headers or body) answers 504, like the
 * header timeout always did.
 */
export async function fetchImageEndpoint(
  url: string,
  headers: Record<string, string>,
  body: BodyInit,
  provider: string,
  log: ImageFetchLog,
  options: ImageFetchOptions
): Promise<ImageEndpointResult> {
  const { signal, timeoutMs } = options;
  if (signal?.aborted) return cancelledImageResult(provider, log);

  const controller = timeoutMs > 0 ? new AbortController() : null;
  let timedOut = false;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const abortFromCaller = () => controller?.abort(signal?.reason);

  if (controller) {
    signal?.addEventListener("abort", abortFromCaller, { once: true });
    timeoutId = globalThis.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);
  }
  const fetchSignal = controller?.signal ?? signal ?? undefined;
  let receivedHeaders = false;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body,
      ...(options.noReplay ? { [PROXY_FETCH_NO_REPLAY]: true } : {}),
      ...(fetchSignal ? { signal: fetchSignal } : {}),
    });
    receivedHeaders = true;
    const result = await readImageResponse(response, provider, log, options.requestedOutputFormat);
    return signal?.aborted ? cancelledImageResult(provider, log) : result;
  } catch (error: unknown) {
    if (signal?.aborted) return cancelledImageResult(provider, log);
    // Only the native Agnes edit opts into this no-replay path. A typed initial-route
    // refusal proves no upload/submission started; response-body errors never do.
    if (
      provider === "agnes" &&
      options.noReplay &&
      !receivedHeaders &&
      !timedOut &&
      error instanceof RequiredProxyNoProxyConflictError
    ) {
      return {
        success: false,
        status: HTTP_STATUS.SERVICE_UNAVAILABLE,
        error: error.message,
        submissionState: "not-submitted",
      };
    }
    return imageFetchFailure(error, { url, provider, log, timedOut, timeoutMs });
  } finally {
    if (timeoutId !== undefined) globalThis.clearTimeout(timeoutId);
    signal?.removeEventListener("abort", abortFromCaller);
  }
}
