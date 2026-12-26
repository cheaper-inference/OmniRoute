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
import { QODER2API_CONFIG_INVALID_CODE } from "../config/constants.ts";
import { isCloudMetadataHost } from "@/shared/network/outboundUrlGuard";
import { resolveHostnameAddresses } from "@/shared/network/dnsPinnedFetch";
import { getGuardedDispatcher } from "../utils/connectGuardDispatcher.ts";
import { resolveFetchStartTimeout } from "../utils/fetchStartTimeoutPolicy.ts";
import { canGuardDirectConnection } from "./dispatchPin.ts";
import { hasQoderLegacyFunctions, liftLegacyHistory } from "../services/qoderCapabilities.ts";

const DEFAULT_BASE_URL = "http://127.0.0.1:8790";
const REALMS = new Set(["cn", "intl"]);
const GATEWAY_LOOKUP_TIMEOUT_MS = 5000;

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

function lookupGatewayHost(hostname: string): Promise<Array<{ address: string }>> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("lookup timed out")), GATEWAY_LOOKUP_TIMEOUT_MS);
    timer.unref?.();
  });
  return Promise.race([resolveHostnameAddresses(hostname), deadline]).finally(() =>
    clearTimeout(timer)
  );
}

/**
 * Check the gateway name on the routes the connect-time guard cannot cover: a proxy, TLS
 * impersonation or the explicit direct-fetch context resolves the name itself, out of our reach.
 * Resolve it here and refuse it when any answer is a cloud-metadata address, or when it cannot be
 * resolved within the deadline (fail closed). Loopback and LAN answers stay allowed. Returns the
 * refusal reason, or null when the request may go ahead.
 *
 * This narrows, but cannot close, the gap: the proxy or the TLS client makes its own lookup
 * later. The ordinary direct route needs no pre-check, its connection is guarded.
 */
export async function checkQoder2apiGatewayRoute(url: string): Promise<string | null> {
  if (canGuardDirectConnection("qoder2api", url)) return null;
  let addresses: Array<{ address: string }>;
  try {
    addresses = await lookupGatewayHost(new URL(url).hostname);
  } catch {
    return "QODER2API_URL host could not be resolved to check it";
  }
  return addresses.some(({ address }) => isCloudMetadataHost(address))
    ? "QODER2API_URL resolves to a cloud-metadata address"
    : null;
}

function resolveRealm(raw = process.env.QODER2API_REALM): string | null {
  const realm = String(raw || "")
    .trim()
    .toLowerCase();
  return REALMS.has(realm) ? realm : null;
}

/** Headers that authenticate to the gateway (its own key and realm), never the connection PAT. */
export function buildQoder2apiGatewayHeaders(): Record<string, string> {
  const headers: Record<string, string> = {};
  const key = String(process.env.QODER2API_KEY || "").trim();
  if (key) headers["Authorization"] = `Bearer ${key}`;
  const realm = resolveRealm();
  if (realm) headers["X-Realm"] = realm;
  return headers;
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
        code: QODER2API_CONFIG_INVALID_CODE,
      },
    }),
    { status: 500, headers: { "Content-Type": "application/json" } }
  );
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

/**
 * Run `dispatch` under the fetch-start budget the base executor uses: the timer only covers the
 * wait for response headers and is cleared once they arrive, so a long stream is governed by the
 * stream idle/active deadlines downstream. A budget of 0 means no deadline (FETCH_TIMEOUT_MS=0).
 */
async function withFetchStartTimeout(
  timeoutMs: number,
  url: string,
  callerSignal: AbortSignal | null | undefined,
  dispatch: (signal: AbortSignal | undefined) => Promise<Response>
): Promise<Response> {
  if (!(timeoutMs > 0)) return dispatch(callerSignal ?? undefined);
  const controller = new AbortController();
  const timer = setTimeout(() => {
    const error = new Error(`Fetch timeout after ${timeoutMs}ms on ${url}`);
    error.name = "TimeoutError";
    controller.abort(error);
  }, timeoutMs);
  const signal = callerSignal
    ? mergeAbortSignals(callerSignal, controller.signal)
    : controller.signal;
  try {
    return await dispatch(signal);
  } finally {
    clearTimeout(timer);
  }
}

export class Qoder2apiExecutor extends BaseExecutor {
  constructor() {
    super("qoder2api", {
      id: "qoder2api",
      baseUrl: `${DEFAULT_BASE_URL}/v1/chat/completions`,
      headers: { "Content-Type": "application/json" },
    });
  }

  /**
   * The gateway host comes from QODER2API_URL, not from a connection `baseUrl`, so the shared
   * dispatch guard would only check its name. Connect through a dispatcher that refuses a
   * cloud-metadata DNS answer as well; loopback and LAN gateways stay reachable. Skipped when a
   * proxy, TLS impersonation or the explicit direct-fetch context carries the request (they
   * resolve the name themselves); execute() checks the name first on those routes
   * ({@link checkQoder2apiGatewayRoute}).
   */
  protected dispatchRequest(
    url: string,
    init: RequestInit,
    credentials: ProviderCredentials
  ): Promise<Response> {
    if (!canGuardDirectConnection(this.provider, url)) {
      return super.dispatchRequest(url, init, credentials);
    }
    const dispatcher = getGuardedDispatcher("block-metadata", new URL(url).hostname);
    return super.dispatchRequest(url, { ...init, dispatcher } as RequestInit, credentials);
  }

  buildUrl(): string {
    return `${resolveQoder2apiBaseUrl()}/v1/chat/completions`;
  }

  /** {@link buildUrl}, refused (throws) when the gateway name fails the route check. */
  private async buildCheckedUrl(): Promise<string> {
    const url = this.buildUrl();
    const refusal = await checkQoder2apiGatewayRoute(url);
    if (refusal) throw new Error(refusal);
    return url;
  }

  buildHeaders(_credentials: ProviderCredentials | null, stream = true): Record<string, string> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...buildQoder2apiGatewayHeaders(),
    };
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
    // Selection keeps legacy `functions` requests off opted-in connections
    // (qoderSupportsLegacyFunctions); a forced or pinned one is refused here, before dispatch:
    // the gateway answers only in the tool form, which such a client does not read.
    if (hasQoderLegacyFunctions(input.body)) {
      return {
        response: legacyFunctionsResponse(),
        url: "qoder2api://legacy-functions",
        headers: {},
        transformedBody: input.body,
      };
    }
    let url: string;
    try {
      url = await this.buildCheckedUrl();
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

    const wireModel = (transformedBody as { model?: unknown } | null)?.model ?? input.model;
    input.log?.info?.("QODER2API", `qoder2api → ${url} (model: ${String(wireModel)})`);

    const init = { method: "POST", headers, body: JSON.stringify(transformedBody) };
    // Same budget as BaseExecutor: FETCH_TIMEOUT_MS, capped for streaming requests.
    const { timeoutMs } = resolveFetchStartTimeout({
      baseTimeoutMs: this.getTimeoutMs(),
      stream: input.stream,
    });
    const response = await withFetchStartTimeout(timeoutMs, url, input.signal, (signal) =>
      this.dispatchRequest(url, { ...init, signal }, input.credentials)
    );
    return { response, url, headers, transformedBody };
  }
}

export default Qoder2apiExecutor;
