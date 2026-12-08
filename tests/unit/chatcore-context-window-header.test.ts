import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("context-window-header");
const { BaseExecutor, buildOpenAIResponse, buildRequest, combosDb, handleChat, seedConnection } =
  harness;
const { setModelContextOverride } = await import("../../src/lib/db/modelContextOverrides.ts");

const COMBO = "context-window-fallback";
const MODEL = "gpt-4o-mini";
const CONTENT = "Fallback answered";

test.beforeEach(async () => {
  await harness.resetStorage();
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await seedConnection("deepseek");
  await seedConnection("openai");
  await combosDb.createCombo({
    name: COMBO,
    strategy: "priority",
    models: ["deepseek/deepseek-v4-flash", `openai/${MODEL}`],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
});

test.after(harness.cleanup);

function buildSseResponse() {
  const chunk = {
    id: "chatcmpl_context_window",
    object: "chat.completion.chunk",
    model: MODEL,
    choices: [{ index: 0, delta: { role: "assistant", content: CONTENT }, finish_reason: "stop" }],
  };
  return new Response(`data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n`, {
    headers: { "Content-Type": "text/event-stream" },
  });
}

const scenarios = [
  { name: "SSE", stream: true, upstreamSse: true, expectedWindow: 128_000 },
  { name: "JSON with a model override", stream: false, upstreamSse: false, expectedWindow: 96_000 },
  { name: "SSE converted to JSON", stream: false, upstreamSse: true, expectedWindow: 128_000 },
];

for (const { name, stream, upstreamSse, expectedWindow } of scenarios) {
  test(`${name} advertises the context window of the combo fallback that answered`, async (t) => {
    if (!upstreamSse) assert.equal(setModelContextOverride("openai", MODEL, expectedWindow), true);
    const attempts: string[] = [];
    t.mock.method(globalThis, "fetch", async (url: URL | string) => {
      const host = new URL(url).hostname;
      attempts.push(host);
      if (host === "api.deepseek.com") {
        return Response.json({ error: { message: "upstream unavailable" } }, { status: 500 });
      }
      assert.equal(host, "api.openai.com");
      return upstreamSse ? buildSseResponse() : buildOpenAIResponse(CONTENT, MODEL);
    });

    const response = await handleChat(
      buildRequest({
        body: { model: COMBO, stream, messages: [{ role: "user", content: "hello" }] },
        headers: { Accept: stream ? "text/event-stream" : "application/json" },
      })
    );
    const body = await response.text();

    assert.equal(response.status, 200, body);
    assert.deepEqual(attempts, ["api.deepseek.com", "api.openai.com"]);
    assert.equal(response.headers.get("X-OmniRoute-Provider"), "openai");
    assert.equal(response.headers.get("X-OmniRoute-Model"), MODEL);
    if (stream) {
      assert.match(response.headers.get("Content-Type") ?? "", /^text\/event-stream/);
      assert.match(body, /Fallback answered/);
    } else {
      assert.match(response.headers.get("Content-Type") ?? "", /^application\/json/);
      assert.equal(JSON.parse(body).choices[0].message.content, CONTENT);
    }
    assert.equal(response.headers.get("X-OmniRoute-Context-Window"), String(expectedWindow));
  });
}
