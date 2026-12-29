// Same event sequence over the bridge as over HTTP SSE: the proxy is wired to the real bridge route
// and the real /v1/responses route; only the upstream provider is a synthetic reply.
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("ws-real-pipeline");
process.env.OMNIROUTE_WS_BRIDGE_SECRET = "ws-real-pipeline-bridge-secret";
const { POST: postResponses } = await import("../../src/app/api/v1/responses/route.ts");
const { POST: postBridge } = await import("../../src/app/api/internal/codex-responses-ws/route.ts");
const { createResponsesWsProxy } = await import("../../scripts/dev/responses-ws-proxy.mjs");

const model = "openai/gpt-4o-mini";

function chatSse(): Response {
  const chunk = (delta: object, finish: string | null = null, usage?: object) =>
    `data: ${JSON.stringify({
      id: "chatcmpl_ws",
      object: "chat.completion.chunk",
      model: "gpt-4o-mini",
      choices: [{ index: 0, delta, finish_reason: finish }],
      ...(usage ? { usage } : {}),
    })}\n\n`;
  const body =
    chunk({ role: "assistant", content: "" }) +
    chunk({ content: "pong" }) +
    chunk({}, "stop", { prompt_tokens: 3, completion_tokens: 1, total_tokens: 4 }) +
    "data: [DONE]\n\n";
  return new Response(body, { status: 200, headers: { "Content-Type": "text/event-stream" } });
}

const types = (events: Array<{ type?: string }>) => events.map((event) => event.type);
// A slow first call gets an extra startup keepalive in front of `response.created`; drop it.
const fromCreated = (events: Array<{ type?: string }>) =>
  types(events).slice(events.findIndex((event) => event.type === "response.created"));

/** The events of one HTTP SSE answer, parsed. */
async function httpEvents(request: Request): Promise<Array<{ type?: string }>> {
  const response = await postResponses(request);
  assert.equal(response.status, 200);
  const text = await response.text();
  return [...text.matchAll(/^data: (.+)$/gm)].map((match) => JSON.parse(match[1]));
}

async function startBridge(token: string) {
  const server = http.createServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = (server.address() as { port: number }).port;
  // The proxy talks to the real routes in-process instead of over a socket.
  const fetchImpl = async (url: URL, init: RequestInit) => {
    const request = new Request(`http://localhost${url.pathname}`, init);
    return url.pathname.startsWith("/api/internal/") ? postBridge(request) : postResponses(request);
  };
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: process.env.OMNIROUTE_WS_BRIDGE_SECRET,
    fetchImpl,
    wsFactory: async () => assert.fail("no Codex upstream socket expected"),
  });
  server.on("upgrade", (req, socket, head) => void proxy.handleUpgrade(req, socket, head));
  const frames: Array<{ type?: string; status?: number; error?: { code?: string } }> = [];
  const ws = new WebSocket(`ws://127.0.0.1:${port}/v1/responses?api_key=${token}`);
  ws.addEventListener("message", (event) => frames.push(JSON.parse(String(event.data))));
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  return {
    ws,
    frames,
    stop: async () => {
      ws.close();
      await new Promise((resolve) => server.close(resolve));
    },
  };
}

async function until(predicate: () => boolean) {
  for (let i = 0; i < 300 && !predicate(); i += 1) await new Promise((r) => setTimeout(r, 20));
  assert.ok(predicate(), "timed out");
}

test.beforeEach(async () => {
  await harness.resetStorage();
  // A public OpenAI connection gets Responses requests on the Responses API; this one stays on Chat
  // Completions, which the synthetic reply above speaks.
  await harness.seedConnection("openai", { providerSpecificData: { targetFormat: "openai" } });
});
test.after(async () => await harness.cleanup());

test("a non-Codex model over the bridge yields the same events as the HTTP SSE path", async () => {
  globalThis.fetch = async () => chatSse();
  const key = await harness.seedApiKey();
  const body = { model, input: "ping", stream: true };
  const expected = await httpEvents(
    harness.buildRequest({
      url: "http://localhost/v1/responses",
      body,
      authKey: key.key,
    })
  );

  const bridge = await startBridge(key.key);
  bridge.ws.send(JSON.stringify({ type: "response.create", ...body, stream: undefined }));
  await until(() => bridge.frames.some((frame) => frame.type === "response.completed"));

  assert.deepEqual(fromCreated(bridge.frames), fromCreated(expected));
  assert.equal(bridge.frames.at(-1)?.type, "response.completed");
  await bridge.stop();
});

test("a provider failure over the bridge is one error event and the connection stays open", async () => {
  globalThis.fetch = async () =>
    Response.json(
      { error: { message: "bad request body", type: "invalid_request_error" } },
      { status: 400 }
    );
  const key = await harness.seedApiKey();
  const bridge = await startBridge(key.key);
  bridge.ws.send(JSON.stringify({ type: "response.create", model, input: "ping" }));
  await until(() => bridge.frames.length >= 1);
  assert.equal(bridge.frames[0].type, "error");
  assert.equal(bridge.frames[0].status, 400);
  assert.equal(bridge.ws.readyState, WebSocket.OPEN);

  globalThis.fetch = async () => chatSse();
  bridge.ws.send(JSON.stringify({ type: "response.create", model, input: "ping" }));
  await until(() => bridge.frames.some((frame) => frame.type === "response.completed"));
  await bridge.stop();
});
