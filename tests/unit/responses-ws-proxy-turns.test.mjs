import test, { after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { randomUUID } from "node:crypto";

const { createResponsesWsProxy } = await import("../../scripts/dev/responses-ws-proxy.mjs");

const LEASE = "00000000-0000-4000-8000-0000000000b1";
const cleanups = [];
after(async () => {
  for (const cleanup of cleanups.splice(0).reverse()) await cleanup();
});

function json(res, status, payload) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

// Generous: the first turn of a run also loads the PII layer, which is slow on a busy host.
function waitFor(predicate, timeoutMs = 10000) {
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

/** The prepare reply the internal route sends for a bound Codex turn. */
function prepared(body, { reversible = false, enabled = true } = {}) {
  const context = body.piiContext;
  const binding = context.binding ?? {
    ownerId: context.ownerId,
    generation: context.generation,
    operationId: context.turnId,
    principal: "a".repeat(64),
    leaseId: LEASE,
    processEpoch: randomUUID(),
    connectionId: "conn_turns",
    provider: "codex",
    upstreamUrl: "wss://chatgpt.com/backend-api/codex/responses",
  };
  return {
    ok: true,
    upstreamUrl: binding.upstreamUrl,
    headers: { Authorization: "Bearer upstream-token" },
    connectionId: binding.connectionId,
    leaseId: binding.leaseId,
    provider: "codex",
    model: "gpt-5.5",
    response: { ...body.response, model: "gpt-5.5" },
    piiResult: {
      version: context.version,
      ownerId: context.ownerId,
      generation: context.generation,
      turnId: context.turnId,
      epoch: context.epoch,
      parentId: context.parentId,
      nonce: context.nonce,
      principal: binding.principal,
      binding,
      enabled,
      reversible,
      transfer: { version: 1, entries: [] },
      entries: 0,
      units: 0,
      clientRequest: { ...body.response, model: "gpt-5.5" },
      projections: body.projections ?? {},
    },
  };
}

/** The prepare reply when PII masking is off: no vault result, an unbound turn. */
function plainPrepared(body) {
  return {
    ok: true,
    upstreamUrl: "wss://chatgpt.com/backend-api/codex/responses",
    headers: { Authorization: "Bearer upstream-token" },
    connectionId: "conn_turns",
    leaseId: LEASE,
    provider: "codex",
    model: "gpt-5.5",
    response: { ...body.response, model: "gpt-5.5" },
  };
}

/**
 * One proxy wired to a fake internal route and a fake upstream socket.
 * `reversible` picks the prepare result per turn; `lease` can override lease replies.
 */
async function startBridge({
  reversible = () => false,
  plain = false, // or a function of the prepare count
  // false: the default with masking off, a PII result with enabled: false.
  // A function of the prepare count switches it during the session.
  piiEnabled = true,
  lease,
  headers,
  query = "api_key=local-token",
} = {}) {
  const internal = [];
  const sent = [];
  const events = [];
  let prepares = 0;
  const server = http.createServer(async (req, res) => {
    const body = JSON.parse((await readBody(req)) || "{}");
    internal.push(body);
    if (body.action === "authenticate") return json(res, 200, { ok: true, authenticated: true });
    if (body.action === "prepare") {
      prepares += 1;
      // `plain`: masking is off, so the internal route answers without a PII result.
      const isPlain = typeof plain === "function" ? plain(prepares) : plain;
      if (isPlain) return json(res, 200, plainPrepared(body));
      return json(
        res,
        200,
        prepared(body, {
          reversible: reversible(prepares),
          enabled: typeof piiEnabled === "function" ? piiEnabled(prepares) : piiEnabled,
        })
      );
    }
    if (body.action === "log") return json(res, 200, { ok: true });
    if (lease) {
      const handled = lease(body, res);
      if (handled) return;
    }
    if (body.action === "release") return json(res, 200, { ok: true, released: true });
    return json(res, 200, {
      ok: true,
      binding: body.binding,
      ...(body.action === "permit" ? { granted: true } : {}),
    });
  });
  const sockets = new Set();
  server.on("connection", (socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const upstream = {
    onmessage: null,
    onerror: null,
    onclose: null,
    send(raw) {
      sent.push(JSON.parse(raw));
    },
    close() {
      queueMicrotask(() => upstream.onclose?.({ code: 1000 }));
    },
    emit(frame) {
      upstream.onmessage?.({ data: JSON.stringify(frame) });
    },
  };
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: async () => upstream,
  });
  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) socket.destroy();
  });
  const ws = new WebSocket(
    `ws://127.0.0.1:${port}/api/v1/responses?${query}`,
    headers ? { headers } : undefined
  );
  ws.addEventListener("message", (event) => events.push(JSON.parse(String(event.data))));
  cleanups.push(async () => {
    try {
      ws.close();
    } catch {
      /* already closed */
    }
    for (const socket of sockets) socket.destroy();
    server.closeAllConnections?.();
    await new Promise((resolve) => server.close(() => resolve()));
  });
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  const create = (content) =>
    ws.send(
      JSON.stringify({
        type: "response.create",
        model: "gpt-5.5",
        input: [{ role: "user", content }],
      })
    );
  return { internal, sent, events, upstream, ws, create };
}

test("a plain prepare keeps an earlier turn that is still streaming", async () => {
  const bridge = await startBridge();
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "response.completed",
    response: { id: "resp_1", status: "completed", usage: { input_tokens: 1, output_tokens: 1 } },
  });
  // The first turn still owns resp_1: its terminal is attributed and its call is logged.
  const log = await waitFor(() => bridge.internal.find((entry) => entry.action === "log"));
  assert.equal(log.clientRequest.input[0].content, "first");
  assert.equal(log.success, true);
});

test("prepare uses the query key when the Authorization header is not a bearer credential", async () => {
  const bridge = await startBridge({ headers: { authorization: "Basic dXNlcjpwYXNz" } });
  bridge.create("hello");
  const prepare = await waitFor(() => bridge.internal.find((entry) => entry.action === "prepare"));
  assert.equal(prepare.headers.authorization, "Bearer local-token");
});

test("prepare keeps a bearer Authorization header over the query key", async () => {
  const bridge = await startBridge({ headers: { authorization: "Bearer header-token" } });
  bridge.create("hello");
  const prepare = await waitFor(() => bridge.internal.find((entry) => entry.action === "prepare"));
  assert.equal(prepare.headers.authorization, "Bearer header-token");
});

test("prepare receives the Codex beta features from the WebSocket upgrade", async () => {
  const betaFeatures = "async_compaction,custom_feature";
  const bridge = await startBridge({ headers: { "X-Codex-Beta-Features": betaFeatures } });
  bridge.create("hello");
  const prepare = await waitFor(() => bridge.internal.find((entry) => entry.action === "prepare"));
  assert.equal(prepare.headers["x-codex-beta-features"], betaFeatures);
});

test("a confirmed close keeps retrying the release until the lease service answers", async (t) => {
  let releases = 0;
  let held = null;
  const bridge = await startBridge({
    lease(body, res) {
      if (body.action !== "release") return false;
      releases += 1;
      const answer = () =>
        // The lease service is unreachable for longer than the old attempt budget.
        releases <= 14
          ? json(res, 503, { error: { code: "unavailable" } })
          : json(res, 200, { ok: true, released: true });
      // Hold the first reply until the retry timer is mocked.
      if (releases === 1) held = answer;
      else answer();
      return true;
    },
  });
  bridge.create("hello");
  await waitFor(() => bridge.sent.length === 1);
  bridge.ws.close();
  await waitFor(() => held);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  held();
  // setInterval is not mocked: advance the retry clock until the next attempt lands.
  const tickUntil = (count) =>
    new Promise((resolve, reject) => {
      const startedAt = Date.now();
      const timer = setInterval(() => {
        if (releases >= count) {
          clearInterval(timer);
          resolve();
        } else if (Date.now() - startedAt > 10000) {
          clearInterval(timer);
          reject(new Error(`release stopped after ${releases} attempts`));
        } else t.mock.timers.tick(5000);
      }, 20);
    });
  await tickUntil(15);
  const last = bridge.internal.filter((entry) => entry.action === "release").at(-1);
  assert.equal(last.evidence, "closed");
});
test("an unscoped upstream error settles the lone turn still waiting for its id", async () => {
  const bridge = await startBridge();
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "error",
    error: { code: "server_error", message: "upstream failed" },
  });
  const first = await waitFor(() => bridge.internal.find((entry) => entry.action === "log"));
  assert.equal(first.clientRequest.input[0].content, "first");
  assert.equal(first.success, false);
  // The failed turn no longer competes for the next response id.
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_2", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.completed",
    response: { id: "resp_2", status: "completed", usage: { input_tokens: 1, output_tokens: 1 } },
  });
  const logs = await waitFor(() => {
    const found = bridge.internal.filter((entry) => entry.action === "log");
    return found.length === 2 ? found : null;
  });
  assert.equal(logs[1].clientRequest.input[0].content, "second");
  assert.equal(logs[1].success, true);
});

test("an unscoped upstream error ends the session when several turns could own it", async () => {
  const bridge = await startBridge();
  const closed = new Promise((resolve) =>
    bridge.ws.addEventListener("close", resolve, { once: true })
  );
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "error",
    error: { code: "server_error", message: "upstream failed" },
  });
  await Promise.race([
    closed,
    new Promise((_, reject) => setTimeout(() => reject(new Error("session stayed open")), 3000)),
  ]);
});

test("a frame of an owned turn with a conflicting identity is dropped, not forwarded", async () => {
  const bridge = await startBridge({ reversible: () => true });
  bridge.create("hello");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.output_item.added",
    response_id: "resp_1",
    output_index: 0,
    item: { id: "msg_1", type: "message", role: "assistant", content: [] },
  });
  bridge.upstream.emit({
    type: "response.output_text.delta",
    response_id: "resp_1",
    item_id: "msg_1",
    output_index: 0,
    content_index: 0,
    delta: "first ",
  });
  // msg_1 was announced at output index 0; the same item at index 1 cannot be routed.
  bridge.upstream.emit({
    type: "response.output_text.delta",
    response_id: "resp_1",
    item_id: "msg_1",
    output_index: 1,
    content_index: 0,
    delta: "conflicting",
  });
  bridge.upstream.emit({
    type: "response.completed",
    response: { id: "resp_1", status: "completed", usage: { input_tokens: 1, output_tokens: 1 } },
  });
  await waitFor(() => bridge.internal.find((entry) => entry.action === "log"));
  await waitFor(() => bridge.events.some((event) => event.type === "response.completed"));
  assert.equal(
    bridge.events.some((event) => event.output_index === 1),
    false,
    "the conflicting frame must not reach the client"
  );
});

test("with masking off, an unscoped upstream error with several turns is forwarded", async () => {
  const bridge = await startBridge({ plain: true });
  let closed = false;
  bridge.ws.addEventListener("close", () => (closed = true), { once: true });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "error",
    error: { code: "server_error", message: "upstream failed" },
  });
  const forwarded = await waitFor(() => bridge.events.find((event) => event.type === "error"));
  assert.equal(forwarded.error.code, "server_error");
  // The session keeps serving the live turns.
  await new Promise((resolve) => setTimeout(resolve, 200));
  assert.equal(closed, false);
  assert.equal(bridge.ws.readyState, WebSocket.OPEN);
});

test("with masking off, a frame whose item another turn owns is forwarded", async () => {
  const bridge = await startBridge({ plain: true });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.output_item.added",
    response_id: "resp_1",
    output_index: 0,
    item: { id: "msg_1", type: "message", role: "assistant", content: [] },
  });
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_2", status: "in_progress" },
  });
  // resp_2 names msg_1, which the first turn already owns.
  bridge.upstream.emit({
    type: "response.completed",
    response: {
      id: "resp_2",
      status: "completed",
      output: [{ id: "msg_1", type: "message", role: "assistant", content: [] }],
      usage: { input_tokens: 1, output_tokens: 1 },
    },
  });
  const completed = await waitFor(() =>
    bridge.events.find((event) => event.type === "response.completed")
  );
  assert.equal(completed.response.id, "resp_2");
});

test("with masking off, an unscoped upstream error settles the lone turn", async () => {
  const bridge = await startBridge({ plain: true });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "error",
    error: { code: "server_error", message: "upstream failed" },
  });
  const log = await waitFor(() => bridge.internal.find((entry) => entry.action === "log"));
  assert.equal(log.clientRequest.input[0].content, "first");
  assert.equal(log.success, false);
  const forwarded = await waitFor(() => bridge.events.find((event) => event.type === "error"));
  assert.equal(forwarded.error.code, "server_error");
});

test("with mixed turns, a frame that touches a masked turn is dropped either way", async () => {
  // The first turn runs with masking off, the second with masking on.
  const bridge = await startBridge({ plain: (count) => count === 1 });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.output_item.added",
    response_id: "resp_1",
    output_index: 0,
    item: { id: "msg_1", type: "message", role: "assistant", content: [] },
  });
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_2", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.output_item.added",
    response_id: "resp_2",
    output_index: 0,
    item: { id: "msg_2", type: "message", role: "assistant", content: [] },
  });
  const completed = (rid, item) => ({
    type: "response.completed",
    response: {
      id: rid,
      status: "completed",
      output: [{ id: item, type: "message", role: "assistant", content: [] }],
      usage: { input_tokens: 1, output_tokens: 1 },
    },
  });
  // The masked turn names the unmasked turn's item: dropped.
  bridge.upstream.emit(completed("resp_2", "msg_1"));
  // The unmasked turn names the masked turn's item: dropped too.
  bridge.upstream.emit(completed("resp_1", "msg_2"));
  // A clean terminal of the unmasked turn still passes.
  bridge.upstream.emit(completed("resp_1", "msg_1"));
  await waitFor(() =>
    bridge.events.some(
      (event) => event.type === "response.completed" && event.response.id === "resp_1"
    )
  );
  const terminals = bridge.events.filter((event) => event.type === "response.completed");
  assert.equal(terminals.length, 1);
  assert.equal(terminals[0].response.output[0].id, "msg_1");
});

test("prepare uses the query key when the bearer scheme is followed by a tab", async () => {
  const queryKey = ["key", "A"].join("-");
  const headerKey = ["key", "B"].join("-");
  const bridge = await startBridge({
    headers: { authorization: "Bearer\t" + headerKey },
    query: "api_key=" + queryKey,
  });
  bridge.create("hello");
  const prepare = await waitFor(() => bridge.internal.find((entry) => entry.action === "prepare"));
  assert.equal(prepare.headers.authorization, "Bearer " + queryKey);
});

test("with masking off by default, an unscoped upstream error with several turns is forwarded", async () => {
  const bridge = await startBridge({ piiEnabled: false });
  let closed = false;
  bridge.ws.addEventListener("close", () => (closed = true), { once: true });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "error",
    error: { code: "server_error", message: "upstream failed" },
  });
  const forwarded = await waitFor(() => bridge.events.find((event) => event.type === "error"));
  assert.equal(forwarded.error.code, "server_error");
  await new Promise((resolve) => setTimeout(resolve, 200));
  assert.equal(closed, false);
  assert.equal(bridge.ws.readyState, WebSocket.OPEN);
});

test("with masking off by default, a frame whose item another turn owns is forwarded", async () => {
  const bridge = await startBridge({ piiEnabled: false });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.output_item.added",
    response_id: "resp_1",
    output_index: 0,
    item: { id: "msg_1", type: "message", role: "assistant", content: [] },
  });
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_2", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.completed",
    response: {
      id: "resp_2",
      status: "completed",
      output: [{ id: "msg_1", type: "message", role: "assistant", content: [] }],
      usage: { input_tokens: 1, output_tokens: 1 },
    },
  });
  const completed = await waitFor(() =>
    bridge.events.find((event) => event.type === "response.completed")
  );
  assert.equal(completed.response.id, "resp_2");
});

test("with masking off by default, an unscoped upstream error settles the lone turn", async () => {
  const bridge = await startBridge({ piiEnabled: false });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "error",
    error: { code: "server_error", message: "upstream failed" },
  });
  const log = await waitFor(() => bridge.internal.find((entry) => entry.action === "log"));
  assert.equal(log.clientRequest.input[0].content, "first");
  assert.equal(log.success, false);
  const forwarded = await waitFor(() => bridge.events.find((event) => event.type === "error"));
  assert.equal(forwarded.error.code, "server_error");
});

test("a frame of an unmasked turn that names a masked turn's item is dropped", async () => {
  // Masking is on for the first turn and off for the second.
  const bridge = await startBridge({ piiEnabled: (count) => count === 1 });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.output_item.added",
    response_id: "resp_1",
    output_index: 0,
    item: { id: "msg_1", type: "message", role: "assistant", content: [] },
  });
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_2", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.completed",
    response: {
      id: "resp_2",
      status: "completed",
      output: [{ id: "msg_1", type: "message", role: "assistant", content: [] }],
      usage: { input_tokens: 1, output_tokens: 1 },
    },
  });
  bridge.upstream.emit({
    type: "response.completed",
    response: { id: "resp_1", status: "completed", usage: { input_tokens: 1, output_tokens: 1 } },
  });
  await waitFor(() =>
    bridge.events.some(
      (event) => event.type === "response.completed" && event.response.id === "resp_1"
    )
  );
  assert.equal(
    bridge.events.some(
      (event) => event.type === "response.completed" && event.response.id === "resp_2"
    ),
    false
  );
});

test("prepare skips a query key that is only spaces, like the upgrade", async () => {
  const queryKey = ["key", "A"].join("-");
  const bridge = await startBridge({ query: "api_key=%20%20&token=" + queryKey });
  bridge.create("hello");
  const prepare = await waitFor(() => bridge.internal.find((entry) => entry.action === "prepare"));
  assert.equal(prepare.headers.authorization, "Bearer " + queryKey);
});

const logsOf = (bridge) => bridge.internal.filter((entry) => entry.action === "log");

test("with masking off by default, an unscoped error with two pending turns leaves the next turn attributable", async () => {
  const bridge = await startBridge({ piiEnabled: false });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "error",
    error: { code: "server_error", message: "upstream failed" },
  });
  await waitFor(() => bridge.events.some((event) => event.type === "error"));
  bridge.create("third");
  await waitFor(() => bridge.sent.length === 3);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_3", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.completed",
    response: { id: "resp_3", status: "completed", usage: { input_tokens: 1, output_tokens: 1 } },
  });
  const third = await waitFor(() =>
    logsOf(bridge).find((entry) => entry.clientRequest.input[0].content === "third")
  );
  assert.equal(third.success, true);
  // The unscoped error is recorded once, as a failure.
  assert.equal(logsOf(bridge).filter((entry) => entry.success === false).length, 1);
});

test("with masking off by default, a forwarded terminal that names another turn's item settles its turn", async () => {
  const bridge = await startBridge({ piiEnabled: false });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.output_item.added",
    response_id: "resp_1",
    output_index: 0,
    item: { id: "msg_1", type: "message", role: "assistant", content: [] },
  });
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_2", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.completed",
    response: {
      id: "resp_2",
      status: "completed",
      output: [{ id: "msg_1", type: "message", role: "assistant", content: [] }],
      usage: { input_tokens: 1, output_tokens: 1 },
    },
  });
  const second = await waitFor(() =>
    logsOf(bridge).find((entry) => entry.clientRequest.input[0].content === "second")
  );
  assert.equal(second.success, true);
});

test("with masking off by default, repeated unscoped errors do not exhaust the turn capacity", async () => {
  const bridge = await startBridge({ piiEnabled: false });
  let closed = false;
  bridge.ws.addEventListener("close", () => (closed = true), { once: true });
  for (let round = 0; round < 20; round += 1) {
    bridge.create(`a${round}`);
    await waitFor(() => bridge.sent.length === round * 2 + 1);
    bridge.create(`b${round}`);
    await waitFor(() => bridge.sent.length === round * 2 + 2);
    bridge.upstream.emit({
      type: "error",
      error: { code: "server_error", message: "upstream failed" },
    });
    await waitFor(
      () => bridge.events.filter((event) => event.type === "error").length === round + 1
    );
  }
  bridge.create("last");
  await waitFor(() => bridge.sent.length === 41);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_last", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.completed",
    response: {
      id: "resp_last",
      status: "completed",
      usage: { input_tokens: 1, output_tokens: 1 },
    },
  });
  const last = await waitFor(() =>
    logsOf(bridge).find((entry) => entry.clientRequest.input[0].content === "last")
  );
  assert.equal(last.success, true);
  assert.equal(closed, false);
});

test("with masking off by default, a lone turn answered only by its terminal is recorded", async () => {
  const bridge = await startBridge({ piiEnabled: false });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.completed",
    response: { id: "resp_1", status: "completed", usage: { input_tokens: 1, output_tokens: 1 } },
  });
  const log = await waitFor(() => logsOf(bridge)[0]);
  assert.equal(log.clientRequest.input[0].content, "first");
  assert.equal(log.success, true);
});

/** One live masked turn, resp_1 with item msg_1, then `frame`, then resp_1's terminal. */
async function maskedTurnThen(frames, options = {}) {
  const bridge = await startBridge(options);
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.upstream.emit({
    type: "response.output_item.added",
    response_id: "resp_1",
    output_index: 0,
    item: { id: "msg_1", type: "message", role: "assistant", content: [] },
  });
  await frames(bridge);
  bridge.upstream.emit({
    type: "response.completed",
    response: { id: "resp_1", status: "completed", usage: { input_tokens: 1, output_tokens: 1 } },
  });
  await waitFor(() =>
    bridge.events.some(
      (event) => event.type === "response.completed" && event.response.id === "resp_1"
    )
  );
  return bridge;
}

const delta = (fields, text) => ({
  type: "response.output_text.delta",
  output_index: 0,
  content_index: 0,
  delta: text,
  ...fields,
});
const reached = (bridge, text) => bridge.events.some((event) => event.delta === text);

test("an unattributed frame of an unmasked turn naming a masked turn's item by item_id is dropped", async () => {
  const bridge = await maskedTurnThen(
    async (bridge) => {
      bridge.create("second");
      await waitFor(() => bridge.sent.length === 2);
      bridge.upstream.emit({
        type: "response.created",
        response: { id: "resp_2", status: "in_progress" },
      });
      bridge.upstream.emit(delta({ response_id: "resp_2", item_id: "msg_1" }, "cited-by-item"));
    },
    { piiEnabled: (count) => count === 1 }
  );
  assert.equal(reached(bridge, "cited-by-item"), false);
});

test("an unattributed frame with an unknown stream and a masked turn's response is dropped", async () => {
  const bridge = await maskedTurnThen(async (bridge) => {
    bridge.upstream.emit(
      delta(
        { response_id: "resp_1", item_id: "msg_1", stream_id: "stream_unknown" },
        "unknown-stream"
      )
    );
  });
  assert.equal(reached(bridge, "unknown-stream"), false);
});

test("an unattributed frame naming a masked turn's item under another response id is dropped", async () => {
  const bridge = await maskedTurnThen(async (bridge) => {
    bridge.upstream.emit(delta({ response_id: "resp_other", item_id: "msg_1" }, "other-response"));
  });
  assert.equal(reached(bridge, "other-response"), false);
});

test("a frame whose ids disagree is dropped while a masked turn is live", async () => {
  const bridge = await maskedTurnThen(async (bridge) => {
    bridge.upstream.emit(
      delta({ response_id: "resp_1", response: { id: "resp_2" } }, "ids-disagree")
    );
  });
  assert.equal(reached(bridge, "ids-disagree"), false);
});

test("with masking off by default, an unscoped error keeps a turn that already has its id", async () => {
  const bridge = await startBridge({ piiEnabled: false });
  bridge.create("first");
  await waitFor(() => bridge.sent.length === 1);
  bridge.upstream.emit({
    type: "response.created",
    response: { id: "resp_1", status: "in_progress" },
  });
  bridge.create("second");
  await waitFor(() => bridge.sent.length === 2);
  bridge.create("third");
  await waitFor(() => bridge.sent.length === 3);
  bridge.upstream.emit({
    type: "error",
    error: { code: "server_error", message: "upstream failed" },
  });
  await waitFor(() => bridge.events.some((event) => event.type === "error"));
  bridge.upstream.emit({
    type: "response.completed",
    response: { id: "resp_1", status: "completed", usage: { input_tokens: 1, output_tokens: 1 } },
  });
  const first = await waitFor(() =>
    logsOf(bridge).find((entry) => entry.clientRequest.input[0].content === "first")
  );
  assert.equal(first.success, true);
  const failures = logsOf(bridge).filter((entry) => entry.success === false);
  assert.equal(failures.length, 1);
  assert.equal(failures[0].clientRequest.input[0].content, "third");
});
