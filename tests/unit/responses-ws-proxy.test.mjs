import test, { after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";

const { createResponsesWsProxy } = await import("../../scripts/dev/responses-ws-proxy.mjs");

const LEASE_A = "00000000-0000-4000-8000-0000000000a1";

function mockBinding({ ownerId, generation, turnId, connectionId = "conn_1", leaseId = LEASE_A }) {
  return {
    ownerId,
    generation,
    operationId: turnId,
    principal: "a".repeat(64),
    leaseId,
    processEpoch: randomUUID(),
    connectionId,
    provider: "codex",
    upstreamUrl: "wss://chatgpt.com/backend-api/codex/responses",
  };
}

function mockPiiResult(request, binding, clientRequest = request.response) {
  const context = request.piiContext;
  return {
    version: context.version,
    ownerId: context.ownerId,
    generation: context.generation,
    turnId: context.turnId,
    epoch: context.epoch,
    parentId: context.parentId,
    nonce: context.nonce,
    principal: binding.principal,
    binding,
    enabled: true,
    reversible: false,
    transfer: { version: 1, entries: [] },
    entries: 0,
    units: 0,
    clientRequest,
    projections: request.projections ?? {},
  };
}

// The bridge binds one lease per session: a follow-up turn echoes the binding it
// was given, exactly as the internal route does for a bound prepare.
function mockPrepared(body, { connectionId = "conn_1", leaseId = LEASE_A, ...extra } = {}) {
  const binding =
    body.piiContext.binding ??
    mockBinding({
      ownerId: body.piiContext.ownerId,
      generation: body.piiContext.generation,
      turnId: body.piiContext.turnId,
      connectionId,
      leaseId,
    });
  // Production keeps these distinct: `response` is the executor's transformed
  // body, `piiResult.clientRequest` is the masked client body. Sharing one object
  // would let a regression that forwards or logs the wrong one pass unnoticed.
  const response = { ...body.response, id: "resp_prepared", model: "gpt-5.5", stream: undefined };
  const clientRequest = { ...body.response, model: "gpt-5.5", stream: undefined };
  return {
    ok: true,
    upstreamUrl: binding.upstreamUrl,
    headers: { Authorization: "Bearer upstream-token" },
    connectionId: binding.connectionId,
    leaseId: binding.leaseId,
    provider: "codex",
    model: "gpt-5.5",
    response,
    piiResult: mockPiiResult(body, binding, clientRequest),
    ...extra,
  };
}

function respondToLeaseTransition(res, body) {
  // Mirrors transitionLease: binding only on permit/attach, and a release is
  // only granted when the proxy reports close evidence.
  if (body.action === "release") {
    const authorized = body.evidence === "closed" || body.evidence === "never-started";
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, released: authorized }));
    return;
  }
  const payload = {
    ok: true,
    // transition() validates the echoed binding for permit and attach.
    binding: body.binding,
    ...(body.action === "permit" ? { granted: true } : {}),
  };
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify(payload));
}

const WREQ_PROFILES = createRequire(import.meta.url)("wreq-js").getProfiles();
const NEWEST_CHROME_PROFILE = WREQ_PROFILES.filter((profile) => /^chrome_\d+$/.test(profile)).sort(
  (a, b) => Number(b.slice("chrome_".length)) - Number(a.slice("chrome_".length))
)[0];

// Any listener or upgraded socket still open when a test fails keeps the event
// loop alive, turning a red assertion into a hung run. Track both: close() alone
// never finishes once a connection has been upgraded to WebSocket.
const openServers = new Set();
const openSockets = new Set();
const openClients = new Set();
after(async () => {
  for (const ws of openClients) {
    try {
      ws.close();
    } catch {
      /* already closing */
    }
  }
  for (const socket of openSockets) socket.destroy();
  for (const server of openServers) {
    server.closeAllConnections?.();
    await new Promise((resolve) => {
      const fallback = setTimeout(resolve, 2000);
      server.close(() => {
        clearTimeout(fallback);
        resolve();
      });
    });
  }
  openServers.clear();
  openSockets.clear();
  openClients.clear();
});

// Plays upstream frames one after another: each timer is armed only once the previous
// frame was delivered. Sibling timers (5 ms and 10 ms) can fire swapped on a stalled event
// loop, because waitFor() polls every 10 ms and Node runs a whole same-duration list at
// once. A terminal that overtakes response.created is never attributed to its turn.
function playFrames(upstream, [[delayMs, data], ...rest]) {
  setTimeout(() => {
    upstream.onmessage?.({ data });
    if (rest.length > 0) playFrames(upstream, rest);
  }, delayMs);
}

function openClient(url) {
  const ws = new WebSocket(url);
  openClients.add(ws);
  ws.addEventListener("close", () => openClients.delete(ws), { once: true });
  return ws;
}

function listen(server) {
  server.on("connection", (socket) => {
    openSockets.add(socket);
    socket.on("close", () => openSockets.delete(socket));
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      openServers.add(server);
      const address = server.address();
      resolve(address.port);
    });
  });
}

function close(server) {
  return new Promise((resolve) => {
    openServers.delete(server);
    server.closeAllConnections?.();
    server.close(() => resolve());
  });
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function waitFor(predicate, { timeoutMs = 3000, intervalMs = 10 } = {}) {
  const startedAt = Date.now();
  return new Promise((resolve, reject) => {
    const timer = setInterval(() => {
      try {
        const value = predicate();
        if (value) {
          clearInterval(timer);
          resolve(value);
          return;
        }
        if (Date.now() - startedAt >= timeoutMs) {
          clearInterval(timer);
          reject(new Error("Timed out waiting for condition"));
        }
      } catch (error) {
        clearInterval(timer);
        reject(error);
      }
    }, intervalMs);
  });
}

test("responses ws proxy prepares and forwards OpenAI Responses websocket events", async () => {
  const internalRequests = [];
  const upstreamSends = [];
  const downstreamMessages = [];

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    if (url.pathname === "/api/internal/codex-responses-ws") {
      const body = JSON.parse((await readRequestBody(req)) || "{}");
      internalRequests.push(body);

      if (body.action === "authenticate") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }));
        return;
      }

      if (body.action === "prepare") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(
          JSON.stringify(
            mockPrepared(body, {
              connectionId: "conn_1",
              leaseId: LEASE_A,
              account: "codex@example.com",
              // #5611: prepare resolves the configured proxy and threads it through.
              proxy: "http://test-proxy:8888",
            })
          )
        );
        return;
      }

      if (["permit", "attach", "uncertain", "release"].includes(body.action)) {
        respondToLeaseTransition(res, body);
        return;
      }

      if (body.action === "log") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, logged: true }));
        return;
      }
    }

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });

  const fakeUpstream = {
    send(data) {
      upstreamSends.push(JSON.parse(data));
      const created = JSON.stringify({
        type: "response.created",
        response: { id: "resp_1", model: "gpt-5.5", status: "in_progress" },
      });
      const completed = JSON.stringify({
        type: "response.completed",
        response: {
          id: "resp_1",
          model: "gpt-5.5",
          status: "completed",
          usage: { input_tokens: 29, output_tokens: 42, total_tokens: 71 },
        },
      });
      playFrames(fakeUpstream, [
        [5, created],
        [5, completed],
      ]);
    },
    close() {
      this.onclose?.({ code: 1000 });
    },
    onmessage: null,
    onerror: null,
    onclose: null,
  };

  const port = await listen(server);
  const baseUrl = `http://127.0.0.1:${port}`;
  const proxy = createResponsesWsProxy({
    baseUrl,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: async (url, options) => {
      assert.equal(url, "wss://chatgpt.com/backend-api/codex/responses");
      assert.equal(options.headers.Authorization, "Bearer upstream-token");
      // #5591: prepare omits `browser`, so the fallback must be a profile the
      // installed wreq-js ships: its newest chrome_* (as the prepare route
      // resolves it), never a literal frozen in the proxy.
      assert.equal(options.browser, NEWEST_CHROME_PROFILE);
      assert.ok(
        WREQ_PROFILES.includes(options.browser),
        `${options.browser} is not a wreq-js profile`
      );
      // #5611: the configured proxy from prepare must reach the upstream connect.
      assert.equal(options.proxy, "http://test-proxy:8888");
      return fakeUpstream;
    },
  });

  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) {
      socket.destroy();
    }
  });

  const ws = openClient(`ws://127.0.0.1:${port}/api/v1/responses?api_key=local-token`);
  ws.addEventListener("message", (event) => {
    downstreamMessages.push(JSON.parse(String(event.data)));
  });

  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  ws.send(
    JSON.stringify({
      type: "response.create",
      model: "gpt-5.5",
      input: [{ role: "user", content: "hello" }],
      reasoning: { effort: "xhigh" },
    })
  );

  await waitFor(() => downstreamMessages.find((entry) => entry.type === "response.completed"));
  const logRequest = await waitFor(() => internalRequests.find((entry) => entry.action === "log"));

  assert.equal(internalRequests[0].action, "authenticate");
  assert.equal(internalRequests[1].action, "prepare");
  assert.equal(upstreamSends.length, 1);
  assert.equal(upstreamSends[0].type, "response.create");
  // The frame must be the provider frame the executor built, not the client request.
  assert.equal(upstreamSends[0].id, "resp_prepared");
  assert.equal(upstreamSends[0].model, "gpt-5.5");
  assert.equal(upstreamSends[0].reasoning.effort, "xhigh");
  assert.equal("stream" in upstreamSends[0], false);
  assert.equal(logRequest.transport, "responses_websocket");
  assert.equal(logRequest.status, 200);
  assert.equal(logRequest.success, true);
  assert.equal(logRequest.connectionId, "conn_1");
  assert.equal(logRequest.provider, "codex");
  assert.equal(logRequest.model, "gpt-5.5");
  assert.equal(logRequest.requestedModel, "gpt-5.5");
  assert.equal(logRequest.clientRequest.model, "gpt-5.5");
  // The logged client request must not be the provider frame the executor built:
  // a response body carries usage and a response id, a request body carries neither.
  assert.equal(logRequest.clientRequest.id, undefined);
  assert.equal(logRequest.clientRequest.usage, undefined);
  assert.equal(logRequest.responseBody.usage.input_tokens, 29);
  assert.equal(logRequest.responseBody.usage.output_tokens, 42);
  assert.equal(logRequest.terminalMessage.type, "response.completed");

  ws.close();
  await close(server);
});

test("responses ws proxy preserves credential-unavailable status and sanitizes the error", async () => {
  const internalRequests = [];
  const downstreamMessages = [];
  const internalOnlyMessage = "internal-only diagnostic detail that must not be forwarded";
  const apiRequestPayload = "api-payload-marker-that-must-not-be-forwarded";

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    if (url.pathname === "/api/internal/codex-responses-ws") {
      const body = JSON.parse((await readRequestBody(req)) || "{}");
      internalRequests.push(body);

      if (body.action === "authenticate") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }));
        return;
      }

      if (body.action === "prepare") {
        res.writeHead(503, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            error: {
              code: "codex_credentials_unavailable",
              message: internalOnlyMessage,
            },
          })
        );
        return;
      }

      if (body.action === "log") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, logged: true }));
        return;
      }
    }

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });

  const port = await listen(server);
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: async () => {
      throw new Error("prepare failure should not connect upstream");
    },
  });

  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) {
      socket.destroy();
    }
  });

  const ws = openClient(`ws://127.0.0.1:${port}/api/v1/responses?api_key=local-token`);
  ws.addEventListener("message", (event) => {
    downstreamMessages.push(JSON.parse(String(event.data)));
  });

  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  ws.send(
    JSON.stringify({
      type: "response.create",
      model: "gpt-5.5",
      input: [{ role: "user", content: apiRequestPayload }],
    })
  );

  await waitFor(() => downstreamMessages.find((entry) => entry.type === "response.failed"));
  const logRequest = await waitFor(() => internalRequests.find((entry) => entry.action === "log"));

  assert.equal(logRequest.transport, "responses_websocket");
  assert.equal(logRequest.status, 503);
  assert.equal(logRequest.success, false);
  assert.equal(logRequest.errorCode, "codex_credentials_unavailable");
  assert.equal(
    logRequest.errorMessage,
    "No available Codex OAuth connection for Responses WebSocket"
  );
  assert.equal(logRequest.terminalMessage.type, "response.failed");
  assert.equal(logRequest.terminalMessage.response.error.message, logRequest.errorMessage);
  assert.ok(!JSON.stringify(logRequest).includes(internalOnlyMessage));
  assert.ok(!JSON.stringify(downstreamMessages).includes(internalOnlyMessage));
  assert.ok(!JSON.stringify(logRequest).includes(apiRequestPayload));
  assert.ok(!JSON.stringify(downstreamMessages).includes(apiRequestPayload));

  ws.close();
  await close(server);
});

test("responses ws proxy keeps the prepare failure class and hides its text", async () => {
  const internalRequests = [];
  const downstreamMessages = [];
  const internalOnlyMessage = "oauth refresh failed for connection conn_secret";

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    if (url.pathname === "/api/internal/codex-responses-ws") {
      const body = JSON.parse((await readRequestBody(req)) || "{}");
      internalRequests.push(body);
      if (body.action === "authenticate") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }));
        return;
      }
      if (body.action === "prepare") {
        res.writeHead(401, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            error: { code: "codex_oauth_token_missing", message: internalOnlyMessage },
          })
        );
        return;
      }
      if (body.action === "log") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, logged: true }));
        return;
      }
    }
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });

  const port = await listen(server);
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: async () => {
      throw new Error("prepare failure should not connect upstream");
    },
  });

  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) socket.destroy();
  });

  const ws = openClient(`ws://127.0.0.1:${port}/api/v1/responses?api_key=local-token`);
  ws.addEventListener("message", (event) => {
    downstreamMessages.push(JSON.parse(String(event.data)));
  });
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  ws.send(JSON.stringify({ type: "response.create", model: "gpt-5.5", input: [] }));

  const logRequest = await waitFor(() => internalRequests.find((entry) => entry.action === "log"));
  assert.equal(logRequest.status, 401);
  assert.equal(logRequest.errorCode, "codex_oauth_token_missing");
  assert.equal(logRequest.errorMessage, "Codex OAuth access token is missing");
  assert.ok(!JSON.stringify(logRequest).includes(internalOnlyMessage));
  assert.ok(!JSON.stringify(downstreamMessages).includes(internalOnlyMessage));

  ws.close();
  await close(server);
});

test("responses ws proxy serializes client frames while upstream prepare is pending", async () => {
  const internalRequests = [];
  const upstreamSends = [];

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    if (url.pathname === "/api/internal/codex-responses-ws") {
      const body = JSON.parse((await readRequestBody(req)) || "{}");
      internalRequests.push(body);

      if (body.action === "authenticate") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }));
        return;
      }

      if (body.action === "prepare") {
        await new Promise((resolve) => setTimeout(resolve, 50));
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(mockPrepared(body)));
        return;
      }

      if (["permit", "attach", "uncertain", "release"].includes(body.action)) {
        respondToLeaseTransition(res, body);
        return;
      }
    }

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });

  const fakeUpstream = {
    send(data) {
      upstreamSends.push(JSON.parse(data));
    },
    close() {
      this.onclose?.({ code: 1000 });
    },
    onmessage: null,
    onerror: null,
    onclose: null,
  };

  const port = await listen(server);
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: async () => fakeUpstream,
  });

  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) {
      socket.destroy();
    }
  });

  const ws = openClient(`ws://127.0.0.1:${port}/api/v1/responses?api_key=local-token`);
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));

  ws.send(
    JSON.stringify({
      type: "response.create",
      model: "gpt-5.5",
      input: [{ role: "user", content: "first" }],
    })
  );
  ws.send(JSON.stringify({ type: "response.cancel", response_id: "resp_1" }));

  await waitFor(() => upstreamSends.length === 2);

  assert.equal(internalRequests.filter((entry) => entry.action === "prepare").length, 1);
  assert.equal(upstreamSends[0].type, "response.create");
  assert.equal(upstreamSends[0].input[0].content, "first");
  assert.equal(upstreamSends[1].type, "response.cancel");
  assert.equal(upstreamSends[1].response_id, "resp_1");

  ws.close();
  await close(server);
});

test("responses ws proxy closes oversized client messages with 1009", async () => {
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    if (url.pathname === "/api/internal/codex-responses-ws") {
      const body = JSON.parse((await readRequestBody(req)) || "{}");
      if (body.action === "authenticate") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }));
        return;
      }
    }

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });

  const port = await listen(server);
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    maxMessageBytes: 64,
    wsFactory: async () => {
      throw new Error("oversized input should close before upstream connect");
    },
  });

  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) {
      socket.destroy();
    }
  });

  const ws = openClient(`ws://127.0.0.1:${port}/api/v1/responses?api_key=local-token`);
  const closed = new Promise((resolve) => ws.addEventListener("close", resolve, { once: true }));
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));

  ws.send(
    JSON.stringify({
      type: "response.create",
      model: "gpt-5.5",
      input: [{ role: "user", content: "x".repeat(128) }],
    })
  );

  const event = await closed;
  assert.equal(event.code, 1009);

  await close(server);
});

test("responses ws proxy releases the prepared per-account lease on session close", async () => {
  const internalRequests = [];

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    if (url.pathname === "/api/internal/codex-responses-ws") {
      const body = JSON.parse((await readRequestBody(req)) || "{}");
      internalRequests.push(body);

      if (body.action === "authenticate") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }));
        return;
      }

      if (body.action === "prepare") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(
          JSON.stringify(mockPrepared(body, { connectionId: "conn_lease", leaseId: LEASE_A }))
        );
        return;
      }

      if (["permit", "attach", "uncertain", "release"].includes(body.action)) {
        respondToLeaseTransition(res, body);
        return;
      }
    }

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });

  const fakeUpstream = {
    send() {},
    close() {
      this.onclose?.({ code: 1000 });
    },
    onmessage: null,
    onerror: null,
    onclose: null,
  };

  const port = await listen(server);
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: async () => fakeUpstream,
  });

  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) {
      socket.destroy();
    }
  });

  const ws = openClient(`ws://127.0.0.1:${port}/api/v1/responses?api_key=local-token`);
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));

  ws.send(
    JSON.stringify({
      type: "response.create",
      model: "gpt-5.5",
      input: [{ role: "user", content: "hello" }],
    })
  );

  await waitFor(() => internalRequests.find((entry) => entry.action === "prepare"));
  ws.close();

  const releaseRequest = await waitFor(() =>
    internalRequests.find((entry) => entry.action === "release")
  );
  assert.equal(releaseRequest.binding.leaseId, LEASE_A);

  await close(server);
});

test("responses ws proxy keeps one bound lease across turns and releases it on close", async () => {
  const internalRequests = [];
  const preparedContexts = [];

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    if (url.pathname === "/api/internal/codex-responses-ws") {
      const body = JSON.parse((await readRequestBody(req)) || "{}");
      internalRequests.push(body);
      if (body.action === "authenticate") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }));
        return;
      }
      if (body.action === "prepare") {
        preparedContexts.push(body.piiContext);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(
          JSON.stringify(mockPrepared(body, { connectionId: "conn_lease", leaseId: LEASE_A }))
        );
        return;
      }
      if (["permit", "attach", "uncertain", "release"].includes(body.action)) {
        respondToLeaseTransition(res, body);
        return;
      }
    }
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });

  const fakeUpstream = {
    send() {},
    close() {
      this.onclose?.({ code: 1000 });
    },
    onmessage: null,
    onerror: null,
    onclose: null,
  };

  const port = await listen(server);
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: async () => fakeUpstream,
  });
  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) socket.destroy();
  });

  const ws = openClient(`ws://127.0.0.1:${port}/api/v1/responses?api_key=local-token`);
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  ws.send(
    JSON.stringify({
      type: "response.create",
      model: "gpt-5.5",
      input: [{ role: "user", content: "first" }],
    })
  );
  await waitFor(() => internalRequests.filter((entry) => entry.action === "prepare").length === 1);
  ws.send(
    JSON.stringify({
      type: "response.create",
      model: "gpt-5.5",
      input: [{ role: "user", content: "second" }],
    })
  );
  await waitFor(() => internalRequests.filter((entry) => entry.action === "prepare").length === 2);
  assert.equal(preparedContexts[1].binding?.leaseId, LEASE_A);
  assert.equal(
    internalRequests.filter((entry) => entry.action === "release").length,
    0,
    "a reused turn must not release the bound lease"
  );

  const closed = new Promise((resolve) => ws.addEventListener("close", resolve, { once: true }));
  ws.close();
  await closed;
  await waitFor(() => internalRequests.some((entry) => entry.action === "release"));
  // A duplicate release lands after a poll interval; sample until consecutive
  // observations agree instead of trusting one fixed sleep.
  let lastCount = -1;
  for (let sample = 0; sample < 6; sample += 1) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    const count = internalRequests.filter((entry) => entry.action === "release").length;
    if (sample > 0) assert.equal(count, lastCount, "release count must be stable");
    lastCount = count;
  }
  assert.equal(lastCount, 1);
  const releases = internalRequests.filter((entry) => entry.action === "release");
  assert.equal(releases[0].binding.leaseId, LEASE_A);
  // A release is granted only for close evidence; anything else is retried and
  // leaves the slot bound, so pin the evidence the close path sends.
  assert.equal(releases[0].evidence, "closed");
  await close(server);
});

test("responses ws proxy releases the lease when the upstream factory fails", async () => {
  const internalRequests = [];

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    if (url.pathname !== "/api/internal/codex-responses-ws") {
      res.writeHead(404, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: "not_found" }));
      return;
    }
    const body = JSON.parse((await readRequestBody(req)) || "{}");
    internalRequests.push(body);
    if (body.action === "authenticate") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }));
      return;
    }
    if (body.action === "prepare") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(mockPrepared(body)));
      return;
    }
    if (["permit", "attach", "uncertain", "release"].includes(body.action)) {
      respondToLeaseTransition(res, body);
      return;
    }
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });

  const port = await listen(server);
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: async () => {
      throw new Error("upstream dial failed");
    },
  });

  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) socket.destroy();
  });

  const ws = openClient(`ws://127.0.0.1:${port}/api/v1/responses?api_key=local-token`);
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  ws.send(JSON.stringify({ type: "response.create", model: "gpt-5.5", input: [] }));

  const release = await waitFor(() => internalRequests.find((entry) => entry.action === "release"));
  assert.equal(release.evidence, "never-started");
  assert.equal(release.binding.leaseId, LEASE_A);
  assert.equal(
    internalRequests.filter((entry) => entry.action === "uncertain").length,
    0,
    "a lease that never reached a transport must not be marked uncertain"
  );

  ws.close();
  await close(server);
});

test("responses ws proxy records an output-limit response as a terminal success", async () => {
  const internalRequests = [];

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    if (url.pathname === "/api/internal/codex-responses-ws") {
      const body = JSON.parse((await readRequestBody(req)) || "{}");
      internalRequests.push(body);
      if (body.action === "authenticate") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }));
        return;
      }
      if (body.action === "prepare") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(mockPrepared(body, { connectionId: "conn_inc", leaseId: LEASE_A })));
        return;
      }
      if (["permit", "attach", "uncertain", "release"].includes(body.action)) {
        respondToLeaseTransition(res, body);
        return;
      }
      if (body.action === "log") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true }));
        return;
      }
    }
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });

  const fakeUpstream = {
    onmessage: null,
    onerror: null,
    onclose: null,
    send() {
      // Codex answers an output-limit turn with response.incomplete, not
      // response.completed; it is still a terminal the session must record.
      const created = JSON.stringify({
        type: "response.created",
        response: { id: "resp_inc", model: "gpt-5.5", status: "in_progress" },
      });
      const incomplete = JSON.stringify({
        type: "response.incomplete",
        response: {
          id: "resp_inc",
          model: "gpt-5.5",
          status: "incomplete",
          incomplete_details: { reason: "max_output_tokens" },
        },
      });
      playFrames(fakeUpstream, [
        [5, created],
        [5, incomplete],
      ]);
    },
    close() {},
  };

  const port = await listen(server);
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: async () => fakeUpstream,
  });

  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) socket.destroy();
  });

  const ws = openClient(`ws://127.0.0.1:${port}/api/v1/responses?api_key=local-token`);
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  ws.send(
    JSON.stringify({
      type: "response.create",
      model: "gpt-5.5",
      input: [{ role: "user", content: "hi" }],
    })
  );

  const logRequest = await waitFor(() => internalRequests.find((entry) => entry.action === "log"));
  assert.equal(logRequest.status, 200);
  assert.equal(logRequest.success, true);
  ws.close();
  await close(server);
});

test("responses ws proxy drops a duplicate terminal instead of forwarding it raw", async () => {
  const internalRequests = [];
  const events = [];

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    if (url.pathname === "/api/internal/codex-responses-ws") {
      const body = JSON.parse((await readRequestBody(req)) || "{}");
      internalRequests.push(body);
      if (body.action === "authenticate") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, authenticated: true, authType: "api_key" }));
        return;
      }
      if (body.action === "prepare") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(mockPrepared(body, { connectionId: "conn_dup", leaseId: LEASE_A })));
        return;
      }
      if (["permit", "attach", "uncertain", "release"].includes(body.action)) {
        respondToLeaseTransition(res, body);
        return;
      }
      if (body.action === "log") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true }));
        return;
      }
    }
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });

  const created = JSON.stringify({
    type: "response.created",
    response: { id: "resp_dup", model: "gpt-5.5", status: "in_progress" },
  });
  const completed = JSON.stringify({
    type: "response.completed",
    response: {
      id: "resp_dup",
      model: "gpt-5.5",
      status: "completed",
      usage: { input_tokens: 1, output_tokens: 1 },
    },
  });
  const fakeUpstream = {
    onmessage: null,
    onerror: null,
    onclose: null,
    send() {
      // The provider can repeat a terminal; the second copy must not reach the
      // client raw, because a raw copy skips the detokenizer.
      playFrames(fakeUpstream, [
        [5, created],
        [5, completed],
        [15, completed],
      ]);
    },
    close() {},
  };

  const port = await listen(server);
  const proxy = createResponsesWsProxy({
    baseUrl: `http://127.0.0.1:${port}`,
    bridgeSecret: "bridge-secret",
    pingIntervalMs: 1000,
    idleTimeoutMs: 10000,
    wsFactory: async () => fakeUpstream,
  });

  server.on("upgrade", async (req, socket, head) => {
    const handled = await proxy.handleUpgrade(req, socket, head);
    if (!handled && !socket.destroyed) socket.destroy();
  });

  const ws = openClient(`ws://127.0.0.1:${port}/api/v1/responses?api_key=local-token`);
  ws.addEventListener("message", (event) => events.push(JSON.parse(String(event.data))));
  await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
  ws.send(
    JSON.stringify({
      type: "response.create",
      model: "gpt-5.5",
      input: [{ role: "user", content: "hi" }],
    })
  );

  await waitFor(() => internalRequests.some((entry) => entry.action === "log"));
  // Give the second copy of the terminal time to arrive and be dropped.
  await new Promise((resolve) => setTimeout(resolve, 120));
  // The exact sequence, so a duplicate that aborts the session (a trailing
  // response.failed) or that is never delivered cannot pass this test.
  assert.deepEqual(
    events.map((event) => event.type),
    ["response.created", "response.completed"]
  );
  ws.close();
  await close(server);
});
