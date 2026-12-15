import test from "node:test";
import assert from "node:assert/strict";

import {
  applyConnectionClosePolicy,
  requestWantsConnectionClose,
} from "../../src/shared/utils/connectionClose.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("chat-connection-close-22476");
const { BaseExecutor, cleanup, resetStorage, seedConnection } = harness;
const chatRoute = await import(
  `../../src/app/api/v1/chat/completions/route.ts?case=22476-${Date.now()}`
);

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
});

test.afterEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await cleanup();
});

test("requestWantsConnectionClose parses case-insensitive token lists", () => {
  assert.equal(requestWantsConnectionClose(new Headers({ Connection: "close" })), true);
  assert.equal(requestWantsConnectionClose(new Headers({ Connection: "Keep-Alive, CLOSE" })), true);
  assert.equal(requestWantsConnectionClose(new Headers({ Connection: "keep-alive" })), false);
  assert.equal(requestWantsConnectionClose(new Headers()), false);
});

test("applyConnectionClosePolicy replaces explicit keep-alive on close requests only", async () => {
  const open = new Response("ok", { headers: { Connection: "keep-alive" } });
  const closed = applyConnectionClosePolicy(new Headers({ Connection: "close" }), open);
  assert.equal(closed.headers.get("connection"), "close");
  assert.equal(await closed.text(), "ok");
  assert.equal(open.headers.get("connection"), "keep-alive");

  const keepAlive = new Response("ok", { headers: { Connection: "keep-alive" } });
  const same = applyConnectionClosePolicy(new Headers({ Connection: "keep-alive" }), keepAlive);
  assert.equal(same, keepAlive);
});

test("POST /v1/chat/completions honors Connection: close on a streamed response", async () => {
  await seedConnection("openai", { apiKey: "sk-openai-close" });
  globalThis.fetch = async () =>
    new Response(
      [
        'data: {"id":"c1","object":"chat.completion.chunk","created":1,"model":"gpt-4o-mini","choices":[{"index":0,"delta":{"content":"hi"},"finish_reason":null}]}',
        "",
        'data: {"id":"c1","object":"chat.completion.chunk","created":1,"model":"gpt-4o-mini","choices":[{"index":0,"delta":{},"finish_reason":"stop"}],"usage":{"prompt_tokens":2,"completion_tokens":1,"total_tokens":3}}',
        "",
        "data: [DONE]",
        "",
      ].join("\n"),
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );

  const response = await chatRoute.POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Connection: "close" },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        stream: true,
        messages: [{ role: "user", content: "hi" }],
      }),
    })
  );

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("connection")?.toLowerCase(), "close");
  assert.match(await response.text(), /data: /);
});
