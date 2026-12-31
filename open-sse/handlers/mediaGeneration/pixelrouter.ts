// https://pixelrouter.ai/docs — images and videos use the same quote and receipt API.
import { mapImageSize } from "../../translator/image/sizeMapper.ts";
import { MAX_POLL_TIMEOUT_MS, MAX_VIDEO_POLL_TIMEOUT_MS } from "../../utils/pollOptions.ts";
import { clampPollIntervalMs } from "../../utils/pollBounds.ts";
import { readResponseTextWithinCap } from "../../utils/responseBodyCap.ts";
import { sleep } from "../../utils/sleep.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";
import { PROXY_FETCH_NO_REPLAY } from "../../utils/proxyFetchTransportSupport.ts";
import {
  computePollRetryDelayMs,
  MAX_CONSECUTIVE_POLL_RETRIES,
  parseRetryAfterMs,
} from "../videoGeneration/pollRetry.ts";

const origin = "https://pixelrouter.ai";
// Answers that turn a submission down, so no job exists and another target may run.
// 408, 409 and 5xx are left out: the job may have started before the answer was lost.
const REFUSED_STATUSES = new Set([400, 401, 402, 403, 404, 405, 413, 415, 422, 429]);
type Payload = Record<string, unknown>;
type Kind = "image" | "video";
type RequestOptions = {
  type: Kind;
  model: string;
  credentials?: { apiKey?: string };
  body: Payload;
  signal?: AbortSignal | null;
};

class RouterError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly retryAfter = 0,
    readonly notBilled = false
  ) {
    super(message);
  }
}

function price(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function hasReference(value: unknown) {
  if (!value || typeof value !== "object") return false;
  const input = value as Payload;
  return [
    "image",
    "images",
    "image_url",
    "imageUrl",
    "image_urls",
    "imageUrls",
    "prompt_image",
    "promptImage",
    "input_reference",
    "first_frame",
    "last_frame",
    "reference_images",
    "reference_videos",
    "reference_audio",
    "video",
    "mask",
    "mask_url",
  ].some((key) => {
    const field = input[key];
    return Array.isArray(field) ? field.length > 0 : field != null;
  });
}

function spendingLimit(body: Payload, image: boolean) {
  const configured = Number(
    image
      ? (process.env.PIXELROUTER_IMAGE_MAX_USD ?? 0.25)
      : (process.env.PIXELROUTER_VIDEO_MAX_USD ?? 2)
  );
  const limit = body.max_cost ?? configured;
  if (!price(configured) || !configured || !price(limit) || !limit) {
    throw new RouterError(400, "Pixel Router requires a positive USD spending limit");
  }
  return Math.min(configured, limit);
}

function hasUnsupportedOptions(value: unknown) {
  if (!value || typeof value !== "object") return false;
  return ["operation", "output_count", "pose_image", "auto_fallback", "webhook_url"].some((name) =>
    Object.hasOwn(value, name)
  );
}

function textPrompt(body: Payload) {
  if (hasUnsupportedOptions(body) || hasUnsupportedOptions(body.provider_options))
    throw new RouterError(400, "Unsupported Pixel Router generation option");
  if (
    typeof body.prompt !== "string" ||
    !body.prompt.trim() ||
    (body.n !== undefined && body.n !== 1)
  ) {
    throw new RouterError(400, "Pixel Router requires a prompt and one output per request");
  }
  if (
    hasReference(body) ||
    hasReference(body.provider_options) ||
    (Array.isArray(body.messages) &&
      body.messages.some(
        (message) =>
          Array.isArray(message?.content) &&
          message.content.some((part: { type?: string }) =>
            ["image_url", "input_image", "image"].includes(part?.type)
          )
      ))
  ) {
    throw new RouterError(400, "Pixel Router supports text prompts only in this adapter");
  }
  return body.prompt;
}

function setAspectRatio(body: Payload, input: Payload) {
  if (body.aspect_ratio) input.aspect_ratio = body.aspect_ratio;
  else if (typeof body.size === "string" && body.size !== "auto") {
    const ratio = mapImageSize(body.size);
    if (
      ratio === "1:1" &&
      !["1:1", "256x256", "512x512", "1024x1024", "2048x2048"].includes(body.size)
    ) {
      throw new RouterError(400, "Use a supported image size or set aspect_ratio");
    }
    input.aspect_ratio = ratio;
  }
}

function buildInput({ model, body, type }: RequestOptions, sandbox: boolean) {
  const image = type === "image";
  const input: Payload = {
    type,
    model: model === "auto-" + type ? "auto" : model,
    prompt: textPrompt(body),
    max_cost: spendingLimit(body, image),
  };
  setAspectRatio(body, input);
  const duration = body.duration ?? body.seconds;
  if (sandbox && (duration !== undefined || body.resolution !== undefined)) {
    throw new RouterError(400, "Sandbox uses saved samples. Omit duration and resolution.");
  }
  if (!image && duration !== undefined) {
    const seconds = typeof duration === "string" ? Number(duration) : duration;
    if (!Number.isInteger(seconds)) throw new RouterError(400, "Use a whole number of seconds");
    input.duration = seconds;
  }
  if (typeof body.resolution === "string") input.resolution = body.resolution.toLowerCase();
  return input;
}

// Upstream errors may contain prompts or signed URLs. Expose only fixed diagnostics.
function apiError(response: Response, code?: unknown) {
  const status = response.status;
  if (code === "max_cost_exceeded")
    return new RouterError(422, "Pixel Router spending limit exceeded");
  if (status === 402) return new RouterError(402, "Check Pixel Router balance and key limits");
  return new RouterError(
    status >= 400 ? status : 502,
    "Pixel Router request failed",
    parseRetryAfterMs(response.headers.get("retry-after"))
  );
}

function client(
  token: string,
  sandbox: boolean,
  signal: AbortSignal,
  onSubmission: (maybeBilled: boolean) => void
) {
  return async (path: string, input?: Payload, idempotencyKey?: string): Promise<Payload> => {
    signal.throwIfAborted();
    const requestSignal = AbortSignal.any([signal, AbortSignal.timeout(60_000)]);
    // A lost response can still represent a billable job. Quotes and polls never start work.
    const submitting = path === "generations" && input !== undefined;
    if (submitting) onSubmission(true);
    const response = await fetch(origin + "/v1/" + path, {
      method: input ? "POST" : "GET",
      headers: {
        Authorization: "Bearer " + token,
        ...(input && { "Content-Type": "application/json" }),
        ...(idempotencyKey && { "Idempotency-Key": idempotencyKey }),
      },
      redirect: "error",
      signal: requestSignal,
      body: input && JSON.stringify(input),
      ...(submitting && { [PROXY_FETCH_NO_REPLAY]: true }),
    });
    if (submitting && REFUSED_STATUSES.has(response.status)) onSubmission(false);
    const text = await readResponseTextWithinCap(response, 256 * 1024, requestSignal);
    let data: Payload;
    try {
      data = JSON.parse(text);
    } catch {
      throw apiError(response);
    }
    if (!response.ok) throw apiError(response, data?.code);
    if (data?.sandbox !== sandbox)
      throw new RouterError(502, "Unexpected Pixel Router account mode");
    return data;
  };
}

function checkPrice(data: Payload, input: Payload) {
  if (
    data.type !== input.type ||
    typeof data.model !== "string" ||
    !/^[\w.-]+\/[\w.-]+$/.test(data.model) ||
    (input.model !== "auto" && input.model !== data.model) ||
    !price(data.cost_usd) ||
    !price(input.max_cost) ||
    data.cost_usd > input.max_cost
  ) {
    throw new RouterError(502, "Invalid or over-budget Pixel Router response");
  }
  return data.cost_usd;
}

async function submit(api: ReturnType<typeof client>, input: Payload) {
  const auto = input.model === "auto";
  const quote = await api("quotes", input);
  let amount = checkPrice(quote, input);
  // Pin both the selected model and price. Even a free account requires a positive cap.
  input.max_cost = amount || Math.min(Number(input.max_cost), 0.000001);
  if (auto) {
    input.model = quote.model;
    amount = checkPrice(await api("quotes", input), input);
    input.max_cost = amount || Math.min(Number(input.max_cost), 0.000001);
  }
  const funds = await api("balance");
  if (
    funds.frozen !== false ||
    !price(funds.available_usd) ||
    funds.available_usd < amount ||
    (funds.key_remaining_usd != null &&
      (!price(funds.key_remaining_usd) || funds.key_remaining_usd < amount))
  ) {
    throw new RouterError(402, "Check Pixel Router balance and key limits");
  }
  return api("generations", input, crypto.randomUUID());
}

function outputUrl(value: unknown, sandbox: boolean) {
  const url =
    typeof value === "string" && value ? URL.parse(value, sandbox ? origin : undefined) : null;
  if (
    !url ||
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.port ||
    (sandbox && (url.origin !== origin || !url.pathname.startsWith("/media/")))
  ) {
    throw new RouterError(502, "Invalid Pixel Router output URL");
  }
  return url.href;
}

function receiptId(job: Payload, sandbox: boolean) {
  const id = job.id;
  if (
    typeof id !== "string" ||
    !/^(gen|live)_[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id) ||
    id.startsWith("gen_") !== sandbox
  ) {
    throw new RouterError(502, "Invalid Pixel Router receipt. Check activity before retrying.");
  }
  return id;
}

function readReceipt(job: Payload, id: string, input: Payload, sandbox: boolean) {
  if (job.id !== id) throw new RouterError(502, "Unexpected Pixel Router receipt");
  if (job.status === "completed") {
    const amount = checkPrice(job, input);
    return { url: outputUrl(job.output, sandbox), costUsd: sandbox ? 0 : amount };
  }
  if (job.status === "failed") {
    // The receipt says when the charge was kept, so only then the job still counts as billed.
    throw new RouterError(502, "Pixel Router generation failed", 0, job.refunded !== false);
  }
  if (job.status !== "pending" && job.status !== "unknown") {
    throw new RouterError(502, "Pixel Router generation failed");
  }
  return null;
}

function pollDelay(error: unknown, interval: number, retries: number) {
  const status = error instanceof RouterError ? error.status : 503;
  if ((status !== 429 && status !== 408 && status < 500) || retries >= MAX_CONSECUTIVE_POLL_RETRIES)
    throw error;
  return computePollRetryDelayMs(
    interval,
    retries + 1,
    error instanceof RouterError ? error.retryAfter : 0
  );
}

async function waitForReceipt(
  api: ReturnType<typeof client>,
  input: Payload,
  sandbox: boolean,
  signal: AbortSignal,
  interval: number
) {
  let job = await submit(api, input);
  const id = receiptId(job, sandbox);
  let retries = 0;
  let delay = interval;
  for (;;) {
    const result = readReceipt(job, id, input, sandbox);
    if (result) return result;
    await sleep(delay, signal);
    signal.throwIfAborted();
    try {
      job = await api("generations/" + id);
      retries = 0;
      delay = interval;
    } catch (error) {
      // Only retry reads. Never submit a second generation after a lost response.
      delay = pollDelay(error, interval, retries++);
    }
  }
}

function pollWindow({ type, body }: RequestOptions) {
  const max = type === "video" ? MAX_VIDEO_POLL_TIMEOUT_MS : MAX_POLL_TIMEOUT_MS;
  const value = body.timeout_ms ?? body.poll_timeout_ms;
  const ms = typeof value === "string" ? Number(value) : value;
  return typeof ms === "number" && Number.isFinite(ms) && ms >= 1
    ? Math.min(Math.floor(ms), max)
    : max;
}

function routerFailure(error: unknown, deadline: AbortSignal, signal?: AbortSignal | null) {
  if (signal?.aborted) return new RouterError(499, "Request aborted");
  if (deadline.aborted) {
    return new RouterError(504, "Pixel Router timed out. Check activity before retrying.");
  }
  return error instanceof RouterError
    ? error
    : new RouterError(502, "Pixel Router request interrupted. Check activity before retrying.");
}

export async function generatePixelRouter(options: RequestOptions) {
  const { body, credentials, signal } = options;
  const deadline = AbortSignal.timeout(pollWindow(options));
  const combined = signal ? AbortSignal.any([signal, deadline]) : deadline;
  let maybeBilled = false;
  try {
    const key = credentials?.apiKey?.trim() ?? "";
    const sandbox = /^pr_test_[a-f0-9]{48}$/.test(key);
    if (!sandbox && !/^pr_live_[a-f0-9]{64}$/.test(key)) {
      throw new RouterError(401, "Pixel Router API key required");
    }
    const api = client(key, sandbox, combined, (value) => {
      maybeBilled = value;
    });
    const receipt = await waitForReceipt(
      api,
      buildInput(options, sandbox),
      sandbox,
      combined,
      clampPollIntervalMs(body.poll_interval_ms, 5000)
    );
    return { success: true, ...receipt, deliverySignal: combined } as const;
  } catch (error) {
    // The service confirmed the failure and did not report a kept charge.
    const notBilled = error instanceof RouterError && error.notBilled;
    const failure = routerFailure(error, deadline, signal);
    return {
      success: false,
      status: failure.status,
      error: sanitizeErrorMessage(failure.message),
      retryable: false,
      ...(maybeBilled && !notBilled ? { stopFallback: true as const } : {}),
    } as const;
  }
}
