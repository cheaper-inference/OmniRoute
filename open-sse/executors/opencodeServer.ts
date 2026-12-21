import { BaseExecutor, type ExecuteInput } from "./base.ts";
import { PROVIDERS } from "../config/constants.ts";
import { buildErrorBody } from "../utils/error.ts";
import {
  OpencodeEventBus,
  type OpencodeMessageInfo,
  type OpencodePart,
} from "../services/opencodeServerEventBus.ts";
import {
  opencodeServerV2AuthHeaders,
  probeOpencodeServerHealth,
  resolveOpencodeServerUrl,
  type OpencodeServerHealth,
} from "../services/opencodeServerEndpoint.ts";
import {
  clearOpencodeServerSettingsCache,
  readOpencodeServerSettings,
  type OpencodeServerSettings,
} from "../services/opencodeServerSettings.ts";
import {
  OpencodeTurnCollector,
  OpencodeV2TurnCollector,
  V2_DENY_ALL_PERMISSIONS,
  buildChatCompletion,
  buildParts,
  buildResponsesPayload,
  buildTurns,
  buildV2Prompt,
  createSseSink,
  createStreamFrames,
  detectWireFormat,
  finalStreamFrames,
  isV2TerminalEvent,
  newId,
  normalizeTools,
  parseCatalog,
  parseToolEnvelope,
  parseV2Catalog,
  toolInstruction,
  turnResultFromParts,
  turnResultFromV2Messages,
  type CatalogPayload,
  type NormalizedTools,
  type OpencodeServerModel,
  type StreamFrames,
  type TurnResult,
  type TurnSinks,
  type V2CatalogPayload,
  type WireFormat,
} from "../services/opencodeServerWire.ts";

// Executor for the local `opencode serve` process (the headless server that the
// opencode CLI itself starts; the TUI is just a client of it, see
// https://opencode.ai/docs/server/).
//
// Why a dedicated executor instead of pointing the opencode-zen executor at a
// local baseUrl: the server does NOT speak the OpenAI wire format. Its API is
// `POST /session` + `POST /session/:id/message` -> { info, parts[] }, with
// `GET /event` (SSE) for live parts. There is no /v1/chat/completions and no
// /v1/models; probing them returns the web app's index.html with HTTP 200, so a
// status-only health probe gives a false positive.
//
// This executor therefore owns the whole translation (OpenAI chat/Responses in,
// opencode session/parts out) and runs IN-PROCESS: there is no sidecar proxy and
// no extra network hop between OmniRoute and the opencode server.
//
// Credentials never reach OmniRoute. The server holds the opencode credential
// and is the only thing that talks to the upstream (https://opencode.ai/inference),
// so connections of this provider need no api key at all.
//
// Two opencode-server behaviours this depends on, both verified against 1.19.2:
//   - `system` accepts a plain string and REPLACES the agent system prompt, and
//     `tools: {}` disables the agent toolset. Without both, every request carries
//     ~6.8k tokens of opencode agent prompt; with them the overhead drops to ~18.
//   - `POST /session/:id/prompt_async` (204) plus `GET /event` gives real token
//     streaming via `message.part.delta` events, terminated by `session.idle`.
//
// Both server API generations are supported. v2 (`opencode serve` 2.x) moved
// every route under `/api/` behind Basic auth (username `opencode`, password
// from OPENCODE_PASSWORD / OPENCODE_SERVER_PASSWORD), sources models from
// `GET /api/model`, runs sessions through `/api/session/:id/prompt` +
// `POST /api/experimental/session/:id/wait` + `GET /api/session/:id/message`
// (or `/api/event` for streaming), and has no per-request system/tools override:
// system prompt and tool protocol go into the prompt text and the session is
// created with a deny-all permission ruleset so tools are never executed.
//
// The executor never starts the server. Spawning a process from the request path
// would make every inference route a process-spawn surface (Hard Rules #15/#17,
// check:route-guard-membership), so `opencode serve` is started by the operator:
// from the dashboard (Providers -> Services -> OpenCode, backed by the local-only
// /api/services/opencode-server/* routes and services/opencodeServerLauncher.ts)
// or by running `opencode serve` themselves. A request that finds no server gets
// a clear 503 instead.

const DEFAULT_TIMEOUT_MS = 180_000;
const CATALOG_TTL_MS = 60_000;
// Upper bound on waiting for the shared /event stream before a streamed turn starts.
const EVENT_READY_TIMEOUT_MS = 5_000;

// Settings come from the dashboard (Providers → local → opencode server) and
// win over the defaults; applyRuntimeSettings() pushes them into
// services/opencodeServerSettings.ts at boot and on every settings save.
export { clearOpencodeServerSettingsCache };

// Refreshed on every requireOpencodeServer() (i.e. before each request) so the
// synchronous helpers below can read it without becoming async themselves.
let resolvedSettings: OpencodeServerSettings = {};

function serverBaseUrl(): string {
  return resolveOpencodeServerUrl(resolvedSettings);
}

function requestTimeoutMs(): number {
  const parsed = Number(process.env.OPENCODE_SERVER_TIMEOUT_MS);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_TIMEOUT_MS;
}

/** No opencode server answers on the configured URL; surfaced to the client as a 503. */
export class OpencodeServerUnavailableError extends Error {
  readonly status = 503;
  constructor(url: string) {
    super(
      `opencode server not running on ${url}: start it from the dashboard (Providers > Services > OpenCode) or run \`opencode serve\``
    );
    this.name = "OpencodeServerUnavailableError";
  }
}

// API generation of the last probed server, read by the event bus to choose
// `/event` (v1) vs `/api/event` + Basic auth (v2). Set on every health probe.
let serverApiMajor: 1 | 2 = 1;

/** Health of the configured server (v1 or v2), or a typed unavailable error. Never spawns. */
export async function requireOpencodeServer(): Promise<OpencodeServerHealth> {
  resolvedSettings = await readOpencodeServerSettings();
  const health = await probeOpencodeServerHealth(serverBaseUrl());
  if (!health) throw new OpencodeServerUnavailableError(serverBaseUrl());
  serverApiMajor = health.apiMajor === 2 ? 2 : 1;
  return health;
}

// Probed on every request (a local GET), so a server that went away gives the
// same clean 503 whether or not the model catalog is still cached.
async function unavailableResponse(): Promise<Response | null> {
  try {
    await requireOpencodeServer();
    return null;
  } catch (error) {
    if (!(error instanceof OpencodeServerUnavailableError)) throw error;
    return errorResponse(error.status, error.message);
  }
}

function errorResponse(status: number, message: string): Response {
  return new Response(JSON.stringify(buildErrorBody(status, message)), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

/**
 * A turn that failed upstream (an `error` on the assistant message, or a
 * `session.error` event) and produced no answer is an error, never an empty
 * successful completion; the status lets combo routing fall back. Only the error
 * name is reported, never opencode's message text (Hard Rule 12).
 */
function failedTurn(result: TurnResult): (Error & { status: number }) | null {
  if (!result.error || result.text.trim()) return null;
  return Object.assign(new Error(`[opencode-server] turn failed (${result.error.name})`), {
    status: result.error.status,
  });
}

type ServerJsonOptions = {
  method?: string;
  body?: unknown;
  signal?: AbortSignal | null;
  timeoutMs?: number;
  /** Attach the v2 server's Basic-auth header (no-op when no password is configured). */
  auth?: boolean;
};

async function serverJson<T>(path: string, options: ServerJsonOptions = {}): Promise<T> {
  const timeout = AbortSignal.timeout(options.timeoutMs ?? requestTimeoutMs());
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;
  const headers: Record<string, string> = {};
  if (options.body !== undefined) headers["content-type"] = "application/json";
  if (options.auth) Object.assign(headers, opencodeServerV2AuthHeaders());
  const response = await fetch(serverBaseUrl() + path, {
    method: options.method || "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    signal,
  });
  const text = await response.text();
  let parsed: unknown = null;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    parsed = null;
  }
  if (!response.ok) {
    // The upstream body is deliberately NOT echoed: it can carry server paths,
    // stack frames or credentials of the local opencode install, and this text
    // ends up in client-visible HTTP / SSE errors (Hard Rule 12).
    const error = new Error(`[opencode-server] ${path} -> ${response.status}`) as Error & {
      status?: number;
    };
    error.status = response.status;
    throw error;
  }
  return parsed as T;
}

const catalog = {
  at: 0,
  apiMajor: 0 as 0 | 1 | 2,
  byModel: new Map<string, OpencodeServerModel>(),
  defaultProvider: "opencode",
};

function catalogIsFresh(apiMajor: 1 | 2): boolean {
  return (
    catalog.apiMajor === apiMajor &&
    Date.now() - catalog.at < CATALOG_TTL_MS &&
    catalog.byModel.size > 0
  );
}

async function loadCatalog(apiMajor: 1 | 2, force = false): Promise<typeof catalog> {
  if (!force && catalogIsFresh(apiMajor)) return catalog;
  const loaded =
    apiMajor === 2
      ? parseV2Catalog(await serverJson<V2CatalogPayload>("/api/model", { auth: true }))
      : parseCatalog(await serverJson<CatalogPayload>("/config/providers"));
  catalog.byModel = loaded.byModel;
  catalog.defaultProvider = loaded.defaultProvider;
  catalog.at = Date.now();
  catalog.apiMajor = apiMajor;
  return catalog;
}

function resolveModel(model: string): OpencodeServerModel {
  const requested = String(model || "").trim();
  if (!requested) throw new Error("[opencode-server] missing model");
  const bare = requested.includes("/")
    ? requested.slice(requested.lastIndexOf("/") + 1)
    : requested;
  return (
    catalog.byModel.get(bare) ||
    catalog.byModel.get(requested) || {
      providerID: catalog.defaultProvider,
      modelID: bare,
      name: bare,
      isFree: true,
      contextLength: 0,
      outputLimit: 0,
      toolCalling: false,
      reasoning: false,
      image: false,
      synthetic: true,
    }
  );
}

const eventBus = new OpencodeEventBus(serverBaseUrl, {
  path: () => (serverApiMajor === 2 ? "/api/event" : "/event"),
  headers: () => (serverApiMajor === 2 ? opencodeServerV2AuthHeaders() : {}),
});

/** Closes the shared /event stream and stops its reconnect loop (tests, shutdown). */
export function closeOpencodeServerEventBus(): void {
  eventBus.close();
}

async function createSession(
  apiMajor: 1 | 2,
  title: string,
  target: OpencodeServerModel
): Promise<string> {
  if (apiMajor === 2) {
    const session = await serverJson<{ data?: { id?: string }; id?: string }>("/api/session", {
      method: "POST",
      auth: true,
      body: {
        title,
        model: { id: target.modelID, providerID: target.providerID },
        permissions: V2_DENY_ALL_PERMISSIONS,
      },
    });
    const id = session?.data?.id || session?.id;
    if (!id) throw new Error("[opencode-server] session creation returned no id");
    return id;
  }
  const session = await serverJson<{ id?: string }>("/session", {
    method: "POST",
    body: { title },
  });
  const id = session?.id;
  if (!id) throw new Error("[opencode-server] session creation returned no id");
  return id;
}

async function destroySession(apiMajor: 1 | 2, sessionID: string): Promise<void> {
  try {
    await serverJson(apiMajor === 2 ? `/api/session/${sessionID}` : `/session/${sessionID}`, {
      method: "DELETE",
      auth: apiMajor === 2,
      timeoutMs: 5000,
    });
  } catch {
    /* best effort */
  }
}

async function abortSession(apiMajor: 1 | 2, sessionID: string): Promise<void> {
  try {
    await serverJson(
      apiMajor === 2 ? `/api/session/${sessionID}/interrupt` : `/session/${sessionID}/abort`,
      {
        method: "POST",
        body: apiMajor === 2 ? undefined : {},
        auth: apiMajor === 2,
        timeoutMs: 5000,
      }
    );
  } catch {
    /* best effort */
  }
}

type RunOptions = TurnSinks & {
  sessionID: string;
  payload: unknown;
  apiMajor?: 1 | 2;
  signal?: AbortSignal | null;
  wait: boolean;
};

// Blocking turn: one POST that returns the finished { info, parts }.
async function runBlockingTurn({
  sessionID,
  payload,
  apiMajor = 1,
  signal,
}: RunOptions): Promise<TurnResult> {
  if (apiMajor === 2) {
    await serverJson(`/api/session/${sessionID}/prompt`, {
      method: "POST",
      body: payload,
      auth: true,
      signal,
    });
    await serverJson(`/api/experimental/session/${sessionID}/wait`, {
      method: "POST",
      auth: true,
      signal,
    });
    const messages = await serverJson<unknown>(`/api/session/${sessionID}/message`, {
      auth: true,
      signal,
    });
    return turnResultFromV2Messages(messages);
  }
  const result = await serverJson<{ info?: OpencodeMessageInfo; parts?: OpencodePart[] }>(
    `/session/${sessionID}/message`,
    { method: "POST", body: payload, signal }
  );
  return turnResultFromParts(result?.info, result?.parts);
}

// Streaming turn: prompt (v1 prompt_async, v2 prompt) and follow the shared
// event stream until the session goes idle, forwarding deltas to the sinks.
async function runStreamingTurn({
  sessionID,
  payload,
  apiMajor = 1,
  signal,
  onText,
  onReasoning,
}: RunOptions): Promise<TurnResult> {
  const v2 = apiMajor === 2;
  const collector = v2
    ? new OpencodeV2TurnCollector({ onText, onReasoning })
    : new OpencodeTurnCollector({ onText, onReasoning });
  let unsubscribe = () => {};
  let rejectRun: ((error: Error) => void) | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  const finished = new Promise<void>((resolve, reject) => {
    rejectRun = reject;
    timer = setTimeout(
      () => reject(new Error("[opencode-server] streaming timeout")),
      requestTimeoutMs()
    );
    timer.unref?.();
    unsubscribe = eventBus.subscribe(sessionID, (event) => {
      collector.handle(event);
      const terminal = v2
        ? isV2TerminalEvent(event)
        : event.type === "session.idle" || event.type === "session.error";
      if (terminal) resolve();
    });
  });

  const onAbort = () => rejectRun?.(new Error("[opencode-server] request aborted"));
  if (signal) {
    if (signal.aborted) onAbort();
    else signal.addEventListener("abort", onAbort, { once: true });
  }

  try {
    // The turn's frames are only seen once the event stream is live (no replay upstream).
    await eventBus.ready(EVENT_READY_TIMEOUT_MS, signal);
    if (v2) {
      await serverJson(`/api/session/${sessionID}/prompt`, {
        method: "POST",
        body: payload,
        auth: true,
        signal,
      });
    } else {
      await serverJson(`/session/${sessionID}/prompt_async`, { method: "POST", body: payload });
    }
    await finished;
  } catch (error) {
    await abortSession(apiMajor, sessionID);
    throw error;
  } finally {
    if (timer) clearTimeout(timer);
    unsubscribe();
    signal?.removeEventListener?.("abort", onAbort);
  }
  return collector.result();
}

function runTurn(options: RunOptions): Promise<TurnResult> {
  return options.wait ? runStreamingTurn(options) : runBlockingTurn(options);
}

type StreamArgs = {
  sessionID: string;
  payload: unknown;
  apiMajor: 1 | 2;
  signal?: AbortSignal | null;
  wireFormat: WireFormat;
  id: string;
  created: number;
  model: string;
  tools: NormalizedTools["tools"];
  toolMode: boolean;
};

// Runs the turn behind an already-returned SSE response. Errors become the same
// sanitized envelope every other route uses, with no raw upstream text (Hard
// Rule 12); the session is always destroyed and the stream always closed.
async function pumpStreamTurn(
  args: StreamArgs,
  frames: StreamFrames,
  sink: ReturnType<typeof createSseSink>
): Promise<void> {
  // With tools the answer may be a tool_calls envelope rather than prose, which
  // is only knowable at the end, so those deltas are buffered.
  const forward =
    (frame: (delta: string) => string) =>
    (delta: string): void => {
      if (!args.toolMode) sink.emit(frame(delta));
    };
  try {
    const result = await runTurn({
      sessionID: args.sessionID,
      payload: args.payload,
      apiMajor: args.apiMajor,
      signal: args.signal,
      onText: forward(frames.text),
      onReasoning: forward(frames.reasoning),
      wait: true,
    });
    const failure = failedTurn(result);
    if (failure) throw failure;
    for (const frame of finalStreamFrames(frames, result, args.tools, args.toolMode)) {
      sink.emit(frame);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    sink.emit(frames.error(buildErrorBody(502, message).error));
  } finally {
    await destroySession(args.apiMajor, args.sessionID);
    sink.close();
  }
}

function jsonResponse(payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

function requestBodyOf(input: ExecuteInput): Record<string, unknown> {
  return input.body && typeof input.body === "object" && !Array.isArray(input.body)
    ? (input.body as Record<string, unknown>)
    : {};
}

function unknownModelError(model: string, apiMajor: 1 | 2): Error {
  return Object.assign(
    new Error(
      `[opencode-server] unknown model "${model}" (not in ${serverBaseUrl()}${
        apiMajor === 2 ? "/api/model" : "/config/providers"
      })`
    ),
    { status: 404 }
  );
}

function joinSystemChunks(chunks: string[]): string {
  return chunks.filter((chunk) => chunk && chunk.trim()).join("\n\n");
}

/**
 * The turn body for the probed server generation. v1 accepts per-request
 * system/tools overrides; v2 applies them at session creation/prompt time
 * instead: deny-all permissions stop tool execution and the system/tool
 * protocol is part of the prompt text.
 */
function buildTurnPayload(
  apiMajor: 1 | 2,
  body: Record<string, unknown>,
  target: OpencodeServerModel,
  normalized: NormalizedTools
): unknown {
  const { systemChunks, turns } = buildTurns(body);
  const extraSystem = joinSystemChunks([
    toolInstruction(normalized),
    String(body.instructions || ""),
  ]);
  if (apiMajor === 2) return buildV2Prompt(body, extraSystem);
  return {
    model: { providerID: target.providerID, modelID: target.modelID },
    system: joinSystemChunks([...systemChunks, extraSystem]) || null,
    tools: {},
    parts: buildParts(turns),
  };
}

type BlockingTurnArgs = {
  sessionID: string;
  payload: unknown;
  apiMajor: 1 | 2;
  signal?: AbortSignal | null;
  wireFormat: WireFormat;
  id: string;
  created: number;
  model: string;
  normalized: NormalizedTools;
  toolMode: boolean;
};

// Blocking request: one turn, then either wire-format payload; the session is
// always destroyed, even when the turn or the translation throws.
async function blockingResponse(args: BlockingTurnArgs): Promise<Response> {
  try {
    const result = await runTurn({
      sessionID: args.sessionID,
      payload: args.payload,
      apiMajor: args.apiMajor,
      signal: args.signal,
      wait: false,
    });
    const failure = failedTurn(result);
    if (failure) return errorResponse(failure.status, failure.message);
    const toolCalls = args.toolMode ? parseToolEnvelope(result.text, args.normalized.tools) : null;
    const text = toolCalls ? "" : result.text;
    const identity = { id: args.id, created: args.created, model: args.model };
    if (args.wireFormat === "responses") {
      return jsonResponse(
        buildResponsesPayload({ ...identity, text, toolCalls, info: result.info })
      );
    }
    return jsonResponse(
      buildChatCompletion({
        ...identity,
        text,
        reasoning: result.reasoning,
        toolCalls,
        info: result.info,
      })
    );
  } finally {
    await destroySession(args.apiMajor, args.sessionID);
  }
}

export class OpencodeServerExecutor extends BaseExecutor {
  constructor() {
    super("opencode-server", PROVIDERS["opencode-server"] || { format: "openai" });
  }

  override buildUrl(): string {
    return `${serverBaseUrl()}${serverApiMajor === 2 ? "/api/session" : "/session"}`;
  }

  /**
   * @executorRecovery native
   * @executorRecoveryReason The body never reaches an OpenAI/Claude/Gemini upstream: it is rebuilt into an opencode session turn (POST /session/:id/message parts), which has no reasoning-effort enum, known-field 400/422 or Gemini thinking-budget surface for the base recovery loop to repair.
   * @executorRecoveryTest tests/unit/opencode-server-executor.test.ts
   */
  override async execute(input: ExecuteInput): Promise<{ response: Response }> {
    const body = requestBodyOf(input);
    const wantsStream = input.stream === true || body.stream === true;
    const wireFormat = detectWireFormat(body, input.clientHeaders);

    const unavailable = await unavailableResponse();
    if (unavailable) return { response: unavailable };
    const apiMajor = serverApiMajor;
    await loadCatalog(apiMajor);
    const target = resolveModel(input.model);
    if (target.synthetic) throw unknownModelError(input.model, apiMajor);

    const model = `opencode-server/${target.modelID}`;
    const created = Math.floor(Date.now() / 1000);
    const id = newId("chatcmpl-");
    const normalized = normalizeTools(body);
    const payload = buildTurnPayload(apiMajor, body, target, normalized);
    const sessionID = await createSession(apiMajor, model, target);
    const toolMode = normalized.tools.length > 0 && normalized.choice !== "none";

    if (!wantsStream) {
      return {
        response: await blockingResponse({
          sessionID,
          payload,
          apiMajor,
          signal: input.signal,
          wireFormat,
          id,
          created,
          model,
          normalized,
          toolMode,
        }),
      };
    }

    return this.streamResponse({
      sessionID,
      payload,
      apiMajor,
      signal: input.signal,
      wireFormat,
      id,
      created,
      model,
      tools: normalized.tools,
      toolMode,
    });
  }

  private streamResponse(args: StreamArgs): { response: Response } {
    const frames = createStreamFrames(args.wireFormat, args);
    const sink = createSseSink();
    const response = new Response(sink.stream, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
    sink.emit(frames.created());
    void pumpStreamTurn(args, frames, sink);
    return { response };
  }
}
