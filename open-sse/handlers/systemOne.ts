/**
 * System One decisions proxy (#13987).
 *
 * POST /v1/systemone forwards one typed-decision request — a `state` plus a
 * map of `questions` (`noul` / `choice` / `score`) — to the backend selected by
 * the decisions route. Native and custom System One runtimes share a wire
 * shape, so the proxy is a model-rewriting passthrough: answers, calibrated
 * probabilities and usage (input/output tokens, cost) flow through untouched.
 * Decisions models are NOT chat models —
 * decisions-tagged models are excluded from chat pickers by the shared
 * classification (classifyModelSupportedEndpoints).
 *
 * Follows the same credential, rate-limit and call-log contract as
 * handleJinaFoundationProxy (POST /v1/classify).
 */

import { applyOpenRouterRouting } from "../services/openRouterRouting.ts";
import { CORS_HEADERS } from "../utils/cors.ts";
import { errorResponse, sanitizeErrorMessage } from "../utils/error.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "../utils/proxyFetchTransportSupport.ts";
import { attachOmniRouteMetaHeaders } from "@/domain/omnirouteResponseMeta";
import { OMNIROUTE_RESPONSE_HEADERS } from "@/shared/constants/headers";
import { generateRequestId } from "@/shared/utils/requestId";
import { saveCallLog } from "@/lib/usageDb";
import type { SystemOneTarget } from "../config/systemOneRegistry.ts";
import {
  buildCloudflareDecisionRequest,
  cloudflareErrorMessage,
  unwrapCloudflareDecision,
} from "./systemOneCloudflare.ts";
import { buildOllamaSystemOneBody, validateOllamaSystemOneBody } from "./systemOneOllama.ts";
import { aisenseLimitError } from "./systemOneAisense.ts";
import {
  buildGeminiDecisionRequest,
  extractGeminiBlockReason,
  GEMINI_DECISIONS_TIMEOUT_MS,
  normalizeGeminiDecisionResponse,
} from "./systemOneGemini.ts";
import { assertDispatchUrlAllowed, dispatchGuarded } from "../executors/dispatchPin.ts";

export interface SystemOneCredentials {
  apiKey?: string | null;
  accessToken?: string | null;
  connectionId?: string | null;
  /**
   * `cloudflare-ai` connections keep the Workers AI account id here; `ollama-local` and
   * `laya` connections keep their base URL (resolved by the route).
   */
  providerSpecificData?: { accountId?: unknown; baseUrl?: unknown } | null;
}

export interface SystemOneProxyOptions {
  /** Public path the client called ("/v1/systemone"). */
  path: string;
  target: SystemOneTarget;
  body: {
    state?: unknown;
    questions?: unknown;
  } & Record<string, unknown>;
  credentials: SystemOneCredentials | null;
  /** Client-requested model id (for logs when upstream reports none). */
  requestedModel?: string | null;
  signal?: AbortSignal;
  fetchImpl?: typeof fetch;
  /** Optional upstream request timeout ceiling in ms (used by Gemini Decisions and tests). */
  timeoutMs?: number;
  recordUsage?: (usage: {
    provider: string;
    model: string;
    connectionId?: string | null;
    startTime: number;
    tokens: { input_tokens?: number; output_tokens?: number; cost_usd?: number };
  }) => Promise<void>;
}

interface SystemOneUpstreamResponse {
  model?: string;
  answers?: unknown;
  usage?: {
    input_tokens?: number;
    output_tokens?: number;
    cost?: number;
  };
  error?: { message?: string } | string;
  message?: string;
  /** Laya names the limit that a request passed here. */
  detail?: unknown;
}

function usesOpenRouterRouting(target: SystemOneTarget): boolean {
  return target.backend === "openrouter" || target.backend === "openrouter-eu";
}

function parseUpstreamBody(text: string): SystemOneUpstreamResponse | null {
  try {
    return text ? (JSON.parse(text) as SystemOneUpstreamResponse) : null;
  } catch {
    return { error: text.slice(0, 500) };
  }
}

function upstreamErrorMessage(parsed: SystemOneUpstreamResponse | null): string | undefined {
  const { message, error, detail } = parsed ?? {};
  const reason = message || (typeof error === "string" ? error : error?.message);
  return reason || (typeof detail === "string" ? detail : undefined);
}

function buildSuccessResponse(
  parsed: SystemOneUpstreamResponse | null,
  meta: { provider: string; model: string; cost: unknown; startTime: number; omitUsdCost?: boolean }
): Response {
  const headers = new Headers({ ...CORS_HEADERS, "Content-Type": "application/json" });
  attachOmniRouteMetaHeaders(headers, {
    provider: meta.provider,
    model: meta.model,
    costUsd: typeof meta.cost === "number" ? meta.cost : 0,
    latencyMs: Date.now() - meta.startTime,
    requestId: generateRequestId(),
  });
  // Native EVREN usage is denominated in CR, not USD. Unknown is not zero.
  if (meta.omitUsdCost) headers.delete(OMNIROUTE_RESPONSE_HEADERS.responseCost);
  return new Response(JSON.stringify(parsed), { status: 200, headers });
}

type Backend = SystemOneTarget["backend"];

const KEYLESS_BACKENDS: ReadonlySet<Backend> = new Set(["ollama-local", "aisenseapi", "laya"]);

/** Time limits for the whole answer. A local server may load the model on the first request. */
const TIMEOUT_MS: Partial<Record<Backend, number>> = {
  gemini: GEMINI_DECISIONS_TIMEOUT_MS,
  "eu-jev": GEMINI_DECISIONS_TIMEOUT_MS,
  aisenseapi: GEMINI_DECISIONS_TIMEOUT_MS,
  laya: 120_000,
};

const SECRET_REDACTION_BACKENDS: ReadonlySet<Backend> = new Set([
  "cloudflare",
  "custom",
  "gemini",
  "openrouter-eu",
  "eu-jev",
  "aisenseapi",
  "laya",
  "evren",
]);

/** Shortest run of a secret's characters that is treated as that secret. */
const SECRET_FRAGMENT_LEN = 8;

function shouldRedactConnectionSecrets(target: SystemOneTarget): boolean {
  return SECRET_REDACTION_BACKENDS.has(target.backend);
}

/**
 * Strip this connection's own secrets (token, Cloudflare account id) from text
 * that leaves the handler. Upstream errors and transport exceptions may echo
 * them, and the shared sanitizer does not know unlabelled values. Any run of
 * SECRET_FRAGMENT_LEN or more consecutive characters of a secret is removed,
 * so a secret cut by truncation or with a few characters escaped or encoded
 * (`\u004f…`, `%4f…`) is still caught.
 */
function redactConnectionSecrets(text: string, credentials: SystemOneCredentials | null): string {
  const accountId = credentials?.providerSpecificData?.accountId;
  const configured = [credentials?.apiKey, credentials?.accessToken, accountId].filter(
    (value): value is string => typeof value === "string" && value.length > 0
  );
  // A complete configured value is always removed, whatever its length.
  text = configured.reduce((out, secret) => out.split(secret).join("[redacted]"), text);
  const secrets = configured.filter((value) => value.length >= SECRET_FRAGMENT_LEN);
  if (secrets.length === 0 || text.length < SECRET_FRAGMENT_LEN) return text;
  const fragments = new Set<string>();
  for (const secret of secrets) {
    for (let i = 0; i + SECRET_FRAGMENT_LEN <= secret.length; i++) {
      fragments.add(secret.slice(i, i + SECRET_FRAGMENT_LEN));
    }
  }
  const covered = new Uint8Array(text.length);
  for (let i = 0; i + SECRET_FRAGMENT_LEN <= text.length; i++) {
    if (fragments.has(text.slice(i, i + SECRET_FRAGMENT_LEN))) {
      covered.fill(1, i, i + SECRET_FRAGMENT_LEN);
    }
  }
  let out = "";
  for (let i = 0; i < text.length; i++) {
    if (!covered[i]) out += text[i];
    else if (i === 0 || !covered[i - 1]) out += "[redacted]";
  }
  return out;
}

/**
 * Outward error text: run the shared sanitizer first (it decodes security
 * escapes such as `\u004f`), then remove this connection's own secrets, so a
 * later sanitizer pass cannot turn an escaped secret back into plain text.
 */
function safeErrorText(text: string, options: SystemOneProxyOptions): string {
  if (!shouldRedactConnectionSecrets(options.target)) return text;
  // Before and after: the sanitizer both truncates and decodes escapes.
  const pre = redactConnectionSecrets(text, options.credentials);
  return redactConnectionSecrets(sanitizeErrorMessage(pre), options.credentials);
}

const SAFE_MODEL_ID = /^[A-Za-z0-9][A-Za-z0-9._:/-]{0,127}$/;

/**
 * Cloudflare results are rebuilt from the documented fields only
 * (`model`, `answers`, numeric `usage` token counts and cost), dropping anything else the
 * envelope carries. The answered model falls back to the registry model when
 * it is not a plain id or contains a connection secret.
 */
function projectCloudflareResult(
  native: Record<string, unknown>,
  target: SystemOneTarget,
  credentials: SystemOneCredentials | null
): SystemOneUpstreamResponse {
  const model =
    typeof native.model === "string" &&
    SAFE_MODEL_ID.test(native.model) &&
    redactConnectionSecrets(native.model, credentials) === native.model
      ? native.model
      : target.upstreamModel;
  const rawUsage = (native.usage ?? {}) as Record<string, unknown>;
  const usage: NonNullable<SystemOneUpstreamResponse["usage"]> = {};
  for (const field of ["input_tokens", "output_tokens", "cost"] as const) {
    if (typeof rawUsage[field] === "number") usage[field] = rawUsage[field];
  }
  const answers = redactStrings(native.answers ?? {}, credentials);
  return { model, answers, usage };
}

/** Redact secrets inside every string of a JSON value (answers), keeping its shape. */
function redactStrings(value: unknown, credentials: SystemOneCredentials | null): unknown {
  if (typeof value === "string") return redactConnectionSecrets(value, credentials);
  if (Array.isArray(value)) return value.map((item) => redactStrings(item, credentials));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [
        redactConnectionSecrets(k, credentials),
        redactStrings(v, credentials),
      ])
    );
  }
  return value;
}

interface DecisionRequest {
  url: string;
  body: Record<string, unknown>;
}

interface DecisionRequestError {
  status: number;
  message: string;
}

/**
 * Local Ollama (#14667): its own body limits; the route has already resolved the
 * connection's base URL into `target.upstreamUrl`.
 */
function buildOllamaDecisionRequest(
  options: SystemOneProxyOptions
): DecisionRequest | DecisionRequestError {
  const validation = validateOllamaSystemOneBody(options.body);
  if (validation.ok === false) return { status: validation.status, message: validation.message };
  if (!options.target.upstreamUrl) {
    return { status: 400, message: "The ollama-local connection has no usable base URL" };
  }
  return {
    url: options.target.upstreamUrl,
    body: buildOllamaSystemOneBody(options.target.upstreamModel, options.body),
  };
}

function acceptsEvrenEmbeddedImages(model: string, images: unknown): boolean {
  return (
    model === "clef" &&
    Array.isArray(images) &&
    images.length <= 4 &&
    images.every(
      (image) =>
        typeof image === "string" &&
        /^data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/]+={0,2}$/.test(image)
    )
  );
}

function numberInRange(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && value >= min && value <= max;
}

function applyEvrenLayaOptions(
  request: Record<string, unknown>,
  body: SystemOneProxyOptions["body"]
): void {
  if (typeof body.lang === "string" && body.lang.length <= 16) request.lang = body.lang;
  if (numberInRange(body.min_confidence, 0, 1)) request.min_confidence = body.min_confidence;
  if (numberInRange(body.max_len, 1, 8192) && Number.isInteger(body.max_len))
    request.max_len = body.max_len;
}

/** Only fields documented by EVREN are forwarded; Clef does not accept remote image URLs. */
function buildEvrenDecisionRequest({
  target,
  body,
}: SystemOneProxyOptions): DecisionRequest | DecisionRequestError {
  const request: Record<string, unknown> = {
    model: target.upstreamModel,
    state: body.state,
    questions: body.questions,
  };
  if (body.images !== undefined) {
    if (!acceptsEvrenEmbeddedImages(target.upstreamModel, body.images)) {
      return { status: 400, message: "EVREN Clef accepts up to four embedded images" };
    }
    request.images = body.images;
  }
  if (target.upstreamModel === "laya") applyEvrenLayaOptions(request, body);
  return { url: target.upstreamUrl, body: request };
}

/** Upstream URL + body for the target backend, or why the request cannot be sent. */
function buildDecisionRequest(
  options: SystemOneProxyOptions
): DecisionRequest | DecisionRequestError {
  const { target, body } = options;
  if (target.backend === "cloudflare") {
    const request = buildCloudflareDecisionRequest(
      target.upstreamModel,
      options.credentials?.providerSpecificData?.accountId,
      body
    );
    return (
      request ?? {
        status: 400,
        message: `Provider ${target.provider} needs a valid Account ID (32 lowercase hex characters) in its connection settings`,
      }
    );
  }
  if (target.backend === "ollama-local") return buildOllamaDecisionRequest(options);
  if (target.backend === "gemini") return buildGeminiDecisionRequest(target.upstreamModel, body);
  if (target.backend === "evren") return buildEvrenDecisionRequest(options);
  // A connection-configured URL (a custom node, the alibaba DashScope host, a laya server)
  // passes the dispatch URL guard before anything is sent.
  const configuredUrl = isConfiguredUrlBackend(target);
  const url = configuredUrl ? resolveConfiguredDecisionUrl(target) : target.upstreamUrl;
  if (!url && configuredUrl) {
    return { status: 400, message: "Invalid or blocked System One base URL" };
  }
  const request = { model: target.upstreamModel, state: body.state, questions: body.questions };
  const limitError = target.backend === "aisenseapi" ? aisenseLimitError(request) : null;
  return limitError ? { status: 400, message: limitError } : { url, body: request };
}

function isConfiguredUrlBackend({ backend }: SystemOneTarget): boolean {
  return backend === "custom" || backend === "alibaba" || backend === "laya";
}

function resolveConfiguredDecisionUrl(target: SystemOneTarget): string {
  try {
    assertDispatchUrlAllowed(target.provider, target.upstreamUrl);
    const url = new URL(target.upstreamUrl);
    url.search = "";
    url.hash = "";
    const path = url.pathname.replace(/\/+$/, "");
    url.pathname = path.endsWith("/systemone") ? path : `${path.replace(/\/v1$/, "")}/v1/systemone`;
    return url.toString();
  } catch {
    return "";
  }
}

/** Fixed hosts that take the key in a header of their own. */
const KEY_HEADERS: Partial<Record<Backend, string>> = {
  gemini: "x-goog-api-key",
  aisenseapi: "X-AISENSE-Key",
};

function buildKeyHeader(backend: Backend, token?: string | null): Record<string, string> {
  if (!token) return {};
  const name = KEY_HEADERS[backend];
  return name ? { [name]: token } : { Authorization: `Bearer ${token}` };
}

function postDecision(
  options: SystemOneProxyOptions,
  request: DecisionRequest,
  token: string | null | undefined,
  signal?: AbortSignal
): Promise<Response> {
  const init: FetchWithDispatcherOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      // Some backends need no key; send one only when the connection has it.
      ...buildKeyHeader(options.target.backend, token),
    },
    body: JSON.stringify(request.body),
    ...(signal ? { signal } : {}),
    // Billed by the token: a request that may have arrived is not sent again.
    ...(options.target.backend === "eu-jev" ? { [PROXY_FETCH_NO_REPLAY]: true } : {}),
  };
  const { target, fetchImpl } = options;
  if (["gemini", "eu-jev", "aisenseapi"].includes(target.backend)) {
    // Fixed hosts: redirects are never expected and must not forward the key.
    init.redirect = "error";
    return (fetchImpl ?? fetch)(request.url, init);
  }
  if (!isConfiguredUrlBackend(target) && target.backend !== "openrouter-eu") {
    return (fetchImpl ?? fetch)(request.url, init);
  }

  // Never forward the decision body or key outside the configured or regional endpoint.
  init.redirect = "error";
  if (target.backend === "openrouter-eu" && options.signal) {
    init.signal = signal ? AbortSignal.any([signal, options.signal]) : options.signal;
  }
  if (fetchImpl) return fetchImpl(request.url, init);
  return dispatchGuarded(target.provider, request.url, init, {
    providerSpecificData: { baseUrl: target.upstreamUrl },
  });
}

function decisionRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isValidRegionalAnswer(question: unknown, value: unknown): boolean {
  const expected = decisionRecord(question)?.type;
  const answer = decisionRecord(value);
  if (!answer || answer.type !== expected) return false;
  switch (answer.type) {
    case "choice":
      return typeof answer.choice === "string" && answer.choice.length > 0;
    case "noul":
      return isFiniteNumber(answer.noul) && answer.noul >= 0 && answer.noul <= 1;
    case "score":
      return isFiniteNumber(answer.score);
    default:
      return false;
  }
}

function hasUsableRegionalAnswers(questions: unknown, parsed: SystemOneUpstreamResponse | null) {
  const requested = Object.entries(decisionRecord(questions) ?? {});
  const answers = decisionRecord(parsed?.answers);
  if (!answers || parsed?.error || requested.length === 0) return false;
  return requested.every(
    ([name, question]) =>
      Object.hasOwn(answers, name) && isValidRegionalAnswer(question, answers[name])
  );
}

/**
 * Cloudflare wraps the native body in `{ success, result }`, and Google Gemini
 * Decisions returns `{ answers, usage | usageMetadata }` without `model`.
 * Normalize both so every backend returns `{ model, answers, usage }`; a 200
 * without usable answers is reported as a 502.
 */
function normalizeGeminiBackendBody(
  target: SystemOneTarget,
  status: number,
  parsed: SystemOneUpstreamResponse | null,
  credentials: SystemOneCredentials | null,
  expectedQuestionKeys?: readonly string[]
): { status: number; parsed: SystemOneUpstreamResponse | null } {
  if (status < 200 || status >= 300) return { status, parsed };
  const blockReason = extractGeminiBlockReason(parsed);
  if (blockReason) {
    return {
      status: 422,
      parsed: { message: `Gemini Decisions blocked the request (${blockReason})` },
    };
  }
  const normalized = normalizeGeminiDecisionResponse(
    parsed,
    target.upstreamModel,
    expectedQuestionKeys
  );
  if (normalized) {
    return {
      status,
      parsed: {
        ...normalized,
        answers: redactStrings(normalized.answers, credentials),
      },
    };
  }
  return { status: 502, parsed: { message: "Gemini Decisions returned no usable answers" } };
}

/** For these passthrough backends, a successful HTTP response must also contain typed answers. */
function normalizeTypedDecisionBody(
  backend: "openrouter-eu" | "evren",
  status: number,
  parsed: SystemOneUpstreamResponse | null,
  questions: unknown
): { status: number; parsed: SystemOneUpstreamResponse | null } {
  if (status >= 200 && status < 300 && !hasUsableRegionalAnswers(questions, parsed)) {
    const label = backend === "evren" ? "EVREN" : "Regional provider";
    return { status: 502, parsed: { message: `${label} returned no valid decision result` } };
  }
  return { status, parsed };
}

function normalizeBackendBody(
  target: SystemOneTarget,
  status: number,
  parsed: SystemOneUpstreamResponse | null,
  options: SystemOneProxyOptions,
  expectedQuestionKeys?: readonly string[]
): { status: number; parsed: SystemOneUpstreamResponse | null } {
  if (target.backend === "gemini") {
    return normalizeGeminiBackendBody(
      target,
      status,
      parsed,
      options.credentials,
      expectedQuestionKeys
    );
  }
  if (target.backend === "openrouter-eu" || target.backend === "evren") {
    return normalizeTypedDecisionBody(target.backend, status, parsed, options.body.questions);
  }
  if (target.backend !== "cloudflare") return { status, parsed };
  const message = cloudflareErrorMessage(parsed);
  if (status < 200 || status >= 300) return { status, parsed: message ? { message } : parsed };
  const native = unwrapCloudflareDecision(parsed);
  if (native)
    return { status, parsed: projectCloudflareResult(native, target, options.credentials) };
  return { status: 502, parsed: { message: message || "Cloudflare returned no decision result" } };
}

function logDecisionCall(
  options: SystemOneProxyOptions,
  outcome: {
    status: number;
    ok: boolean;
    model: string;
    usage: SystemOneUpstreamResponse["usage"];
    error: string;
    startTime: number;
  }
): void {
  saveCallLog({
    method: "POST",
    path: options.path,
    status: outcome.status,
    model: outcome.model,
    provider: options.target.provider,
    duration: Date.now() - outcome.startTime,
    tokens: {
      prompt_tokens: outcome.usage?.input_tokens ?? 0,
      completion_tokens: outcome.usage?.output_tokens ?? 0,
    },
    connectionId: options.credentials?.connectionId || null,
    ...(outcome.ok ? {} : { error: outcome.error }),
  }).catch(() => {});
}

function resolveAnsweredModel(
  parsed: SystemOneUpstreamResponse | null,
  options: SystemOneProxyOptions
): string {
  const upstreamModel = typeof parsed?.model === "string" ? parsed.model : "";
  return upstreamModel || options.requestedModel || options.target.provider;
}

interface DecisionOutcome {
  status: number;
  ok: boolean;
  parsed: SystemOneUpstreamResponse | null;
  /** Upstream text, with connection secrets removed from errors for protected backends. */
  text: string;
  usage: SystemOneUpstreamResponse["usage"];
  answeredModel: string;
  upstreamError: string | undefined;
}

/** Read, normalize and sanitize an upstream decisions response. */
async function readDecisionResponse(
  options: SystemOneProxyOptions,
  res: Response,
  expectedQuestionKeys?: readonly string[]
): Promise<DecisionOutcome> {
  const raw = await res.text();
  const redact = shouldRedactConnectionSecrets(options.target);
  // Redact before parseUpstreamBody truncates a non-JSON error body: a secret
  // cut off at the cap would no longer match exactly. Only the connection's
  // own secrets here; the shared sanitizer runs on the extracted message, so
  // the JSON envelope stays parseable.
  const text = res.ok || !redact ? raw : redactConnectionSecrets(raw, options.credentials);
  const normalized = normalizeBackendBody(
    options.target,
    res.status,
    parseUpstreamBody(text),
    options,
    expectedQuestionKeys
  );
  const { parsed } = normalized;
  const ok = normalized.status >= 200 && normalized.status < 300;
  // A failed call with secret redaction enabled never reports an upstream-supplied model name.
  const answeredModel =
    ok || !redact
      ? resolveAnsweredModel(parsed, options)
      : options.requestedModel || options.target.provider;
  const rawError = upstreamErrorMessage(parsed);
  return {
    status: normalized.status,
    ok,
    parsed,
    text,
    usage: ok ? parsed?.usage : undefined,
    answeredModel,
    upstreamError: rawError ? safeErrorText(rawError, options) : undefined,
  };
}

async function recordDecisionUsage(
  options: SystemOneProxyOptions,
  model: string,
  usage: SystemOneUpstreamResponse["usage"],
  startTime: number
): Promise<void> {
  await options.recordUsage?.({
    provider: options.target.provider,
    model,
    connectionId: options.credentials?.connectionId,
    startTime,
    tokens: {
      input_tokens: usage?.input_tokens,
      output_tokens: usage?.output_tokens,
      // EVREN bills in CR credits; never account for CR as USD.
      cost_usd: options.target.backend === "evren" ? undefined : usage?.cost,
    },
  });
}

function resolveSystemOneToken(options: SystemOneProxyOptions): string | null {
  // Gemini Decisions uses stored API-key connections (`x-goog-api-key`) only.
  if (options.target.backend === "gemini") {
    const key = options.credentials?.apiKey;
    return typeof key === "string" && key.trim() ? key.trim() : null;
  }
  return options.credentials?.apiKey || options.credentials?.accessToken || null;
}

function resolveSystemOneTimeoutSignal(options: SystemOneProxyOptions): AbortSignal | undefined {
  if (
    typeof options.timeoutMs === "number" &&
    Number.isFinite(options.timeoutMs) &&
    options.timeoutMs > 0
  ) {
    return AbortSignal.timeout(options.timeoutMs);
  }
  const timeoutMs = TIMEOUT_MS[options.target.backend];
  return timeoutMs ? AbortSignal.timeout(timeoutMs) : undefined;
}

function handleSystemOneTransportError(
  err: unknown,
  options: SystemOneProxyOptions,
  signal: AbortSignal | undefined,
  startTime: number
): Response {
  if (signal?.aborted) {
    const timeoutMsg = "System One request timed out";
    logDecisionCall(options, {
      status: 504,
      ok: false,
      model: options.requestedModel || options.target.upstreamModel,
      usage: undefined,
      error: timeoutMsg,
      startTime,
    });
    return errorResponse(504, timeoutMsg);
  }
  const raw = err instanceof Error ? err.message : String(err);
  const message = safeErrorText(raw, options);
  return errorResponse(500, `System One request failed: ${message}`);
}

export async function handleSystemOneProxy(options: SystemOneProxyOptions): Promise<Response> {
  const startTime = Date.now();
  const provider = options.target.provider;
  const token = resolveSystemOneToken(options);

  if (!token && !KEYLESS_BACKENDS.has(options.target.backend)) {
    return errorResponse(401, `No active credentials for provider: ${provider}`);
  }

  const request = buildDecisionRequest(options);
  if (!("url" in request)) return errorResponse(request.status, request.message);

  const signal = resolveSystemOneTimeoutSignal(options);
  const expectedQuestionKeys =
    options.target.backend === "gemini" &&
    request.body.questions &&
    typeof request.body.questions === "object"
      ? Object.keys(request.body.questions as Record<string, unknown>)
      : undefined;

  try {
    if (usesOpenRouterRouting(options.target)) {
      const routing = await applyOpenRouterRouting(
        { ...request.body, provider: options.body.provider },
        "completion"
      );
      if ("error" in routing) return errorResponse(routing.status, routing.error);
      request.body = routing.body;
    }
    const res = await postDecision(options, request, token, signal);
    const { status, ok, parsed, text, usage, answeredModel, upstreamError } =
      await readDecisionResponse(options, res, expectedQuestionKeys);

    logDecisionCall(options, {
      status,
      ok,
      model: answeredModel,
      usage,
      error: upstreamError || safeErrorText(text, options).slice(0, 500),
      startTime,
    });

    if (!ok) {
      return errorResponse(status, upstreamError || `Provider returned HTTP ${status}`);
    }

    await recordDecisionUsage(options, answeredModel, usage, startTime);
    return buildSuccessResponse(parsed, {
      provider,
      model: answeredModel,
      cost: options.target.backend === "evren" ? undefined : usage?.cost,
      omitUsdCost: options.target.backend === "evren",
      startTime,
    });
  } catch (err) {
    return handleSystemOneTransportError(err, options, signal, startTime);
  }
}
