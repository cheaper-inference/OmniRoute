import { bridgeToResponsesSSE, buildResponseJSON } from "../vendor/codex-chatgpt-web/bridge.ts";
import { AsyncEventQueue } from "../vendor/codex-chatgpt-web/event-queue.ts";
import type { AdapterEvent } from "../vendor/codex-chatgpt-web/types.ts";
import {
  buildErrorBody,
  errorResponse as canonicalErrorResponse,
  sanitizeErrorMessage,
} from "../utils/error.ts";
import { drainAwareFailureStatus } from "../utils/drainStatus.ts";
import { PROVIDERS } from "../config/constants.ts";
import { BaseExecutor, type ExecuteInput, type ExecutorExecuteResult } from "./base.ts";
import { CodexAppServerClient, type CodexAppServerClientOptions } from "./codex/appServerClient.ts";
import {
  resolveAppServerConfig,
  resolveThreadStartPolicy,
  type CodexAppServerConfig,
} from "./codex/appServerConfig.ts";
import {
  CODEX_APPSERVER_METHODS,
  mapUsage,
  translateNotification,
  translateToolCall,
  dynamicToolWireName,
  type DynamicToolCallLike,
} from "./codex/appServerEvents.ts";
import { splitCodexReasoningSuffix } from "./codex/reasoningSuffix.ts";
import {
  PERSISTENT_DEADLINE_SUPPORTED,
  PERSISTENT_REASONING_EFFORT,
  asAppServerEligibilityFailure,
  asPersistentValidationFailure,
  evaluateCodexAppServerPersistentEligibility,
  validateCodexAppServerPersistentRequest,
} from "./codex/persistentMode.ts";
import {
  createPersistentResponseId,
  getAppServerPersistentContext,
  invalidateCodexAppServerCapability,
  persistentTurnRegistry,
  probeCodexAppServerPersistentCapability,
} from "./codex/appServerPersistent.ts";
import { stripInvalidSchemaConstructs } from "../translator/helpers/schemaCoercion.ts";

const JSON_HEADERS = { "Content-Type": "application/json" };
const SSE_HEADERS = {
  "Cache-Control": "no-cache, no-transform",
  Connection: "keep-alive",
  "Content-Type": "text/event-stream; charset=utf-8",
};

/** A single text UserInput as accepted by turn/start (text_elements is required). */
interface CodexTextUserInput {
  type: "text";
  text: string;
  text_elements: [];
}

/** An image UserInput as accepted by turn/start: a data: URI or remote URL. */
interface CodexImageUserInput {
  type: "image";
  url: string;
  detail?: CodexImageDetail;
}

type CodexUserInput = CodexTextUserInput | CodexImageUserInput;

const CODEX_IMAGE_DETAILS = ["auto", "low", "high", "original"] as const;
type CodexImageDetail = (typeof CODEX_IMAGE_DETAILS)[number];

/**
 * Flatten an OpenAI Responses request body into the plain prompt text the
 * app-server turn expects. The body's `input` is a string, a single message item,
 * or an array of message items with `content` parts; we concatenate the user-facing
 * text. Image parts are collected separately by `extractPromptImages`; tool parts are
 * replayed through `thread/inject_items`.
 */
export function extractPromptText(body: unknown): string {
  if (!body || typeof body !== "object") return "";
  const input = (body as Record<string, unknown>).input;
  if (typeof input === "string") return input;
  if (input == null) return "";
  const items = Array.isArray(input) ? input : [input];
  const chunks: string[] = [];
  for (const item of items) {
    collectText(item, chunks);
  }
  return chunks.join("\n").trim();
}

function collectText(item: unknown, out: string[]): void {
  if (typeof item === "string") {
    if (item.length > 0) out.push(item);
    return;
  }
  if (!item || typeof item !== "object") return;
  const rec = item as Record<string, unknown>;
  if (typeof rec.text === "string" && rec.text.length > 0) {
    out.push(rec.text);
    return;
  }
  const content = rec.content;
  if (typeof content === "string") {
    if (content.length > 0) out.push(content);
    return;
  }
  if (Array.isArray(content)) {
    for (const part of content) {
      if (part && typeof part === "object") {
        const text = (part as Record<string, unknown>).text;
        if (typeof text === "string" && text.length > 0) out.push(text);
      } else if (typeof part === "string" && part.length > 0) {
        out.push(part);
      }
    }
  }
}

/** Convert one content part to an image input, or null when it is not a usable `input_image`. */
function toImageInput(part: unknown): CodexImageUserInput | null {
  const rec = asRecord(part);
  if (!rec || rec.type !== "input_image") return null;
  const raw = rec.image_url;
  const url = typeof raw === "string" ? raw : asRecord(raw)?.url;
  if (typeof url !== "string" || url.length === 0) return null;
  const image: CodexImageUserInput = { type: "image", url };
  const detail = rec.detail ?? asRecord(raw)?.detail;
  if (CODEX_IMAGE_DETAILS.includes(detail as CodexImageDetail)) {
    image.detail = detail as CodexImageDetail;
  }
  return image;
}

/** The `content` parts of one message item; empty when it carries none. */
function contentParts(item: unknown): unknown[] {
  const content = asRecord(item)?.content;
  return Array.isArray(content) ? content : [];
}

/**
 * Collect the `input_image` parts of a Responses body as app-server image inputs,
 * oldest first, so a vision turn does not silently reach codex as text only (#21963).
 * `image_url` is a string on the Responses wire; the `{ url }` object form is accepted too.
 */
export function extractPromptImages(body: unknown): CodexImageUserInput[] {
  const input = asRecord(body)?.input;
  if (input == null || typeof input === "string") return [];
  const items = Array.isArray(input) ? input : [input];
  return items
    .flatMap(contentParts)
    .map(toImageInput)
    .filter((image): image is CodexImageUserInput => image !== null);
}

/** Optional reasoning effort carried on the Responses body (`reasoning.effort` or `reasoning_effort`). */
function extractEffort(body: unknown): string | undefined {
  if (!body || typeof body !== "object") return undefined;
  const b = body as Record<string, unknown>;
  const reasoning = b.reasoning;
  if (reasoning && typeof reasoning === "object") {
    const effort = (reasoning as Record<string, unknown>).effort;
    if (typeof effort === "string" && effort.length > 0) return effort;
  }
  if (typeof b.reasoning_effort === "string" && b.reasoning_effort.length > 0) {
    return b.reasoning_effort;
  }
  return undefined;
}

/** A codex app-server DynamicToolSpec (experimental-api) advertised on thread/start. */
export interface DynamicToolFunctionSpec {
  type: "function";
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

export interface AppServerToolMaps {
  /** wireName -> {namespace, name} for restoring MCP namespaced calls in the bridge. */
  namespace: Map<string, { namespace: string; name: string }>;
  /** wireNames the bridge must relay as custom_tool_call (freeform, e.g. apply_patch). */
  freeform: Set<string>;
  /** wireNames the bridge must relay as tool_search_call. */
  toolSearch: Set<string>;
  /**
   * codex spec name -> harness wire name, for the entries codex could not accept
   * under the harness's own name (see toCodexDynamicToolName). Absent keys are
   * advertised verbatim and need no translation.
   */
  specToHarness: Map<string, string>;
  /** DynamicToolSpecs to advertise to codex on thread/start (experimental-api). */
  specs: DynamicToolFunctionSpec[];
}

const EMPTY_OBJECT_SCHEMA: Record<string, unknown> = { type: "object", properties: {} };
const FREEFORM_INPUT_SCHEMA: Record<string, unknown> = {
  type: "object",
  properties: { input: { type: "string", description: "Raw tool input." } },
  required: ["input"],
};

/**
 * `thread/start` dynamicTools constraints, verified live against codex-cli 0.172.0
 * (the same WS path that rejected the 2026-11-29 turn, card t_a49bee33):
 *
 * - a wire name starting with `mcp__` is refused with
 *   `-32600 dynamic tool name is reserved: <name>` — codex claims that prefix for
 *   its OWN MCP passthrough, so a harness MCP tool must not be advertised under it
 *   (verified: `mcp__a` and `mcp___a` rejected, `mcp_x` / `Mcp__a__b` accepted);
 * - the name must match `^[a-zA-Z0-9_-]+$` "to match Responses API" (`codex_app.x`
 *   is refused);
 * - every spec needs a `description` field — an EMPTY string is accepted, omission
 *   is a `missing field description` error;
 * - the inputSchema must deserialize into codex's strict JSON Schema struct, so a
 *   deep-truncated harness schema (`enum` / `required` / `anyOf` collapsed to the
 *   string "[MaxDepth]", or an index-keyed object where an array belongs) is
 *   refused with `dynamic tool input schema is not supported for <name>: …`.
 *
 * A harness name codex would refuse is rewritten into a legal one; specToHarness
 * records the mapping so the name codex echoes back on `item/tool/call` is
 * translated to the harness's own name again.
 */
const CODEX_RESERVED_TOOL_NAME_PREFIX = /^mcp_{2,}/;
const CODEX_TOOL_NAME_DISALLOWED = /[^a-zA-Z0-9_-]/g;
const FALLBACK_TOOL_NAME = "tool";

/** Rewrite one harness wire name into a name codex accepts, uniquely per thread. */
function toCodexDynamicToolName(harnessName: string, used: Set<string>): string {
  const base = harnessName.replace(CODEX_TOOL_NAME_DISALLOWED, "_") || FALLBACK_TOOL_NAME;
  // `mcp__server__tool` becomes `mcp_server__tool`, preserving the namespace.
  let candidate = base.replace(CODEX_RESERVED_TOOL_NAME_PREFIX, "mcp_");
  for (let suffix = 2; used.has(candidate); suffix++) {
    // The suffix can introduce a reserved prefix, e.g. `mcp_` + `_2`.
    candidate = `${base}_${suffix}`.replace(CODEX_RESERVED_TOOL_NAME_PREFIX, "mcp_");
  }
  used.add(candidate);
  return candidate;
}

/**
 * Coerce a harness tool schema into a shape codex's DynamicToolSpec accepts.
 * Reuses the repo's shared truncation-placeholder sanitizer: it drops an invalid
 * non-array `enum` / `required` / `anyOf` / `oneOf` / `allOf` / `prefixItems`,
 * replaces a placeholder in a subschema slot (`items`, `additionalProperties`, a
 * `properties` entry, …) with the permissive `{}`, and coerces index-keyed objects
 * back into arrays.
 */
function codexDynamicToolInputSchema(schema: Record<string, unknown>): Record<string, unknown> {
  return asRecord(stripInvalidSchemaConstructs(schema)) ?? EMPTY_OBJECT_SCHEMA;
}

function asRecord(v: unknown): Record<string, unknown> | null {
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
}

/** Replay tool history natively: turn/start's UserInput cannot carry tool results. */
function extractReplayItems(body: unknown): unknown[] | null {
  const input = asRecord(body)?.input;
  const toolTypes = [
    "function_call",
    "function_call_output",
    "custom_tool_call",
    "custom_tool_call_output",
    "tool_search_call",
    "tool_search_output",
  ];
  if (
    !Array.isArray(input) ||
    !input.some((item) => toolTypes.includes(String(asRecord(item)?.type)))
  ) {
    return null;
  }
  return input.map((item) => {
    const message = asRecord(item);
    if (
      !message ||
      typeof message.role !== "string" ||
      (message.type && message.type !== "message")
    ) {
      return item;
    }
    return {
      ...message,
      type: "message",
      // Codex drops system-role history; developer preserves these instructions.
      role: message.role === "system" ? "developer" : message.role,
      content:
        typeof message.content === "string"
          ? [
              {
                type: message.role === "assistant" ? "output_text" : "input_text",
                text: message.content,
              },
            ]
          : message.content,
    };
  });
}

function appServerThreadId(result: { thread?: { id?: unknown }; threadId?: unknown }): string {
  // Codex returns thread.id; retain the legacy top-level threadId fallback.
  if (result && typeof result.thread?.id === "string") return result.thread.id;
  return result && typeof result.threadId === "string" ? result.threadId : "";
}

/**
 * Build the bridge tool maps + the codex dynamicTools specs from the harness's
 * Responses `tools` array. This mirrors chatgpt-web-codex.ts:toolMaps() /
 * parser.ts:buildTools(): every harness tool is exposed to codex FLAT under its
 * wire name ("<namespace>__<name>" for MCP tools) so the round-trip is
 * namespace-preserving (codex echoes the call via item/tool/call; the bridge
 * restores {namespace, name} from `toolNsMap`). Custom (freeform) and tool_search
 * tools are tracked so the bridge relays them as custom_tool_call / tool_search_call.
 */
function buildAppServerToolMaps(body: unknown): AppServerToolMaps {
  const namespace = new Map<string, { namespace: string; name: string }>();
  const freeform = new Set<string>();
  const toolSearch = new Set<string>();
  const specToHarness = new Map<string, string>();
  const specs: DynamicToolFunctionSpec[] = [];
  const usedSpecNames = new Set<string>();

  const rec = asRecord(body);
  const tools = rec && Array.isArray(rec.tools) ? (rec.tools as unknown[]) : [];

  /**
   * Advertise one harness tool to codex. The bridge keeps keying toolNsMap /
   * freeform / toolSearch by the HARNESS wire name (that is what the executor
   * translates an inbound item/tool/call back to), while the spec name is what
   * codex will echo — so a rewritten name is recorded in specToHarness.
   */
  const pushFn = (name: string, description: string, inputSchema: Record<string, unknown>) => {
    const specName = toCodexDynamicToolName(name, usedSpecNames);
    if (specName !== name) specToHarness.set(specName, name);
    specs.push({
      type: "function",
      name: specName,
      description,
      inputSchema: codexDynamicToolInputSchema(inputSchema),
    });
  };

  for (const raw of tools) {
    const t = asRecord(raw);
    if (!t) continue;
    const type = t.type;
    const desc = typeof t.description === "string" ? t.description : "";

    if (type === "function" && typeof t.name === "string") {
      const wireName = t.name;
      pushFn(wireName, desc, asRecord(t.parameters) ?? EMPTY_OBJECT_SCHEMA);
    } else if (type === "namespace" && Array.isArray(t.tools) && typeof t.name === "string") {
      const ns = t.name;
      for (const innerRaw of t.tools as unknown[]) {
        const inner = asRecord(innerRaw);
        if (inner && inner.type === "function" && typeof inner.name === "string") {
          const wireName = `${ns}__${inner.name}`;
          namespace.set(wireName, { namespace: ns, name: inner.name });
          const innerDesc = typeof inner.description === "string" ? inner.description : "";
          pushFn(wireName, innerDesc, asRecord(inner.parameters) ?? EMPTY_OBJECT_SCHEMA);
        }
      }
    } else if (type === "custom" && typeof t.name === "string") {
      const wireName = t.name;
      freeform.add(wireName);
      pushFn(wireName, desc, FREEFORM_INPUT_SCHEMA);
    } else if (type === "tool_search") {
      const wireName = "tool_search";
      toolSearch.add(wireName);
      pushFn(
        wireName,
        desc || "Search for additional tools to load for the next turn.",
        asRecord(t.parameters) ?? {
          type: "object",
          properties: { query: { type: "string" }, limit: { type: "number" } },
          required: ["query"],
        }
      );
    } else if (
      typeof t.name === "string" &&
      type !== "web_search" &&
      type !== "image_generation" &&
      type !== "web_search_preview"
    ) {
      // Any other named, client-executed tool → pass through as a function so the
      // routed model can call it; the bridge relays its call as a function_call.
      pushFn(t.name, desc, asRecord(t.parameters) ?? EMPTY_OBJECT_SCHEMA);
    }
    // web_search / image_generation are OpenAI-hosted server-side tools — not relayable.
  }

  return { namespace, freeform, toolSearch, specToHarness, specs };
}

/**
 * Executor for the Codex app-server WS transport. Drives one turn against a local
 * `codex app-server` over JSON-RPC and re-emits its notifications as OpenAI
 * Responses SSE via the shared bridge.
 *
 * Errors are delivered IN-BAND (an `error` AdapterEvent → `response.failed` SSE
 * frame for streaming, or an error field in the JSON body for non-streaming),
 * never thrown out of execute().
 */
export class CodexAppServerExecutor extends BaseExecutor {
  private readonly clientOptions: CodexAppServerClientOptions;

  /**
   * @param clientOptions transport options (websocketFn, timeouts).
   * @param providerId which provider identity this executor reports as. Defaults
   *   to "codex" so the existing per-connection `codexTransport==="app-server"`
   *   flag path (routed through CodexExecutor for the `codex` provider) keeps its
   *   original identity. The first-class `codex-app-server` sibling passes
   *   "codex-app-server" so logs/quota scoping and the golden executor map reflect
   *   the real provider. Falls back to PROVIDERS.codex when the sibling registry
   *   entry is not present (defensive; both share the codex backend).
   */
  constructor(clientOptions: CodexAppServerClientOptions = {}, providerId = "codex") {
    super(providerId, PROVIDERS[providerId] ?? PROVIDERS.codex);
    this.clientOptions = clientOptions;
  }

  override async execute(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    const psd = input.credentials?.providerSpecificData;
    const config = resolveAppServerConfig(psd);
    if (!config) {
      return errorResponse(
        503,
        "Codex app-server transport is not configured (missing url or token)",
        "codex_app_server_unconfigured"
      );
    }
    // Turn policy (hardened after the #11205 security review): approvalPolicy
    // "never", sandbox "workspace-write", autoApprove off unless the operator
    // opted in — see resolveThreadStartPolicy.
    const policy = resolveThreadStartPolicy(config, psd);

    const promptText = extractPromptText(input.body);
    const promptImages = extractPromptImages(input.body);
    const replayItems = extractReplayItems(input.body);
    const { baseModel, effort: suffixEffort } = splitCodexReasoningSuffix(input.model);
    const persistentValidation = validateCodexAppServerPersistentRequest(input.body);
    const persistentFailure = asPersistentValidationFailure(persistentValidation);
    if (persistentFailure) {
      return {
        response: Response.json(
          buildErrorBody(persistentFailure.status, persistentFailure.message, undefined, {
            code: persistentFailure.code,
          }),
          { status: persistentFailure.status }
        ),
        url: config.url,
      };
    }

    const isPersistent = persistentValidation.ok && persistentValidation.intent.active;
    if (isPersistent) {
      const capabilitySnapshot = await probeCodexAppServerPersistentCapability(config, {
        websocketFn: this.clientOptions.websocketFn,
      });
      const eligibility = evaluateCodexAppServerPersistentEligibility({
        model: baseModel,
        capabilitySnapshot,
      });
      const eligibilityFailure = asAppServerEligibilityFailure(eligibility);
      if (eligibilityFailure) {
        if (eligibilityFailure.code === "persistent_access_revoked") {
          invalidateCodexAppServerCapability(config.url);
        }
        return {
          response: Response.json(
            buildErrorBody(eligibilityFailure.status, eligibilityFailure.message, undefined, {
              code: eligibilityFailure.code,
            }),
            { status: eligibilityFailure.status }
          ),
          url: config.url,
        };
      }
    }

    const bodyEffort = extractEffort(input.body);
    // Explicit model suffix selection (e.g. gpt-5.5-high) represents an explicit
    // user/combo choice and overrides client-injected defaults in the request body (#2331, #14277).
    const effort = isPersistent ? PERSISTENT_REASONING_EFFORT : suffixEffort || bodyEffort;
    const isBackgroundPersistent =
      isPersistent && persistentValidation.ok && persistentValidation.intent.background && !input.stream;
    const persistentMeta = input.persistentContext ?? getAppServerPersistentContext();
    const toolMaps = buildAppServerToolMaps(input.body);
    const hasTools = toolMaps.specs.length > 0;
    const events = new AsyncEventQueue<AdapterEvent>();
    const client = new CodexAppServerClient({
      ...this.clientOptions,
      autoApproveApprovals: policy.autoApprove,
    });

    const run = async (backgroundResponseId?: string): Promise<ExecutorExecuteResult | null> => {
      let terminated = false;
      let handedOffToBackground = false;
      let activeThreadId = "";
      let activeTurnId = "";
      // Resolves when the turn reaches a terminal state (turn/completed, error,
      // or an item/tool/call passthrough). `turn/start` resolving only means the
      // turn was ACCEPTED (status: inProgress) — the model's output arrives later
      // as notifications. run() MUST await this before the finally-block closes
      // the client, otherwise the socket is torn down mid-turn and the event
      // queue never receives its terminal event (the request then hangs until the
      // caller's timeout). See translateNotification: it returns true on the
      // terminal notification, which is where we settle this.
      let settleTurn!: () => void;
      const turnDone = new Promise<void>((resolve) => {
        settleTurn = resolve;
      });
      const markTerminated = () => {
        if (terminated) return;
        terminated = true;
        settleTurn();
      };
      const finishTurn = () => {
        if (terminated) return;
        events.push({ type: "done", endTurn: true });
        events.close();
        markTerminated();
      };
      const failTurn = (err: unknown) => {
        if (terminated) return;
        const message = sanitizeErrorMessage(err instanceof Error ? err.message : err);
        const status = drainAwareFailureStatus(502);
        if (backgroundResponseId) {
          persistentTurnRegistry.markTerminal(backgroundResponseId, {
            status: "failed",
            error: { message, code: "codex_app_server_turn_failed" },
          });
        }
        events.push({
          type: "error",
          message,
          status,
          errorType: status === 499 ? "client_disconnected" : "provider_error",
          code: status === 499 ? "client_disconnected" : "codex_app_server_turn_failed",
        });
        events.close();
        markTerminated();
      };
      // Socket callbacks run outside this function's catch: a push that overflows the event
      // backlog must still end the turn with an error the consumer sees.
      const pushEvent = (event: AdapterEvent) => {
        try {
          events.push(event);
        } catch (err) {
          failTurn(err);
        }
      };
      try {
        // Setup responses and socket closure can arrive in the same frame batch.
        client.onNotification((method, params) => {
          if (terminated) return;
          const p = (params && typeof params === "object" ? params : {}) as Record<string, unknown>;
          if (method === "turn/started") {
            const startedTurn =
              p.turn && typeof p.turn === "object"
                ? (p.turn as Record<string, unknown>)
                : null;
            const startedId =
              typeof startedTurn?.id === "string"
                ? startedTurn.id
                : typeof p.turnId === "string"
                  ? p.turnId
                  : "";
            if (startedId) {
              activeTurnId = startedId;
              if (backgroundResponseId) {
                persistentTurnRegistry.setTurnId(backgroundResponseId, startedId);
              }
            }
          }
          if (backgroundResponseId) {
            if (method === CODEX_APPSERVER_METHODS.agentMessageDelta && typeof p.delta === "string") {
              persistentTurnRegistry.appendText(backgroundResponseId, p.delta);
            } else if (method === CODEX_APPSERVER_METHODS.turnCompleted) {
              const turnObj =
                p.turn && typeof p.turn === "object"
                  ? (p.turn as Record<string, unknown>)
                  : null;
              const rawStatus = typeof turnObj?.status === "string" ? turnObj.status : "completed";
              const termStatus =
                rawStatus === "incomplete"
                  ? "incomplete"
                  : rawStatus === "failed"
                    ? "failed"
                    : rawStatus === "cancelled"
                      ? "cancelled"
                      : "completed";
              const rawIncomplete =
                turnObj?.incomplete_details && typeof turnObj.incomplete_details === "object"
                  ? (turnObj.incomplete_details as Record<string, unknown>)
                  : null;
              const incompleteDetails =
                rawIncomplete && typeof rawIncomplete.reason === "string"
                  ? { reason: rawIncomplete.reason }
                  : termStatus === "incomplete"
                    ? { reason: "reasoning_deadline_exceeded" }
                    : null;
              const rawUsage =
                turnObj?.usage ?? turnObj?.tokenUsage ?? turnObj?.token_usage ?? p.usage;
              const mappedUsage = mapUsage(rawUsage);
              persistentTurnRegistry.markTerminal(backgroundResponseId, {
                status: termStatus,
                usage: mappedUsage ? { ...mappedUsage } : null,
                incompleteDetails,
              });
              markTerminated();
              return;
            } else if (method === "__transport_closed__" || method === CODEX_APPSERVER_METHODS.error) {
              if (method === CODEX_APPSERVER_METHODS.error && p.willRetry === true) return;
              const errRec =
                p.error && typeof p.error === "object"
                  ? (p.error as Record<string, unknown>)
                  : null;
              const rawErrMsg =
                typeof p.reason === "string"
                  ? p.reason
                  : typeof errRec?.message === "string"
                    ? errRec.message
                    : "Codex app-server reported an error";
              persistentTurnRegistry.markTerminal(backgroundResponseId, {
                status: "failed",
                error: {
                  message: sanitizeErrorMessage(rawErrMsg),
                  code: "codex_app_server_turn_failed",
                },
              });
              markTerminated();
              return;
            }
          }
          const isTerminal = translateNotification(method, params, pushEvent);
          if (isTerminal) {
            events.close();
            markTerminated();
          }
        });
        await client.connect(config.url, config.token);
        if (terminated) return null;
        await client.request("initialize", {
          clientInfo: {
            name: "omniroute-codex-app-server",
            title: null,
            version: "1.0",
          },
          // Harness function tools are advertised via thread/start's `dynamicTools`,
          // which is an EXPERIMENTAL app-server field: opt into experimental API so
          // codex accepts it (and can emit the item/tool/call ServerRequest).
          capabilities:
            hasTools || isPersistent ? { experimentalApi: true, requestAttestation: false } : null,
        });
        if (terminated) return null;
        const threadResult = (await client.request("thread/start", {
          cwd: config.cwd,
          // OmniRoute is a router: the HARNESS that consumes OmniRoute owns tool
          // execution and policy. codex must therefore NEVER block a turn waiting
          // on its own interactive approval (approvalPolicy "never"). Its own
          // sandbox defaults to "workspace-write" (hardened after the #11205
          // security review; WAS "danger-full-access") so codex-decided host
          // commands are confined to the turn's cwd tree — widen only via an
          // explicit operator override. Server→client approval prompts (codex's
          // own command/file/permission requests, NOT the harness tool
          // passthrough) are auto-DENIED by the client unless the operator opted
          // into auto-approval (see CodexAppServerClient).
          approvalPolicy: policy.approvalPolicy,
          sandbox: policy.sandbox,
          // INBOUND harness tools → codex. The client tells the app-server which
          // function tools are available for the thread via the `dynamicTools`
          // field on thread/start (a DynamicToolSpec[] under the experimental API,
          // verified from the real codex binary; see appServerEvents.ts). codex
          // then invokes them by sending the `item/tool/call` ServerRequest back
          // to the client (DynamicToolCallParams), which we PASS THROUGH.
          ...(hasTools ? { dynamicTools: toolMaps.specs } : {}),
        })) as { thread?: { id?: unknown }; threadId?: unknown };
        if (terminated) return null;
        const threadId = appServerThreadId(threadResult);
        activeThreadId = threadId;

        // OUTBOUND codex tool call → harness. codex asks us to execute a harness
        // tool via the `item/tool/call` ServerRequest. OmniRoute is a STATELESS
        // ROUTER and CANNOT execute the harness's tool (the tool body lives in the
        // harness downstream). So we PASS IT THROUGH: emit tool_call_* AdapterEvents
        // (the bridge renders a Responses function_call / custom_tool_call /
        // tool_search_call), settle the app-server request with a benign
        // DynamicToolCallResponse so codex does not hang, and COMPLETE the turn.
        // The harness runs the tool and replays the result in a fresh /v1/responses
        // request (the stateless-full-history contract every OmniRoute provider uses).
        client.onToolCall((_id, params, api) => {
          if (terminated) return;
          const toolParams = (
            params && typeof params === "object" ? params : {}
          ) as DynamicToolCallLike;
          // codex echoes the spec name it was given, which differs from the
          // harness wire name whenever the harness used the reserved `mcp__`
          // prefix or a character outside [a-zA-Z0-9_-]. Translate back so the
          // bridge's toolNsMap / freeform / toolSearch keys still match and the
          // harness receives its own tool name.
          const specName = dynamicToolWireName(toolParams.namespace, toolParams.tool);
          const harnessName = toolMaps.specToHarness.get(specName);
          translateToolCall(
            harnessName ? { ...toolParams, namespace: null, tool: harnessName } : toolParams,
            pushEvent
          );
          // Settle the app-server request so the socket does not stall. The router
          // does not have the tool output (the harness will produce it next turn),
          // so we report the passthrough as an unsuccessful in-line result and end
          // the turn — the function_call has already been surfaced to the harness.
          api.respond({
            contentItems: [
              {
                type: "inputText",
                text: "router: tool executed by harness; call surfaced as function_call",
              },
            ],
            success: false,
          });
          finishTurn();
        });

        const onAbort = () => {
          try {
            client.notify("turn/interrupt", { threadId: activeThreadId, turnId: activeTurnId });
          } catch {
            /* interrupt best-effort */
          }
          // Unblock run() so the finally-block can tear down the client. Without
          // this, an aborted request would wait on turnDone until the terminal
          // notification that will never come.
          if (!terminated) {
            events.close();
            markTerminated();
          }
        };
        if (!backgroundResponseId) {
          input.signal?.addEventListener("abort", onAbort, { once: true });
        }

        if (replayItems) {
          await client.request("thread/inject_items", { threadId, items: replayItems });
        }
        if (terminated) return null;
        const turnInput: CodexUserInput[] = replayItems
          ? []
          : [{ type: "text", text: promptText, text_elements: [] }, ...promptImages];

        if (backgroundResponseId) {
          const ownerKeyId = persistentMeta?.ownerKeyId ?? null;
          const nowMs = Date.now();
          persistentTurnRegistry.register({
            responseId: backgroundResponseId,
            ownerKeyId,
            connectionId: input.credentials?.connectionId ?? null,
            model: input.model,
            threadId,
            turnId: activeTurnId,
            deadline:
              (persistentValidation.ok && persistentValidation.intent.deadline) ||
              PERSISTENT_DEADLINE_SUPPORTED,
            noLog: persistentMeta?.noLog === true,
            status: "in_progress",
            textOutput: "",
            usage: null,
            incompleteDetails: null,
            error: null,
            createdAt: nowMs,
            updatedAt: nowMs,
            client,
          });
        }

        const turnResult = (await client.request("turn/start", {
          threadId,
          input: turnInput,
          model: baseModel,
          ...(effort ? { effort } : {}),
        })) as { turn?: { id?: unknown }; turnId?: unknown } | undefined;
        const returnedTurnId =
          typeof turnResult?.turn?.id === "string"
            ? turnResult.turn.id
            : typeof turnResult?.turnId === "string"
              ? turnResult.turnId
              : "";
        if (returnedTurnId) {
          activeTurnId = returnedTurnId;
          if (backgroundResponseId) {
            persistentTurnRegistry.setTurnId(backgroundResponseId, returnedTurnId);
          }
        }

        if (backgroundResponseId) {
          const ownerKeyId = persistentMeta?.ownerKeyId ?? null;
          handedOffToBackground = true;
          void turnDone.finally(() => {
            client.close();
          });
          const snapshot = persistentTurnRegistry.getSnapshot(backgroundResponseId, ownerKeyId);
          return {
            response: new Response(JSON.stringify(snapshot), { status: 200, headers: JSON_HEADERS }),
            url: config.url,
          };
        }

        // `turn/start` resolving only ACCEPTS the turn (status: inProgress). The
        // model's output (agentMessage deltas) and the terminal turn/completed
        // arrive AFTER, as notifications. Wait for the terminal signal before
        // falling through to the finally-block — otherwise client.close() tears
        // down the socket mid-turn and the queue never closes (request hangs).
        await turnDone;
      } catch (err) {
        if (backgroundResponseId && !handedOffToBackground) {
          persistentTurnRegistry.remove(backgroundResponseId);
        }
        failTurn(err);
      } finally {
        if (!handedOffToBackground) {
          client.close();
        }
      }
      return null;
    };

    if (isBackgroundPersistent) {
      const responseId = createPersistentResponseId();
      const bgResult = await run(responseId);
      if (bgResult) return bgResult;
      const collected = await events.collect();
      const failureResponse = nonStreamFailureResponse(collected);
      if (failureResponse) return { response: failureResponse, url: config.url };
      const response = buildResponseJSON(collected, input.model, {
        toolNsMap: toolMaps.namespace,
        freeformToolNames: toolMaps.freeform,
        toolSearchToolNames: toolMaps.toolSearch,
      });
      return {
        response: new Response(JSON.stringify(response), { status: 200, headers: JSON_HEADERS }),
        url: config.url,
      };
    }

    if (!input.stream) {
      const running = run();
      const collected = await events.collect();
      await running;
      const failureResponse = nonStreamFailureResponse(collected);
      if (failureResponse) return { response: failureResponse, url: config.url };
      const response = buildResponseJSON(collected, input.model, {
        toolNsMap: toolMaps.namespace,
        freeformToolNames: toolMaps.freeform,
        toolSearchToolNames: toolMaps.toolSearch,
      });
      return {
        response: new Response(JSON.stringify(response), { status: 200, headers: JSON_HEADERS }),
        url: config.url,
      };
    }

    void run();
    const stream = bridgeToResponsesSSE(
      events,
      input.model,
      toolMaps.namespace,
      toolMaps.freeform,
      toolMaps.toolSearch,
      () => client.close(),
      2_000
    );
    return {
      response: new Response(stream, { status: 200, headers: SSE_HEADERS }),
      url: config.url,
    };
  }
}

/**
 * The failures a non-streaming turn must answer with their own HTTP status, instead
 * of the 200 Responses body that `buildResponseJSON` would wrap them in.
 */
function nonStreamFailureResponse(collected: AdapterEvent[]): Response | null {
  for (const event of collected) {
    if (event.type !== "error") continue;
    // Our own shutdown tore the app-server down under a request that was still
    // in flight: the turn was never really served by the provider. Answer 499
    // (client_disconnected) with the canonical body of the repo's errorResponse
    // helper, so the runtime does not read our own teardown as provider ill
    // health (see open-sse/utils/drainStatus.ts).
    if (event.status === 499) return canonicalErrorResponse(499, event.message);
    // An exhausted account (usageLimitExceeded) has to reach the runtime as a 429:
    // inside a 200 body the combo reads it as a quality failure, skips the quota
    // cooldown and retries every sibling variant of the model (#19255).
    if (event.status === 429) return canonicalErrorResponse(429, event.message);
  }
  return null;
}

function errorResponse(status: number, message: string, code: string): Response {
  return new Response(
    JSON.stringify({
      error: {
        code,
        message: sanitizeErrorMessage(message),
        type: status >= 500 ? "provider_error" : "invalid_request_error",
      },
    }),
    { status, headers: JSON_HEADERS }
  );
}

// re-export config type for consumers/tests
export type { CodexAppServerConfig };
