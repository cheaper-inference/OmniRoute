// A non-Codex model sent over the Responses WebSocket bridge is served by the normal
// HTTP Responses pipeline: the bridge writes each SSE event as one WebSocket text frame.
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

const { createResponsesWsProxy } = await import("../../scripts/dev/responses-ws-proxy.mjs");

const sse = (events) => events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("");
const EVENTS = [
  { type: "response.created", response: { id: "resp_a", status: "in_progress" } },
  { type: "response.output_text.delta", delta: "hel" },
  { type: "response.output_text.delta", delta: "lo" },
  { type: "response.completed", response: { id: "resp_a", status: "completed" } },
];

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function waitFor(predicate, timeoutMs = 3000) {
  const startedAt = Date.now();
  return new Promise((resolve, reject) => {
    const timer = setInterval(() => {
      const value = predicate();
      if (value) {
        clearInterval(timer);
        resolve(value);
      } else if (Date.now() - startedAt >= timeoutMs) {
        clearInterval(timer);
        reject(new Error("Timed out waiting for condition"));
      }
    }, 10);
  });
}

/** Internal bridge + HTTP pipeline fakes. `pipeline(req, body)` answers POST /api/v1/responses. */
async function startBridge({ prepare, pipeline, wsFactory }) {
  const internal = [];
  const pipelineCalls = [];
  const server = http.createServer(async (req, res) => {
    const body = JSON.parse((await readBody(req)) || "{}");
    const url = new URL(req.url, "http://x");
    if (url.pathname === "/api/internal/codex-responses-ws") {
      internal.push(body);
      res.writeHead(200, { "content-type": "application/json" });
      if (body.action === "authenticate") return res.end(JSON.stringify({ ok: true }));
      if (body.action === "prepare") return res.end(JSON.stringify(prepare(body)));
      return res.end(JSON.stringify({ ok: true }));
    }
    if (url.pathname === "/api/v1/responses") {
      pipelineCalls.push({ headers: req.headers, body });
      return pipeline(req, res, body, pipelineCalls.length);
    }
    res.writeHead(404).end();
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: wsFactory ?? (async () => assert.fail("no Codex upstream socket expected")),
  });
  server.on("upgrade", (req, socket, head) => void proxy.handleUpgrade(req, socket, head));
  const frames = [];
  const ws = new WebSocket(`ws://127.0.0.1:${port}/v1/responses?api_key=client-token`);
  ws.addEventListener("message", (event) => frames.push(JSON.parse(String(event.data))));
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  return {
    ws,
    frames,
    internal,
    pipelineCalls,
    send: (message) => ws.send(JSON.stringify(message)),
    stop: async () => {
      ws.close();
      await new Promise((resolve) => server.close(resolve));
    },
  };
}

const HTTP_PREPARE = () => ({ ok: true, transport: "http", provider: "openai", model: "gpt-4o" });
const sseReply = (events) => (_req, res) => {
  res.writeHead(200, { "content-type": "text/event-stream" });
  res.end(sse(events));
};
const create = (extra = {}) => ({
  type: "response.create",
  model: "openai/gpt-4o",
  input: [{ role: "user", content: "hi" }],
  ...extra,
});

test("a non-Codex turn is served by the HTTP pipeline, one SSE event per WS frame", async () => {
  const bridge = await startBridge({ prepare: HTTP_PREPARE, pipeline: sseReply(EVENTS) });
  bridge.send(create());
  await waitFor(() => bridge.frames.length >= EVENTS.length);

  assert.deepEqual(bridge.frames, EVENTS);
  const [call] = bridge.pipelineCalls;
  assert.equal(call.headers.authorization, "Bearer client-token");
  assert.equal(call.body.model, "openai/gpt-4o");
  assert.equal(call.body.stream, true);
  assert.equal("type" in call.body, false);
  // The pipeline writes its own call log: the bridge must not log the turn a second time.
  assert.equal(
    bridge.internal.some((entry) => entry.action === "log"),
    false
  );
  await bridge.stop();
});

test("an HTTP error answer becomes one error event, and the connection stays usable", async () => {
  const bridge = await startBridge({
    prepare: HTTP_PREPARE,
    pipeline: (req, res, _body, n) => {
      if (n > 1) return sseReply(EVENTS)(req, res);
      res.writeHead(400, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          error: {
            message: "Previous response not found.",
            type: "invalid_request_error",
            code: "previous_response_not_found",
          },
        })
      );
    },
  });
  bridge.send(create({ previous_response_id: "resp_gone" }));
  await waitFor(() => bridge.frames.length >= 1);
  assert.deepEqual(bridge.frames[0], {
    type: "error",
    status: 400,
    error: {
      type: "invalid_request_error",
      code: "previous_response_not_found",
      message: "Previous response not found.",
    },
  });

  bridge.send(create());
  await waitFor(() => bridge.frames.length >= 1 + EVENTS.length);
  assert.equal(bridge.frames.at(-1).type, "response.completed");
  await bridge.stop();
});

test("a stream that ends without a terminal event is closed with a failure event", async () => {
  const bridge = await startBridge({
    prepare: HTTP_PREPARE,
    pipeline: sseReply(EVENTS.slice(0, 2)),
  });
  bridge.send(create());
  await waitFor(() => bridge.frames.length >= 3);
  assert.equal(bridge.frames[2].type, "error");
  assert.equal(bridge.frames[2].error.code, "stream_ended_early");
  await bridge.stop();
});

test("a generate:false warm-up is answered locally and never reaches the pipeline", async () => {
  const bridge = await startBridge({ prepare: HTTP_PREPARE, pipeline: sseReply(EVENTS) });
  bridge.send(create({ generate: false }));
  await waitFor(() => bridge.frames.length >= 2);
  assert.deepEqual(
    bridge.frames.map((frame) => frame.type),
    ["response.created", "response.completed"]
  );
  assert.equal(bridge.frames[1].response.status, "completed");
  assert.equal(bridge.frames[1].response.id, "");
  assert.deepEqual(bridge.frames[1].response.output, []);
  assert.equal(bridge.pipelineCalls.length, 0);
  await bridge.stop();
});

test("a Codex turn after an HTTP-served turn on the same connection still opens the Codex socket", async () => {
  let turn = 0;
  const upstreamSends = [];
  const upstream = {
    send(data) {
      upstreamSends.push(JSON.parse(data));
      setTimeout(
        () =>
          upstream.onmessage?.({
            data: JSON.stringify({ type: "response.completed", response: { id: "resp_cx" } }),
          }),
        5
      );
    },
    close() {},
  };
  const bridge = await startBridge({
    prepare: () =>
      (turn += 1) === 1
        ? HTTP_PREPARE()
        : {
            ok: true,
            upstreamUrl: "wss://chatgpt.com/backend-api/codex/responses",
            headers: {},
            provider: "codex",
            model: "gpt-5.5",
            response: { model: "gpt-5.5", input: [] },
          },
    pipeline: sseReply(EVENTS),
    wsFactory: async () => upstream,
  });
  bridge.send(create());
  await waitFor(() => bridge.frames.length >= EVENTS.length);
  bridge.send(create({ model: "gpt-5.5" }));
  await waitFor(() => upstreamSends.length === 1);
  assert.equal(upstreamSends[0].model, "gpt-5.5");
  await bridge.stop();
});

test("an interrupt frame with no Codex socket is rejected and keeps the connection", async () => {
  const bridge = await startBridge({ prepare: HTTP_PREPARE, pipeline: sseReply(EVENTS) });
  bridge.send(create());
  await waitFor(() => bridge.frames.length >= EVENTS.length);
  bridge.send({ type: "response.interrupt", response_id: "resp_a", mode: "discard_partial_items" });
  await waitFor(() => bridge.frames.length >= EVENTS.length + 1);
  assert.deepEqual(bridge.frames.at(-1), {
    type: "response.interrupt.failed",
    response_id: "resp_a",
  });

  bridge.send(create());
  await waitFor(() => bridge.frames.length >= 2 * EVENTS.length + 1);
  assert.equal(bridge.frames.at(-1).type, "response.completed");
  assert.equal(bridge.ws.readyState, WebSocket.OPEN);
  await bridge.stop();
});
