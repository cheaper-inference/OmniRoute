import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-qoder-reasoning-"));
process.env.DATA_DIR = testDataDir;

const coreDb = await import("../../src/lib/db/core.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { QoderExecutor } = await import("../../open-sse/executors/qoder.ts");

const FLAG = "QODER_REASONING_PASSTHROUGH";
const MODEL = "qwen3.7-max";
const originalFlag = process.env[FLAG];
const originalFetch = globalThis.fetch;

before(async () => {
  await coreDb.ensureDbInitialized();
});

after(() => {
  if (originalFlag === undefined) delete process.env[FLAG];
  else process.env[FLAG] = originalFlag;
  globalThis.fetch = originalFetch;
  coreDb.resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function history(extra: Array<Record<string, unknown>> = []) {
  return {
    model: MODEL,
    reasoning_effort: "high",
    enable_thinking: true,
    reasoning_budget_tokens: 2048,
    messages: [
      { role: "user", content: "first question" },
      { role: "assistant", content: "first answer", reasoning_content: "plain-turn reasoning" },
      { role: "user", content: "use the tool" },
      {
        role: "assistant",
        content: null,
        reasoning_content: "tool-turn reasoning",
        tool_calls: [
          { id: "call_1", type: "function", function: { name: "lookup", arguments: "{}" } },
        ],
      },
      { role: "tool", tool_call_id: "call_1", content: "result" },
      { role: "user", content: "second question" },
      ...extra,
    ],
  };
}

type Sent = {
  reasoning_effort?: unknown;
  enable_thinking?: unknown;
  reasoning_budget_tokens?: unknown;
  messages: Array<Record<string, unknown>>;
};

/** The body the Qoder HTTP route puts on the wire: translate, prepare, then the executor. */
async function sentToQoder(body: Record<string, unknown>, provider = "qoder"): Promise<Sent> {
  const translated = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    MODEL,
    structuredClone(body),
    false,
    null,
    provider
  );
  const prepared = await prepareUpstreamBody({
    translatedBody: translated,
    rawBody: body,
    modelToCall: MODEL,
    provider,
    targetFormat: FORMATS.OPENAI,
    credentials: {},
    originModel: MODEL,
  } as Parameters<typeof prepareUpstreamBody>[0]);

  let sent: Sent | null = null;
  globalThis.fetch = (async (_url: unknown, init?: { body?: unknown }) => {
    sent = JSON.parse(String(init?.body)) as Sent;
    return new Response("data: [DONE]\n\n", { status: 200 });
  }) as typeof fetch;
  await new QoderExecutor().execute({
    model: MODEL,
    body: prepared,
    stream: false,
    credentials: { apiKey: "dashscope_test_key" },
  } as Parameters<QoderExecutor["execute"]>[0]);
  assert.ok(sent, "the executor must call the upstream");
  return sent;
}

const reasoningOf = (sent: Sent) => sent.messages.map((m) => m.reasoning_content);

test("flag off: assistant reasoning_content is dropped from the Qoder history (today)", async () => {
  delete process.env[FLAG];
  const sent = await sentToQoder(history());
  assert.deepEqual(reasoningOf(sent), [
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
  ]);
});

test("flag off: the reasoning parameters still reach Qoder", async () => {
  delete process.env[FLAG];
  const sent = await sentToQoder(history());
  assert.equal(sent.reasoning_effort, "high");
  assert.equal(sent.enable_thinking, true);
  assert.equal(sent.reasoning_budget_tokens, 2048);
});

test("flag on: plain and tool-call assistant turns keep their reasoning_content", async () => {
  process.env[FLAG] = "true";
  const sent = await sentToQoder(history());
  assert.deepEqual(reasoningOf(sent), [
    undefined,
    "plain-turn reasoning",
    undefined,
    "tool-turn reasoning",
    undefined,
    undefined,
  ]);
});

test("flag on: the reasoning parameters still reach Qoder", async () => {
  process.env[FLAG] = "true";
  const sent = await sentToQoder(history());
  assert.equal(sent.reasoning_effort, "high");
  assert.equal(sent.enable_thinking, true);
  assert.equal(sent.reasoning_budget_tokens, 2048);
});

test("flag on: nothing is invented for assistant turns that carry no reasoning", async () => {
  process.env[FLAG] = "true";
  const body = history();
  for (const message of body.messages)
    delete (message as Record<string, unknown>).reasoning_content;
  const sent = await sentToQoder(body);
  assert.deepEqual(reasoningOf(sent), [
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
  ]);
});

test("flag on: call N and call N+1 send the same bytes for the shared history", async () => {
  process.env[FLAG] = "true";
  const first = await sentToQoder(history());
  const second = await sentToQoder(
    history([
      { role: "assistant", content: "second answer", reasoning_content: "third reasoning" },
      { role: "user", content: "third question" },
    ])
  );
  assert.equal(
    JSON.stringify(second.messages.slice(0, first.messages.length)),
    JSON.stringify(first.messages)
  );
  assert.equal(second.messages[first.messages.length]?.reasoning_content, "third reasoning");
});

test("flag on: other providers still drop assistant reasoning_content", async () => {
  process.env[FLAG] = "true";
  for (const provider of ["mistral", "openai-compatible-example"]) {
    const sent = await sentToQoder(history(), provider);
    assert.deepEqual(
      reasoningOf(sent).filter((value) => value !== undefined),
      [],
      provider
    );
  }
});

test("the flag is off unless it is set", async () => {
  delete process.env[FLAG];
  const { isFeatureFlagEnabled } = await import("../../src/shared/utils/featureFlags.ts");
  const { FEATURE_FLAG_DEFINITIONS } =
    await import("../../src/shared/constants/featureFlagDefinitions.ts");
  const definition = FEATURE_FLAG_DEFINITIONS.find((flag) => flag.key === FLAG);
  assert.ok(definition, `${FLAG} must be a registered feature flag`);
  assert.equal(definition.defaultValue, "false");
  assert.equal(isFeatureFlagEnabled(FLAG), false);
});
