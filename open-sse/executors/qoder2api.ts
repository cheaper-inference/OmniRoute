/**
 * qoder2api Executor — routes a Qoder PAT connection to a local qoder2api gateway.
 *
 * A Qoder Personal Access Token (`pt-…`) normally runs through the local `qodercli`
 * binary (see executors/qoder.ts). That path cannot return caller tool calls, cannot
 * take image input, buffers the whole reply before emitting SSE and is capped at 45 s.
 * qoder2api (https://github.com/shuishuipingan/qoder2api-hub, MIT) is a separate,
 * self-hosted gateway that holds its own Qoder accounts and exposes an OpenAI-compatible
 * `/v1/chat/completions` with tools, images and incremental streaming.
 *
 * This executor is a deliberately MINIMAL passthrough, in the spirit of dario.ts:
 *   - one endpoint: the qoder provider's target format is OpenAI, so chatCore has
 *     already translated Anthropic / Responses clients into Chat Completions;
 *   - the routed model id is sent as-is (qoder2api resolves OmniRoute's Qoder model
 *     ids and display names itself);
 *   - the connection's own PAT is never forwarded: qoder2api signs upstream calls
 *     with the accounts it manages. Only the gateway key from `QODER2API_KEY` is sent.
 *
 * qoder2api is unofficial: it re-implements Qoder's request signing. It is never
 * enabled by default. Activation is per connection, see isQoder2apiModeEnabled() in
 * services/qoderCapabilities.ts.
 */

import {
  BaseExecutor,
  mergeUpstreamExtraHeaders,
  mergeAbortSignals,
  type ProviderCredentials,
  type ExecutorLog,
} from "./base.ts";
import { stripInternalBodyFields } from "../config/cliFingerprints.ts";
import { FETCH_TIMEOUT_MS } from "../config/constants.ts";
import { isCloudMetadataHost } from "@/shared/network/outboundUrlGuard";

const DEFAULT_BASE_URL = "http://127.0.0.1:8790";
const REALMS = new Set(["cn", "intl"]);

/**
 * Resolve the gateway base URL from `QODER2API_URL` (default http://127.0.0.1:8790).
 * Only http/https without embedded credentials is accepted and cloud-metadata hosts are
 * refused; the outbound dispatch guard still applies to the request itself. A trailing `/`
 * or `/v1` is dropped so both spellings from the qoder2api docs work.
 */
export function resolveQoder2apiBaseUrl(raw = process.env.QODER2API_URL): string {
  const value = String(raw || "").trim() || DEFAULT_BASE_URL;
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error("QODER2API_URL is not a valid URL");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("QODER2API_URL must use http or https");
  }
  if (parsed.username || parsed.password) {
    throw new Error("QODER2API_URL must not embed credentials; use QODER2API_KEY");
  }
  if (isCloudMetadataHost(parsed.hostname)) {
    throw new Error("QODER2API_URL cannot point to a cloud-metadata address");
  }
  // Origin + path only (query/fragment dropped); a trailing /v1 in any case is removed.
  const path = parsed.pathname.replace(/\/+$/, "").replace(/\/v1$/i, "");
  return `${parsed.origin}${path}`;
}

function resolveRealm(raw = process.env.QODER2API_REALM): string | null {
  const realm = String(raw || "")
    .trim()
    .toLowerCase();
  return REALMS.has(realm) ? realm : null;
}

function legacyFunctionsResponse(): Response {
  return new Response(
    JSON.stringify({
      error: {
        message:
          "The qoder2api backend supports tools, not legacy functions. Send the request with tools / tool_choice.",
        type: "invalid_request_error",
        code: "legacy_functions_unsupported",
      },
    }),
    { status: 400, headers: { "Content-Type": "application/json" } }
  );
}

function configErrorResponse(): Response {
  return new Response(
    JSON.stringify({
      error: {
        message: "qoder2api backend is misconfigured: check QODER2API_URL",
        type: "provider_error",
        code: "qoder2api_config_invalid",
      },
    }),
    { status: 500, headers: { "Content-Type": "application/json" } }
  );
}

type ChatMessage = Record<string, unknown>;

/**
 * Legacy history → tool history: an assistant `function_call` becomes one `tool_calls` entry
 * with a generated id, and the following `role: "function"` result becomes a `role: "tool"`
 * message answering that id (matched by function name, oldest unanswered call first).
 */
function liftLegacyHistory(messages: unknown): unknown {
  if (!Array.isArray(messages)) return messages;
  const pending = new Map<string, string[]>();
  let counter = 0;
  return messages.map((raw) => {
    const message = raw as ChatMessage | null;
    if (!message || typeof message !== "object") return raw;
    const call = message.function_call as { name?: unknown; arguments?: unknown } | undefined;
    if (message.role === "assistant" && call && typeof call.name === "string") {
      const rest = { ...message };
      delete rest.function_call;
      const id = `call_legacy_${counter++}`;
      pending.set(call.name, [...(pending.get(call.name) ?? []), id]);
      const args =
        typeof call.arguments === "string" ? call.arguments : JSON.stringify(call.arguments ?? {});
      const existing = Array.isArray(rest.tool_calls) ? rest.tool_calls : [];
      return {
        ...rest,
        tool_calls: [
          ...existing,
          { id, type: "function", function: { name: call.name, arguments: args } },
        ],
      };
    }
    if (message.role === "function") {
      const { name, ...rest } = message;
      const queue = typeof name === "string" ? pending.get(name) : undefined;
      const id = queue?.shift() ?? `call_legacy_${counter++}`;
      return { ...rest, role: "tool", tool_call_id: id };
    }
    return raw;
  });
}

/**
 * A request that still declares legacy `functions` expects a legacy `function_call` reply.
 * qoder2api answers only in the tool form, so such a request is refused up front instead of
 * being rewritten into a response shape the client does not read.
 */
function hasLegacyFunctions(body: unknown): boolean {
  const functions = (body as Record<string, unknown> | null)?.functions;
  return Array.isArray(functions) && functions.length > 0;
}

/**
 * Drop the legacy request fields (a stray `function_call` or an empty `functions`) and pair a
 * legacy history, since qoder2api reads only `tools` / `tool_choice` and tool messages.
 */
function toToolForm(body: Record<string, unknown>): Record<string, unknown> {
  const { functions: _functions, function_call: _functionCall, ...rest } = body;
  if (rest.messages !== undefined) rest.messages = liftLegacyHistory(rest.messages);
  return rest;
}

export class Qoder2apiExecutor extends BaseExecutor {
  constructor() {
    super("qoder2api", {
      id: "qoder2api",
      baseUrl: `${DEFAULT_BASE_URL}/v1/chat/completions`,
      headers: { "Content-Type": "application/json" },
    });
  }

  buildUrl(): string {
    return `${resolveQoder2apiBaseUrl()}/v1/chat/completions`;
  }

  buildHeaders(_credentials: ProviderCredentials | null, stream = true): Record<string, string> {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const key = String(process.env.QODER2API_KEY || "").trim();
    if (key) headers["Authorization"] = `Bearer ${key}`;
    const realm = resolveRealm();
    if (realm) headers["X-Realm"] = realm;
    if (stream) headers["Accept"] = "text/event-stream";
    return headers;
  }

  /**
   * Keep a non-empty body.model: an operator payload rule may have rewritten it (alias → real
   * id) after routing, and the request must follow it. The routed model fills an empty one.
   */
  transformRequest(model: string, body: unknown): unknown {
    if (!body || typeof body !== "object") return body;
    const record = body as Record<string, unknown>;
    const bodyModel = typeof record.model === "string" && record.model ? record.model : model;
    return toToolForm({ ...record, model: bodyModel });
  }

  /**
   * Send one OpenAI chat request to the operator's qoder2api gateway.
   *
   * @executorRecovery custom
   * @executorRecoveryReason Owns its own dispatch: the body goes to a local qoder2api gateway, which re-encodes it for Qoder's own chat API and handles upstream retries there. None of the base loop's recovery kinds applies on this hop (Qoder has no reasoning-effort enum, known-field 400/422 or Gemini thinking-budget surface to repair); legacy functions requests and a bad gateway URL are refused before dispatch with their own status.
   * @executorRecoveryTest tests/unit/qoder2api-backend.test.ts
   */
  async execute(input: {
    model: string;
    body: unknown;
    stream: boolean;
    credentials: ProviderCredentials;
    signal?: AbortSignal | null;
    log?: ExecutorLog | null;
    upstreamExtraHeaders?: Record<string, string> | null;
  }) {
    if (hasLegacyFunctions(input.body)) {
      return {
        response: legacyFunctionsResponse(),
        url: "qoder2api://legacy-functions",
        headers: {},
        transformedBody: input.body,
      };
    }
    let url: string;
    try {
      url = this.buildUrl();
    } catch (err) {
      input.log?.warn?.("QODER2API", err instanceof Error ? err.message : String(err));
      return {
        response: configErrorResponse(),
        url: "qoder2api://config",
        headers: {},
        transformedBody: input.body,
      };
    }
    const headers = this.buildHeaders(input.credentials, input.stream);
    const transformedBody = this.transformRequest(input.model, input.body);
    mergeUpstreamExtraHeaders(headers, input.upstreamExtraHeaders);
    stripInternalBodyFields(transformedBody);

    const timeoutSignal = AbortSignal.timeout(FETCH_TIMEOUT_MS);
    const signal = input.signal ? mergeAbortSignals(input.signal, timeoutSignal) : timeoutSignal;

    const wireModel = (transformedBody as { model?: unknown } | null)?.model ?? input.model;
    input.log?.info?.("QODER2API", `qoder2api → ${url} (model: ${String(wireModel)})`);

    const response = await this.dispatchRequest(
      url,
      { method: "POST", headers, body: JSON.stringify(transformedBody), signal },
      input.credentials
    );
    return { response, url, headers, transformedBody };
  }
}

export default Qoder2apiExecutor;
