import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-responses-cost-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = testDataDir;

const { runNonStreamingProviderLeg } =
  await import("../../open-sse/handlers/chatCore/nonStreamingProviderLeg.ts");
const { maybeWrapForcedNonStreamingResponsesJson } =
  await import("../../open-sse/handlers/chatCore/responsesJsonToSse.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { baseInput, makeExecutorResult } =
  await import("./_helpers/nonStreamingProviderLegFixtures.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Usage = Record<string, unknown>;
const MODEL = "test/model";
const ROUTER_CHAT = "https://eu.openrouter.ai/api/v1/chat/completions";
const ROUTER_RESPONSES = "https://openrouter.ai/api/v1/responses";
const FIXTURES = [
  { id: "call-first", prompt: 100, completion: 12, total: 112, cost: 0.013, amount: "0.013" },
  { id: "call-second", prompt: 200, completion: 26, total: 226, cost: 0.027, amount: "0.027" },
] as const;
type Fixture = (typeof FIXTURES)[number];
type ClientResponse = {
  id: string;
  usage: {
    input_tokens: number;
    output_tokens: number;
    total_tokens: number;
    cost?: number;
    currency?: string;
  };
  usage_metadata?: { amount?: string; other?: string };
};

function usageFor(fixture: Fixture, extra: Usage = { cost: fixture.cost }) {
  return {
    prompt_tokens: fixture.prompt,
    completion_tokens: fixture.completion,
    total_tokens: fixture.total,
    ...extra,
  };
}

function responseUsageFor(fixture: Fixture, extra: Usage) {
  return {
    input_tokens: fixture.prompt,
    output_tokens: fixture.completion,
    total_tokens: fixture.total,
    ...extra,
  };
}

function chatJson(fixture: Fixture, extra: Usage) {
  return {
    id: fixture.id,
    object: "chat.completion",
    model: MODEL,
    created: 1,
    choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
    usage: usageFor(fixture, extra),
  };
}

function nativeJson(fixture: Fixture, extra: Usage) {
  return {
    id: `resp_${fixture.id}`,
    object: "response",
    status: "completed",
    model: MODEL,
    output: [
      {
        id: "msg_fixture",
        type: "message",
        role: "assistant",
        content: [{ type: "output_text", text: "ok" }],
      },
    ],
    usage: responseUsageFor(fixture, extra),
  };
}

function sseEvent(data: unknown, terminate = true) {
  return `data: ${JSON.stringify(data)}${terminate ? "\n\n" : ""}`;
}

function chatSse(fixture: Fixture, extra: Usage, terminate = true) {
  const head = { id: fixture.id, object: "chat.completion.chunk", model: MODEL, created: 1 };
  return [
    sseEvent({
      ...head,
      choices: [{ index: 0, delta: { role: "assistant", content: "ok" }, finish_reason: null }],
    }),
    sseEvent({ ...head, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }),
    sseEvent({ ...head, choices: [], usage: usageFor(fixture, extra) }, terminate),
  ].join("");
}

function nativeSse(fixture: Fixture, extra: Usage, suffix: string) {
  return (
    sseEvent({ type: "response.completed", response: nativeJson(fixture, extra) }, false) + suffix
  );
}

function dataFrames(sse: string) {
  return sse
    .split("\n")
    .filter((line) => line.startsWith("data: ") && line !== "data: [DONE]")
    .map((line) => JSON.parse(line.slice(6)));
}

function completed(sse: string): ClientResponse {
  const frames = dataFrames(sse);
  const terminal = frames.filter((frame) => frame.type === "response.completed");
  assert.equal(terminal.length, 1, "emit exactly one completed response");
  for (const frame of frames.filter((item) => item.type !== "response.completed")) {
    assert.equal(frame.response?.usage_metadata?.amount, undefined);
    assert.equal(frame.response?.usage?.currency, undefined);
  }
  return terminal[0].response;
}

async function convertStream(
  input: string,
  {
    native = false,
    clientFormat = FORMATS.OPENAI_RESPONSES,
    providerUrl = native ? ROUTER_RESPONSES : ROUTER_CHAT,
  }: { native?: boolean; clientFormat?: string; providerUrl?: string } = {}
) {
  const receivedUsage: unknown[] = [];
  const transform = createSSEStream({
    mode: native ? "passthrough" : "translate",
    targetFormat: native ? FORMATS.OPENAI_RESPONSES : FORMATS.OPENAI,
    sourceFormat: clientFormat,
    clientResponseFormat: clientFormat,
    // Custom compatible node: billing currency comes from the actual upstream URL, not its name.
    provider: "openai-compatible-test",
    providerUrl,
    model: MODEL,
    onComplete: ({ usage }) => {
      receivedUsage.push(usage);
    },
  });
  const wire = await new Response(new Response(input).body!.pipeThrough(transform)).text();
  return { wire, receivedUsage };
}

async function convertJson(
  body: object,
  {
    native = false,
    clientFormat = FORMATS.OPENAI_RESPONSES,
    providerUrl = native ? ROUTER_RESPONSES : ROUTER_CHAT,
  }: { native?: boolean; clientFormat?: string; providerUrl?: string } = {}
) {
  const result = await runNonStreamingProviderLeg(
    baseInput({
      model: MODEL,
      provider: "openai-compatible-test",
      sourceFormat: clientFormat,
      targetFormat: native ? FORMATS.OPENAI_RESPONSES : FORMATS.OPENAI,
      clientResponseFormat: clientFormat,
      sourceBody: { model: MODEL, input: "hi" },
      executeProviderRequest: async () => ({ ...makeExecutorResult(body), url: providerUrl }),
    })
  );
  assert.equal(result.kind, "ok");
  return result;
}

function assertTokens(response: ClientResponse, fixture: Fixture) {
  assert.equal(response.usage.input_tokens, fixture.prompt);
  assert.equal(response.usage.output_tokens, fixture.completion);
  assert.equal(response.usage.total_tokens, fixture.total);
}

test("translated Responses SSE emits the per-response amounts and preserves accounting", async () => {
  let total = 0;
  const amounts: string[] = [];
  for (const fixture of FIXTURES) {
    const { wire, receivedUsage } = await convertStream(chatSse(fixture, { cost: fixture.cost }));
    const response = completed(wire);
    assert.equal(response.id, `resp_${fixture.id}`);
    assertTokens(response, fixture);
    assert.equal(response.usage_metadata?.amount, fixture.amount);
    assert.equal(response.usage.currency, "USD");
    assert.equal(response.usage.cost, undefined);
    assert.equal(receivedUsage.length, 1);
    assert.equal((receivedUsage[0] as Usage)?.cost_usd, fixture.cost);
    total += response.usage.total_tokens;
    amounts.push(response.usage_metadata!.amount!);
  }
  assert.equal(total, 338);
  assert.equal(amounts.reduce((sum, amount) => sum + Number(amount), 0).toFixed(3), "0.040");
});

test("Responses JSON and JSON-to-SSE replay preserve per-response amounts, IDs and internal billing", async () => {
  for (const fixture of FIXTURES) {
    const { response, billingUsage } = await convertJson(chatJson(fixture, { cost: fixture.cost }));
    assertTokens(response, fixture);
    assert.ok(response.id.endsWith(fixture.id));
    assert.equal(response.usage_metadata?.amount, fixture.amount);
    assert.equal(response.usage.currency, "USD");
    assert.equal(response.usage.cost, undefined);
    assert.equal((billingUsage as Usage)?.cost_usd, fixture.cost);
    const replay = maybeWrapForcedNonStreamingResponsesJson({
      body: response,
      clientRequestedResponsesStream: true,
      headers: {},
    });
    const terminal = completed(await replay.text());
    assert.equal(terminal.id, response.id);
    assertTokens(terminal, fixture);
    assert.equal(terminal.usage_metadata?.amount, fixture.amount);
    assert.equal(terminal.usage.currency, "USD");
  }
});

test("native Responses JSON and SSE retain IDs and report the correct USD, including the final buffered frame", async () => {
  for (const fixture of FIXTURES) {
    const extra = { cost: fixture.cost };
    const { response, billingUsage } = await convertJson(nativeJson(fixture, extra), {
      native: true,
    });
    assert.equal(response.id, `resp_${fixture.id}`);
    assertTokens(response, fixture);
    assert.equal(response.usage_metadata?.amount, fixture.amount);
    assert.equal(response.usage.currency, "USD");
    assert.equal((billingUsage as Usage)?.cost_usd, fixture.cost);
    for (const suffix of ["", "\n", "\n\n"]) {
      const { wire, receivedUsage } = await convertStream(nativeSse(fixture, extra, suffix), {
        native: true,
      });
      const snapshot = completed(wire);
      assert.equal(snapshot.id, response.id);
      assertTokens(snapshot, fixture);
      assert.equal(snapshot.usage_metadata?.amount, fixture.amount, `${suffix.length} trailing LF`);
      assert.equal(snapshot.usage.currency, "USD", `${suffix.length} trailing LF`);
      assert.equal(receivedUsage.length, 1);
      assert.equal((receivedUsage[0] as Usage)?.cost_usd, fixture.cost);
    }
  }
});

test("native Responses accounting only accepts verified USD, including explicit zero", async () => {
  const fixture = FIXTURES[0];
  const cases: { extra: Usage; providerUrl?: string; amount?: number; ticks?: number }[] = [
    { extra: {} },
    { extra: { cost: -0.013 } },
    { extra: { cost: 0.013, currency: "EUR" } },
    { extra: { cost: 0.013 }, providerUrl: "https://provider.example/v1/responses" },
    {
      extra: { cost: 0.013, currency: "USD" },
      providerUrl: "https://provider.example/v1/responses",
      amount: 0.013,
    },
    { extra: { cost: 0 }, amount: 0 },
    { extra: { cost_in_usd_ticks: 2, cost: 1 }, ticks: 2 },
  ];
  for (const { extra, providerUrl, amount, ticks } of cases) {
    const options = { native: true, providerUrl };
    const json = await convertJson(nativeJson(fixture, extra), options);
    const stream = await convertStream(nativeSse(fixture, extra, "\n"), options);
    assert.equal(stream.receivedUsage.length, 1);
    for (const usage of [json.billingUsage, stream.receivedUsage[0]] as Usage[]) {
      assert.equal(usage.cost_usd, amount, JSON.stringify(extra));
      assert.equal(usage.cost_in_usd_ticks, ticks, JSON.stringify(extra));
    }
  }
});

test("missing, invalid or ambiguous USD is omitted; explicit zero and USD ticks are preserved", async () => {
  const fixture = FIXTURES[0];
  const cases: { usage: Usage; amount?: string; providerUrl?: string }[] = [
    { usage: {} },
    { usage: { cost: "0.013" } },
    { usage: { cost: -0.013 } },
    { usage: { cost: 0.013 }, providerUrl: "https://provider.example/v1/chat/completions" },
    { usage: { cost: 0.013 }, providerUrl: "https://eu.openrouter.ai.example/v1/chat/completions" },
    { usage: { cost: { total: 0.013, currency: "EUR" } } },
    { usage: { cost: 0, cost_currency: "EUR" } },
    { usage: { cost: 0 }, amount: "0" },
    {
      usage: { cost_usd: 0.013 },
      providerUrl: "https://provider.example/v1/chat/completions",
      amount: "0.013",
    },
    {
      usage: { cost: { total: 0.013, currency: "USD" } },
      providerUrl: "https://provider.example/v1/chat/completions",
      amount: "0.013",
    },
    { usage: { cost_in_usd_ticks: 2, cost: 1 }, amount: "0.0000000002" },
  ];
  for (const { usage, amount, providerUrl } of cases) {
    const json = await convertJson(chatJson(fixture, usage), { providerUrl });
    assert.equal(json.response.usage_metadata?.amount, amount, JSON.stringify(usage));
    assert.equal(json.response.usage.currency, amount === undefined ? undefined : "USD");
    const stream = await convertStream(chatSse(fixture, usage, false), { providerUrl });
    assert.equal(completed(stream.wire).usage_metadata?.amount, amount, JSON.stringify(usage));
    assert.equal(completed(stream.wire).usage.currency, amount === undefined ? undefined : "USD");
  }
});

test("Chat Completions retains the existing numeric usage.cost and gains no Responses metadata", async () => {
  const fixture = FIXTURES[0];
  const extra = { cost: fixture.cost };
  const { response, billingUsage } = await convertJson(chatJson(fixture, extra), {
    clientFormat: FORMATS.OPENAI,
  });
  assert.equal(response.usage.cost, fixture.cost);
  assert.equal(response.usage.currency, undefined);
  assert.equal(response.usage_metadata, undefined);
  assert.equal((billingUsage as Usage)?.cost_usd, fixture.cost);
  const { wire } = await convertStream(chatSse(fixture, extra), { clientFormat: FORMATS.OPENAI });
  const frames = dataFrames(wire);
  assert.ok(frames.some((frame) => frame.usage?.cost === fixture.cost));
  assert.ok(frames.every((frame) => frame.usage_metadata === undefined));
});

test("native Responses streaming keeps the amount the provider already sent", async () => {
  const precise = "0.12345678901234567890";
  const cases: { usage: Usage; metadata: Usage }[] = [
    { usage: {}, metadata: { amount: precise } },
    { usage: {}, metadata: { amount: precise, other: "kept" } },
    { usage: { currency: "USD" }, metadata: { amount: precise } },
    { usage: { cost: 0.013 }, metadata: { amount: precise } },
  ];
  for (const { usage, metadata } of cases) {
    const response = { ...nativeJson(FIXTURES[0], usage), usage_metadata: metadata };
    for (const suffix of ["", "\n", "\n\n"]) {
      const { wire } = await convertStream(
        sseEvent({ type: "response.completed", response }, false) + suffix,
        { native: true }
      );
      const snapshot = completed(wire);
      const label = `${JSON.stringify({ usage, metadata })}, ${suffix.length} trailing LF`;
      assert.deepEqual(snapshot.usage_metadata, metadata, label);
      assert.equal(snapshot.usage.currency, usage.currency, label);
    }
  }
});
