/**
 * GrokCliExecutor — Grok Build Provider
 *
 * Routes Responses API requests through Grok's chat proxy using OAuth authentication.
 * The standard BaseExecutor transport provides streaming, retries, abort propagation,
 * proxy-aware fetch dispatch, upstream-header merging, and credential-refresh persistence.
 */

import { PROVIDERS } from "../config/constants.ts";
import {
  getGrokBuildSessionHeaders,
  GROK_BUILD_DEFAULT_REASONING_EFFORT,
  GROK_BUILD_REASONING_INCLUDE,
  GROK_BUILD_RESPONSES_URL,
  GROK_BUILD_SUPPORTED_REASONING_EFFORTS,
} from "../config/grokBuild.ts";
import { stableSessionUuid } from "../utils/stableSessionUuid.ts";
import { getAccessToken } from "../services/tokenRefresh.ts";
import {
  BaseExecutor,
  type ExecuteInput,
  type ExecutorLog,
  type ProviderCredentials,
} from "./base.ts";
import type { KeyHealth } from "../services/apiKeyRotator.ts";
import { hoistGrokBuildAdditionalTools } from "./grokCliAdditionalTools.ts";
import { forwardGrokDoomLoopHeaders } from "./grokDoomLoopHeaders.ts";
import {
  convertGrokBuildCustomTools,
  restoreGrokBuildCustomToolCalls,
} from "./grokCliCustomTools.ts";
import {
  flattenGrokBuildNamespaceTools,
  restoreGrokBuildNamespaceToolCalls,
} from "./grokCliNamespaceTools.ts";
import { stripForeignGrokBuildReasoning } from "./grokCliReasoningReplay.ts";
import { capGrokBuildTools } from "./grokCliToolCap.ts";
import { normalizeGrokBuildToolSchemas } from "./grokCliToolSchema.ts";

const GROK_BUILD_MAX_TOOLS = 200;
const GROK_BUILD_REASONING_EFFORT_SET = new Set(GROK_BUILD_SUPPORTED_REASONING_EFFORTS);
const GROK_BUILD_UNSUPPORTED_PARAMS = [
  "presencePenalty",
  "frequencyPenalty",
  "logprobs",
  "topLogprobs",
  "presence_penalty",
  "frequency_penalty",
  "top_logprobs",
  "reasoning_effort",
  // The camel-case alias must go too: the base sanitizer runs after transformRequest and
  // folds a surviving `reasoningEffort` into `reasoning_effort`, which Grok Build rejects.
  "reasoningEffort",
];
// OpenAI-only `web_search` tool arguments that Grok Build rejects with
// `400 Argument not supported: <name>`. Codex CLI sends `external_web_access` on every turn.
const GROK_BUILD_UNSUPPORTED_WEB_SEARCH_ARGS = ["external_web_access", "search_context_size"];

/**
 * Grok Build's cli-chat-proxy is stricter about Responses `function_call_output.output`
 * than OpenAI's Responses API. Agent tool results can contain truncated / incomplete
 * JSON strings or invalid `\uXXXX` escapes, which fail upstream with:
 *   Failed to parse the request body as JSON: input[N].output: unexpected end of hex escape
 *
 * Normalize outputs to valid JSON text (or plain text) before dispatch (#7611).
 */
function sanitizeGrokBuildFunctionCallOutput(output: unknown): string {
  if (output == null) return "";
  if (typeof output === "string") {
    const value = output;
    try {
      return JSON.stringify(JSON.parse(value));
    } catch {
      // fall through
    }
    // Drop incomplete \u escapes (0-3 hex digits) that break strict JSON parsers.
    const repaired = value.replace(/\\u([0-9A-Fa-f]{0,3})(?![0-9A-Fa-f])/g, "");
    try {
      return JSON.stringify(JSON.parse(repaired));
    } catch {
      return repaired.replace(/[\uD800-\uDFFF]/g, "\uFFFD");
    }
  }
  if (Array.isArray(output)) {
    const textParts = output
      .map((part) => {
        if (part && typeof part === "object") {
          const rec = part as Record<string, unknown>;
          if (typeof rec.text === "string") return rec.text;
        }
        return typeof part === "string" ? part : JSON.stringify(part);
      })
      .join("\n");
    return sanitizeGrokBuildFunctionCallOutput(textParts);
  }
  try {
    return JSON.stringify(output);
  } catch {
    return String(output);
  }
}

function sanitizeGrokBuildResponsesBody(body: Record<string, unknown>): Record<string, unknown> {
  const input = body.input;
  if (!Array.isArray(input)) return body;
  let changed = false;
  const nextInput = input.map((item) => {
    if (!item || typeof item !== "object") return item;
    const rec = item as Record<string, unknown>;
    // Codex CLI replays reasoning items with `content: null`; Grok Build then fails to decode
    // the (unmodified) encrypted blob. Omitting the key is accepted.
    if (rec.type === "reasoning" && rec.content === null) {
      changed = true;
      const { content: _content, ...rest } = rec;
      return rest;
    }
    if (rec.type !== "function_call_output") return item;
    const sanitized = sanitizeGrokBuildFunctionCallOutput(rec.output);
    if (sanitized === rec.output) return item;
    changed = true;
    return { ...rec, output: sanitized };
  });
  return changed ? { ...body, input: nextInput } : body;
}

function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function asRequestRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? { ...(value as Record<string, unknown>) }
    : {};
}

function ensureReasoningInclude(value: unknown): unknown[] {
  const include = Array.isArray(value) ? [...value] : [];
  if (!include.includes(GROK_BUILD_REASONING_INCLUDE)) {
    include.push(GROK_BUILD_REASONING_INCLUDE);
  }
  return include;
}

function normalizeGrokBuildReasoning(
  value: unknown,
  model: string
): Record<string, unknown> | null {
  const reasoning = asRequestRecord(value);
  // Capture BEFORE stripping: an explicit (but unsupported/invalid, e.g. "none"/"off"/
  // "xhigh") effort must still count as an explicit off-switch below — only the true
  // ABSENCE of an effort key gets the model default. Restores the #7358 behavior the
  // 4.6 default accidentally regressed: without this, every explicit "none"/"off" from
  // grok-cli got silently promoted to "high", leaving no way to disable reasoning.
  const hasExplicitEffort = Object.prototype.hasOwnProperty.call(reasoning, "effort");
  if (!GROK_BUILD_REASONING_EFFORT_SET.has(String(reasoning.effort))) {
    delete reasoning.effort;
  }
  if (model === "grok-composer-2.5-fast") {
    delete reasoning.effort;
  } else if (!hasExplicitEffort) {
    reasoning.effort = GROK_BUILD_DEFAULT_REASONING_EFFORT;
  }
  return Object.keys(reasoning).length > 0 ? reasoning : null;
}

function stripUnsupportedGrokBuildParams(request: Record<string, unknown>): void {
  for (const param of GROK_BUILD_UNSUPPORTED_PARAMS) {
    delete request[param];
  }
}

function stripUnsupportedGrokBuildWebSearchArgs(tools: unknown[]): unknown[] {
  return tools.map((tool) => {
    if (!tool || typeof tool !== "object") return tool;
    const rec = tool as Record<string, unknown>;
    // Exact match on purpose: only the Responses `web_search` shape carries these args.
    if (rec.type !== "web_search") return tool;
    if (!GROK_BUILD_UNSUPPORTED_WEB_SEARCH_ARGS.some((arg) => arg in rec)) return tool;
    const next = { ...rec };
    for (const arg of GROK_BUILD_UNSUPPORTED_WEB_SEARCH_ARGS) {
      delete next[arg];
    }
    return next;
  });
}

/**
 * xAI sends a request to the server that holds the conversation's cached prefix when it carries
 * `x-grok-conv-id` (header) or `prompt_cache_key` (body); the Grok Build client sends its session
 * id as both. One id per conversation and connection, from the client's session id or the
 * conversation fingerprint; null when the request has no conversation identity.
 */
function grokConversationKey(
  credentials: ProviderCredentials | null | undefined,
  body: unknown,
  clientHeaders: Record<string, string> | null | undefined
): string | null {
  return stableSessionUuid(`grok-cli:${credentials?.connectionId ?? ""}`, body, clientHeaders, {
    leaveToolsOut: true,
  });
}

export class GrokCliExecutor extends BaseExecutor {
  constructor() {
    super("grok-cli", PROVIDERS["grok-cli"]);
  }

  buildUrl(
    _model: string,
    _stream: boolean,
    _urlIndex = 0,
    _credentials: ProviderCredentials | null = null
  ) {
    return GROK_BUILD_RESPONSES_URL;
  }

  async execute(input: ExecuteInput) {
    // Grok Build rejects `additional_tools` input items (Codex lite mode), freeform `custom`
    // tools (e.g. Codex apply_patch, lite mode's namespaced `exec`) and `namespace` tool
    // groups (Codex CLI MCP tools). Additional tools merge into `tools` first; custom tools
    // then convert, also inside namespaces, so the namespace step flattens them and renames
    // a replayed namespaced custom_tool_call to its wire name. Restore runs in reverse.
    const converted = convertGrokBuildCustomTools(hoistGrokBuildAdditionalTools(input.body));
    const { customTools } = converted;
    const flattened = flattenGrokBuildNamespaceTools(converted.body);
    const { identityMap } = flattened;
    let body = flattened.body;
    const requestBody = asRequestRecord(body);
    const convKey = grokConversationKey(input.credentials, body, input.clientHeaders);
    if (convKey && !requestBody.prompt_cache_key)
      body = { ...requestBody, prompt_cache_key: convKey };
    const tools = (body as { tools?: unknown } | null)?.tools;
    if (identityMap && Array.isArray(tools) && tools.length > GROK_BUILD_MAX_TOOLS) {
      input.log?.warn?.(
        "GROK_CLI",
        `Flattened namespace tools exceed the Grok Build limit: sending ${GROK_BUILD_MAX_TOOLS} ` +
          `of ${tools.length} tools`
      );
    }
    const result = await super.execute(body === input.body ? input : { ...input, body });
    if (!identityMap && !customTools) return result;
    const restore = async (response: Response) => {
      const named = identityMap
        ? await restoreGrokBuildNamespaceToolCalls(response, identityMap)
        : response;
      return customTools ? restoreGrokBuildCustomToolCalls(named, customTools) : named;
    };
    if (result instanceof Response) return restore(result);
    return { ...result, response: await restore(result.response) };
  }

  async refreshCredentials(
    credentials: ProviderCredentials,
    log?: ExecutorLog | null
  ): Promise<Partial<ProviderCredentials> | null> {
    if (!credentials?.refreshToken) {
      log?.warn?.("TOKEN_REFRESH", "Grok Build: no refresh token available");
      return null;
    }

    // The refresh token works once, so the shared path keeps one refresh per login.
    const result = await getAccessToken(this.provider, credentials, log);
    // Every failure stays a plain null, as before: a dead-token sentinel would make the chat
    // route switch the connection off.
    if (!result || result.error || !result.accessToken) return null;
    return {
      accessToken: result.accessToken,
      refreshToken: result.refreshToken || credentials.refreshToken,
      expiresAt: result.expiresAt,
    };
  }

  buildHeaders(
    credentials: ProviderCredentials,
    stream = true,
    clientHeaders?: Record<string, string> | null,
    model?: string,
    health?: Record<string, KeyHealth>,
    body?: unknown
  ) {
    const headers = super.buildHeaders(credentials, stream, clientHeaders, model, health, body);
    const providerData = credentials.providerSpecificData || {};
    const principalType = nonEmptyString(providerData.principalType);
    const sessionHeaders = getGrokBuildSessionHeaders({
      model,
      stream,
      userId: nonEmptyString(providerData.userId),
      email: nonEmptyString(credentials.email) || nonEmptyString(providerData.email),
      principalType,
    });

    // Preserve the standard GROK_CLI_USER_AGENT override produced by BaseExecutor.
    if (headers["User-Agent"] || headers["user-agent"]) {
      delete sessionHeaders["User-Agent"];
    }

    const convId = grokConversationKey(credentials, body, clientHeaders);
    return forwardGrokDoomLoopHeaders(
      { ...headers, ...sessionHeaders, ...(convId ? { "x-grok-conv-id": convId } : {}) },
      clientHeaders
    );
  }

  transformRequest(
    model: string,
    body: unknown,
    stream: boolean,
    _credentials: ProviderCredentials
  ) {
    const base = super.transformRequest(model, body, stream, _credentials);
    const transformed = asRequestRecord(base);
    if (!transformed.model) {
      transformed.model = model || "grok-4.7";
    }
    transformed.stream = !!stream;

    // Grok Build applies these Responses defaults before every request.
    if (transformed.store === undefined) transformed.store = false;
    transformed.include = ensureReasoningInclude(transformed.include);

    // OpenAI-compatible clients may carry fields the Grok Responses endpoint rejects.
    stripUnsupportedGrokBuildParams(transformed);
    // Grok Build cannot decrypt reasoning another provider encrypted (e.g. a codex combo turn).
    if (Array.isArray(transformed.input)) {
      transformed.input = stripForeignGrokBuildReasoning(transformed.input);
    }

    const reasoning = normalizeGrokBuildReasoning(transformed.reasoning, model);
    if (reasoning) {
      transformed.reasoning = reasoning;
    } else {
      delete transformed.reasoning;
    }

    if (Array.isArray(transformed.tools)) {
      transformed.tools = stripUnsupportedGrokBuildWebSearchArgs(transformed.tools);
    }

    // Grok Build rejects the Responses named native-tool choice (ModelToolChoice).
    // "required" is equivalent only when every offered tool is native web search;
    // with mixed tools it could force an unrelated function instead.
    if (
      asRequestRecord(transformed.tool_choice).type === "web_search" &&
      Array.isArray(transformed.tools) &&
      transformed.tools.length > 0 &&
      transformed.tools.every((tool) => asRequestRecord(tool).type === "web_search")
    ) {
      transformed.tool_choice = "required";
    }

    // xAI's cli-chat-proxy rejects requests containing more than 200 tools. The cap keeps
    // hosted web_search/x_search tools and the function tool_choice forces.
    if (Array.isArray(transformed.tools)) {
      transformed.tools = capGrokBuildTools(
        transformed.tools,
        transformed.tool_choice,
        GROK_BUILD_MAX_TOOLS
      );
    }
    // Grok Build refuses a root anyOf/oneOf with a `$ref` or non-object branch
    // (`invalid_client_tool_schema`), e.g. Codex desktop's `automation_update`.
    if (Array.isArray(transformed.tools)) {
      transformed.tools = normalizeGrokBuildToolSchemas(transformed.tools);
    }

    // Repair tool-result payloads that would fail Grok's strict JSON body parser (#7611)
    // and drop null reasoning content Grok cannot decode.
    return sanitizeGrokBuildResponsesBody(transformed);
  }
}
