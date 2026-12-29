import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

import {
  CHATGPT_WEB_CODEX_CONNECTOR_NAME,
  CHATGPT_WEB_CODEX_RUNTIME_HEADED,
} from "@/shared/constants/chatgptWebCodex";

import {
  isVerifiedNativeCodexRequest,
  projectCodexRequestTraceMetadata,
} from "../config/codexIdentity.ts";
import { FORMATS } from "../translator/formats.ts";
import {
  buildErrorBody,
  errorResponse as canonicalErrorResponse,
  sanitizeErrorMessage,
} from "../utils/error.ts";
import { drainAwareFailureStatus } from "../utils/drainStatus.ts";
import { createChatGptWebAdapter } from "../vendor/codex-chatgpt-web/adapters/chatgpt-web/index.ts";
import { ChatGptBrowserWorker } from "../vendor/codex-chatgpt-web/adapters/chatgpt-web/browser-worker.ts";
import {
  browserLoginStateExists,
  inspectBrowserLoginCapabilities,
} from "../vendor/codex-chatgpt-web/browser-login.ts";
import { extractChatGptTurnIdentity } from "../vendor/codex-chatgpt-web/adapters/chatgpt-web/environment.ts";
import { bridgeToResponsesSSE, buildResponseJSON } from "../vendor/codex-chatgpt-web/bridge.ts";
import { AsyncEventQueue } from "../vendor/codex-chatgpt-web/event-queue.ts";
import { parseRequest } from "../vendor/codex-chatgpt-web/responses/parser.ts";
import {
  expandPreviousResponseInput,
  rememberResponseState,
} from "../vendor/codex-chatgpt-web/responses/state.ts";
import type {
  AdapterEvent,
  CodexParsedRequest,
  CodexProviderConfig,
} from "../vendor/codex-chatgpt-web/types.ts";
import { BaseExecutor, type ExecuteInput, type ExecutorExecuteResult } from "./base.ts";
import type { ChatProbeIsolatingExecutor } from "./chatProbeIsolation.ts";
import { reasoningEffortOf, requireChatGptWebCodexRoute } from "./chatgpt-web-codex/models.ts";
import {
  connectionRuntimePaths,
  ensureConnectionStorageStateFromCredential,
  readConnectionStorageState,
} from "./chatgpt-web-codex/storageState.ts";
import {
  decodeChatGptWebCodexSecrets,
  encodeChatGptWebCodexSecrets,
} from "./chatgpt-web-codex/credentials.ts";
import { ensureTunnelRuntimeReady } from "./chatgpt-web-codex/tunnelClient.ts";
import { trackChatGptWebCodexRuntime } from "./chatgpt-web-codex/runtime.ts";

const JSON_HEADERS = { "Content-Type": "application/json" };
const SSE_HEADERS = {
  "Cache-Control": "no-cache, no-transform",
  Connection: "keep-alive",
  "Content-Type": "text/event-stream; charset=utf-8",
};

function errorResponse(status: number, message: unknown, code = "chatgpt_web_codex_error") {
  return new Response(
    JSON.stringify(
      buildErrorBody(status, sanitizeErrorMessage(message), undefined, {
        type: status >= 500 ? "provider_error" : "invalid_request_error",
        code,
      })
    ),
    { status, headers: JSON_HEADERS }
  );
}

function wrapped(response: Response, body: unknown): ExecutorExecuteResult {
  return {
    response,
    url: "https://chatgpt.com/?temporary-chat=true",
    headers: {},
    transformedBody: body,
    transport: "chatgpt-web-browser",
  };
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function nativeBody(body: unknown): Record<string, unknown> {
  const source = record(body);
  const copy = { ...source };
  delete copy._nativeCodexPassthrough;
  return copy;
}

function headersFromRecord(values?: Record<string, string> | null): Headers {
  const headers = new Headers();
  for (const [name, value] of Object.entries(values ?? {})) headers.set(name, value);
  return headers;
}

function configuredString(data: Record<string, unknown>, ...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = data[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return undefined;
}

/**
 * The browser to launch. Only the operator chooses it: the server's own environment
 * (CHATGPT_WEB_CODEX_CHROME_PATH, CHROME_PATH) or the known install locations. `explicit`
 * comes from the connection's providerSpecificData — caller input on remote management
 * requests, stored and read again by health checks and inference — so it may only pick
 * one of those, never name another program on the host.
 */
// Playwright's browser cache layout: <browsers-path>/chromium-<rev>/<platform>/<binary>.
// `chromium_headless_shell-*` is deliberately not consulted: the executor needs the full
// browser (a headless shell lacks the features it drives), so a shell-only install reads as
// "no browser" exactly as before.
//
// Paths follow playwright-core 1.65's EXECUTABLE_PATHS. The legacy `chrome-linux`,
// `chrome-mac/Chromium.app` and `chrome-win` layouts stay for caches installed by older
// Playwright releases.
const PLAYWRIGHT_CHROMIUM_LAYOUTS: readonly (readonly string[])[] = [
  ["chrome-linux64", "chrome"],
  ["chrome-linux-arm64", "chrome"],
  ["chrome-linux", "chrome"],
  [
    "chrome-mac-arm64",
    "Google Chrome for Testing.app",
    "Contents",
    "MacOS",
    "Google Chrome for Testing",
  ],
  [
    "chrome-mac-x64",
    "Google Chrome for Testing.app",
    "Contents",
    "MacOS",
    "Google Chrome for Testing",
  ],
  ["chrome-mac", "Chromium.app", "Contents", "MacOS", "Chromium"],
  ["chrome-win64", "chrome.exe"],
  ["chrome-win", "chrome.exe"],
];

/**
 * #21229: the runner-web image installs Chromium through `playwright install chromium`, so the
 * binary lives under `PLAYWRIGHT_BROWSERS_PATH` instead of any system path. Return the newest
 * full-Chromium build found there, or undefined when the cache has none.
 *
 * IO is injected so the revision ordering and layout fallbacks are unit-testable without a
 * Playwright install.
 */
export function pickPlaywrightChromium(
  browsersPath: string | undefined,
  deps: { readdir: (dir: string) => string[]; exists: (candidate: string) => boolean }
): string | undefined {
  const root = browsersPath?.trim();
  if (!root) return undefined;
  let entries: string[];
  try {
    entries = deps.readdir(root);
  } catch {
    return undefined;
  }
  const revisions = entries
    .map((name) => /^chromium-(\d+)$/.exec(name))
    .filter((match): match is RegExpExecArray => match !== null)
    .map((match) => ({ name: match[0], revision: Number(match[1]) }))
    .sort((left, right) => right.revision - left.revision);
  for (const { name } of revisions) {
    for (const layout of PLAYWRIGHT_CHROMIUM_LAYOUTS) {
      const candidate = join(root, name, ...layout);
      if (deps.exists(candidate)) return candidate;
    }
  }
  return undefined;
}

export function detectChromeExecutable(explicit?: string): string | undefined {
  const operatorChoices = [
    process.env.CHATGPT_WEB_CODEX_CHROME_PATH,
    process.env.CHROME_PATH,
    // An explicit PLAYWRIGHT_BROWSERS_PATH (the runner-web/Docker images set it) outranks the
    // hard-coded system locations, and is where `playwright install chromium` puts the binary.
    pickPlaywrightChromium(process.env.PLAYWRIGHT_BROWSERS_PATH, {
      readdir: readdirSync,
      exists: existsSync,
    }),
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    // Windows default install locations, the same set resolveChatGptWebChromeExecutable
    // (utils/chatgptWebExecutorAdapter.ts) accepts; without them Chrome was never found on
    // Windows and the connection could not be added (#18850).
    ...(process.env.PROGRAMFILES
      ? [join(process.env.PROGRAMFILES, "Google", "Chrome", "Application", "chrome.exe")]
      : []),
    ...(process.env["PROGRAMFILES(X86)"]
      ? [join(process.env["PROGRAMFILES(X86)"], "Google", "Chrome", "Application", "chrome.exe")]
      : []),
    ...(process.env.LOCALAPPDATA
      ? [join(process.env.LOCALAPPDATA, "Google", "Chrome", "Application", "chrome.exe")]
      : []),
  ].filter((candidate): candidate is string => Boolean(candidate?.trim()));
  const preferred = explicit?.trim();
  const candidates =
    preferred && operatorChoices.includes(preferred)
      ? [preferred, ...operatorChoices]
      : operatorChoices;
  return candidates.find((candidate) => existsSync(candidate));
}

function responseStateNamespace(connectionId: string, parsed: CodexParsedRequest): string {
  const identity = extractChatGptTurnIdentity(parsed);
  if (!identity.threadId || !identity.turnId) {
    throw new Error("Native Codex thread_id and turn_id are required");
  }
  return `${connectionId}:${identity.threadId}:${identity.turnId}`;
}

function itemType(value: unknown): string {
  if (!value || typeof value !== "object" || Array.isArray(value)) return "";
  const type = (value as Record<string, unknown>).type;
  return typeof type === "string" ? type : "";
}

function itemRole(value: unknown): string {
  if (!value || typeof value !== "object" || Array.isArray(value)) return "";
  const role = (value as Record<string, unknown>).role;
  return typeof role === "string" ? role : "";
}

export function inputHasSelfContainedCodexContinuation(body: Record<string, unknown>): boolean {
  const input = Array.isArray(body.input) ? body.input : [];
  let hasUser = false;
  let hasToolOutput = false;
  for (const item of input) {
    if (itemRole(item) === "user" || itemType(item) === "message") hasUser = true;
    if (itemType(item) === "function_call_output" || itemType(item) === "custom_tool_call_output") {
      hasToolOutput = true;
    }
  }
  return hasUser && hasToolOutput;
}

export function resolveChatGptWebCodexPreviousResponse(
  body: Record<string, unknown>,
  namespace: string
): { body: Record<string, unknown>; ok: boolean } {
  if (typeof body.previous_response_id !== "string" || !body.previous_response_id.trim()) {
    return { body, ok: true };
  }
  const expanded = expandPreviousResponseInput(body, namespace);
  if (expanded !== body) return { body: record(expanded), ok: true };
  if (!inputHasSelfContainedCodexContinuation(body)) return { body, ok: false };
  const next = { ...body };
  delete next.previous_response_id;
  return { body: next, ok: true };
}

export function toolModeRequired(parsed: CodexParsedRequest): boolean {
  if (parsed.options.toolChoice === "none") return false;
  return (parsed.context.tools?.length ?? 0) > 0;
}

function buildProviderConfig(
  input: ExecuteInput,
  parsed: CodexParsedRequest,
  storageStatePath: string,
  connectionId: string
): CodexProviderConfig {
  const data = record(input.credentials.providerSpecificData);
  const route = requireChatGptWebCodexRoute(input.model);
  const paths = connectionRuntimePaths(connectionId);
  const cdpEndpoint =
    configuredString(data, "browserCdpEndpoint") ?? process.env.CHATGPT_WEB_CODEX_CDP_URL;
  const chromeExecutablePath = detectChromeExecutable(
    configuredString(data, "chromeExecutablePath")
  );
  if (!chromeExecutablePath && !cdpEndpoint) {
    throw new Error("No supported Chrome or Chromium executable was found");
  }

  const solAvailable = data.solAvailable !== false;
  const proAvailable = data.proAvailable === true;
  if (route.sol !== solAvailable) {
    throw new Error(
      route.sol
        ? "ChatGPT Sol models are not available for this Luna-only connection"
        : "ChatGPT Luna models are only available for Luna-only connections"
    );
  }
  if (route.pro && !proAvailable) {
    throw new Error(`${route.id} is not available for this non-Pro connection`);
  }

  const hasTools = toolModeRequired(parsed);
  const connector =
    configuredString(data, "connectorName", "appName") ??
    (process.env.CHATGPT_WEB_CODEX_CONNECTOR_NAME?.trim() || CHATGPT_WEB_CODEX_CONNECTOR_NAME);

  parsed.modelId = route.backendModel;
  parsed.options.reasoning = route.effort;

  return {
    adapter: "chatgpt-web",
    baseUrl: "https://chatgpt.com",
    defaultModel: route.backendModel,
    models: [route.backendModel],
    chatgptWeb: {
      appName: connector,
      storageStatePath,
      ...(chromeExecutablePath ? { chromeExecutablePath } : {}),
      ...(cdpEndpoint ? { cdpEndpoint } : {}),
      brokerSocketPath: paths.brokerSocketPath,
      threadEnvironmentStatePath: paths.threadEnvironmentStatePath,
      lunaCheckpointStatePath: paths.lunaCheckpointStatePath,
      headed: CHATGPT_WEB_CODEX_RUNTIME_HEADED,
      localToolsEnabled: hasTools,
      solAvailable,
      proAvailable,
      experimentalBiggerContext: data.experimentalBiggerContext === true,
      autoApproveToolCalls: hasTools,
    },
  };
}

function toolMaps(parsed: CodexParsedRequest) {
  const namespace = new Map<string, { namespace: string; name: string }>();
  const freeform = new Set<string>();
  const toolSearch = new Set<string>();
  for (const tool of parsed.context.tools ?? []) {
    const wireName = tool.namespace ? `${tool.namespace}__${tool.name}` : tool.name;
    if (tool.namespace) namespace.set(wireName, { namespace: tool.namespace, name: tool.name });
    if (tool.freeform) freeform.add(wireName);
    if (tool.toolSearch) toolSearch.add(wireName);
  }
  return { namespace, freeform, toolSearch };
}

export class ChatGptWebCodexExecutor extends BaseExecutor implements ChatProbeIsolatingExecutor {
  // Every turn runs on CHATGPT_TEMPORARY_CHAT_URL and assertTemporaryChatPage checks it.
  readonly chatProbeIsolation = "temporary-chat" as const;

  constructor() {
    super("chatgpt-web-codex", {
      id: "chatgpt-web-codex",
      baseUrl: "https://chatgpt.com",
      format: FORMATS.OPENAI_RESPONSES,
    });
  }

  override async execute(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    const requestTrace = projectCodexRequestTraceMetadata(input.body, input.clientHeaders);
    const traceFields = requestTrace
      ? `request=${input.correlationId ?? "none"} kind=${requestTrace.requestKind} thread=${requestTrace.threadTag} turn=${requestTrace.turnTag} session=${requestTrace.sessionTag ?? "none"} tools=${requestTrace.toolCount}`
      : `request=${input.correlationId ?? "none"}`;
    try {
      input.log?.info?.("CODEX_REQUEST_TRACE", `phase=executor_entered ${traceFields}`);
      const body = record(input.body);
      if (
        input.clientResponseFormat !== FORMATS.OPENAI_RESPONSES ||
        body._nativeCodexPassthrough !== true
      ) {
        return wrapped(
          errorResponse(
            400,
            "ChatGPT Web (Codex) supports only native /v1/responses requests",
            "unsupported_endpoint"
          ),
          input.body
        );
      }
      if (!isVerifiedNativeCodexRequest(body, input.clientHeaders)) {
        return wrapped(
          errorResponse(
            400,
            "ChatGPT Web (Codex) requires a verified Codex client request with thread_id and turn_id",
            "unverified_codex_client"
          ),
          input.body
        );
      }

      const connectionId = input.credentials.connectionId?.trim();
      const encodedCredentials = input.credentials.apiKey?.trim();
      if (!connectionId || !encodedCredentials) {
        return wrapped(
          errorResponse(401, "ChatGPT Web (Codex) connection credentials are missing"),
          input.body
        );
      }
      const secrets = decodeChatGptWebCodexSecrets(encodedCredentials);

      const initialBody = nativeBody(input.body);
      const initialParsed = parseRequest(initialBody);
      const namespace = responseStateNamespace(connectionId, initialParsed);
      const resolvedPrevious = resolveChatGptWebCodexPreviousResponse(initialBody, namespace);
      if (!resolvedPrevious.ok) {
        return wrapped(
          errorResponse(
            409,
            "previous_response_id does not belong to this verified Codex turn",
            "invalid_previous_response_binding"
          ),
          initialBody
        );
      }
      const expandedBody = resolvedPrevious.body;
      const parsed = parseRequest(expandedBody);
      responseStateNamespace(connectionId, parsed);

      const route = requireChatGptWebCodexRoute(input.model);
      input.log?.info?.(
        "CODEX_REQUEST_TRACE",
        `phase=route_validated ${traceFields} model=${route.id}`
      );
      const explicitEffort = reasoningEffortOf(initialBody);
      const normalizedEffort = explicitEffort === "ultra" ? "max" : explicitEffort;
      if (normalizedEffort && normalizedEffort !== route.effort) {
        return wrapped(
          errorResponse(
            400,
            `Requested reasoning effort ${explicitEffort} is incompatible with model ${route.id}`,
            "incompatible_reasoning_effort"
          ),
          initialBody
        );
      }

      // Tool-enabled Codex turns need the tunnel credentials before we touch the
      // browser. Auxiliary title requests have no tools and remain browser-only.
      const routeUsesTools = toolModeRequired(parsed);
      const providerData = record(input.credentials.providerSpecificData);
      const tunnelId =
        configuredString(providerData, "tunnelId") ??
        process.env.CHATGPT_WEB_CODEX_TUNNEL_ID?.trim();
      const runtimeKey = secrets.runtimeKey ?? process.env.CHATGPT_WEB_CODEX_RUNTIME_KEY?.trim();
      if (routeUsesTools && (!tunnelId || !runtimeKey?.trim())) {
        input.log?.warn?.(
          "CODEX_REQUEST_TRACE",
          `phase=tunnel_configuration_missing ${traceFields} tunnel_id_present=${Boolean(tunnelId)} runtime_key_present=${Boolean(runtimeKey?.trim())}`
        );
        throw new Error(
          "Tool-enabled ChatGPT Web (Codex) turns require a saved Tunnel ID and matching runtime key. Update the connection with both values."
        );
      }

      const storageStatePath = ensureConnectionStorageStateFromCredential(connectionId, secrets);
      const cdpEndpoint =
        configuredString(providerData, "browserCdpEndpoint") ??
        process.env.CHATGPT_WEB_CODEX_CDP_URL;
      const chromeExecutablePath = detectChromeExecutable(
        configuredString(providerData, "chromeExecutablePath")
      );
      if (!chromeExecutablePath && !cdpEndpoint) {
        throw new Error("No supported Chrome or Chromium executable was found");
      }
      const runtimePaths = connectionRuntimePaths(connectionId);
      const loginConfig = {
        mode: "browser-only" as const,
        appName:
          configuredString(providerData, "connectorName", "appName") ??
          CHATGPT_WEB_CODEX_CONNECTOR_NAME,
        ...(chromeExecutablePath ? { chromeExecutablePath } : {}),
        ...(cdpEndpoint ? { cdpEndpoint } : {}),
        storageStatePath,
        brokerSocketPath: runtimePaths.brokerSocketPath,
        headed: CHATGPT_WEB_CODEX_RUNTIME_HEADED,
        proAvailable: providerData.proAvailable === true,
        autoApproveToolCalls: false,
      };
      if (!browserLoginStateExists(loginConfig)) {
        const capabilities = await inspectBrowserLoginCapabilities(loginConfig);
        providerData.solAvailable = capabilities.solAvailable;
        providerData.proAvailable = capabilities.proAvailable;
        providerData.browserVerified = true;
        if (chromeExecutablePath) providerData.chromeExecutablePath = chromeExecutablePath;
        if (cdpEndpoint) providerData.browserCdpEndpoint = cdpEndpoint;
        await input.onCredentialsRefreshed?.({
          providerSpecificData: {
            ...record(input.credentials.providerSpecificData),
            solAvailable: capabilities.solAvailable,
            proAvailable: capabilities.proAvailable,
            browserVerified: true,
            ...(chromeExecutablePath ? { chromeExecutablePath } : {}),
            ...(cdpEndpoint ? { browserCdpEndpoint: cdpEndpoint } : {}),
          },
        });
      }
      if (routeUsesTools) {
        input.log?.info?.("CODEX_REQUEST_TRACE", `phase=tunnel_starting ${traceFields}`);
        try {
          await ensureTunnelRuntimeReady({
            tunnelId: tunnelId!,
            runtimeKey: runtimeKey!,
            brokerSocketPath: connectionRuntimePaths(connectionId).brokerSocketPath,
          });
          input.log?.info?.("CODEX_REQUEST_TRACE", `phase=tunnel_ready ${traceFields}`);
        } catch (error) {
          const errorText = sanitizeErrorMessage(error instanceof Error ? error.message : error);
          const failure = /timed out/i.test(errorText)
            ? "timeout"
            : /runtime key|tunnel id/i.test(errorText)
              ? "configuration"
              : /could not launch|startup failed|not become ready/i.test(errorText)
                ? "tunnel_client"
                : "unknown";
          input.log?.warn?.(
            "CODEX_REQUEST_TRACE",
            `phase=tunnel_failed ${traceFields} cause=${failure}`
          );
          throw error;
        }
      }
      const provider = buildProviderConfig(
        {
          ...input,
          credentials: { ...input.credentials, providerSpecificData: providerData },
        },
        parsed,
        storageStatePath,
        connectionId
      );
      const adapter = createChatGptWebAdapter(provider);
      const worker = ChatGptBrowserWorker.forProvider(provider);
      trackChatGptWebCodexRuntime(worker, connectionRuntimePaths(connectionId).brokerSocketPath);
      const maps = toolMaps(parsed);
      const events = new AsyncEventQueue<AdapterEvent>();
      const incoming = {
        headers: headersFromRecord(input.clientHeaders),
        abortSignal: input.signal ?? undefined,
      };
      // The browser may rotate cookies during the turn; hand the new storage state
      // (with the unchanged runtime key) back to the credential store.
      const persistBrowserStorageState = async () => {
        try {
          const storageState = readConnectionStorageState(storageStatePath);
          await input.onCredentialsRefreshed?.({
            apiKey: encodeChatGptWebCodexSecrets({
              storageState,
              runtimeKey: secrets.runtimeKey,
            }),
          });
        } catch (refreshError) {
          input.log?.warn?.(
            "CHATGPT_WEB_CODEX",
            sanitizeErrorMessage(
              refreshError instanceof Error ? refreshError.message : refreshError
            )
          );
        }
      };
      const run = async () => {
        input.log?.info?.("CODEX_REQUEST_TRACE", `phase=browser_turn_started ${traceFields}`);
        try {
          await adapter.runTurn(parsed, incoming, (event) => events.push(event));
          input.log?.info?.("CODEX_REQUEST_TRACE", `phase=browser_turn_returned ${traceFields}`);
        } catch (error) {
          const message = sanitizeErrorMessage(error instanceof Error ? error.message : error);
          const status = drainAwareFailureStatus(502);
          input.log?.warn?.(
            "CODEX_REQUEST_TRACE",
            `phase=browser_turn_failed ${traceFields} status=${status}`
          );
          events.push({
            type: "error",
            message,
            status,
            errorType: status === 499 ? "client_disconnected" : "provider_error",
            code: status === 499 ? "client_disconnected" : "chatgpt_web_codex_turn_failed",
          });
        } finally {
          await persistBrowserStorageState();
          events.close();
        }
      };

      if (!input.stream) {
        const running = run();
        const collected = await events.collect();
        await running;
        const drainFailure = collected.find(
          (event) => event.type === "error" && event.status === 499
        );
        if (drainFailure?.type === "error") {
          // Our own shutdown stopped the ChatGPT Web runtime under a request that
          // was still in flight, so the turn was never really served. Answer 499
          // (client_disconnected) with the canonical body of the repo's
          // errorResponse helper, so the runtime does not read our own teardown as
          // provider ill health. gracefulShutdown.cleanup() stops this runtime via
          // stopChatGptWebCodexRuntime(); see open-sse/utils/drainStatus.ts.
          return wrapped(canonicalErrorResponse(499, drainFailure.message), expandedBody);
        }
        const response = buildResponseJSON(collected, input.model, {
          hideThinkingSummary: parsed.options.hideThinkingSummary,
          toolNsMap: maps.namespace,
          freeformToolNames: maps.freeform,
          toolSearchToolNames: maps.toolSearch,
          compaction: parsed._compactionRequest,
        });
        rememberResponseState(expandedBody, response, { force: true, namespace });
        return wrapped(
          new Response(JSON.stringify(response), { status: 200, headers: JSON_HEADERS }),
          expandedBody
        );
      }

      void run();
      const stream = bridgeToResponsesSSE(
        events,
        input.model,
        maps.namespace,
        maps.freeform,
        maps.toolSearch,
        undefined,
        2_000,
        {
          hideThinkingSummary: parsed.options.hideThinkingSummary,
          compaction: parsed._compactionRequest,
          onTerminal: (status) =>
            input.log?.info?.(
              "CODEX_REQUEST_TRACE",
              `phase=response_terminal ${traceFields} status=${status}`
            ),
          onCompletedResponse: (response) =>
            rememberResponseState(expandedBody, response, { force: true, namespace }),
        }
      );
      return wrapped(new Response(stream, { status: 200, headers: SSE_HEADERS }), expandedBody);
    } catch (error) {
      input.log?.warn?.(
        "CHATGPT_WEB_CODEX",
        sanitizeErrorMessage(error instanceof Error ? error.message : error)
      );
      return wrapped(
        errorResponse(400, error instanceof Error ? error.message : error),
        input.body
      );
    }
  }
}
