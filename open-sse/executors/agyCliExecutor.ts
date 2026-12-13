/**
 * agyCliExecutor.ts — the opt-in ACP transport for the `agy` / `antigravity` providers.
 *
 * Antigravity is normally reached over HTTP with a harvested OAuth token. This
 * executor instead drives the operator's own `agy` CLI over ACP
 * (`open-sse/services/agyCliAcp.ts`), which signs its own calls: the account,
 * the quota and the client fingerprint are the CLI's, so there is no token to
 * burn and no request shape to imitate. That is the anti-ban path.
 *
 * It is opt-in and stays opt-in. HTTP remains the default for both provider ids
 * and is untouched by this file:
 *
 *   - `AGY_CLI_TRANSPORT=acp` in the environment, or
 *   - `credentials.providerSpecificData.transport === "acp"` on the connection.
 *
 * The output side is ordinary: agy's reply is re-emitted as the same
 * Antigravity `candidates` frames the HTTP path produces, so response
 * translation, usage accounting and every client format downstream work exactly
 * as they do for HTTP. Nothing about this transport leaks into the caller.
 */

import os from "node:os";

import { buildErrorBody } from "../utils/error.ts";
import { ANTIGRAVITY_DEFAULT_SYSTEM } from "../config/constants.ts";
import {
  AgyTurnError,
  runAgyPrompt,
  type AgyAccountTier,
  type AgyToolCall,
} from "../services/agyCliAcp.ts";
import { inAccount, agyHomeOf, findAgyBinary } from "../services/agyCliPlatform.ts";
import { antigravityBodyToMessages } from "../services/agyPromptRender.ts";
import { classify429, decide429, SHORT_COOLDOWN_MS } from "../services/antigravity429Engine.ts";
import { markConnectionQuotaExhausted } from "./antigravity.ts";
import { getRegisteredConnectionStore } from "../utils/registeredConnectionStore.ts";
import type { ProviderCredentials } from "./base.ts";

// The question lives in `services/agyTransport.ts` so every layer — this
// executor, the usage readers, the provider-limits cache and the model
// discovery route — asks it in one place. Re-exported here because callers and
// tests already import it from this file.
export {
  resolveAgyTransport,
  isAgyAcpConnection,
  assertAgyDirectApiAllowed,
  agyDirectApiBlocked,
  transportOf,
  AgyDirectApiBlocked,
  type AgyTransport,
} from "../services/agyTransport.ts";

/** The tools the client declared, from the translated Antigravity envelope. */
export function declaredTools(body: unknown): Array<Record<string, unknown> & { name: string }> {
  const envelope = isRecord(body) ? body : {};
  const request = isRecord(envelope.request) ? envelope.request : envelope;
  const declarations = Array.isArray(request.tools)
    ? request.tools.flatMap((tool) =>
        isRecord(tool) && Array.isArray(tool.functionDeclarations) ? tool.functionDeclarations : []
      )
    : [];
  return declarations.filter(
    (entry): entry is Record<string, unknown> & { name: string } =>
      isRecord(entry) && typeof entry.name === "string" && entry.name.length > 0
  );
}

/** The declared tools in the shape the bridge lists and agy calls them by. */
export function bridgeTools(body: unknown): Array<Record<string, unknown> & { name?: unknown }> {
  return declaredTools(body).map((tool) => {
    const out: Record<string, unknown> = { name: tool.name };
    if (typeof tool.description === "string") out.description = tool.description;
    // agy reads a tool's arguments from `inputSchema`; the translator writes
    // Gemini's `parameters`, which is the same JSON Schema under another name.
    if (isRecord(tool.parameters)) out.inputSchema = tool.parameters;
    else if (isRecord(tool.inputSchema)) out.inputSchema = tool.inputSchema;
    return out;
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** The model names agy reports for this provider, so a bare id is passed through. */
export function agyModelId(model: string): string {
  return model.replace(/^(?:antigravity|agy|agy-acp)\//, "");
}

// ── Rendering the reply as Antigravity frames ───────────────────────────────

/** One part of an Antigravity candidate, as the response translators read it. */
type CandidatePart = Record<string, unknown>;

function textPart(text: string): CandidatePart {
  return { text };
}

/** Gemini spells a tool call `functionCall`; a proxied caller needs the id too. */
function functionCallPart(call: AgyToolCall, index: number): CandidatePart {
  return {
    functionCall: {
      name: call.name,
      args: isRecord(call.arguments) ? call.arguments : {},
      // agy's own MCP layer does not mint a client-visible id, so one is made
      // here: the caller must be able to send the result back against it.
      id: `agy_call_${index}`,
    },
  };
}

export type AgyReplyParts = {
  parts: CandidatePart[];
  finishReason: string;
};

/**
 * Turn one finished ACP turn into the parts of a single Antigravity candidate.
 *
 * Text and tool calls arrive together when the model narrates a call it is
 * about to make, so both are kept and in that order.
 */
export function replyParts(result: {
  text: string;
  toolCalls: AgyToolCall[];
  stopReason: string;
}): AgyReplyParts {
  const parts: CandidatePart[] = [];
  if (result.text) parts.push(textPart(result.text));
  result.toolCalls.forEach((call, index) => parts.push(functionCallPart(call, index)));
  return { parts, finishReason: finishReasonOf(result.stopReason, parts.length > 0) };
}

/**
 * agy's stop reason as Gemini's `finishReason`.
 *
 * `tool_calls` is what makes the downstream translators open a tool-use block
 * instead of ending the message as prose, so it is decided by whether calls
 * were emitted rather than by agy's own wording.
 */
export function finishReasonOf(stopReason: string, hasToolCalls: boolean): string {
  if (hasToolCalls) return "STOP";
  if (/max[_-]?tokens?|length/i.test(stopReason)) return "MAX_TOKENS";
  if (/refus|block|safety/i.test(stopReason)) return "SAFETY";
  return "STOP";
}

/** One Antigravity SSE frame, as `alt=sse` produces it. */
function sseFrame(response: Record<string, unknown>): string {
  return `data: ${JSON.stringify({ response })}\n\n`;
}

/**
 * A whole turn as an SSE stream.
 *
 * The frame is wrapped in `response` because that is the envelope the HTTP path
 * sends, and `geminiToOpenAIResponse` unwraps it (`chunk.response || chunk`).
 */
export function agySseBody(model: string, reply: AgyReplyParts): string {
  return (
    sseFrame({
      candidates: [
        { content: { role: "model", parts: reply.parts }, finishReason: reply.finishReason },
      ],
      modelVersion: model,
    }) + "data: [DONE]\n\n"
  );
}

/** The same turn as a single non-streaming Antigravity body. */
export function agyJsonBody(model: string, reply: AgyReplyParts): Record<string, unknown> {
  return {
    response: {
      candidates: [
        { content: { role: "model", parts: reply.parts }, finishReason: reply.finishReason },
      ],
      modelVersion: model,
    },
  };
}

// ── The failure surface ─────────────────────────────────────────────────────

/**
 * An agy failure as the response the caller sees.
 *
 * `AgyTurnError` already carries the HTTP status the transport derived from
 * agy's own words (a spent balance is 402, a turned-away system prompt is not a
 * 429 to retry), so this maps it onto exactly that status and never invents one.
 *
 * Hard Rule #12: the body is built by `buildErrorBody()`, never by handing the
 * caller raw error text.
 */
export function agyErrorResponse(error: unknown): Response {
  const status = error instanceof AgyTurnError ? error.status : 502;
  const message =
    error instanceof Error && error.message ? error.message : "agy: the turn failed with no detail";
  const type =
    status === 402 || status === 429
      ? "rate_limit_error"
      : status >= 500
        ? "provider_error"
        : "invalid_request_error";
  return new Response(JSON.stringify(buildErrorBody(status, message, undefined, { type })), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// ── The plan agy reported ───────────────────────────────────────────────────

/** The last tier written per connection, so a turn does not rewrite the row. */
const persistedTier = new Map<string, string>();

/**
 * Keep the plan agy reports on the connection.
 *
 * The badge is display state, not routing state: the write is best-effort and
 * must never fail a turn. It is skipped when the value already matches what
 * this process last wrote, because the credentials snapshot a turn runs with
 * does not refresh between turns — without the guard every turn would rewrite
 * `provider_specific_data` with the same two keys.
 */
function persistAgyTier(
  credentials: ProviderCredentials,
  tier: AgyAccountTier | null | undefined
): void {
  if (!tier?.name) return;
  const connectionId = credentials.connectionId;
  if (!connectionId) return;
  const settings = isRecord(credentials.providerSpecificData)
    ? credentials.providerSpecificData
    : {};
  const known = persistedTier.get(connectionId) ?? settings.agyTier;
  if (typeof known === "string" && known === tier.name) return;
  // The connection store is registered by src/lib/db/providers.ts; the engine
  // reaches the database through it instead of importing src/ (boundary
  // ratchet). A process that never loaded the store simply skips the badge.
  const store = getRegisteredConnectionStore();
  if (!store) return;
  persistedTier.set(connectionId, tier.name);
  void store
    .mergeConnectionProviderSpecificData(connectionId, {
      agyTier: tier.name,
      ...(tier.id ? { agyTierId: tier.id } : {}),
    })
    .catch(() => {
      // A failed badge write is not a failed turn; allow the next one to retry.
      persistedTier.delete(connectionId);
    });
}

// ── Running one request ─────────────────────────────────────────────────────

export type AgyCliRequest = {
  model: string;
  body: unknown;
  stream: boolean;
  credentials: ProviderCredentials;
  provider?: string | null;
  signal?: AbortSignal | null;
};

/** A stable conversation id so successive requests of one chat share a session. */
export function conversationKey(credentials: ProviderCredentials, body: unknown): string {
  const envelope = isRecord(body) ? body : {};
  const request = isRecord(envelope.request) ? envelope.request : envelope;
  if (typeof request.sessionId === "string" && request.sessionId) return request.sessionId;
  if (typeof envelope.sessionId === "string" && envelope.sessionId) return envelope.sessionId;
  // Without one the connection is its own conversation: agy keeps one session
  // per process, and a fresh process per request would lose every turn.
  return `connection:${credentials.connectionId || "default"}`;
}

/**
 * The client's system prompt.
 *
 * The translator leaves Antigravity's own default in `systemInstruction` and
 * moves the client's text into the first user part (#9030), so what survives
 * here is either that default — which is not the client's and must not be
 * replayed to agy as if it were — or a genuine session-level instruction.
 */
export function clientInstructions(system: string): string {
  const text = system.trim();
  if (!text || text === ANTIGRAVITY_DEFAULT_SYSTEM.trim()) return "";
  return text;
}

/**
 * The connection's own egress as proxy variables for the spawned CLI.
 *
 * The CLI runs outside OmniRoute's fetch, so the connection proxy has to be
 * handed to it. Keeping it per connection is what keeps rotating accounts on
 * their own IPs instead of hopping between them.
 */
export async function connectionProxyEnv(connectionId?: string): Promise<Record<string, string>> {
  if (!connectionId) return {};
  const { resolveConnectionProxy } = await import("../services/connectionProxyFetch.ts");
  const raw = (await resolveConnectionProxy(connectionId)) as Record<string, unknown> | null;
  if (!raw) return {};
  const host = typeof raw.host === "string" ? raw.host : "";
  const port = typeof raw.port === "number" ? raw.port : Number(raw.port);
  if (!host || !Number.isFinite(port)) return {};
  const rawScheme = String(raw.protocol ?? raw.scheme ?? raw.type ?? "http").replace(":", "");
  const scheme = rawScheme.startsWith("socks") ? "socks5" : rawScheme;
  const user = typeof raw.username === "string" ? raw.username : "";
  const pass = typeof raw.password === "string" ? raw.password : "";
  const auth = user ? `${encodeURIComponent(user)}:${encodeURIComponent(pass)}@` : "";
  const url = `${scheme}://${auth}${host}:${port}`;
  return { HTTP_PROXY: url, HTTPS_PROXY: url, ALL_PROXY: url };
}

/**
 * Drive one completion through ACP and return the Antigravity response.
 *
 * Both failure layers are reported as responses rather than thrown: agy missing
 * from the host is an operational state with an actionable message, not a crash
 * of the request pipeline.
 */
export async function executeViaAgyCli(
  request: AgyCliRequest
): Promise<{ response: Response; url: string }> {
  const { model, body, stream, credentials, signal } = request;
  const envelope = isRecord(body) ? body : {};
  const inner = isRecord(envelope.request) ? envelope.request : envelope;
  const parsed = antigravityBodyToMessages(body);
  const tools = bridgeTools(body);
  const modelId = agyModelId(model);

  try {
    // The account this connection is signed into, if it has one of its own.
    // `null` is the first account: agy's own home, exactly as before account
    // homes existed, so an upgraded install keeps its history.
    const home = agyHomeOf(credentials);
    // A dedicated provider must never borrow the default home: two connections
    // sharing one sign-in is exactly the multi-account bleed this type avoids.
    if (request.provider?.toLowerCase() === "agy-acp" && !home) {
      throw new AgyTurnError(
        "This ACP connection has no account home. Sign the account in again from the dashboard.",
        400,
        true
      );
    }
    // A CLI installed inside the account's home must be found there.
    const agyPath = findAgyBinary(process.env, home ?? os.homedir());
    const extraEnv = await connectionProxyEnv(credentials.connectionId);
    const result = await inAccount(home, () =>
      runAgyPrompt({
        connectionId: credentials.connectionId || "default",
        conversationId: conversationKey(credentials, body),
        workDir: typeof inner.cwd === "string" ? inner.cwd : process.cwd(),
        model: modelId,
        messages: parsed.messages,
        parts: parsed.messages.at(-1)?.parts ?? [],
        instructions: clientInstructions(parsed.system),
        tools,
        signal: signal ?? undefined,
        agyPath,
        extraEnv,
      })
    );
    const reply = replyParts(result);
    persistAgyTier(credentials, result.tier);
    const url = `agy-cli://${modelId}`;

    if (stream) {
      return {
        response: new Response(agySseBody(model, reply), {
          status: 200,
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        }),
        url,
      };
    }

    return {
      response: new Response(JSON.stringify(agyJsonBody(model, reply)), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
      url,
    };
  } catch (error) {
    // A quota 4xx on this transport has to reach the same resilience layer the
    // HTTP path feeds, or one ACP connection keeps taking requests the account
    // cannot serve. The error already carries the status that decision needs.
    if (error instanceof AgyTurnError && error.status === 429) {
      markConnectionQuotaExhausted(
        credentials.connectionId || "default",
        quotaCooldownMs(error.message),
        modelId
      );
    }
    return { response: agyErrorResponse(error), url: "agy-cli://error" };
  }
}

/**
 * How long a quota failure should keep a model unselected.
 *
 * `decide429` owns the numbers, so the same message the HTTP path classifies
 * lands on the same cooldown: a bare 429 that names no quota is a short switch
 * of account, and a spent quota is the full one.
 */
export function quotaCooldownMs(message: string): number {
  const decision = decide429(classify429(message), null);
  return decision.retryAfterMs ?? SHORT_COOLDOWN_MS;
}
