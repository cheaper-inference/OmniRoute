import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tool-limit-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { clearDetectedLimits, getKnownToolLimit, learnToolLimitFromError, parseToolLimitFromError } =
  await import("../../open-sse/services/toolLimitDetector.ts");

// The upstream states its own ceiling in the 400 that refuses the request. The next request to
// that provider has to respect it, or every request with that many tools fails the same way.

const PROVIDER = "groq";
const MODEL = "llama-3.3-70b-versatile";
const originalFetch = globalThis.fetch;
const quiet = { debug() {}, info() {}, warn() {}, error() {} };

test.beforeEach(() => clearDetectedLimits());
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

const refusal = (message: string) =>
  json(400, { error: { message, type: "invalid_request_error" }, request_id: "req_7f3" });

function reply(stream: boolean) {
  const head = { id: "c1", created: 1, model: MODEL };
  if (!stream) {
    return json(200, {
      ...head,
      object: "chat.completion",
      choices: [{ index: 0, message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 4, completion_tokens: 1, total_tokens: 5 },
    });
  }
  const chunk = { ...head, object: "chat.completion.chunk" };
  const events = [
    { ...chunk, choices: [{ index: 0, delta: { role: "assistant", content: "OK" } }] },
    { ...chunk, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] },
  ];
  return new Response(
    events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("") + "data: [DONE]\n\n",
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
}

/** Sends one request with 100 tools and returns how many tools each upstream call carried. */
async function send(stream: boolean, upstream: () => Response) {
  const body = {
    model: MODEL,
    stream,
    messages: [{ role: "user", content: "hello" }],
    tools: Array.from({ length: 100 }, (_, i) => ({
      type: "function",
      function: { name: `tool_${i}`, parameters: { type: "object", properties: {} } },
    })),
  };
  const toolCounts: number[] = [];
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    const sent = JSON.parse(String(init.body || "{}")) as { tools?: unknown[] };
    toolCounts.push(sent.tools?.length ?? 0);
    return upstream();
  }) as typeof fetch;
  try {
    const result = (await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: PROVIDER, model: MODEL, extendedContext: false },
      credentials: { apiKey: "synthetic-key", connectionId: "c1", providerSpecificData: {} },
      log: quiet,
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ accept: stream ? "text/event-stream" : "application/json" }),
      },
    } as unknown as Parameters<typeof handleChatCore>[0])) as {
      success?: boolean;
      status?: number;
      response?: Response;
    };
    if (result.success) await result.response?.text();
    return { result, toolCounts };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

for (const stream of [false, true]) {
  const mode = stream ? "streaming" : "non-streaming";

  test(`${mode}: a tool limit stated in a 400 caps the next request to that provider`, async () => {
    const first = await send(stream, () => refusal("Too many tools. Maximum 64"));
    assert.equal(first.result.status, 400);
    assert.equal(first.toolCounts[0], 100);

    const second = await send(stream, () => reply(stream));
    assert.equal(second.result.success, true);
    assert.deepEqual(second.toolCounts, [64]);
  });

  test(`${mode}: a 400 about something else leaves the tool list alone`, async () => {
    await send(stream, () => refusal("Invalid value for 'tools': the name limit is 64 characters"));
    assert.equal(getKnownToolLimit(PROVIDER), null);

    const second = await send(stream, () => reply(stream));
    assert.deepEqual(second.toolCounts, [100]);
  });
}

test("the whole number after the limit is read, not its last digit", () => {
  assert.equal(parseToolLimitFromError("The tools limit is 64"), 64);
  assert.equal(parseToolLimitFromError("Tool limit: 100"), 100);
  assert.equal(parseToolLimitFromError("Maximum number of tools exceeded: 128"), 128);
});

test("a number that is not a tool count is not read as one", () => {
  for (const text of [
    "Invalid value for 'tools': the name limit is 64 characters",
    "'tools' was rejected and the rate limit allows 20 requests",
    '{"error":{"message":"Too many tools"},"limit_reset":1767225600}',
    "Invalid tools limit: tool names must be at most 64 characters",
    "Tools limit reached, retry after 30 seconds",
    "Number of tools exceeded, wait 20 seconds",
  ]) {
    assert.equal(parseToolLimitFromError(text), null, text);
  }
});

test("the wordings that state a tool count are still learned", () => {
  for (const text of [
    "Too many tools. Maximum 64",
    "'tools': maximum number of items is 64",
    "Maximum number of tools allowed is 64",
    "Maximum number of tools exceeded: 64",
    "Maximum tools limit reached. 100 tools have been provided but the maximum is 64.",
    "The tools limit is 64",
    "Tools limit exceeded: 64",
    "Tools limit reached. Maximum is 64",
  ]) {
    clearDetectedLimits();
    learnToolLimitFromError(PROVIDER, 400, text);
    assert.equal(getKnownToolLimit(PROVIDER), 64, text);
  }
});
