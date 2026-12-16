import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:net";
import test from "node:test";

import {
  getRealtimeAdapter,
  isRealtimeModel,
  listRealtimeProviders,
} from "../../open-sse/services/realtime/adapter.ts";

const model = "gpt-realtime";
const adapter = getRealtimeAdapter("openai");
assert.ok(adapter);

test("only registered provider and conversation models use native Realtime", () => {
  assert.deepEqual(listRealtimeProviders(model), ["openai"]);
  assert.deepEqual(listRealtimeProviders("gpt-realtime-2.1-mini"), ["openai"]);
  assert.equal(isRealtimeModel("openai", "openai/gpt-realtime-2.1"), true);
  assert.equal(isRealtimeModel("openai", "gpt-realtime-mini-2025-10-06"), false);
  assert.equal(isRealtimeModel("openai", "gpt-4o-realtime-preview"), false);
  assert.equal(isRealtimeModel("openai", "gpt-realtime-translate"), false);
  assert.equal(isRealtimeModel("openai", "gpt-realtime-whisper"), false);
  assert.equal(isRealtimeModel("openai", "gpt-live-1.1"), false);
  assert.equal(isRealtimeModel("openai-compatible", model), false);
  assert.equal(getRealtimeAdapter("gemini"), undefined);
  assert.equal(getRealtimeAdapter("__proto__"), undefined);
});

test("inspects native events for model pinning and per-response policy", () => {
  const update = (audio: object) => ({ type: "session.update", session: { audio } });
  const autoVAD = update({ input: { turn_detection: { type: "server_vad" } } });
  const manualVAD = update({
    input: { turn_detection: { type: "server_vad", create_response: false } },
  });
  const idleVAD = update({
    input: { turn_detection: { type: "server_vad", create_response: false, idle_timeout_ms: 100 } },
  });
  const unrestricted = { allowAutomaticResponses: true };

  assert.equal(adapter.classifyClientMessage(autoVAD, model), "reject");
  assert.equal(adapter.classifyClientMessage(autoVAD, model, unrestricted), "forward");
  assert.equal(adapter.classifyClientMessage(manualVAD, model), "forward");
  assert.equal(adapter.classifyClientMessage(idleVAD, model), "reject");
  assert.equal(
    adapter.classifyClientMessage(
      update({ input: { transcription: { model: "gpt-transcribe" } } }),
      model,
      unrestricted
    ),
    "reject"
  );
  for (const [type, field] of [
    ["session.update", "session"],
    ["response.create", "response"],
  ]) {
    const event = { type, [field]: { model: "gpt-realtime-2.1" } };
    assert.equal(adapter.classifyClientMessage(event, model, unrestricted), "reject");
  }
  assert.equal(adapter.classifyClientMessage({ type: "response.create" }, model), "response");
  for (const [type, field, onSuccess] of [
    ["session.update", "session", "forward"],
    ["response.create", "response", "response"],
  ]) {
    const event = (toolType: string) => ({ type, [field]: { tools: [{ type: toolType }] } });
    assert.equal(adapter.classifyClientMessage(event("function"), model, unrestricted), onSuccess);
    assert.equal(adapter.classifyClientMessage(event("mcp"), model, unrestricted), "reject");
    assert.equal(adapter.classifyClientMessage(event("mcp"), model), "reject");
  }
  assert.equal(adapter.classifyClientMessage({ type: "response.cancel" }, model), "forward");
  assert.equal(
    adapter.classifyClientMessage({ type: "input_audio_buffer.append" }, model),
    "audio"
  );
  assert.equal(
    adapter.classifyClientMessage(
      {
        type: "conversation.item.create",
        item: { content: [{ type: "input_audio", audio: "AA==" }] },
      },
      model
    ),
    "audio"
  );
  assert.equal(adapter.classifyClientMessage({ type: "session.start" }, model), "reject");
  assert.equal(adapter.isSessionManualResponse({ ...manualVAD, type: "session.updated" }), true);
  assert.equal(adapter.isSessionManualResponse({ ...autoVAD, type: "session.created" }), false);
  assert.equal(adapter.isSessionManualResponse({ type: "response.created" }), undefined);
  assert.equal(adapter.isResponseCreated({ type: "response.created" }), true);
  assert.equal(adapter.isResponseCreated({ type: "response.done" }), false);
  assert.equal(adapter.isResponseDone({ type: "response.done" }), true);
});

test("extracts only reported completion usage and preserves the source event", () => {
  const event = {
    type: "response.done",
    response: {
      id: "resp_test",
      status: "cancelled",
      usage: {
        input_tokens: 60,
        output_tokens: 10,
        total_tokens: 70,
        input_token_details: {
          audio_tokens: 18,
          text_tokens: 30,
          image_tokens: 12,
          cached_tokens: 24,
          cached_tokens_details: { audio_tokens: 8, image_tokens: 6, text_tokens: 10 },
        },
        output_token_details: { audio_tokens: 5, text_tokens: 5 },
      },
    },
  };
  const wire = JSON.stringify(event);
  assert.deepEqual(adapter.getUsage(event), {
    responseId: "resp_test",
    status: "cancelled",
    inputTokens: 60,
    inputTextTokens: 30,
    outputTokens: 10,
    outputTextTokens: 5,
    totalTokens: 70,
    cachedInputTokens: 24,
    cachedInputTextTokens: 10,
    inputAudioTokens: 18,
    inputImageTokens: 12,
    outputAudioTokens: 5,
    cachedInputAudioTokens: 8,
    cachedInputImageTokens: 6,
  });
  assert.equal(JSON.stringify(event), wire);
  assert.equal(adapter.getUsage({ ...event, type: "response.created" }), undefined);
  assert.equal(
    adapter.getUsage({ type: "response.done", response: { id: "resp_test", usage: null } }),
    undefined
  );
});

test(
  "uses the configured CONNECT proxy with a fixed OpenAI destination and no direct retry",
  { timeout: 5000 },
  async (t) => {
    let request = "";
    let connections = 0;
    const proxy = createServer((client) => {
      connections++;
      client.on("data", (chunk) => {
        request += chunk;
        if (request.includes("\r\n\r\n")) {
          client.end("HTTP/1.1 407 Proxy Authentication Required\r\nContent-Length: 0\r\n\r\n");
        }
      });
    });
    t.after(() => proxy.close());
    proxy.listen(0, "127.0.0.1");
    await once(proxy, "listening");
    const address = proxy.address();
    assert.ok(address && typeof address === "object");

    const options = {
      model,
      apiKey: "test-upstream-key",
      signal: new AbortController().signal,
      maxPayload: 4096,
    };
    const socket = adapter.connect({
      ...options,
      proxy: `http://user:pass@127.0.0.1:${address.port}`,
    });
    const [error] = await once(socket, "error");
    assert.match(error.message, /407/);
    assert.equal(connections, 1);
    assert.match(request, /^CONNECT api\.openai\.com:443 HTTP\/1\.1/);
    assert.match(request, /Proxy-Authorization: Basic dXNlcjpwYXNz/i);
    assert.doesNotMatch(request, /test-upstream-key/);
    assert.throws(
      () => adapter.connect({ ...options, proxy: "socks5://127.0.0.1:8080" }),
      /CONNECT proxy/
    );
    assert.throws(
      () => adapter.connect({ ...options, proxy: "http://127.0.0.1:8080/?family=ipv6" }),
      /address family/
    );
    assert.throws(
      () => adapter.connect({ ...options, model: "https://example.test", proxy: null }),
      /Unsupported/
    );
  }
);

test("cancels a pending CONNECT before the proxy answers", { timeout: 5000 }, async (t) => {
  const proxy = createServer();
  t.after(() => proxy.close());
  proxy.listen(0, "127.0.0.1");
  await once(proxy, "listening");
  const address = proxy.address();
  assert.ok(address && typeof address === "object");
  const connection = once(proxy, "connection");
  const controller = new AbortController();
  const socket = adapter.connect({
    model,
    apiKey: "test-upstream-key",
    signal: controller.signal,
    maxPayload: 4096,
    proxy: `http://127.0.0.1:${address.port}`,
  });
  const socketError = once(socket, "error");
  const [peer] = await connection;
  t.after(() => peer.destroy());
  peer.resume();
  const peerClose = once(peer, "close");
  controller.abort();
  await Promise.all([peerClose, socketError]);
});
