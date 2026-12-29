import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-dropped-fields-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.OMNIROUTE_PLUGINS_DIR = path.join(TEST_DATA_DIR, "plugins");

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { clearInflight } = await import("../../open-sse/services/requestDedup.ts");
const { clearPendingRequests } = await import("../../src/lib/usage/usageHistory.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { formatDroppedRequestFields } = await import("../../open-sse/utils/droppedRequestFields.ts");
const originalFetch = globalThis.fetch;

const HEADER = "X-OmniRoute-Dropped-Fields";

async function flushAsyncSideEffects() {
  for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
}

function okResponse(stream: boolean) {
  const completion = {
    id: "chatcmpl-dropped-fields",
    object: stream ? "chat.completion.chunk" : "chat.completion",
    model: "gpt-4o-mini",
    choices: [
      {
        index: 0,
        ...(stream
          ? { delta: { role: "assistant", content: "ok" } }
          : { message: { role: "assistant", content: "ok" } }),
        finish_reason: "stop",
      },
    ],
    usage: { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 },
  };
  return new Response(
    stream ? `data: ${JSON.stringify(completion)}\n\ndata: [DONE]\n\n` : JSON.stringify(completion),
    { headers: { "Content-Type": stream ? "text/event-stream" : "application/json" } }
  );
}

function rejectFields(fields: string[]) {
  return new Response(
    JSON.stringify({
      detail: fields.map((field) => ({
        type: "extra_forbidden",
        loc: ["body", field],
        msg: "Extra inputs are not permitted",
        input: "private-value",
      })),
    }),
    { status: 422, headers: { "Content-Type": "application/json" } }
  );
}

async function run(stream: boolean, body: Record<string, unknown>, rejected: string[]) {
  const sent: Record<string, unknown>[] = [];
  globalThis.fetch = async (_url: string | URL | Request, init: RequestInit = {}) => {
    const payload = JSON.parse(String(init.body)) as Record<string, unknown>;
    sent.push(payload);
    const named = rejected.filter((field) => field in payload);
    return named.length > 0 ? rejectFields(named) : okResponse(stream);
  };
  const request = {
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: "hi" }],
    stream,
    ...body,
  };
  const result = await handleChatCore({
    body: structuredClone(request),
    modelInfo: { provider: "openai", model: "gpt-4o-mini" },
    credentials: { apiKey: "sk-test", providerSpecificData: {} },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(request),
      headers: new Headers({ accept: stream ? "text/event-stream" : "application/json" }),
    },
  } as Parameters<typeof handleChatCore>[0]);
  const response = (result as { response: Response }).response;
  if (stream) await response.text();
  await flushAsyncSideEffects();
  return { response, sent };
}

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  clearInflight();
  clearPendingRequests();
  assert.equal(await waitForCallLogSaves(5_000), true, "call-log writes must finish");
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

for (const stream of [false, true]) {
  const mode = stream ? "streaming" : "non-streaming";

  test(`${mode}: a dropped request field is named in ${HEADER}`, async () => {
    const { response, sent } = await run(stream, { seed: 424242 }, ["seed"]);
    assert.equal(sent.length, 2);
    assert.equal("seed" in sent[1], false);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get(HEADER), "seed");
  });

  test(`${mode}: no ${HEADER} when nothing was dropped`, async () => {
    const { response, sent } = await run(stream, { seed: 424242 }, []);
    assert.equal(sent.length, 1);
    assert.equal(response.headers.get(HEADER), null);
  });
}

test("the header lists field names only, never request values", async () => {
  const { response } = await run(false, { seed: 424242, user: "private-user-id" }, [
    "seed",
    "user",
  ]);
  const value = response.headers.get(HEADER) ?? "";
  assert.equal(value, "seed, user");
  assert.ok(!value.includes("424242"));
  assert.ok(!value.includes("private"));
});

test("formatDroppedRequestFields sorts, dedupes and keeps only safe field names", () => {
  assert.equal(formatDroppedRequestFields([]), null);
  assert.equal(formatDroppedRequestFields(["user", "seed", "seed"]), "seed, user");
  assert.equal(formatDroppedRequestFields(["messages.*.name", "top_k"]), "messages.*.name, top_k");
  assert.equal(formatDroppedRequestFields(["bad\r\nheader", "ok"]), "ok");
});
