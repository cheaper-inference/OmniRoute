import {
  isGeminiTrailingModelTurnRejectingModel,
  stripTrailingGeminiModelTurns,
} from "../translator/helpers/geminiTrailingModelTurn.ts";
import { PROVIDERS } from "../config/constants.ts";
import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";
import {
  getVertexHost,
  getVertexModelTransport,
  normalizeVertexModelId,
  resolveVertexLocation,
} from "../config/vertexModels.ts";
import { BaseExecutor, type ExecuteInput, type ProviderCredentials } from "./base.ts";
import {
  parseSAFromApiKey,
  getAccessToken,
  isExpressApiKey,
  resolveVertexAdcCredentials,
} from "./vertexAuth.ts";

export {
  parseSAFromApiKey,
  getAccessToken,
  looksLikeServiceAccountJson,
  isExpressApiKey,
  VERTEX_OAUTH_SCOPES,
} from "./vertexAuth.ts";

async function prepareVertexCredentials(
  credentials: ProviderCredentials
): Promise<ProviderCredentials & { vertexQuotaProjectId?: string }> {
  const apiKey = credentials.apiKey?.trim();
  if (credentials.accessToken || isExpressApiKey(apiKey)) return { ...credentials, apiKey };
  if (apiKey) {
    return { ...credentials, apiKey, accessToken: await getAccessToken(parseSAFromApiKey(apiKey)) };
  }
  const adc = await resolveVertexAdcCredentials(credentials);
  return {
    ...credentials,
    accessToken: adc.accessToken,
    projectId: adc.projectId,
    vertexQuotaProjectId: adc.quotaProjectId,
    providerSpecificData: { ...credentials.providerSpecificData, region: adc.region },
  };
}

function isPartnerModel(model: string) {
  return getVertexModelTransport(model) === "openai";
}

// Anthropic models need their own branch: they use Vertex's native Anthropic Messages API
// (publishers/anthropic/.../rawPredict), not the generic OpenAI-compatible MaaS endpoint used by
// xAI and open models. Mistral has a separate native rawPredict branch below.
function isClaudeModel(model: string) {
  return getVertexModelTransport(model) === "anthropic";
}

function isMistralModel(model: string) {
  return getVertexModelTransport(model) === "mistral";
}

interface VertexUrlCredentials {
  apiKey?: string | null;
  accessToken?: string | null;
  vertexQuotaProjectId?: string;
  projectId?: string;
  providerSpecificData?: {
    projectId?: string;
    project?: string;
    region?: string;
  };
}

function configuredVertexProjectId(credentials?: VertexUrlCredentials | null): string | undefined {
  return (
    credentials?.projectId ||
    credentials?.providerSpecificData?.projectId ||
    credentials?.providerSpecificData?.project
  );
}

function projectIdFromServiceAccount(
  credentials?: VertexUrlCredentials | null
): string | undefined {
  if (!credentials?.apiKey) return undefined;
  try {
    const sa = parseSAFromApiKey(credentials.apiKey);
    if (sa.project_id) return sa.project_id;
  } catch {
    // Ignored, handled in execute
  }
  return undefined;
}

function encodeOpaqueApiKey(credentials?: VertexUrlCredentials | null): string | null {
  if (!isExpressApiKey(credentials?.apiKey) || credentials?.accessToken) return null;
  return encodeURIComponent(String(credentials.apiKey).trim());
}

function buildExpressGeminiUrl(
  canonicalModel: string,
  stream: boolean,
  expressKey: string
): string {
  if (getVertexModelTransport(canonicalModel) !== "gemini") {
    throw new Error(
      "Vertex partner models require project-scoped credentials; Express API keys support Gemini models only"
    );
  }
  const op = stream ? "streamGenerateContent?alt=sse&" : "generateContent?";
  return `https://aiplatform.googleapis.com/v1/publishers/google/models/${canonicalModel}:${op}key=${expressKey}`;
}

function buildProjectScopedVertexUrl(
  canonicalModel: string,
  stream: boolean,
  project: string,
  region: string,
  opaqueApiKey: string | null
): string {
  const host = getVertexHost(region);
  const apiKeySuffix = opaqueApiKey ? `?key=${opaqueApiKey}` : "";
  if (isClaudeModel(canonicalModel)) {
    // streamRawPredict?alt=sse was verified to return a single plain JSON body (not real SSE
    // framing) rather than actual chunked events, which breaks the SSE parser upstream
    // ("stream ended before producing a non-ping SSE event"). rawPredict is confirmed reliable
    // for both streaming and non-streaming requests; always use it here.
    return `https://${host}/v1/projects/${project}/locations/${region}/publishers/anthropic/models/${canonicalModel}:rawPredict${apiKeySuffix}`;
  }
  if (isMistralModel(canonicalModel)) {
    const operation = stream ? "streamRawPredict" : "rawPredict";
    return `https://${host}/v1/projects/${project}/locations/${region}/publishers/mistralai/models/${canonicalModel}:${operation}${apiKeySuffix}`;
  }
  if (isPartnerModel(canonicalModel)) {
    // Partner / open-weight models (xAI, DeepSeek, ...) are served by the OpenAI-compatible MaaS
    // path, which is a `locations/global` route. Keep it on the global host: a multi-region host
    // must be paired with ITS OWN location (aiplatform.eu.rep.googleapis.com + locations/eu), so
    // pointing this path at the EU host mismatches host and location and is served by neither.
    // Multi-region partner access exists only per model (e.g. Grok 4.6 on the US multi-region),
    // so it is deliberately not generalized here. Consequence for projects under
    // constraints/gcp.restrictEndpointUsage: partner models stay unreachable until a supported
    // multi-region partner route exists for the model in question.
    return `https://aiplatform.googleapis.com/v1/projects/${project}/locations/global/endpoints/openapi/chat/completions${apiKeySuffix}`;
  }
  const operation = stream ? "streamGenerateContent?alt=sse" : "generateContent";
  const querySeparator = opaqueApiKey ? (stream ? "&" : "?") : "";
  return `https://${host}/v1/projects/${project}/locations/${region}/publishers/google/models/${canonicalModel}:${operation}${querySeparator}${opaqueApiKey ? `key=${opaqueApiKey}` : ""}`;
}

// Vertex does not support Anthropic's optional one-hour prompt-cache TTL on these
// legacy Claude models. Keep the breakpoint, but omit ttl so Vertex uses its
// documented five-minute ephemeral cache instead of rejecting the request.
const VERTEX_ONE_HOUR_TTL_UNSUPPORTED = new Set([
  "claude-3-7-sonnet",
  "claude-3-5-sonnet-v2",
  "claude-3-5-sonnet",
  "claude-3-opus",
]);

function downgradeUnsupportedVertexClaudeTtl(body: Record<string, unknown>, model: string): void {
  const normalizedModel = model.toLowerCase().split("@", 1)[0];
  if (!VERTEX_ONE_HOUR_TTL_UNSUPPORTED.has(normalizedModel)) return;

  const normalizeBlock = (block: unknown) => {
    if (!block || typeof block !== "object" || Array.isArray(block)) return;
    const record = block as Record<string, unknown>;
    const cacheControl = record.cache_control;
    if (!cacheControl || typeof cacheControl !== "object" || Array.isArray(cacheControl)) return;
    const control = cacheControl as Record<string, unknown>;
    if (control.type === "ephemeral" && control.ttl === "1h") delete control.ttl;
  };

  const system = body.system;
  if (Array.isArray(system)) system.forEach(normalizeBlock);

  const messages = body.messages;
  if (Array.isArray(messages)) {
    for (const message of messages) {
      if (!message || typeof message !== "object" || Array.isArray(message)) continue;
      const content = (message as Record<string, unknown>).content;
      if (Array.isArray(content)) content.forEach(normalizeBlock);
    }
  }

  const tools = body.tools;
  if (Array.isArray(tools)) tools.forEach(normalizeBlock);
}

// Defensive normalizer: target-format resolution for manually-added custom Claude models under
// "vertex"/"vertex-partner" was observed sending a Gemini-shaped body (contents/parts) to the
// Anthropic rawPredict endpoint instead of the configured "claude" format, causing a hard
// "messages: Field required" error upstream regardless of the stored per-model targetFormat. This
// converts a Gemini-shaped body to Anthropic Messages shape so the executor works either way,
// independent of that unresolved upstream resolution gap.
function toAnthropicBody(body: Record<string, unknown>): Record<string, unknown> {
  const contents = body.contents as
    Array<{ role?: string; parts?: Array<{ text?: string }> }> | undefined;
  if (!Array.isArray(contents)) return body;

  const messages = contents.map((c) => ({
    role: c.role === "model" ? "assistant" : "user",
    content: (c.parts || []).map((p) => p.text || "").join(""),
  }));
  const generationConfig = body.generationConfig as { maxOutputTokens?: number } | undefined;
  const systemInstruction = body.systemInstruction as
    { parts?: Array<{ text?: string }> } | undefined;

  const converted: Record<string, unknown> = {
    messages,
    max_tokens: generationConfig?.maxOutputTokens || 4096,
  };
  if (systemInstruction?.parts?.length) {
    converted.system = systemInstruction.parts.map((p) => p.text || "").join("");
  }
  return converted;
}

// rawPredict always returns a single complete JSON body, never real SSE framing (see buildUrl).
// When the caller actually requested a stream, synthesize a genuine Anthropic-native event
// sequence from that JSON so the existing claude-to-openai.ts (and sibling) response translators
// — which already parse real message_start/content_block_*/message_delta/message_stop events —
// can consume it correctly, instead of relying on the OpenAI-`choices`-only JSON→SSE fallback
// (open-sse/utils/jsonToSse.ts) which cannot represent Anthropic's native response shape at all.
function synthesizeClaudeSse(response: Record<string, unknown>): string {
  const messageId = typeof response.id === "string" ? response.id : `msg_${Date.now()}`;
  const model = typeof response.model === "string" ? response.model : "";
  const usage = (response.usage as Record<string, unknown>) || {};
  const stopReason = typeof response.stop_reason === "string" ? response.stop_reason : "end_turn";
  const stopSequence = (response.stop_sequence as string | null | undefined) ?? null;
  const content = Array.isArray(response.content) ? response.content : [];
  const inputUsage: Record<string, unknown> = {
    input_tokens: usage.input_tokens || 0,
    output_tokens: 0,
  };
  if (typeof usage.cache_creation_input_tokens === "number") {
    inputUsage.cache_creation_input_tokens = usage.cache_creation_input_tokens;
  }
  if (typeof usage.cache_read_input_tokens === "number") {
    inputUsage.cache_read_input_tokens = usage.cache_read_input_tokens;
  }

  const events: Array<{ event: string; data: Record<string, unknown> }> = [];

  events.push({
    event: "message_start",
    data: {
      type: "message_start",
      message: {
        id: messageId,
        type: "message",
        role: "assistant",
        content: [],
        model,
        stop_reason: null,
        stop_sequence: null,
        usage: inputUsage,
      },
    },
  });

  content.forEach((block: Record<string, unknown>, index: number) => {
    if (block.type === "text") {
      events.push({
        event: "content_block_start",
        data: { type: "content_block_start", index, content_block: { type: "text", text: "" } },
      });
      if (block.text) {
        events.push({
          event: "content_block_delta",
          data: {
            type: "content_block_delta",
            index,
            delta: { type: "text_delta", text: block.text },
          },
        });
      }
      events.push({ event: "content_block_stop", data: { type: "content_block_stop", index } });
    } else if (block.type === "tool_use") {
      events.push({
        event: "content_block_start",
        data: {
          type: "content_block_start",
          index,
          content_block: { type: "tool_use", id: block.id, name: block.name, input: {} },
        },
      });
      events.push({
        event: "content_block_delta",
        data: {
          type: "content_block_delta",
          index,
          delta: { type: "input_json_delta", partial_json: JSON.stringify(block.input ?? {}) },
        },
      });
      events.push({ event: "content_block_stop", data: { type: "content_block_stop", index } });
    } else if (block.type === "thinking") {
      events.push({
        event: "content_block_start",
        data: {
          type: "content_block_start",
          index,
          content_block: { type: "thinking", thinking: "" },
        },
      });
      if (block.thinking) {
        events.push({
          event: "content_block_delta",
          data: {
            type: "content_block_delta",
            index,
            delta: { type: "thinking_delta", thinking: block.thinking },
          },
        });
      }
      // Anthropic needs the signed thinking back unchanged on the next turn of a tool use.
      if (typeof block.signature === "string" && block.signature) {
        events.push({
          event: "content_block_delta",
          data: {
            type: "content_block_delta",
            index,
            delta: { type: "signature_delta", signature: block.signature },
          },
        });
      }
      events.push({ event: "content_block_stop", data: { type: "content_block_stop", index } });
    } else if (block.type === "redacted_thinking") {
      events.push({
        event: "content_block_start",
        data: {
          type: "content_block_start",
          index,
          content_block: { type: "redacted_thinking", data: block.data },
        },
      });
      events.push({ event: "content_block_stop", data: { type: "content_block_stop", index } });
    }
  });

  events.push({
    event: "message_delta",
    data: {
      type: "message_delta",
      delta: { stop_reason: stopReason, stop_sequence: stopSequence },
      usage: { output_tokens: usage.output_tokens || 0 },
    },
  });

  events.push({ event: "message_stop", data: { type: "message_stop" } });

  return events.map((e) => `event: ${e.event}\ndata: ${JSON.stringify(e.data)}\n\n`).join("");
}

function stripVertexTrailingModelTurns(model: string, body: unknown): void {
  if (!isGeminiTrailingModelTurnRejectingModel(model, "vertex")) return;
  if (!body || typeof body !== "object") return;
  const { contents } = body as Record<string, unknown>;
  if (Array.isArray(contents)) {
    stripTrailingGeminiModelTurns(contents);
  }
}

/** Vertex billing-tier routing headers a client (Gemini CLI in Vertex mode) may send. */
const VERTEX_ROUTING_HEADERS = [
  "X-Vertex-AI-LLM-Request-Type",
  "X-Vertex-AI-LLM-Shared-Request-Type",
] as const;
const VERTEX_ROUTING_VALUE = /^[A-Za-z0-9_.-]{1,64}$/;

/**
 * VERTEX_ROUTING_HEADER_FORWARD_ENABLED: copy the two routing headers from the client request to
 * the Vertex call. They pick the dedicated or flex tier, which changes billing, so the flag is off
 * by default. Only a plain token value is forwarded.
 */
function forwardVertexRoutingHeaders(
  headers: Record<string, string>,
  clientHeaders: Record<string, string> | null | undefined
): void {
  if (!clientHeaders || !isRegisteredFeatureFlagEnabled("VERTEX_ROUTING_HEADER_FORWARD_ENABLED")) {
    return;
  }
  const byName = new Map(Object.entries(clientHeaders).map(([k, v]) => [k.toLowerCase(), v]));
  for (const name of VERTEX_ROUTING_HEADERS) {
    const value = byName.get(name.toLowerCase());
    const token = typeof value === "string" ? value.trim() : "";
    if (VERTEX_ROUTING_VALUE.test(token)) headers[name] = token;
  }
}

export class VertexExecutor extends BaseExecutor {
  constructor() {
    super("vertex", PROVIDERS.vertex);
  }

  async execute(input: ExecuteInput) {
    const canonicalModel = normalizeVertexModelId(input.model);
    let canonicalBody = input.body;
    if (canonicalBody && typeof canonicalBody === "object" && !Array.isArray(canonicalBody)) {
      const bodyRecord = canonicalBody as Record<string, unknown>;
      if (typeof bodyRecord.model === "string") {
        const canonicalBodyModel = normalizeVertexModelId(bodyRecord.model);
        if (canonicalBodyModel !== bodyRecord.model) {
          canonicalBody = { ...bodyRecord, model: canonicalBodyModel };
        }
      }
    }
    if (canonicalModel !== input.model || canonicalBody !== input.body) {
      input = { ...input, model: canonicalModel, body: canonicalBody };
    }

    const { log, model, stream } = input;
    input = { ...input, credentials: await prepareVertexCredentials(input.credentials) };
    if (isClaudeModel(model) && input.body && typeof input.body === "object") {
      let body = input.body as Record<string, unknown>;
      if (!Array.isArray(body.messages)) {
        body = toAnthropicBody(body);
        input.body = body;
      }
      // The rawPredict endpoint requires "anthropic_version" in the body (Vertex's substitute
      // for the "anthropic-version" header used by Anthropic's direct API).
      body.anthropic_version ??= "vertex-2023-10-16";
      // Unlike Anthropic's direct API (which reads the model from the body), Vertex's
      // rawPredict endpoint already encodes project/region/model in the URL and 400s with
      // "model: Extra inputs are not permitted" if the translated request body still carries
      // one (the openai→claude request translator copies the client's model field over).
      delete body.model;
      downgradeUnsupportedVertexClaudeTtl(body, model);
    }
    stripVertexTrailingModelTurns(model, input.body);

    const result = await super.execute(input);

    if (isClaudeModel(model) && stream) {
      const response = result instanceof Response ? result : result?.response;
      if (response?.ok) {
        const contentType = response.headers.get("content-type") || "";
        if (
          contentType.includes("application/json") &&
          !contentType.includes("text/event-stream")
        ) {
          const jsonText = await response.text();
          let newBody = jsonText;
          let newContentType = contentType;
          try {
            newBody = synthesizeClaudeSse(JSON.parse(jsonText));
            newContentType = "text/event-stream";
          } catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            log?.warn?.("VERTEX", `Failed to synthesize Claude SSE stream: ${message}`);
          }
          const newHeaders = new Headers(response.headers);
          newHeaders.set("content-type", newContentType);
          newHeaders.delete("content-length");
          const newResponse = new Response(newBody, {
            status: response.status,
            statusText: response.statusText,
            headers: newHeaders,
          });
          return result instanceof Response ? newResponse : { ...result, response: newResponse };
        }
      }
    }

    return result;
  }

  buildUrl(
    model: string,
    stream: boolean,
    _urlIndex = 0,
    credentials: VertexUrlCredentials | null = null
  ) {
    const canonicalModel = normalizeVertexModelId(model);
    const configuredProject = configuredVertexProjectId(credentials);
    const opaqueApiKey = encodeOpaqueApiKey(credentials);
    // Vertex AI Express mode: project-less v1 publisher endpoint with the API key passed as a
    // ?key= query parameter. Express currently exposes Gemini models only; opaque Authorization
    // Keys can use project-scoped APIs when a projectId is configured on the connection.
    if (opaqueApiKey && !configuredProject) {
      return buildExpressGeminiUrl(canonicalModel, stream, opaqueApiKey);
    }
    const project =
      projectIdFromServiceAccount(credentials) || configuredProject || "unknown-project";
    // A region the operator configured is always kept; only the built-in default moves
    // to a location the model is served from.
    const region =
      credentials?.providerSpecificData?.region ||
      resolveVertexLocation(canonicalModel, "us-central1");
    return buildProjectScopedVertexUrl(canonicalModel, stream, project, region, opaqueApiKey);
  }

  buildHeaders(
    credentials: VertexUrlCredentials,
    stream = true,
    clientHeaders?: Record<string, string> | null
  ) {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (credentials.accessToken) {
      headers["Authorization"] = `Bearer ${credentials.accessToken}`;
      if (credentials.vertexQuotaProjectId) {
        headers["x-goog-user-project"] = credentials.vertexQuotaProjectId;
      }
    }
    // Express-mode keys are carried in the ?key= query parameter (see buildUrl), not a header.
    if (stream) {
      headers["Accept"] = "text/event-stream";
    }
    forwardVertexRoutingHeaders(headers, clientHeaders);
    return headers;
  }
}
