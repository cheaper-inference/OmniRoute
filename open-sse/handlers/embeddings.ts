import { applyOpenRouterRouting } from "../services/openRouterRouting.ts";
/**
 * Embedding Handler
 *
 * Handles POST /v1/embeddings requests and normalizes provider responses to the
 * OpenAI embedding shape.
 */

import {
  getEmbeddingProvider,
  getEmbeddingModelDefaultParams,
  getEmbeddingModelModalities,
  parseEmbeddingModel,
  type EmbeddingModality,
  type EmbeddingProvider,
} from "../config/embeddingRegistry.ts";
import { saveCallLog } from "@/lib/usageDb";
import { createRequestLogger } from "../utils/requestLogger.ts";
import { isDetailedLoggingEnabled } from "@/lib/db/detailedLogs";
import { getCallLogPipelineCaptureStreamChunks } from "@/lib/logEnv";
import { extractErrorMessage, toJsonErrorPayload } from "@/shared/utils/upstreamError";
import { stripStaleEncodingHeaders } from "../utils/upstreamResponseHeaders.ts";
import { parseUpstreamError, sanitizeErrorMessage } from "../utils/error.ts";
import { stripTrailingSlashes } from "../utils/urlSanitize.ts";
import { FETCH_TIMEOUT_MS } from "../config/constants.ts";
import { fetchRemoteImage } from "../utils/remoteMediaFetch.ts";
import {
  hasStructuredEmbeddingInput,
  normalizeClovaEmbeddingV2Response,
  prepareJinaMixedEmbeddingInput,
  prepareLlamaCppEmbeddingInput,
  prepareStructuredEmbeddingRequest,
} from "./embeddingStructuredInput.ts";
import { MAX_EMBEDDING_INLINE_ITEM_BYTES } from "@/shared/validation/schemas/apiV1";
import { markAccountUnavailable } from "../../src/sse/services/auth.ts";
import {
  collectJinaNativeModalities,
  isJinaNativeEmbeddingInput,
} from "@/shared/validation/jinaNativeEmbeddingInput";
import {
  collectGeminiNativeModalities,
  isGeminiEmbedding2Family,
  isGeminiNativeEmbeddingInput,
} from "@/shared/validation/geminiNativeEmbeddingInput";
import {
  bedrockEmbeddingFamily,
  bedrockPartialFailureMessage,
  type BedrockEmbeddingFamily,
  bedrockFamilyIsSingleItem,
  buildBedrockEmbeddingBody,
  extractBedrockEmbeddings,
  extractBedrockPromptTokens,
  resolveBedrockEmbeddingUrl,
  type BedrockEmbeddingItem,
} from "./bedrockEmbeddings.ts";
import { resolveBedrockRegion } from "../config/bedrock.ts";
import {
  VERTEX_EMBEDDING_MAX_RESPONSE_BYTES,
  buildVertexEmbeddingPlan,
  mapVertexEmbeddingResponse,
  resolveVertexEmbeddingUrl,
  type VertexEmbeddingPlan,
} from "./vertexEmbeddings.ts";
import {
  getAccessToken,
  looksLikeServiceAccountJson,
  parseSAFromApiKey,
} from "../executors/vertexAuth.ts";
import { readResponseTextWithinCap } from "../utils/responseBodyCap.ts";
import { getGitHubCopilotChatHeaders } from "../config/providerHeaderProfiles.ts";
import { assertDispatchUrlAllowed, dispatchGuarded } from "../executors/dispatchPin.ts";
import { prepareCloudflareWorkersAiEmbeddings } from "./cloudflareWorkersAiEmbeddings.ts";
import { preparePineconeEmbeddings } from "./pineconeEmbeddings.ts";

type ServiceAccount = Parameters<typeof getAccessToken>[0];

interface ClientRawRequest {
  endpoint: string;
  body: Record<string, unknown>;
  headers: Record<string, string>;
}

import { recordEmbeddingConsumption } from "./embeddingUsage";

interface EmbeddingCredentials {
  apiKey?: string | null;
  accessToken?: string | null;
  copilotToken?: string | null;
  accountId?: string;
  providerSpecificData?: Record<string, unknown> | null;
}

interface EmbeddingLog {
  info: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
  debug?: (...args: unknown[]) => void;
}

interface HandleEmbeddingParams {
  body: Record<string, unknown>;
  credentials: EmbeddingCredentials | null;
  log?: EmbeddingLog;
  resolvedProvider?: EmbeddingProvider | null;
  resolvedModel?: string | null;
  clientRawRequest?: ClientRawRequest | null;
  apiKeyId?: string | null;
  apiKeyName?: string | null;
  connectionId?: string | null;
  /**
   * Provider id stored on the selected connection. For a custom node this is the node id
   * (`openai-compatible-embeddings-…`), while `provider` is the model prefix. Error
   * classification needs the node id; falls back to `provider` when absent.
   */
  connectionProvider?: string | null;
  requestedModel?: string | null;
  comboName?: string | null;
  /** Internal observer: preserve absent usage before the public zero-count fallback. */
  onUsage?: (usage: Record<string, unknown> | null) => void;
  /** Optional caller abort signal (e.g., background Qdrant sync cancellation). */
  signal?: AbortSignal;
}

interface EmbeddingFailure {
  success: false;
  status: number;
  error: string;
  headers?: Headers;
  data?: never;
}

interface EmbeddingSuccess {
  success: true;
  data: Record<string, unknown>;
  headers: Headers;
  status?: never;
  error?: never;
}

type EmbeddingResult = EmbeddingSuccess | EmbeddingFailure;

interface ResolvedEmbedding {
  provider: string | null;
  model: string | null;
  providerConfig: EmbeddingProvider | null;
}

type RequestLogger = Awaited<ReturnType<typeof createRequestLogger>>;
type ProviderResponseNormalizer =
  ((data: Record<string, unknown>) => Record<string, unknown>) | null;

interface EmbeddingRuntime extends HandleEmbeddingParams {
  provider: string;
  model: string | null;
  providerConfig: EmbeddingProvider;
  startTime: number;
  detailedLoggingEnabled: boolean;
  reqLogger: RequestLogger;
  logRequestBody: Record<string, unknown>;
}

interface BedrockEmbeddingPlan {
  family: BedrockEmbeddingFamily;
  /** Requested model id, echoed back in the merged OpenAI-shaped response. */
  model: string;
  /** Number of client input items — the merged response must carry exactly this many vectors. */
  itemCount: number;
  /** One InvokeModel body per upstream call (Titan: one per item; Cohere: one for the batch). */
  bodies: Record<string, unknown>[];
}

interface PreparedEmbeddingRequest {
  upstreamBody: Record<string, unknown>;
  upstreamUrl: string;
  headers: Record<string, string>;
  normalizeProviderResponse: ProviderResponseNormalizer;
  redirect?: "error";
  /** Set only for `nativeInvokeProtocol: "bedrock-invoke"`; built in the prepare stage so client errors are 400s. */
  bedrock?: BedrockEmbeddingPlan;
  /** Set only for `nativeInvokeProtocol: "vertex-predict"`. */
  vertex?: VertexEmbeddingPlan;
  /** Vertex service account; its token is minted in the dispatch stage. */
  vertexServiceAccount?: ServiceAccount;
}

interface ParsedEmbeddingResponse {
  data?: unknown[] | unknown;
  usage?: { prompt_tokens?: number; total_tokens?: number };
}

class EmbeddingPayloadError extends Error {}

async function readEmbeddingResponse(response: Response): Promise<Record<string, unknown>> {
  const data = (await response.json()) as Record<string, unknown>;
  const nested = data?.response as { error?: unknown } | null | undefined;
  const payloadError = data?.error || nested?.error;
  const errors = Array.isArray(data?.errors) ? data.errors : [];
  if (!payloadError && errors.length === 0) return data;

  const error: unknown = payloadError || errors[0];
  const message = typeof error === "string" ? error.trim() : extractErrorMessage(error);
  throw new EmbeddingPayloadError(message || "Upstream returned an embedding error payload");
}

const KNOWN_EMBEDDING_FIELDS = new Set(["model", "input", "dimensions", "encoding_format"]);

/** Unwrap one redundant row around an otherwise flat vector. */
function flattenSingleRowEmbedding(item: unknown): void {
  if (!item || typeof item !== "object" || !("embedding" in item)) return;
  const record = item as { embedding: unknown };
  const embedding = record.embedding;
  if (
    Array.isArray(embedding) &&
    embedding.length === 1 &&
    Array.isArray(embedding[0]) &&
    typeof embedding[0][0] === "number"
  ) {
    record.embedding = embedding[0];
  }
}

/**
 * Restore an `index` the upstream left out. Google's OpenAI-compatible endpoint omits the
 * field when it is 0 (proto3 default), and OpenAI SDK consumers sort the batch by it.
 */
function fillMissingEmbeddingIndex(item: unknown, position: number): void {
  if (!item || typeof item !== "object" || !("embedding" in item)) return;
  const record = item as { index?: unknown };
  if (typeof record.index !== "number" || !Number.isFinite(record.index)) {
    record.index = position;
  }
}

/**
 * Many upstreams ignore `encoding_format` and answer with number arrays. The OpenAI Node SDK
 * (v4+) asks for base64 and decodes the string, so a float array would be misread. Pack it as
 * little-endian float32; a vector the upstream already encoded (a string) passes through.
 */
function packEmbeddingAsBase64(item: unknown): void {
  if (!item || typeof item !== "object" || !("embedding" in item)) return;
  const record = item as { embedding: unknown };
  const vector = record.embedding;
  if (!Array.isArray(vector) || !vector.every((value) => typeof value === "number")) return;
  const bytes = Buffer.alloc(vector.length * 4);
  vector.forEach((value, i) => bytes.writeFloatLE(value, i * 4));
  record.embedding = bytes.toString("base64");
}

function failure(status: number, error: string, headers?: Headers): EmbeddingFailure {
  return { success: false, status, error, ...(headers ? { headers } : {}) };
}

function resolveEmbedding(params: HandleEmbeddingParams): ResolvedEmbedding {
  if (params.resolvedProvider) {
    return {
      provider: params.resolvedProvider.id,
      model: params.resolvedModel ?? null,
      providerConfig: params.resolvedProvider,
    };
  }
  const parsed = parseEmbeddingModel(params.body.model as string);
  return {
    provider: parsed.provider,
    model: parsed.model,
    providerConfig: parsed.provider ? getEmbeddingProvider(parsed.provider) : null,
  };
}

async function createEmbeddingRuntime(
  params: HandleEmbeddingParams,
  resolved: ResolvedEmbedding
): Promise<EmbeddingRuntime | EmbeddingFailure> {
  const detailedLoggingEnabled = await isDetailedLoggingEnabled();
  const reqLogger = await createRequestLogger(
    resolved.provider || "openai",
    "openai",
    params.body.model as string,
    {
      enabled: detailedLoggingEnabled,
      captureStreamChunks: getCallLogPipelineCaptureStreamChunks(),
      connectionId: params.connectionId || undefined,
      model: resolved.model || (params.body.model as string),
      provider: resolved.provider || undefined,
    }
  );

  if (params.clientRawRequest) {
    reqLogger.logClientRawRequest(
      params.clientRawRequest.endpoint,
      params.clientRawRequest.body,
      params.clientRawRequest.headers
    );
  }
  if (!resolved.provider) {
    return failure(
      400,
      `Invalid embedding model: ${params.body.model}. Use format: provider/model`
    );
  }
  if (!resolved.providerConfig) {
    return failure(400, `Unknown embedding provider: ${resolved.provider}`);
  }

  return {
    ...params,
    provider: resolved.provider,
    model: resolved.model,
    providerConfig: resolved.providerConfig,
    startTime: Date.now(),
    detailedLoggingEnabled,
    reqLogger,
    logRequestBody: {
      model: params.body.model,
      input_count: Array.isArray(params.body.input) ? params.body.input.length : 1,
      dimensions: params.body.dimensions || undefined,
    },
  };
}

function collectRequestedModalities(body: Record<string, unknown>): {
  structuredItems: Array<{ type: EmbeddingModality }>;
  nativeModalities: EmbeddingModality[];
} {
  const structuredItems = Array.isArray(body.input)
    ? body.input.filter(
        (item): item is { type: EmbeddingModality } =>
          typeof item === "object" && item !== null && "type" in item
      )
    : [];
  const nativeModalities = [
    ...(isJinaNativeEmbeddingInput(body.input) ? collectJinaNativeModalities(body.input) : []),
    ...(isGeminiNativeEmbeddingInput(body.input) ? collectGeminiNativeModalities(body.input) : []),
  ].filter((modality): modality is EmbeddingModality => modality !== "text");
  return { structuredItems, nativeModalities };
}

function validateRequestedModalities(runtime: EmbeddingRuntime): EmbeddingFailure | null {
  const { structuredItems, nativeModalities } = collectRequestedModalities(runtime.body);
  if (structuredItems.length === 0 && nativeModalities.length === 0) return null;

  const supported = getEmbeddingModelModalities(runtime.providerConfig, runtime.model);
  if (!supported) {
    return failure(
      400,
      `Embedding model ${runtime.body.model} does not advertise structured embedding input support`
    );
  }
  const unsupportedCanonical = structuredItems.find((item) => !supported.includes(item.type));
  if (unsupportedCanonical) {
    return failure(
      400,
      `Embedding model ${runtime.body.model} does not support ${unsupportedCanonical.type} input`
    );
  }
  const unsupportedNative = nativeModalities.find((modality) => !supported.includes(modality));
  return unsupportedNative
    ? failure(
        400,
        `Embedding model ${runtime.body.model} does not support ${unsupportedNative} input`
      )
    : null;
}

/**
 * Conservative per-item character budget for embedding string inputs. 20k
 * chars stays under the smallest common embedding context (8192 tokens,
 * text-embedding-3-small) even for code/CJK-heavy text. Array items are
 * clamped individually; non-string items (structured/native modalities) are
 * passed through untouched.
 */
const MAX_EMBEDDING_INPUT_CHARS = 20_000;

export function clampEmbeddingStringInput(input: unknown): unknown {
  const clampString = (s: string): string =>
    s.length > MAX_EMBEDDING_INPUT_CHARS ? s.slice(0, MAX_EMBEDDING_INPUT_CHARS) : s;
  if (typeof input === "string") return clampString(input);
  if (Array.isArray(input))
    return input.map((item) => (typeof item === "string" ? clampString(item) : item));
  return input;
}

function buildUpstreamBody(runtime: EmbeddingRuntime): Record<string, unknown> {
  const input = runtime.body.input;
  const upstreamBody: Record<string, unknown> = {
    model: runtime.model,
    input: clampEmbeddingStringInput(
      runtime.providerConfig.requiresArrayInput && typeof input === "string" ? [input] : input
    ),
  };
  if (runtime.body.encoding_format !== undefined) {
    upstreamBody.encoding_format = runtime.body.encoding_format;
  }
  // Serverless Inference rejects any field outside its embeddings schema.
  if (runtime.provider === "digitalocean") {
    if (typeof runtime.body.user === "string") upstreamBody.user = runtime.body.user;
    return upstreamBody;
  }
  if (runtime.body.dimensions !== undefined) upstreamBody.dimensions = runtime.body.dimensions;
  for (const [key, value] of Object.entries(runtime.body)) {
    if (!KNOWN_EMBEDDING_FIELDS.has(key) && value !== undefined) upstreamBody[key] = value;
  }

  const defaultParams = getEmbeddingModelDefaultParams(runtime.providerConfig, runtime.model);
  for (const [key, value] of Object.entries(defaultParams ?? {})) {
    if (upstreamBody[key] === undefined) upstreamBody[key] = value;
  }
  return upstreamBody;
}

function resolveLocalEmbeddingUrl(runtime: EmbeddingRuntime): string {
  const configuredBaseUrl = runtime.credentials?.providerSpecificData?.baseUrl;
  const rawBaseUrl =
    typeof configuredBaseUrl === "string" && configuredBaseUrl.trim()
      ? configuredBaseUrl
      : runtime.providerConfig.baseUrl;
  const trimmed = stripTrailingSlashes(rawBaseUrl.trim());
  if (trimmed.toLowerCase().endsWith("/embeddings")) {
    return trimmed;
  }
  const localServerHost = trimmed
    .replace(/\/v1\/chat\/completions$/i, "")
    .replace(/\/chat\/completions$/i, "")
    .replace(/\/api\/chat$/i, "")
    .replace(/\/v1$/i, "");
  return `${localServerHost}/v1/embeddings`;
}

function isLocalEmbeddingProvider(provider: string): boolean {
  return (
    provider === "ollama-local" ||
    provider === "lmstudio" ||
    provider === "llama-cpp" ||
    provider === "llamacpp" ||
    provider === "lemonade"
  );
}

function resolveUpstreamUrl(runtime: EmbeddingRuntime): string {
  // Bedrock's registry baseUrl is a template — the region comes from the
  // connection (shared with the Bedrock chat executor) and the model from the
  // request, so it cannot be a fixed endpoint like the OpenAI-compatible ones.
  if (runtime.providerConfig.nativeInvokeProtocol === "bedrock-invoke") {
    const region = resolveBedrockRegion(runtime.credentials?.providerSpecificData);
    return resolveBedrockEmbeddingUrl(runtime.providerConfig.baseUrl, region, runtime.model || "");
  }
  return isLocalEmbeddingProvider(runtime.provider)
    ? resolveLocalEmbeddingUrl(runtime)
    : runtime.providerConfig.baseUrl;
}

/** Token stored under the provider's `tokenField` (top level first, then providerSpecificData). */
function providerFieldToken(runtime: EmbeddingRuntime): string | null {
  const field = runtime.providerConfig.tokenField;
  if (!field || !runtime.credentials) return null;
  const value = runtime.credentials[field] || runtime.credentials.providerSpecificData?.[field];
  return typeof value === "string" && value ? value : null;
}

function buildAuth(
  runtime: EmbeddingRuntime
): { headers: Record<string, string>; token: string | null } | EmbeddingFailure {
  const headers: Record<string, string> =
    runtime.providerConfig.identityHeaders === "github-copilot"
      ? getGitHubCopilotChatHeaders("application/json")
      : { "Content-Type": "application/json" };
  const token =
    providerFieldToken(runtime) ||
    runtime.credentials?.apiKey ||
    runtime.credentials?.accessToken ||
    null;
  if (!token && runtime.providerConfig.authType !== "none") {
    return failure(
      401,
      `No valid authentication token for provider ${runtime.provider}. Check provider credentials.`
    );
  }
  if (token && runtime.providerConfig.authHeader === "bearer") {
    headers.Authorization = `Bearer ${token}`;
  } else if (token && runtime.providerConfig.authHeader === "x-api-key") {
    headers["x-api-key"] = token;
  }
  return { headers, token };
}

async function fetchEmbeddingMedia(
  url: string
): Promise<{ buffer: Buffer; contentType: string | null }> {
  const result = await fetchRemoteImage(url, {
    guard: "public-only",
    maxBytes: MAX_EMBEDDING_INLINE_ITEM_BYTES,
    pinDns: true,
  });
  return { buffer: result.buffer, contentType: result.contentType || null };
}

async function prepareMixedJinaInput(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest
): Promise<void> {
  const mixed = Array.isArray(runtime.body.input) ? runtime.body.input : [runtime.body.input];
  prepared.upstreamBody.input = await prepareJinaMixedEmbeddingInput(mixed, fetchEmbeddingMedia);
}

async function prepareLlamaCppInput(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest
): Promise<void> {
  const items = Array.isArray(runtime.body.input) ? runtime.body.input : [runtime.body.input];
  prepared.upstreamBody.input = await prepareLlamaCppEmbeddingInput(items, fetchEmbeddingMedia);
}

async function prepareNativeTransport(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest,
  token: string | null
): Promise<void> {
  if (!runtime.model) {
    throw new Error(`Invalid embedding model: ${runtime.body.model}. Use format: provider/model`);
  }
  const native = await prepareStructuredEmbeddingRequest(
    runtime.providerConfig,
    runtime.model,
    runtime.body,
    token ?? "",
    { fetchMedia: fetchEmbeddingMedia }
  );
  prepared.upstreamBody = native.body;
  prepared.upstreamUrl = native.url;
  prepared.normalizeProviderResponse = native.normalizeResponse ?? null;
  if (native.authHeader) {
    delete prepared.headers.Authorization;
    delete prepared.headers["x-api-key"];
    prepared.headers[native.authHeader.name] = native.authHeader.value;
  }
}

async function applyStructuredTransport(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest,
  token: string | null
): Promise<void> {
  // Bedrock has no OpenAI-compatible transport: input parsing, media fetching and
  // per-family body construction all happen HERE so that any client-side problem
  // (mixed text+image for Cohere, token arrays, bad image URL, base64 encoding)
  // surfaces as a 400 from prepareEmbeddingRequest's catch — never as a 502 that
  // would push the Bedrock connection into cooldown (service.ts HARD_ERROR_STATUSES).
  if (runtime.providerConfig.nativeInvokeProtocol === "bedrock-invoke") {
    await prepareBedrockTransport(runtime, prepared);
    return;
  }
  if (runtime.providerConfig.nativeInvokeProtocol === "vertex-predict") {
    await prepareVertexTransport(runtime, prepared);
    return;
  }
  if (runtime.providerConfig.nativeInvokeProtocol === "pinecone-embed") {
    Object.assign(prepared, preparePineconeEmbeddings(prepared.upstreamBody, token ?? ""));
    return;
  }
  const jinaNative = isJinaNativeEmbeddingInput(runtime.body.input);
  const geminiNative = isGeminiNativeEmbeddingInput(runtime.body.input);
  const canonical = hasStructuredEmbeddingInput(runtime.body.input);
  const isJinaProtocol = runtime.providerConfig.structuredInputProtocol === "jina-v1";
  const passThroughJina = isJinaProtocol && jinaNative && !canonical;
  const useGeminiNative =
    runtime.providerConfig.structuredInputProtocol === "gemini-embed-content" &&
    (isGeminiEmbedding2Family(runtime.model) || canonical || geminiNative || jinaNative);

  if (isJinaProtocol && jinaNative && canonical) {
    await prepareMixedJinaInput(runtime, prepared);
  } else if (runtime.providerConfig.structuredInputProtocol === "llama-cpp-mtmd") {
    // Same URL/auth as text; only the canonical items change shape.
    if (canonical) await prepareLlamaCppInput(runtime, prepared);
  } else if (useGeminiNative || (!passThroughJina && canonical)) {
    await prepareNativeTransport(runtime, prepared, token);
  }
}

async function prepareEmbeddingRequest(
  runtime: EmbeddingRuntime
): Promise<PreparedEmbeddingRequest | EmbeddingFailure> {
  const auth = buildAuth(runtime);
  if ("success" in auth) return auth;
  const prepared: PreparedEmbeddingRequest = {
    upstreamBody: buildUpstreamBody(runtime),
    upstreamUrl: resolveUpstreamUrl(runtime),
    headers: auth.headers,
    normalizeProviderResponse: null,
  };
  try {
    if (runtime.provider === "openrouter") {
      const routing = await applyOpenRouterRouting(prepared.upstreamBody, "completion");
      if ("error" in routing) return failure(routing.status, routing.error);
      prepared.upstreamBody = routing.body;
    }
    if (runtime.provider === "cloudflare-ai") {
      const modelWidth = runtime.providerConfig.models.find(
        (model) => model.id === runtime.model
      )?.dimensions;
      Object.assign(
        prepared,
        prepareCloudflareWorkersAiEmbeddings(
          prepared.upstreamUrl,
          prepared.upstreamBody,
          runtime.credentials,
          modelWidth
        )
      );
    } else {
      await applyStructuredTransport(runtime, prepared, auth.token);
    }
    return prepared;
  } catch (error) {
    return failure(400, sanitizeErrorMessage(error));
  }
}

async function enforceEmbeddingQuota(runtime: EmbeddingRuntime): Promise<EmbeddingFailure | null> {
  if (!runtime.apiKeyId || !runtime.connectionId) return null;
  try {
    const { enforceQuotaShare } = await import("@/lib/quota/enforce");
    const decision = await enforceQuotaShare({
      apiKeyId: runtime.apiKeyId,
      connectionId: runtime.connectionId,
      provider: runtime.provider,
      model: runtime.model || undefined,
    });
    return decision.kind === "block"
      ? failure(decision.httpStatus ?? 429, decision.reason || "Quota share limit reached")
      : null;
  } catch {
    return null;
  }
}

function resolveSingleTexts(runtime: EmbeddingRuntime): string[] | EmbeddingFailure | null {
  if (runtime.providerConfig.singleTextProtocol !== "clova-v2") return null;
  const input = Array.isArray(runtime.body.input) ? runtime.body.input : [runtime.body.input];
  const clamped = clampEmbeddingStringInput(input) as unknown[];
  if (
    clamped.length === 0 ||
    clamped.some((item) => typeof item !== "string" || item.trim().length === 0)
  ) {
    return failure(400, "CLOVA Studio embedding v2 accepts non-empty text strings only");
  }
  if (runtime.body.dimensions !== undefined && Number(runtime.body.dimensions) !== 1024) {
    return failure(400, "CLOVA Studio embedding v2 has a fixed dimension of 1024");
  }
  return clamped as string[];
}

function appendClovaEmbedding(
  parsed: ParsedEmbeddingResponse,
  embeddings: Array<Record<string, unknown>>,
  usage: { prompt_tokens: number; total_tokens: number }
): void {
  if (!Array.isArray(parsed.data)) {
    throw new Error("CLOVA Studio embedding v2 returned an invalid data list");
  }
  for (const item of parsed.data) {
    flattenSingleRowEmbedding(item);
    if (!item || typeof item !== "object") {
      throw new Error("CLOVA Studio embedding v2 returned an invalid embedding item");
    }
    (item as { index?: number }).index = embeddings.length;
    embeddings.push(item as Record<string, unknown>);
  }
  usage.prompt_tokens += parsed.usage?.prompt_tokens || parsed.usage?.total_tokens || 0;
  usage.total_tokens += parsed.usage?.total_tokens || parsed.usage?.prompt_tokens || 0;
}

/**
 * Every upstream call of this handler leaves here: the URL check, the connect-time check and the
 * redirect rules of the chat executors.
 */
async function postToProvider(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest,
  body: Record<string, unknown>
): Promise<Response> {
  runtime.reqLogger.logTargetRequest(prepared.upstreamUrl, prepared.headers, body);
  // This registry spells LM Studio "lmstudio"; the dispatch policy knows it as "lm-studio".
  const provider =
    runtime.provider === "lmstudio" ? "lm-studio" : runtime.connectionProvider || runtime.provider;
  assertDispatchUrlAllowed(provider, prepared.upstreamUrl);
  // The host of a custom node comes from its configuration, not from the connection. Its prefix may
  // equal the id of a built-in provider, so compare the URL and not the id.
  const builtIn = getEmbeddingProvider(runtime.provider);
  const credentials =
    builtIn?.baseUrl === runtime.providerConfig.baseUrl
      ? runtime.credentials
      : { providerSpecificData: { baseUrl: prepared.upstreamUrl } };
  const fetchSignal = runtime.signal
    ? AbortSignal.any([runtime.signal, AbortSignal.timeout(FETCH_TIMEOUT_MS)])
    : AbortSignal.timeout(FETCH_TIMEOUT_MS);
  return dispatchGuarded(
    provider,
    prepared.upstreamUrl,
    {
      method: "POST",
      headers: prepared.headers,
      body: JSON.stringify(body),
      redirect: prepared.redirect,
      signal: fetchSignal,
    },
    credentials
  );
}

async function fetchClovaEmbeddingBatch(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest,
  texts: string[]
): Promise<Response> {
  const embeddings: Array<Record<string, unknown>> = [];
  const usage = { prompt_tokens: 0, total_tokens: 0 };
  let lastHeaders = new Headers();
  for (const text of texts) {
    const response = await postToProvider(runtime, prepared, { text });
    lastHeaders = response.headers;
    if (!response.ok) return response;
    const rawData = await readEmbeddingResponse(response);
    appendClovaEmbedding(normalizeClovaEmbeddingV2Response(rawData), embeddings, usage);
  }
  return new Response(JSON.stringify({ data: embeddings, usage }), {
    status: 200,
    headers: lastHeaders,
  });
}

/** Build a `data:` URL for Bedrock, keeping only the MIME type and refusing non-images. */
function bedrockImageDataUrl(mediaType: unknown, base64: string): string {
  const mime =
    (typeof mediaType === "string" ? mediaType : "image/png").split(";")[0].trim() || "image/png";
  if (!mime.startsWith("image/")) {
    throw new Error(`Bedrock image embeddings require an image/* media type, got ${mime}`);
  }
  return `data:${mime};base64,${base64}`;
}

async function fetchBedrockImage(url: string): Promise<string> {
  // Shared public-only, DNS-pinned fetcher with the inline media size limit.
  const media = await fetchEmbeddingMedia(url);
  return bedrockImageDataUrl(media.contentType || "image/png", media.buffer.toString("base64"));
}

/** Re-validate a client `data:` URL: it must be base64 and carry an image/* MIME type. */
function normalizeBedrockDataUrl(ref: string): string {
  const match = /^data:([^;,]*)((?:;[^;,]*)*?);base64,(.+)$/is.exec(ref);
  if (!match) throw new Error("Bedrock image data URLs must be base64-encoded");
  return bedrockImageDataUrl(match[1] || "image/png", match[3]);
}

/** Jina-native `image` shorthand may be a data URL, a public https URL, or bare base64. */
async function resolveBedrockImageRef(ref: string): Promise<string> {
  if (/^data:/i.test(ref)) return normalizeBedrockDataUrl(ref);
  if (/^https?:\/\//i.test(ref)) return fetchBedrockImage(ref);
  return bedrockImageDataUrl("image/png", ref);
}

/**
 * Raised for a per-item rejection Bedrock reports in-band (HTTP 200 with
 * `failureCount > 0`). It is the CLIENT's item that is bad, so it must surface
 * as a 400 without touching connection cooldown.
 */
class BedrockItemRejectedError extends Error {}

/**
 * Flatten an OpenAI `input` into Bedrock items.
 *
 * Accepts a bare string, an array of strings, and the repo's canonical
 * structured item `{type:"image"|"text", source:{type:"base64"|"url", data|url}}`
 * (see `tests/unit/embeddings-multimodal-7956.test.ts`) plus the Jina-native
 * `{image: …}` shorthand. Token arrays are rejected explicitly — Bedrock
 * embedding models take text/images, not token ids.
 *
 * Every input entry must map to exactly ONE item: an entry that cannot be
 * converted (blank text, unknown object, nested `content`/`parts`) is rejected
 * instead of skipped, because skipping would shift every later `index` and
 * silently misalign vectors against the caller's input.
 */
export async function collectBedrockEmbeddingItems(
  input: unknown
): Promise<BedrockEmbeddingItem[]> {
  const raw = Array.isArray(input) ? input : [input];
  const items: BedrockEmbeddingItem[] = [];
  for (const [position, entry] of raw.entries()) {
    const item = await toBedrockEmbeddingItem(entry);
    if (!item) {
      throw new Error(
        `Embedding input item ${position} is empty or not a supported text/image shape for Bedrock`
      );
    }
    items.push(item);
  }
  return items;
}

async function toBedrockEmbeddingItem(entry: unknown): Promise<BedrockEmbeddingItem | null> {
  if (typeof entry === "string") return entry.trim() ? { text: entry } : null;
  if (
    typeof entry === "number" ||
    (Array.isArray(entry) && entry.every((value) => typeof value === "number"))
  ) {
    throw new Error("Bedrock embeddings accept text strings and images only, not token arrays");
  }
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
  const part = entry as Record<string, unknown>;
  const type = typeof part.type === "string" ? part.type : "";

  if (type === "text" || type === "input_text") {
    return typeof part.text === "string" && part.text.trim() ? { text: part.text } : null;
  }

  if (type === "image") {
    // Canonical shape: { type: "image", source: { type: "base64"|"url", data|url, media_type } }
    const source = part.source;
    if (source && typeof source === "object") {
      const src = source as Record<string, unknown>;
      if (typeof src.data === "string" && src.data.trim()) {
        return {
          imageBase64: /^data:/i.test(src.data)
            ? normalizeBedrockDataUrl(src.data)
            : bedrockImageDataUrl(src.media_type, src.data),
        };
      }
      if (typeof src.url === "string" && src.url.trim()) {
        return { imageBase64: await resolveBedrockImageRef(src.url) };
      }
    }
    if (typeof part.image === "string" && part.image.trim()) {
      return { imageBase64: await resolveBedrockImageRef(part.image) };
    }
    return null;
  }

  // Jina-native shorthand without a `type` discriminator — exactly one of text/image.
  const hasImage = typeof part.image === "string" && part.image.trim();
  const hasText = typeof part.text === "string" && part.text.trim();
  if (hasImage && hasText) {
    throw new Error("Bedrock embeddings take text OR an image per input item, not both");
  }
  if (hasImage) return { imageBase64: await resolveBedrockImageRef(part.image as string) };
  if (hasText) return { text: part.text as string };
  return null;
}

/** Prepare-stage half of the Bedrock transport: everything that can fail because of the CLIENT. */
async function prepareBedrockTransport(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest
): Promise<void> {
  const family = bedrockEmbeddingFamily(runtime.model || "");
  if (!family) throw new Error(`Unsupported Bedrock embedding model: ${runtime.model}`);
  const items = await collectBedrockEmbeddingItems(runtime.body.input);
  if (items.length === 0) throw new Error("Embedding input was empty");

  const options = {
    dimensions: runtime.body.dimensions !== undefined ? Number(runtime.body.dimensions) : undefined,
    inputType: typeof runtime.body.input_type === "string" ? runtime.body.input_type : undefined,
    normalize: typeof runtime.body.normalize === "boolean" ? runtime.body.normalize : undefined,
  };
  // Titan: one invoke per item. Cohere: a single invoke for the whole batch.
  const batches = bedrockFamilyIsSingleItem(family) ? items.map((item) => [item]) : [items];
  prepared.bedrock = {
    family,
    model: runtime.model || "",
    itemCount: items.length,
    bodies: batches.map((batch) => buildBedrockEmbeddingBody(family, batch, options)),
  };
}

/** Bounded read of a Vertex `:predict` body; an oversized or unreadable body is one error. */
async function readVertexEmbeddingText(response: Response): Promise<string> {
  try {
    return await readResponseTextWithinCap(response, VERTEX_EMBEDDING_MAX_RESPONSE_BYTES);
  } catch {
    throw new Error("Vertex embedding response was unreadable or too large");
  }
}

/**
 * Vertex prepare stage: service account, project URL and `:predict` body. Every client mistake
 * throws here, so it surfaces as a 400 and never as a 502 that cools the connection. The token
 * exchange is an upstream call, so it runs in the dispatch stage.
 */
async function prepareVertexTransport(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest
): Promise<void> {
  const apiKey = runtime.credentials?.apiKey;
  if (typeof apiKey !== "string" || !looksLikeServiceAccountJson(apiKey)) {
    throw new Error("Vertex embeddings need a Service Account JSON connection");
  }
  const serviceAccount = parseSAFromApiKey(apiKey);
  const project = serviceAccount.project_id;
  if (!project) throw new Error("Service Account JSON is missing project_id");
  if (!serviceAccount.client_email || !serviceAccount.private_key) {
    throw new Error(
      "Service Account JSON is missing required fields (client_email or private_key)"
    );
  }
  const region = runtime.credentials?.providerSpecificData?.region;
  const plan = buildVertexEmbeddingPlan(
    runtime.model || "",
    runtime.body.input,
    runtime.body.dimensions
  );
  prepared.vertex = plan;
  prepared.upstreamBody = plan.body;
  prepared.upstreamUrl = resolveVertexEmbeddingUrl(
    plan.model,
    project,
    typeof region === "string" ? region : null
  );
  prepared.vertexServiceAccount = serviceAccount;
}

/**
 * Dispatch stage for Vertex: token exchange (bounded, an upstream failure is a 502/504), then
 * one `:predict` call per plan body, each reply read under a byte cap, merged in input order.
 */
async function fetchVertexEmbeddingBatch(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest,
  plan: VertexEmbeddingPlan
): Promise<Response> {
  if (prepared.vertexServiceAccount) {
    // The token exchange carries its own 10 s deadline (vertexAuth.ts exchangeGoogleToken).
    const token = await getAccessToken(prepared.vertexServiceAccount);
    prepared.headers.Authorization = `Bearer ${token}`;
  }
  const predictions: unknown[] = [];
  let lastHeaders = new Headers();
  for (const upstreamBody of plan.bodies) {
    const response = await postToProvider(runtime, prepared, upstreamBody);
    if (!response.ok) return response;
    lastHeaders = response.headers;
    const raw = JSON.parse(await readVertexEmbeddingText(response)) as { predictions?: unknown };
    if (Array.isArray(raw?.predictions)) predictions.push(...raw.predictions);
  }
  return new Response(JSON.stringify(mapVertexEmbeddingResponse({ predictions }, plan)), {
    status: 200,
    headers: lastHeaders,
  });
}

/**
 * Dispatch-stage half of the Bedrock transport: only the upstream calls live here,
 * so a thrown error genuinely means "the provider misbehaved" (502 + cooldown is
 * then the right outcome). Client-caused failures were already rejected in
 * prepareBedrockTransport with a 400.
 */
async function fetchBedrockEmbeddingBatch(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest,
  plan: BedrockEmbeddingPlan
): Promise<Response> {
  const vectors: number[][] = [];
  const usage = { prompt_tokens: 0, total_tokens: 0 };
  let lastHeaders = new Headers();

  for (const upstreamBody of plan.bodies) {
    const response = await postToProvider(runtime, prepared, upstreamBody);
    lastHeaders = response.headers;
    // Relay upstream failures untouched — Bedrock's own message (invalid model
    // id, on-demand throughput unsupported, access denied) is the useful signal.
    if (!response.ok) return response;
    const raw = await readEmbeddingResponse(response);
    // Titan multimodal reports per-item rejections (e.g. image too large) in-band
    // with HTTP 200. That is a problem with the CLIENT's item, so it is raised as
    // a typed error that executeEmbedding turns into a plain 400 — bypassing
    // handleUpstreamFailure so the connection is never marked unavailable.
    const partial = bedrockPartialFailureMessage(raw);
    if (partial) throw new BedrockItemRejectedError(partial);
    for (const vector of extractBedrockEmbeddings(plan.family, raw)) vectors.push(vector);
    const promptTokens = extractBedrockPromptTokens(raw);
    usage.prompt_tokens += promptTokens;
    usage.total_tokens += promptTokens;
  }

  // A count mismatch would silently misalign `index` against the caller's input
  // and poison whatever vector store consumes this response — fail loudly instead.
  if (vectors.length !== plan.itemCount) {
    throw new Error(
      `Bedrock returned ${vectors.length} embedding(s) for ${plan.itemCount} input item(s)`
    );
  }

  const data = vectors.map((embedding, index) => ({ object: "embedding", index, embedding }));
  return new Response(JSON.stringify({ object: "list", data, model: plan.model, usage }), {
    status: 200,
    headers: lastHeaders,
  });
}

async function dispatchEmbeddingRequest(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest,
  singleTexts: string[] | null
): Promise<Response> {
  // The plan is only ever set for `nativeInvokeProtocol: "bedrock-invoke"`.
  if (prepared.bedrock) return fetchBedrockEmbeddingBatch(runtime, prepared, prepared.bedrock);
  if (prepared.vertex) return fetchVertexEmbeddingBatch(runtime, prepared, prepared.vertex);
  if (singleTexts) return fetchClovaEmbeddingBatch(runtime, prepared, singleTexts);
  return postToProvider(runtime, prepared, prepared.upstreamBody);
}

function pipelinePayloads(
  runtime: EmbeddingRuntime
): ReturnType<RequestLogger["getPipelinePayloads"]> | null {
  return runtime.detailedLoggingEnabled ? runtime.reqLogger.getPipelinePayloads() : null;
}

async function handleUpstreamFailure(
  runtime: EmbeddingRuntime,
  response: Response
): Promise<EmbeddingFailure> {
  const isDigitalOcean = runtime.provider === "digitalocean";
  const isPinecone = runtime.provider === "pinecone";
  const errorText =
    isDigitalOcean || isPinecone
      ? (await parseUpstreamError(response, runtime.provider)).message
      : await response.text();
  runtime.log?.error(
    "EMBED",
    `${runtime.provider} error ${response.status}: ${errorText.slice(0, 200)}`
  );
  runtime.reqLogger.logProviderResponse(
    response.status,
    "",
    response.headers,
    errorText.slice(0, 500)
  );
  runtime.reqLogger.logConvertedResponse(
    toJsonErrorPayload(errorText.slice(0, 500), "Embedding provider error")
  );
  saveCallLog({
    method: "POST",
    path: "/v1/embeddings",
    requestType: "embeddings",
    status: response.status,
    model: `${runtime.provider}/${runtime.model}`,
    provider: runtime.provider,
    duration: Date.now() - runtime.startTime,
    error: errorText.slice(0, 500),
    requestBody: runtime.logRequestBody,
    pipelinePayloads: pipelinePayloads(runtime),
    apiKeyId: runtime.apiKeyId,
    apiKeyName: runtime.apiKeyName,
    connectionId: runtime.connectionId,
    requestedModel: runtime.requestedModel,
    comboName: runtime.comboName,
  }).catch(() => {});
  // A 404 here means this endpoint or model is not served for embeddings (e.g. an
  // OpenAI-compatible chat provider with no /embeddings). The account is fine, and the
  // model lockout key has no endpoint in it, so recording this would also take the same
  // model — or, for a whole-connection cooldown, every model — out of chat routing.
  if (runtime.connectionId && response.status !== 404) {
    try {
      await markAccountUnavailable(
        runtime.connectionId,
        response.status,
        errorText,
        runtime.connectionProvider || runtime.provider,
        runtime.model,
        null,
        isDigitalOcean ? { headers: response.headers } : undefined
      );
    } catch {
      // The upstream response has priority over a best-effort cooldown write.
    }
  }
  // DigitalOcean and Cloudflare Workers AI echo request details in their error bodies.
  const sanitize = isDigitalOcean || isPinecone || runtime.provider === "cloudflare-ai";
  return failure(
    response.status,
    sanitize ? sanitizeErrorMessage(errorText) : errorText,
    stripStaleEncodingHeaders(response.headers)
  );
}

function normalizeEmbeddingData(
  runtime: EmbeddingRuntime,
  response: Response,
  rawData: Record<string, unknown>,
  normalizer: ProviderResponseNormalizer
): { data: ParsedEmbeddingResponse; normalizedResponse: Record<string, unknown> } {
  const data = (normalizer ? normalizer(rawData) : rawData) as ParsedEmbeddingResponse;
  runtime.reqLogger.logProviderResponse(response.status, "", response.headers, data);
  const responseItems = data.data || data;
  if (Array.isArray(responseItems)) {
    responseItems.forEach(flattenSingleRowEmbedding);
    responseItems.forEach(fillMissingEmbeddingIndex);
    if (runtime.body.encoding_format === "base64") responseItems.forEach(packEmbeddingAsBase64);
  }
  return {
    data,
    normalizedResponse: {
      object: "list",
      data: data.data || data,
      model:
        typeof runtime.body.model === "string" && !runtime.body.model.includes("/")
          ? runtime.body.model
          : `${runtime.provider}/${runtime.model}`,
      usage: data.usage || { prompt_tokens: 0, total_tokens: 0 },
    },
  };
}

function recordEmbeddingSuccess(
  runtime: EmbeddingRuntime,
  data: ParsedEmbeddingResponse,
  normalizedResponse: Record<string, unknown>
): void {
  runtime.reqLogger.logConvertedResponse(normalizedResponse);
  saveCallLog({
    method: "POST",
    path: "/v1/embeddings",
    requestType: "embeddings",
    status: 200,
    model: `${runtime.provider}/${runtime.model}`,
    provider: runtime.provider,
    duration: Date.now() - runtime.startTime,
    tokens: {
      prompt_tokens: data.usage?.prompt_tokens || data.usage?.total_tokens || 0,
      completion_tokens: 0,
    },
    requestBody: runtime.logRequestBody,
    responseBody: {
      usage: data.usage || null,
      object: "list",
      data_count: Array.isArray(data.data) ? data.data.length : 0,
    },
    pipelinePayloads: pipelinePayloads(runtime),
    apiKeyId: runtime.apiKeyId,
    apiKeyName: runtime.apiKeyName,
    connectionId: runtime.connectionId,
    requestedModel: runtime.requestedModel,
    comboName: runtime.comboName,
  }).catch(() => {});
}

async function handleUpstreamSuccess(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest,
  response: Response,
  requestCount: number
): Promise<EmbeddingSuccess> {
  const rawData = await readEmbeddingResponse(response);
  const { data, normalizedResponse } = normalizeEmbeddingData(
    runtime,
    response,
    rawData,
    prepared.normalizeProviderResponse
  );
  recordEmbeddingSuccess(runtime, data, normalizedResponse);
  runtime.onUsage?.(data.usage ?? null);
  await recordEmbeddingConsumption(runtime, data, requestCount);
  return {
    success: true,
    data: normalizedResponse,
    headers: stripStaleEncodingHeaders(response.headers),
  };
}

function handleEmbeddingException(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest,
  error: unknown
): EmbeddingFailure {
  const message = error instanceof Error ? error.message : String(error);
  const callerAborted = runtime.signal?.aborted === true;
  const isTimeout =
    !callerAborted &&
    !(error instanceof EmbeddingPayloadError) &&
    error instanceof Error &&
    (error.name === "TimeoutError" ||
      error.name === "AbortError" ||
      message.toLowerCase().includes("timeout"));
  const status = callerAborted ? 499 : isTimeout ? 504 : 502;
  if (callerAborted) {
    runtime.log?.debug?.("EMBED", `${runtime.provider} fetch aborted by caller: ${message}`);
  } else {
    runtime.log?.error("EMBED", `${runtime.provider} fetch error: ${message}`);
    runtime.reqLogger.logError(error, prepared.upstreamBody);
  }
  saveCallLog({
    method: "POST",
    path: "/v1/embeddings",
    requestType: "embeddings",
    status,
    model: `${runtime.provider}/${runtime.model}`,
    provider: runtime.provider,
    duration: Date.now() - runtime.startTime,
    error: message,
    requestBody: runtime.logRequestBody,
    pipelinePayloads: pipelinePayloads(runtime),
    apiKeyId: runtime.apiKeyId,
    apiKeyName: runtime.apiKeyName,
    connectionId: runtime.connectionId,
    requestedModel: runtime.requestedModel,
    comboName: runtime.comboName,
  }).catch(() => {});
  return failure(status, `Embedding provider error: ${sanitizeErrorMessage(message)}`);
}

async function executeEmbedding(
  runtime: EmbeddingRuntime,
  prepared: PreparedEmbeddingRequest
): Promise<EmbeddingResult> {
  const quotaFailure = await enforceEmbeddingQuota(runtime);
  if (quotaFailure) return quotaFailure;
  const singleTextsOrFailure = resolveSingleTexts(runtime);
  if (singleTextsOrFailure && !Array.isArray(singleTextsOrFailure)) return singleTextsOrFailure;
  const singleTexts = Array.isArray(singleTextsOrFailure) ? singleTextsOrFailure : null;
  try {
    const response = await dispatchEmbeddingRequest(runtime, prepared, singleTexts);
    // Fan-out providers make one upstream call per body/text; count each one.
    const requestCount =
      prepared.bedrock?.bodies.length ?? prepared.vertex?.bodies.length ?? singleTexts?.length ?? 1;
    return response.ok
      ? await handleUpstreamSuccess(runtime, prepared, response, requestCount)
      : await handleUpstreamFailure(runtime, response);
  } catch (error) {
    if (error instanceof BedrockItemRejectedError) {
      return failure(400, `Embedding provider error: ${sanitizeErrorMessage(error.message)}`);
    }
    return handleEmbeddingException(runtime, prepared, error);
  }
}

/** Handle one OpenAI-compatible embedding request. */
export async function handleEmbedding(params: HandleEmbeddingParams): Promise<EmbeddingResult> {
  const resolved = resolveEmbedding(params);
  const runtime = await createEmbeddingRuntime(params, resolved);
  if ("success" in runtime) return runtime;
  const modalityFailure = validateRequestedModalities(runtime);
  if (modalityFailure) return modalityFailure;
  const prepared = await prepareEmbeddingRequest(runtime);
  if ("success" in prepared) return prepared;
  runtime.log?.info(
    "EMBED",
    `${runtime.provider}/${runtime.model} | input: ${
      Array.isArray(runtime.body.input) ? `${runtime.body.input.length} items` : "1 item"
    }`
  );
  return executeEmbedding(runtime, prepared);
}
