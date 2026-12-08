/**
 * XAI_RESPONSE_LIMIT_HEADERS_ENABLED (opt-in).
 *
 * Grok Build reads `x-grok-context-window` and `x-grok-max-completion-tokens` from every response
 * to upgrade its model limits and to decide when to compact. OmniRoute never set them. With the
 * flag on, a response for a Grok Build caller (it sends `x-grok-client-identifier`) or one served
 * by an xAI provider carries the limits OmniRoute resolved for the model that answered. A limit
 * the catalog does not know is left out, never guessed. Flag off: the headers are not set.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("xai-limit-headers");
const { BaseExecutor, buildOpenAIResponse, buildRequest, handleChat, seedConnection } = harness;
const { setModelContextOverride } = await import("../../src/lib/db/modelContextOverrides.ts");
const { setModelCapabilityOverride } = await import("../../src/lib/db/modelCapabilityOverrides.ts");

const FLAG = "XAI_RESPONSE_LIMIT_HEADERS_ENABLED";
const CONTEXT = "x-grok-context-window";
const MAX_OUT = "x-grok-max-completion-tokens";
const GROK_BUILD = {
  "x-grok-client-identifier": "grok-shell",
  "user-agent": "grok-shell/1.0.41 (linux; x86_64)",
};

let savedFlag: string | undefined;

test.beforeEach(async () => {
  savedFlag = process.env[FLAG];
  delete process.env[FLAG];
  await harness.resetStorage();
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await seedConnection("xai");
  await seedConnection("openai");
});

test.afterEach(() => {
  if (savedFlag === undefined) delete process.env[FLAG];
  else process.env[FLAG] = savedFlag;
});

test.after(harness.cleanup);

function sseResponse(extraHeaders: Record<string, string> = {}) {
  const chunk = {
    id: "chatcmpl_limits",
    object: "chat.completion.chunk",
    model: "grok-4.3",
    choices: [{ index: 0, delta: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
  };
  return new Response(`data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n`, {
    headers: { "Content-Type": "text/event-stream", ...extraHeaders },
  });
}

async function call(
  t: { mock: { method: (...args: never[]) => unknown } },
  opts: {
    model: string;
    stream: boolean;
    headers?: Record<string, string>;
    upstreamHeaders?: Record<string, string>;
  }
) {
  (t.mock.method as (o: object, n: string, f: () => Promise<Response>) => void)(
    globalThis,
    "fetch",
    async () =>
      opts.stream ? sseResponse(opts.upstreamHeaders) : buildOpenAIResponse("ok", "grok-4.3")
  );
  const response = await handleChat(
    buildRequest({
      body: { model: opts.model, stream: opts.stream, messages: [{ role: "user", content: "hi" }] },
      headers: {
        Accept: opts.stream ? "text/event-stream" : "application/json",
        ...opts.headers,
      },
    })
  );
  const body = await response.text();
  assert.equal(response.status, 200, body);
  return response;
}

function setLimits(provider: string, model: string, context: number, maxOut?: number) {
  assert.equal(setModelContextOverride(provider, model, context), true);
  if (maxOut !== undefined) {
    assert.equal(
      setModelCapabilityOverride(`${provider}/${model}`, "max_output_tokens", maxOut),
      true
    );
  }
}

for (const stream of [false, true]) {
  const kind = stream ? "SSE" : "JSON";

  test(`flag off: a Grok Build caller gets no limit headers (${kind})`, async (t) => {
    setLimits("xai", "grok-4.3", 500_000, 131_072);
    const response = await call(t, { model: "xai/grok-4.3", stream, headers: GROK_BUILD });
    assert.equal(response.headers.get(CONTEXT), null);
    assert.equal(response.headers.get(MAX_OUT), null);
  });

  test(`flag on: the context window and max output of the answering model are set (${kind})`, async (t) => {
    process.env[FLAG] = "true";
    setLimits("xai", "grok-4.3", 500_000, 131_072);
    const response = await call(t, { model: "xai/grok-4.3", stream, headers: GROK_BUILD });
    assert.equal(response.headers.get(CONTEXT), "500000");
    assert.equal(response.headers.get(MAX_OUT), "131072");
  });
}

test("flag on: an xAI provider response carries the limits for a caller that is not Grok Build", async (t) => {
  process.env[FLAG] = "true";
  setLimits("xai", "grok-4.3", 500_000, 131_072);
  const response = await call(t, { model: "xai/grok-4.3", stream: false });
  assert.equal(response.headers.get(CONTEXT), "500000");
  assert.equal(response.headers.get(MAX_OUT), "131072");
});

test("flag on: a Grok Build caller served by another provider gets that model's limits", async (t) => {
  process.env[FLAG] = "true";
  setLimits("openai", "gpt-4o-mini", 96_000, 16_384);
  const response = await call(t, {
    model: "openai/gpt-4o-mini",
    stream: false,
    headers: GROK_BUILD,
  });
  assert.equal(response.headers.get(CONTEXT), "96000");
  assert.equal(response.headers.get(MAX_OUT), "16384");
});

test("flag on: another caller on another provider gets no limit headers", async (t) => {
  process.env[FLAG] = "true";
  setLimits("openai", "gpt-4o-mini", 96_000, 16_384);
  const response = await call(t, { model: "openai/gpt-4o-mini", stream: false });
  assert.equal(response.headers.get(CONTEXT), null);
  assert.equal(response.headers.get(MAX_OUT), null);
});

test("flag on: a limit the catalog does not know is left out, not guessed", async (t) => {
  process.env[FLAG] = "true";
  setLimits("xai", "grok-4.3", 500_000);
  const response = await call(t, { model: "xai/grok-4.3", stream: false, headers: GROK_BUILD });
  assert.equal(response.headers.get(CONTEXT), "500000");
  assert.equal(response.headers.get(MAX_OUT), null);
});

test("flag on: a value the upstream already sent is not overwritten (SSE)", async (t) => {
  process.env[FLAG] = "true";
  setLimits("xai", "grok-4.3", 500_000, 131_072);
  const response = await call(t, {
    model: "xai/grok-4.3",
    stream: true,
    headers: GROK_BUILD,
    upstreamHeaders: { [CONTEXT]: "1000000" },
  });
  assert.equal(response.headers.get(CONTEXT), "1000000");
  assert.equal(response.headers.get(MAX_OUT), "131072");
});

function responsesApiResponse(stream: boolean) {
  const completed = {
    id: "resp_limits",
    object: "response",
    model: "grok-4.6",
    status: "completed",
    output: [
      { type: "message", role: "assistant", content: [{ type: "output_text", text: "ok" }] },
    ],
    usage: { input_tokens: 4, output_tokens: 2, total_tokens: 6 },
  };
  if (!stream) {
    return new Response(JSON.stringify(completed), {
      headers: { "Content-Type": "application/json" },
    });
  }
  const events = [
    ["response.created", { type: "response.created", response: { ...completed, output: [] } }],
    ["response.completed", { type: "response.completed", response: completed }],
  ];
  const sse = events.map(([name, data]) => `event: ${name}\ndata: ${JSON.stringify(data)}\n\n`);
  return new Response(sse.join(""), { headers: { "Content-Type": "text/event-stream" } });
}

for (const stream of [false, true]) {
  test(`flag on: a Grok Build Responses call through grok-cli gets the limits (${stream ? "SSE" : "JSON"})`, async (t) => {
    process.env[FLAG] = "true";
    await seedConnection("grok-cli");
    setLimits("grok-cli", "grok-4.6", 500_000, 64_000);
    (t.mock.method as (o: object, n: string, f: () => Promise<Response>) => void)(
      globalThis,
      "fetch",
      async () => responsesApiResponse(stream)
    );
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/responses",
        headers: { ...GROK_BUILD, Accept: stream ? "text/event-stream" : "application/json" },
        body: { model: "grok-cli/grok-4.6", stream, input: "hi" },
      })
    );
    await response.text();
    assert.equal(response.status, 200);
    assert.equal(response.headers.get(CONTEXT), "500000");
    assert.equal(response.headers.get(MAX_OUT), "64000");
  });
}
