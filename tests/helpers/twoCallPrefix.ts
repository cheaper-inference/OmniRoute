/**
 * Two-call prefix helper: send call N and call N+1 (N plus one assistant tool turn and its tool
 * result) through handleChatCore, capture the bytes handed to the upstream fetch, and compare the
 * part of the body that the upstream prompt cache keys on.
 *
 * Every request in a conversation is correct on its own; a cache breaker shows only when call N+1
 * differs from call N inside the prefix. Import this helper AFTER the test set DATA_DIR: it loads
 * the chat handler lazily, on the first send.
 */
import assert from "node:assert/strict";
import zlib from "node:zlib";

type Json = Record<string, unknown>;
const items = (value: unknown) => value as unknown[];
export type ClientFormat = "openai" | "claude" | "responses";
export type Upstream = { url: string; headers: Record<string, string>; body: Json };

const DEFAULT_LOG = { debug() {}, info() {}, warn() {}, error() {} };

// A reply the handler accepts for each upstream protocol (non-stream).
const REPLY: Record<string, Json> = {
  openai: {
    id: "chatcmpl-1",
    object: "chat.completion",
    model: "m",
    choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
    usage: { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 },
  },
  claude: {
    id: "msg_1",
    type: "message",
    role: "assistant",
    model: "m",
    content: [{ type: "text", text: "ok" }],
    stop_reason: "end_turn",
    usage: { input_tokens: 12, output_tokens: 3 },
  },
  responses: {
    id: "resp_1",
    object: "response",
    status: "completed",
    model: "m",
    output: [
      {
        id: "msg_1",
        type: "message",
        role: "assistant",
        content: [{ type: "output_text", text: "ok", annotations: [] }],
      },
    ],
    usage: { input_tokens: 4, output_tokens: 2, total_tokens: 6 },
  },
};

function decodeBody(init: RequestInit): Json {
  const raw = init.body as unknown;
  if (typeof raw === "string") return JSON.parse(raw);
  const bytes = Buffer.from(raw as Uint8Array);
  const headers = new Headers(init.headers as HeadersInit);
  const encoding = headers.get("content-encoding");
  return JSON.parse((encoding === "gzip" ? zlib.gunzipSync(bytes) : bytes).toString("utf8"));
}

/**
 * Returns send(body): runs one client request through handleChatCore and resolves to what the
 * upstream received. `reply` picks the upstream protocol of the fake answer.
 */
export function chatCoreSender(opts: {
  provider: string;
  model: string;
  endpoint: string;
  credentials: Json;
  reply: "openai" | "claude" | "responses";
  requestHeaders?: Record<string, string>;
  userAgent?: string;
}): (body: Json) => Promise<Upstream> {
  return async (body) => {
    const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
    const originalFetch = globalThis.fetch;
    const seen: Upstream[] = [];
    globalThis.fetch = (async (url: string | URL | Request, init: RequestInit = {}) => {
      seen.push({
        url: String(url),
        headers: Object.fromEntries(new Headers(init.headers as HeadersInit).entries()),
        body: decodeBody(init),
      });
      return new Response(JSON.stringify(REPLY[opts.reply]), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }) as typeof fetch;
    try {
      const result = (await handleChatCore({
        body: structuredClone(body),
        modelInfo: { provider: opts.provider, model: opts.model, extendedContext: false },
        credentials: opts.credentials,
        log: DEFAULT_LOG,
        clientRawRequest: {
          endpoint: opts.endpoint,
          body: structuredClone(body),
          headers: new Headers({ accept: "application/json", ...opts.requestHeaders }),
        },
        userAgent: opts.userAgent ?? "unit-test",
        isCombo: false,
        reasoningTransportFallback: "drop",
      } as unknown as Parameters<typeof handleChatCore>[0])) as { success?: boolean };
      assert.equal(
        result.success,
        true,
        `upstream call failed: ${JSON.stringify(result).slice(0, 300)}`
      );
    } finally {
      globalThis.fetch = originalFetch;
    }
    assert.equal(seen.length, 1, "exactly one upstream request per client call");
    return seen[0];
  };
}

/** The client's next request: the same body plus one assistant tool call and its result. */
export function appendToolTurn(
  format: ClientFormat,
  body: Json,
  turn: { id: string; name: string; args: Json; result: string }
): Json {
  const next = structuredClone(body);
  const args = JSON.stringify(turn.args);
  if (format === "openai") {
    items(next.messages).push(
      {
        role: "assistant",
        content: null,
        tool_calls: [
          { id: turn.id, type: "function", function: { name: turn.name, arguments: args } },
        ],
      },
      { role: "tool", tool_call_id: turn.id, content: turn.result }
    );
  } else if (format === "claude") {
    items(next.messages).push(
      {
        role: "assistant",
        content: [{ type: "tool_use", id: turn.id, name: turn.name, input: turn.args }],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: turn.id, content: turn.result }],
      }
    );
  } else {
    items(next.input).push(
      { type: "function_call", call_id: turn.id, name: turn.name, arguments: args },
      { type: "function_call_output", call_id: turn.id, output: turn.result }
    );
  }
  return next;
}

/** Send call N, then call N+1 built by `next(body)`. */
export async function sendTwoCalls(
  send: (body: Json) => Promise<Upstream>,
  first: Json,
  next: (body: Json) => Json
): Promise<{ first: Upstream; second: Upstream }> {
  const a = await send(first);
  const b = await send(next(first));
  return { first: a, second: b };
}

const bytes = (value: unknown) => JSON.stringify(value);
// The billing line carries `cch=<hash of the whole body>`: it differs on every call by design.
const withoutSignature = (value: unknown) =>
  JSON.stringify(value).replace(/\bcch=[0-9a-f]{5};/g, "cch=;");
// Cache markers move to the new tail on every turn by design; the cached content they sit on must not.
const withoutMarkers = (value: unknown) =>
  JSON.stringify(value, (key, v) => (key === "cache_control" ? undefined : v));
const hasMarker = (value: unknown) => JSON.stringify(value).includes('"cache_control"');

/**
 * Anthropic prefix: tools, system and messages[0..k] where k is the last message of call N that
 * carries a cache breakpoint. tools and system must match byte for byte, markers included, apart
 * from the per-body `cch=` signature in the billing line.
 */
export function assertClaudePrefixStable(a: Upstream, b: Upstream): void {
  const messages = items(a.body.messages);
  const k = messages.map(hasMarker).lastIndexOf(true);
  assert.ok(k >= 0, "call N carries no message cache breakpoint: nothing to keep stable");
  assert.equal(bytes(b.body.tools), bytes(a.body.tools), "tools differ between call N and N+1");
  assert.equal(
    withoutSignature(b.body.system),
    withoutSignature(a.body.system),
    "system differs between call N and N+1"
  );
  assert.equal(
    withoutMarkers(items(b.body.messages).slice(0, k + 1)),
    withoutMarkers(messages.slice(0, k + 1)),
    `messages[0..${k}] differ between call N and N+1`
  );
}

/** Responses prefix: every top-level field except `input`, plus the whole of call N's `input`. */
export function assertResponsesPrefixStable(a: Upstream, b: Upstream): void {
  const { input: rawA, ...restA } = a.body;
  const { input: rawB, ...restB } = b.body;
  const [inputA, inputB] = [items(rawA), items(rawB)];
  assert.equal(bytes(restB), bytes(restA), "top-level fields differ between call N and N+1");
  assert.equal(
    bytes(inputB.slice(0, inputA.length)),
    bytes(inputA),
    "input prefix differs between call N and N+1"
  );
}

/** Chat prefix: every top-level field except `messages`, plus the whole of call N's `messages`. */
export function assertChatPrefixStable(a: Upstream, b: Upstream): void {
  const { messages: rawA, ...restA } = a.body;
  const { messages: rawB, ...restB } = b.body;
  const [messagesA, messagesB] = [items(rawA), items(rawB)];
  assert.equal(bytes(restB), bytes(restA), "top-level fields differ between call N and N+1");
  assert.equal(
    bytes(messagesB.slice(0, messagesA.length)),
    bytes(messagesA),
    "messages prefix differs between call N and N+1"
  );
}
