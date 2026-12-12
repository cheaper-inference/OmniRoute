/**
 * MegaBrain (https://getmegabrain.com): images, video and speech behind one fal-style queue.
 *
 * The `megabrain` connection that serves text also serves media, with the same credentials:
 * the access token of a signed-in account (device code) or an `mb-v1-…` API key, so the
 * image, video and speech handlers share this client and read `apiKey || accessToken`.
 * Every job is paid from the account's MegaBrain credits; a job that fails is refunded.
 *
 *   GET  /media/models                  public catalog: each model's kind and parameters
 *   POST /queue/{model}                 the model's own input → { request_id, status }
 *   GET  /queue/requests/{id}/status    → { status: IN_QUEUE | IN_PROGRESS | COMPLETED | FAILED }
 *   GET  /queue/requests/{id}           → the output: { images: [{ url }] }, { video: { url } }…
 *
 * MegaBrain refuses a field the model does not take, so an OpenAI-style request (`size`, `n`,
 * `seconds`, `input`, `voice`, input images) is mapped onto the parameters the catalog lists
 * for that model; fields the model takes by name are passed as given.
 */

import { MEGABRAIN_MEDIA_BASE_URL } from "../../config/providers/registry/megabrain/mediaModels.ts";
import { sanitizeErrorMessage } from "../../utils/error.ts";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import { waitForRetry } from "../../utils/sleep.ts";
import { stripTrailingSlashes } from "../../utils/urlSanitize.ts";
import {
  MAX_CONSECUTIVE_POLL_RETRIES,
  computePollRetryDelayMs,
  isRetryablePollStatus,
  parseRetryAfterMs,
} from "../videoGeneration/pollRetry.ts";

type Body = Record<string, unknown>;

/** One model parameter as GET /media/models lists it. */
export interface MegabrainParam {
  name: string;
  type?: string;
  required?: boolean;
  values?: string[];
  min?: number;
  max?: number;
  fields?: MegabrainParam[];
}

export interface MegabrainMediaModel {
  id: string;
  kind: string;
  parameters: MegabrainParam[];
}

interface MegabrainCredentials {
  apiKey?: unknown;
  accessToken?: unknown;
  providerSpecificData?: { mediaBaseUrl?: unknown } | null;
}

interface MegabrainLog {
  info?: (tag: string, msg: string) => void;
  error?: (tag: string, msg: string) => void;
}

export interface MegabrainJob {
  request_id: string;
  status: string;
}

export type MegabrainResult =
  { ok: true; requestId: string; urls: string[] } | { ok: false; status: number; error: string };

export class MegabrainRequestError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export const MEGABRAIN_NO_TOKEN = "MegaBrain needs a signed-in MegaBrain account or an API key";

/** Access token or API key, whichever the connection holds. */
export function megabrainToken(credentials: unknown): string {
  const creds = (credentials ?? {}) as MegabrainCredentials;
  if (typeof creds.apiKey === "string" && creds.apiKey) return creds.apiKey;
  if (typeof creds.accessToken === "string" && creds.accessToken) return creds.accessToken;
  return "";
}

/**
 * The media API base: the connection's `mediaBaseUrl` override, else the registry's. The
 * connection's own `baseUrl` belongs to the chat endpoint and is not read here.
 */
export function megabrainMediaBaseUrl(
  credentials: unknown,
  configured = MEGABRAIN_MEDIA_BASE_URL
): string {
  const override = (credentials as MegabrainCredentials | null)?.providerSpecificData?.mediaBaseUrl;
  const base = typeof override === "string" && override.trim() ? override.trim() : configured;
  return stripTrailingSlashes(base);
}

const headersFor = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/json",
  // The same attribution the chat requests carry (registry/megabrain/index.ts).
  "X-KILOCODE-EDITORNAME": "OmniRoute",
  "X-KILOCODE-FEATURE": "omniroute",
});

async function readError(response: Response): Promise<string> {
  const text = await response.text().catch(() => "");
  try {
    const parsed = JSON.parse(text) as { error?: { message?: string } | string };
    const message = typeof parsed?.error === "string" ? parsed.error : parsed?.error?.message;
    if (message) return sanitizeErrorMessage(`MegaBrain ${response.status}: ${message}`);
  } catch {
    // Not JSON: fall through to the raw text.
  }
  return sanitizeErrorMessage(`MegaBrain ${response.status}: ${text.slice(0, 300)}`);
}

// ── Catalog ──────────────────────────────────────────────────────────────────

const CATALOG_TTL_MS = 10 * 60_000;
let catalogCache: { baseUrl: string; at: number; models: Map<string, MegabrainMediaModel> } | null =
  null;

/** Forgets the cached catalog (tests). */
export function resetMegabrainCatalog(): void {
  catalogCache = null;
}

function isCatalogModel(value: unknown): value is MegabrainMediaModel {
  const model = value as MegabrainMediaModel | null;
  return typeof model?.id === "string" && Array.isArray(model.parameters);
}

/** A model's entry in GET /media/models (public, cached for ten minutes), or null. */
export async function megabrainMediaModel(
  baseUrl: string,
  id: string,
  signal?: AbortSignal | null
): Promise<MegabrainMediaModel | null> {
  const now = Date.now();
  if (!catalogCache || catalogCache.baseUrl !== baseUrl || now - catalogCache.at > CATALOG_TTL_MS) {
    const response = await fetch(`${baseUrl}/media/models`, {
      headers: { Accept: "application/json" },
      signal: signal ?? undefined,
    });
    if (!response.ok) throw new MegabrainRequestError(502, await readError(response));
    const data = (await response.json()) as { data?: unknown };
    const list = Array.isArray(data?.data) ? data.data.filter(isCatalogModel) : [];
    catalogCache = { baseUrl, at: now, models: new Map(list.map((model) => [model.id, model])) };
  }
  return catalogCache.models.get(id) ?? null;
}

// ── Request mapping ──────────────────────────────────────────────────────────

const paramOf = (params: readonly MegabrainParam[], name: string) =>
  params.find((param) => param.name === name);

// OpenAI knobs a model may also take by name: passed only when the value is one it accepts.
const OPENAI_KNOBS = new Set(["size", "quality", "style", "voice", "speed", "response_format"]);

/** The body's fields the model takes by name. */
function passThrough(body: Body, params: readonly MegabrainParam[]): Body {
  const input: Body = {};
  for (const param of params) {
    const value = body[param.name];
    if (value === undefined || value === null) continue;
    if (OPENAI_KNOBS.has(param.name) && param.values && !param.values.includes(String(value))) {
      continue;
    }
    input[param.name] = value;
  }
  return input;
}

/** An image as MegaBrain takes it: an http(s) URL or a data URI (bare base64 becomes one). */
export function megabrainImageRef(source: string): string {
  const value = source.trim();
  if (/^(https?:\/\/|data:)/i.test(value)) return value;
  return `data:image/png;base64,${value}`;
}

/** Sets the first parameter of `names` the model takes and the request has not set. */
function setImages(
  input: Body,
  params: readonly MegabrainParam[],
  names: readonly string[],
  images: readonly string[]
): void {
  if (images.length === 0) return;
  for (const name of names) {
    const param = paramOf(params, name);
    if (!param || input[name] !== undefined) continue;
    if (param.type === "url_list") {
      input[name] = images.slice(0, param.max ?? images.length).map(megabrainImageRef);
    } else {
      input[name] = megabrainImageRef(images[0]);
    }
    return;
  }
}

function sizeRatio(size: unknown): { width: number; height: number } | null {
  const match = typeof size === "string" ? /^(\d+)\s*[x×]\s*(\d+)$/i.exec(size.trim()) : null;
  if (!match) return null;
  const width = Number(match[1]);
  const height = Number(match[2]);
  return width > 0 && height > 0 ? { width, height } : null;
}

// fal-style size presets some models take as `image_size`, with the ratio each stands for.
const SIZE_PRESETS: Record<string, number> = {
  square_hd: 1,
  square: 1,
  portrait_4_3: 3 / 4,
  portrait_16_9: 9 / 16,
  landscape_4_3: 4 / 3,
  landscape_16_9: 16 / 9,
};

function ratioOf(value: string): number | null {
  if (value in SIZE_PRESETS) return SIZE_PRESETS[value];
  const match = /^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/.exec(value);
  return match ? Number(match[1]) / Number(match[2]) : null;
}

/** Of a parameter's listed values, the ratio (or size preset) nearest to `target`. */
export function nearestRatio(values: readonly string[], target: number): string | undefined {
  let best: string | undefined;
  let bestDistance = Infinity;
  for (const value of values) {
    const ratio = ratioOf(value);
    if (ratio === null) continue;
    const distance = Math.abs(Math.log(ratio) - Math.log(target));
    if (distance < bestDistance) {
      best = value;
      bestDistance = distance;
    }
  }
  return best;
}

/** OpenAI's `size` ("1792x1024") as the model's own size, ratio or size preset. */
function applySize(input: Body, body: Body, params: readonly MegabrainParam[]): void {
  const size = sizeRatio(body.size);
  if (!size || input.size !== undefined) return;
  for (const name of ["image_size", "aspect_ratio", "ratio"]) {
    const param = paramOf(params, name);
    if (!param || input[name] !== undefined) continue;
    if (param.type === "image_size") {
      input[name] = size;
      return;
    }
    const pick = param.values ? nearestRatio(param.values, size.width / size.height) : undefined;
    if (pick) {
      input[name] = pick;
      return;
    }
  }
}

/** OpenAI's `n` as the model's image count, within its bounds; a model without one makes one. */
function applyCount(input: Body, body: Body, params: readonly MegabrainParam[]): void {
  if (typeof body.n !== "number" || !Number.isFinite(body.n)) return;
  for (const name of ["num_images", "max_images"]) {
    const param = paramOf(params, name);
    if (!param || input[name] !== undefined) continue;
    const count = Math.min(Math.max(Math.round(body.n), param.min ?? 1), param.max ?? body.n);
    input[name] = param.type === "string" ? String(count) : count;
    return;
  }
}

/** Whole seconds from `duration`, `duration_s` or OpenAI's `seconds` ("8", 8 or "8s"). */
export function megabrainSeconds(body: Body): number | undefined {
  for (const value of [body.duration, body.duration_s, body.seconds]) {
    const numeric =
      typeof value === "number"
        ? value
        : typeof value === "string"
          ? Number(value.trim().replace(/s$/i, ""))
          : NaN;
    if (Number.isFinite(numeric) && numeric > 0) return numeric;
  }
  return undefined;
}

/** The requested length as the model's `duration`: its nearest listed value, or within bounds. */
function applyDuration(input: Body, body: Body, params: readonly MegabrainParam[]): void {
  const param = paramOf(params, "duration");
  const seconds = megabrainSeconds(body);
  if (!param || seconds === undefined) return;
  let value = seconds;
  if (param.values?.length) {
    const listed = param.values.map(Number).filter(Number.isFinite);
    value = listed.reduce((a, b) => (Math.abs(b - seconds) < Math.abs(a - seconds) ? b : a));
  } else {
    value = Math.min(Math.max(seconds, param.min ?? seconds), param.max ?? seconds);
  }
  if (param.type === "integer") value = Math.round(value);
  input.duration = param.type === "string" ? String(value) : value;
}

/** The prompt, under whichever name the model takes it. */
function applyPrompt(input: Body, body: Body, params: readonly MegabrainParam[]): void {
  const text = [body.prompt, body.input].find((v) => typeof v === "string" && v.trim());
  if (typeof text !== "string") return;
  for (const name of ["prompt", "text"]) {
    if (paramOf(params, name) && input[name] === undefined) {
      input[name] = text;
      return;
    }
  }
}

// OpenAI's stock voices name no voice of MegaBrain's models: the model's default is used.
const OPENAI_VOICES = new Set([
  "alloy",
  "ash",
  "ballad",
  "coral",
  "echo",
  "fable",
  "nova",
  "onyx",
  "sage",
  "shimmer",
  "verse",
]);

/** `voice` where the model takes one; a one-speaker script for dialogue-only TTS models. */
function applySpeech(input: Body, body: Body, params: readonly MegabrainParam[]): void {
  const voice =
    typeof body.voice === "string" && !OPENAI_VOICES.has(body.voice.toLowerCase())
      ? body.voice
      : undefined;
  if (voice === undefined) delete input.voice;
  const text = typeof body.input === "string" ? body.input.trim() : "";
  const speakers = paramOf(params, "speakers");
  if (!text || !speakers || !paramOf(params, "dialogue_turns") || input.dialogue_turns) return;
  const voiceField = speakers.fields?.find((field) => field.name === "voice_name");
  const speaker: Body = { speaker_id: "Speaker 1" };
  if (voice && (!voiceField?.values || voiceField.values.includes(voice)))
    speaker.voice_name = voice;
  input.speakers = [speaker];
  input.dialogue_turns = [{ speaker_id: "Speaker 1", text }];
}

/** Every image field as MegaBrain takes it (see megabrainImageRef). */
function normalizeImageRefs(input: Body, params: readonly MegabrainParam[]): void {
  for (const param of params) {
    const value = input[param.name];
    if (param.type === "url" && typeof value === "string") {
      input[param.name] = megabrainImageRef(value);
    } else if (param.type === "url_list" && Array.isArray(value)) {
      input[param.name] = value.map((item) =>
        typeof item === "string" ? megabrainImageRef(item) : item
      );
    }
  }
}

export interface MegabrainImages {
  /** Input images of an image model, or a video's start frame. */
  start?: readonly string[];
  end?: readonly string[];
  references?: readonly string[];
}

/** The request's fields and OpenAI-style knobs as the model's own input. */
export function megabrainInput(
  model: MegabrainMediaModel,
  body: Body,
  images: MegabrainImages
): Body {
  const params = model.parameters;
  const input = passThrough(body, params);
  applyPrompt(input, body, params);
  applySize(input, body, params);
  applyCount(input, body, params);
  applyDuration(input, body, params);
  if (model.kind === "audio") applySpeech(input, body, params);
  const startParams = model.kind === "video" ? START_FRAME_PARAMS : INPUT_IMAGE_PARAMS;
  setImages(input, params, startParams, images.start ?? []);
  setImages(input, params, END_FRAME_PARAMS, images.end ?? []);
  setImages(input, params, REFERENCE_IMAGE_PARAMS, images.references ?? []);
  normalizeImageRefs(input, params);
  return input;
}

/** Where an image model takes its input images, in order of preference. */
const INPUT_IMAGE_PARAMS = [
  "image_urls",
  "input_urls",
  "image_url",
  "input_image",
  "image",
  "image_input",
  "reference_image_urls",
  "reference_image",
  "files_url",
];
/** Where a video model takes its start frame: a frame field first, else its image input. */
const START_FRAME_PARAMS = [
  "first_frame_url",
  "start_image_url",
  "first_frame_image_url",
  "image_url",
  "input_image",
  "image",
  "image_urls",
  "input_urls",
  "reference_image",
];
const END_FRAME_PARAMS = [
  "last_frame_url",
  "end_image_url",
  "tail_image_url",
  "last_frame_image_url",
];
const REFERENCE_IMAGE_PARAMS = [
  "reference_image_urls",
  "image_urls",
  "input_urls",
  "reference_image",
];

// ── Jobs ─────────────────────────────────────────────────────────────────────

/** Every http(s) URL in a job's output, in order (images[], video, audio…). */
export function megabrainOutputUrls(output: unknown): string[] {
  const urls: string[] = [];
  const walk = (value: unknown) => {
    if (typeof value === "string") {
      if (/^https?:\/\//i.test(value)) urls.push(value);
    } else if (Array.isArray(value)) {
      value.forEach(walk);
    } else if (value && typeof value === "object") {
      Object.values(value).forEach(walk);
    }
  };
  walk(output);
  return [...new Set(urls)];
}

async function getJson(url: string, token: string, signal: AbortSignal) {
  return fetch(url, { headers: headersFor(token), signal });
}

/** The caller's signal joined with the job's deadline, so a stalled request ends at the timeout. */
function untilDeadline(deadline: number, signal?: AbortSignal | null): AbortSignal {
  const timeout = AbortSignal.timeout(Math.max(1, deadline - Date.now()));
  return signal ? AbortSignal.any([signal, timeout]) : timeout;
}

// 429/503 per pollRetry, plus the gateway errors a read can hit while the job keeps running.
const TRANSIENT_READ_STATUSES = new Set([500, 502, 504]);
const isTransientRead = (status: number) =>
  isRetryablePollStatus(status) || TRANSIENT_READ_STATUSES.has(status);

interface PollContext {
  baseUrl: string;
  token: string;
  deadline: number;
  timeoutMs: number;
  pollIntervalMs: number;
  log?: MegabrainLog | null;
  signal?: AbortSignal | null;
}

function timedOut(id: string, timeoutMs: number): MegabrainResult {
  const seconds = Math.round(timeoutMs / 1000);
  return {
    ok: false,
    status: 504,
    error: `MegaBrain job ${id} did not finish within ${seconds} s`,
  };
}

/**
 * GET under the deadline, backing off on transient failures (an accepted job is never dropped
 * over one bad read: submitting again would pay again). Null once the deadline leaves no room.
 */
async function readPatiently(url: string, ctx: PollContext): Promise<Response | null> {
  for (let retries = 0; ;) {
    const response = await getJson(url, ctx.token, untilDeadline(ctx.deadline, ctx.signal));
    if (response.ok || !isTransientRead(response.status)) return response;
    if (retries >= MAX_CONSECUTIVE_POLL_RETRIES) return response;
    retries += 1;
    const retryAfter = parseRetryAfterMs(response.headers.get("retry-after"));
    const delay = computePollRetryDelayMs(ctx.pollIntervalMs, retries, retryAfter);
    await response.body?.cancel().catch(() => undefined);
    if (Date.now() + delay > ctx.deadline) return null;
    await waitForRetry(delay, ctx.signal);
  }
}

/** The finished job's output URLs, or its failure. */
async function collectResult(id: string, ctx: PollContext): Promise<MegabrainResult> {
  const url = `${ctx.baseUrl}/queue/requests/${encodeURIComponent(id)}`;
  const response = await readPatiently(url, ctx);
  if (!response) return timedOut(id, ctx.timeoutMs);
  if (!response.ok) {
    // 422: the job failed (MegaBrain refunds it); its message says why.
    return {
      ok: false,
      status: response.status === 422 ? 502 : response.status,
      error: await readError(response),
    };
  }
  const urls = megabrainOutputUrls(await response.json());
  if (urls.length === 0) {
    return { ok: false, status: 502, error: `MegaBrain job ${id} finished without files` };
  }
  return { ok: true, requestId: id, urls };
}

async function pollMegabrainJob(job: MegabrainJob, ctx: PollContext): Promise<MegabrainResult> {
  const id = job.request_id;
  const statusUrl = `${ctx.baseUrl}/queue/requests/${encodeURIComponent(id)}/status`;
  let status = job.status;
  while (status !== "COMPLETED" && status !== "FAILED") {
    if (Date.now() + ctx.pollIntervalMs > ctx.deadline) return timedOut(id, ctx.timeoutMs);
    await waitForRetry(ctx.pollIntervalMs, ctx.signal);
    const response = await readPatiently(statusUrl, ctx);
    if (!response) return timedOut(id, ctx.timeoutMs);
    if (!response.ok)
      return { ok: false, status: response.status, error: await readError(response) };
    status = String(((await response.json()) as { status?: unknown })?.status ?? "");
    ctx.log?.info?.("MEGABRAIN", `job ${id} ${status}`);
  }
  return collectResult(id, ctx);
}

/** Paid media is opt-in (#20700): off by default, no request reaches MegaBrain's queue. */
export const MEGABRAIN_MEDIA_FLAG = "MEGABRAIN_MEDIA_ENABLED";
export const MEGABRAIN_MEDIA_DISABLED =
  "MegaBrain media generation is disabled. Set MEGABRAIN_MEDIA_ENABLED to true to use it; each job is paid from the account's MegaBrain credits.";

/**
 * Looks the model up in the catalog, maps the request onto its parameters, queues the job and
 * waits for its files. The catalog decides the mapping, so a model MegaBrain added after this
 * build still works when addressed as megabrain/<id>.
 */
export async function runMegabrainJob({
  model,
  body,
  images = {},
  credentials,
  timeoutMs,
  pollIntervalMs,
  log,
  signal,
}: {
  model: string;
  body: Body;
  images?: MegabrainImages;
  credentials: unknown;
  timeoutMs: number;
  pollIntervalMs: number;
  log?: MegabrainLog | null;
  signal?: AbortSignal | null;
}): Promise<MegabrainResult & { input?: Body }> {
  // The image, video and speech dispatchers all reach MegaBrain through here.
  if (!isRegisteredFeatureFlagEnabled(MEGABRAIN_MEDIA_FLAG)) {
    return { ok: false, status: 403, error: MEGABRAIN_MEDIA_DISABLED };
  }
  const deadline = Date.now() + timeoutMs;
  const token = megabrainToken(credentials);
  if (!token) return { ok: false, status: 401, error: MEGABRAIN_NO_TOKEN };
  const baseUrl = megabrainMediaBaseUrl(credentials);
  const entry = await megabrainMediaModel(baseUrl, model, signal);
  if (!entry) {
    return {
      ok: false,
      status: 404,
      error: `MegaBrain has no media model ${model} (GET ${baseUrl}/media/models lists them)`,
    };
  }
  const input = megabrainInput(entry, body, images);
  const response = await fetch(`${baseUrl}/queue/${model}`, {
    method: "POST",
    headers: { ...headersFor(token), "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal: untilDeadline(deadline, signal),
  });
  if (!response.ok)
    return { ok: false, status: response.status, error: await readError(response), input };
  const job = (await response.json()) as MegabrainJob;
  if (typeof job?.request_id !== "string") {
    return { ok: false, status: 502, error: "MegaBrain answered without a request id", input };
  }
  log?.info?.("MEGABRAIN", `job ${job.request_id} ${job.status} (${model})`);
  const result = await pollMegabrainJob(job, {
    baseUrl,
    token,
    deadline,
    timeoutMs,
    pollIntervalMs,
    log,
    signal,
  });
  return { ...result, input };
}

/**
 * Turns a thrown error into the handlers' failure shape: 499 when the caller cancelled, 504 when
 * a request outlived the job's timeout, else the request's own status or 502.
 */
export function megabrainFailure(
  err: unknown,
  signal?: AbortSignal | null
): { status: number; error: string } {
  if (signal?.aborted) return { status: 499, error: "Request aborted" };
  if (err instanceof Error && err.name === "TimeoutError") {
    return { status: 504, error: "MegaBrain request timed out" };
  }
  if (err instanceof MegabrainRequestError) {
    return { status: err.status, error: sanitizeErrorMessage(err.message) };
  }
  const message = err instanceof Error ? err.message : String(err);
  return { status: 502, error: `MegaBrain request failed: ${sanitizeErrorMessage(message)}` };
}
