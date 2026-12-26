// PR #22670 review round 1: the qoder2api route must keep the base executor's fetch-start
// contract (timer cleared once headers arrive, 0 = no deadline), refuse a gateway name that
// resolves to a cloud-metadata address at connect time, treat its own misconfiguration as local
// configuration (no cooldown, no breaker), pair a legacy function_call history before the shared
// OpenAI filter drops it, and keep legacy `functions` requests on connections that can serve them.
import test from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import type { AddressInfo } from "node:net";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "qoder2api-repair-1-"));
process.env.DATA_DIR = dataDir;
process.env.REQUIRE_API_KEY = "false";
// The fetch-start budget the executor reads (FETCH_TIMEOUT_MS), kept short so a stream can
// outlive it. The 0 = "no deadline" case needs its own process: qoder2api-fetch-timeout-zero.test.ts.
process.env.FETCH_TIMEOUT_MS = "1000";

delete process.env.TLS_FINGERPRINT_PROVIDERS;
const core = await import("../../src/lib/db/core.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
const { createProviderConnection, deleteProviderConnectionsByProvider } =
  await import("../../src/lib/db/providers.ts");
const { Qoder2apiExecutor } = await import("../../open-sse/executors/qoder2api.ts");
const { checkFallbackError } = await import("../../open-sse/services/accountFallback.ts");
const { isRequestScopedUpstreamFailure, shouldSkipConnDisable } =
  await import("../../open-sse/services/combo/comboPredicates.ts");
const { shouldTripProviderBreakerForResult } =
  await import("../../src/sse/handlers/chatPredicates.ts");
const { projectPublicErrorIdentifier } =
  await import("../../open-sse/utils/publicErrorIdentifiers.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { qoderSelectionRequirements } = await import("../../open-sse/services/qoderCapabilities.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { getProviderRuntimeStatus } = await import("../../src/app/api/providers/[id]/test/route.ts");

const PAT = "pt-qoder2api-repair-fixture";
const ON = { qoder2apiMode: "passthrough" };
const CONFIG_INVALID = "qoder2api_config_invalid";
const GATEWAY_HOST = "gateway.qoder2api.test";
const METADATA = { address: "169.254.169.254", family: 4 };

/**
 * Answer the metadata address for GATEWAY_HOST only, on both the callback lookup a socket makes
 * and the promise lookup safeOutboundFetch makes; every other name keeps the real resolver, so
 * unrelated background connections in this process are unaffected. Returns a restore function.
 */
function stubGatewayDns() {
  const originalLookup = dns.lookup;
  const originalPromiseLookup = dns.promises.lookup;
  let lookups = 0;
  (dns as { lookup: unknown }).lookup = (
    hostname: string,
    options: unknown,
    callback: (err: null, address: unknown, family?: number) => void
  ) => {
    if (hostname !== GATEWAY_HOST) {
      return (originalLookup as (...args: unknown[]) => void)(hostname, options, callback);
    }
    lookups++;
    if ((options as { all?: boolean } | null)?.all) callback(null, [METADATA]);
    else callback(null, METADATA.address, METADATA.family);
  };
  (dns.promises as { lookup: unknown }).lookup = async (hostname: string, options?: unknown) => {
    if (hostname !== GATEWAY_HOST) {
      return (originalPromiseLookup as (...args: unknown[]) => unknown)(hostname, options);
    }
    lookups++;
    return [METADATA];
  };
  return {
    lookups: () => lookups,
    restore: () => {
      (dns as { lookup: unknown }).lookup = originalLookup;
      (dns.promises as { lookup: unknown }).lookup = originalPromiseLookup;
    },
  };
}

const sockets = new Set<import("node:net").Socket>();
type Handler = (req: http.IncomingMessage, res: http.ServerResponse, body: string) => void;
let handler: Handler = (_req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end("{}");
};
const seen: Array<{ url: string; body: Record<string, unknown> }> = [];
const server = http.createServer((req, res) => {
  let raw = "";
  req.on("data", (chunk) => (raw += chunk));
  req.on("end", () => {
    seen.push({ url: req.url || "", body: JSON.parse(raw || "{}") });
    handler(req, res, raw);
  });
});
server.on("connection", (socket) => {
  sockets.add(socket);
  socket.on("close", () => sockets.delete(socket));
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = (server.address() as AddressInfo).port;
const origin = `http://127.0.0.1:${port}`;

const savedUrl = process.env.QODER2API_URL;
test.afterEach(() => {
  if (savedUrl === undefined) delete process.env.QODER2API_URL;
  else process.env.QODER2API_URL = savedUrl;
  seen.length = 0;
});

test.after(() => {
  for (const socket of sockets) socket.destroy();
  server.close();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const credentials = { apiKey: PAT, providerSpecificData: ON };

test("a stream that outlives the fetch-start budget is not cut once headers arrived", async () => {
  process.env.QODER2API_URL = origin;
  handler = (_req, res) => {
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    res.flushHeaders(); // Node otherwise holds the headers until the first write.
    let sent = 0;
    const timer = setInterval(() => {
      res.write(`data: {"n":${sent}}\n\n`);
      if (++sent === 6) {
        clearInterval(timer);
        res.end("data: [DONE]\n\n");
      }
    }, 250);
  };
  const { response } = await new Qoder2apiExecutor().execute({
    model: "kimi-k3",
    body: { messages: [{ role: "user", content: "hi" }], stream: true },
    stream: true,
    credentials,
  });
  const text = await response.text();
  assert.match(text, /"n":5/);
  assert.match(text, /\[DONE\]/);
});

test("the fetch-start budget still aborts a gateway that never sends headers", async () => {
  process.env.QODER2API_URL = origin;
  handler = (_req, res) => {
    setTimeout(() => {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end("{}");
    }, 3000);
  };
  await assert.rejects(
    new Qoder2apiExecutor().execute({
      model: "kimi-k3",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials,
    }),
    (err: Error) => err.name === "TimeoutError" || /timeout/i.test(String(err?.message))
  );
});

test("a gateway name that resolves to a cloud-metadata address is refused at connect time", async () => {
  // The name passes the literal-host check; only its DNS answer is the metadata address.
  process.env.QODER2API_URL = `http://${GATEWAY_HOST}:${port}`;
  const stub = stubGatewayDns();
  try {
    await assert.rejects(
      new Qoder2apiExecutor().execute({
        model: "kimi-k3",
        body: { messages: [{ role: "user", content: "hi" }] },
        stream: false,
        credentials,
      }),
      (err: { code?: string; cause?: { code?: string }; message?: string }) =>
        err?.code === "ERR_OUTBOUND_HOST_BLOCKED" ||
        err?.cause?.code === "ERR_OUTBOUND_HOST_BLOCKED" ||
        /cloud-metadata/.test(String(err?.message))
    );
  } finally {
    stub.restore();
  }
  assert.ok(stub.lookups() > 0, "the connection made its own lookup");
  assert.equal(seen.length, 0, "nothing reached a listener");
});

test("a misconfigured gateway URL is local configuration: no cooldown, no breaker, no fallback wait", () => {
  for (const status of [500, 503]) {
    const decision = checkFallbackError(status, "cfg", 0, null, "qoder", null, null, {
      code: CONFIG_INVALID,
    });
    assert.equal(decision.cooldownMs, 0, `${status} cooldownMs`);
    assert.equal(decision.skipProviderBreaker, true, `${status} breaker`);
    assert.equal(decision.reason, CONFIG_INVALID);
  }
  assert.equal(isRequestScopedUpstreamFailure({ code: CONFIG_INVALID }), true);
  assert.equal(
    shouldSkipConnDisable(
      { status: 500, errorCode: CONFIG_INVALID, error: "cfg" },
      false,
      false,
      "qoder"
    ),
    true
  );
  assert.equal(
    shouldTripProviderBreakerForResult({ status: 500, errorCode: CONFIG_INVALID }, false, false),
    false
  );
  assert.equal(projectPublicErrorIdentifier(CONFIG_INVALID, "upstream_error"), CONFIG_INVALID);
});

const legacyHistory = () => ({
  model: "kimi-k3",
  tools: [{ type: "function", function: { name: "lookup", parameters: { type: "object" } } }],
  messages: [
    { role: "user", content: "Look it up" },
    { role: "assistant", content: "", function_call: { name: "lookup", arguments: "{}" } },
    { role: "function", name: "lookup", content: "42" },
    { role: "assistant", content: null, function_call: { name: "lookup", arguments: "{}" } },
    { role: "function", name: "lookup", content: "" },
    { role: "user", content: "Thanks" },
  ],
});

function translateFor(providerSpecificData: Record<string, unknown>) {
  return translateRequest(
    "openai",
    "openai",
    "kimi-k3",
    legacyHistory(),
    false,
    { apiKey: PAT, providerSpecificData },
    "qoder"
  ) as { messages: Array<Record<string, unknown>> };
}

test("translateRequest keeps an empty-content legacy history paired for an opted-in connection", () => {
  const { messages } = translateFor(ON);
  const calls = messages.filter((m) => m.role === "assistant" && Array.isArray(m.tool_calls));
  const results = messages.filter((m) => m.role === "tool");
  assert.equal(calls.length, 2, JSON.stringify(messages));
  assert.equal(results.length, 2, JSON.stringify(messages));
  const callIds = calls.map((m) => (m.tool_calls as Array<{ id: string }>)[0].id);
  assert.ok(
    callIds.every((id) => typeof id === "string" && id.length > 0),
    callIds.join()
  );
  assert.equal(new Set(callIds).size, callIds.length, "call ids are distinct");
  assert.deepEqual(
    results.map((m) => m.tool_call_id),
    callIds
  );
  assert.equal(
    messages.some((m) => m.role === "function" || "function_call" in m),
    false
  );
});

test("translateRequest leaves a legacy history alone on a connection without the flag", () => {
  const { messages } = translateFor({});
  assert.equal(
    messages.some((m) => m.role === "tool"),
    false
  );
  assert.equal(
    messages.some((m) => m.role === "function"),
    true
  );
});

test("a legacy `functions` request skips an opted-in PAT and lands on a DashScope key", async () => {
  await deleteProviderConnectionsByProvider("qoder");
  const opted = await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "PAT via qoder2api",
    apiKey: PAT,
    priority: 1,
    isActive: true,
    providerSpecificData: { authMode: "pat", transport: "qodercli", ...ON },
  });
  const dashscope = await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "DashScope key",
    apiKey: "sk-dashscope-repair-fixture",
    priority: 2,
    isActive: true,
    providerSpecificData: {},
  });
  const legacyBody = {
    messages: [{ role: "user", content: "Call lookup" }],
    functions: [{ name: "lookup", parameters: { type: "object" } }],
  };
  const toolBody = {
    messages: [{ role: "user", content: "Call lookup" }],
    tools: [{ type: "function", function: { name: "lookup", parameters: { type: "object" } } }],
  };
  const both = [opted.id, dashscope.id];
  const forBody = (body: Record<string, unknown>) =>
    getProviderCredentials("qoder", null, both, "kimi-k3", qoderSelectionRequirements(body));
  assert.equal((await forBody(legacyBody))?.connectionId, dashscope.id);
  assert.equal((await forBody(toolBody))?.connectionId, opted.id);
});

// Connection health: the scheduler and the dashboard test reach the qodercli probe and the
// PAT validator. An opted-in connection is served by the gateway, so it must not depend on a
// local qodercli binary, and its validation must ask the gateway instead.
test("the connection test does not probe qodercli for an opted-in PAT connection", async () => {
  const calls: string[] = [];
  const probe = (async (toolId: string) => {
    calls.push(toolId);
    return { installed: false, runnable: false, reason: "not_found" };
  }) as never;
  const opted = { provider: "qoder", authType: "apikey", apiKey: PAT, providerSpecificData: ON };
  assert.equal(await getProviderRuntimeStatus(opted, { probe }), null);
  assert.deepEqual(calls, []);
  const plain = { provider: "qoder", authType: "apikey", apiKey: PAT, providerSpecificData: {} };
  const runtime = (await getProviderRuntimeStatus(plain, { probe })) as { diagnosis?: unknown };
  assert.deepEqual(calls, ["qoder"], "a plain PAT connection still needs qodercli");
  assert.ok(runtime?.diagnosis);
});

test("PAT validation for an opted-in connection asks the gateway, not qodercli", async () => {
  process.env.QODER2API_URL = `${origin}/v1`;
  const previousKey = process.env.QODER2API_KEY;
  const previousBin = process.env.CLI_QODER_BIN;
  process.env.QODER2API_KEY = "gateway-key-fixture";
  process.env.CLI_QODER_BIN = path.join(dataDir, "missing-qodercli");
  const authHeaders: Array<string | undefined> = [];
  let status = 200;
  handler = (req, res) => {
    authHeaders.push(req.headers.authorization);
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(status === 200 ? '{"object":"list","data":[]}' : '{"error":{"message":"bad key"}}');
  };
  try {
    const ok = await validateProviderApiKey({
      provider: "qoder",
      apiKey: PAT,
      providerSpecificData: ON,
    });
    assert.equal(ok.valid, true, JSON.stringify(ok));
    assert.deepEqual(
      seen.map((r) => r.url),
      ["/v1/models"]
    );
    assert.deepEqual(
      authHeaders,
      ["Bearer gateway-key-fixture"],
      "gateway key only, never the PAT"
    );
    status = 401;
    const rejected = await validateProviderApiKey({
      provider: "qoder",
      apiKey: PAT,
      providerSpecificData: ON,
    });
    assert.equal(rejected.valid, false);
    assert.match(String(rejected.error), /QODER2API_KEY/);
  } finally {
    if (previousKey === undefined) delete process.env.QODER2API_KEY;
    else process.env.QODER2API_KEY = previousKey;
    if (previousBin === undefined) delete process.env.CLI_QODER_BIN;
    else process.env.CLI_QODER_BIN = previousBin;
  }
});

test("a legacy `functions` request with only opted-in connections still reaches the executor's 400", async () => {
  await deleteProviderConnectionsByProvider("qoder");
  const opted = await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "PAT via qoder2api",
    apiKey: PAT,
    isActive: true,
    providerSpecificData: { authMode: "pat", transport: "qodercli", ...ON },
  });
  const dashscope = await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "DashScope key",
    apiKey: "sk-dashscope-repair-fixture",
    isActive: true,
    providerSpecificData: {},
  });
  const options = { requireToolCalling: true, requireLegacyFunctions: true };
  // Pool of only opted-in connections, and a request forced onto the opted-in one in a mixed pool.
  const only = await getProviderCredentials("qoder", null, [opted.id], "kimi-k3", options);
  assert.equal(only?.connectionId, opted.id);
  const forced = await getProviderCredentials("qoder", null, null, "kimi-k3", {
    ...options,
    forcedConnectionId: opted.id,
  });
  assert.equal(forced?.connectionId, opted.id);
  const unpinned = await getProviderCredentials("qoder", null, null, "kimi-k3", options);
  assert.equal(unpinned?.connectionId, dashscope.id);

  const { handleChat } = await import("../../src/sse/handlers/chat.ts");
  const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
  await deleteProviderConnectionsByProvider("qoder");
  await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "PAT via qoder2api",
    apiKey: PAT,
    isActive: true,
    providerSpecificData: { authMode: "pat", transport: "qodercli", ...ON },
  });
  process.env.QODER2API_URL = origin;
  try {
    const response = await handleChat(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "qoder/kimi-k3",
          stream: false,
          messages: [{ role: "user", content: "Call lookup" }],
          functions: [{ name: "lookup", parameters: { type: "object" } }],
        }),
      })
    );
    const text = await response.text();
    assert.equal(response.status, 400, text);
    assert.match(text, /tools/);
    assert.equal(seen.length, 0, "nothing was sent to the gateway");
  } finally {
    flushProxyLogsSync();
  }
});

test("the gateway health check releases a response body it does not read", async () => {
  process.env.QODER2API_URL = origin;
  const previousHandler = handler;
  try {
    for (const status of [200, 401, 404]) {
      let closed: Promise<boolean> | undefined;
      handler = (_req, res) => {
        closed = new Promise((resolve) => {
          const timer = setTimeout(() => resolve(false), 2000);
          res.on("close", () => {
            clearTimeout(timer);
            resolve(true);
          });
        });
        // The body never ends, so only a cancel from the client closes this response.
        res.writeHead(status, { "Content-Type": "application/json" });
        res.write("{");
      };
      const result = await validateProviderApiKey({
        provider: "qoder",
        apiKey: PAT,
        providerSpecificData: ON,
      });
      assert.equal(result.valid, status === 200);
      assert.equal(await closed, true, `the ${status} response was left open`);
    }
  } finally {
    handler = previousHandler;
    for (const socket of sockets) socket.destroy();
  }
});

test("the gateway health check does not wait for a stalled body cleanup", async () => {
  const { setTlsClientForTest } = await import("../../open-sse/utils/proxyFetch.ts");
  const { TlsClient } = await import("../../open-sse/utils/tlsClient.ts");
  const saved = {
    ENABLE_TLS_FINGERPRINT: process.env.ENABLE_TLS_FINGERPRINT,
    TLS_FIRST_BYTE_WATCHDOG_MS: process.env.TLS_FIRST_BYTE_WATCHDOG_MS,
  };
  process.env.QODER2API_URL = "https://127.0.0.1:1";
  process.env.ENABLE_TLS_FINGERPRINT = "true";
  process.env.TLS_FIRST_BYTE_WATCHDOG_MS = "0";
  let cancels = 0;
  let finishCleanup = () => {};
  const cleanup = new Promise<void>((resolve) => (finishCleanup = resolve));
  // Only the native session is fake: it answers 200 and its body cleanup stays pending.
  const client = new TlsClient(async () => ({
    fetch: async () =>
      new Response(
        new ReadableStream<Uint8Array>({
          cancel() {
            cancels++;
            return cleanup;
          },
        }),
        { status: 200 }
      ),
    close: async () => {},
  }));
  setTlsClientForTest(client);
  const pending = validateProviderApiKey({
    provider: "qoder",
    apiKey: PAT,
    providerSpecificData: ON,
  });
  let timer: NodeJS.Timeout | undefined;
  try {
    const stalled = new Promise<null>((resolve) => {
      timer = setTimeout(() => resolve(null), 2000);
    });
    const result = await Promise.race([pending, stalled]);
    assert.equal(result?.valid, true, "the check waited for the cleanup");
    assert.equal(cancels, 1);
  } finally {
    clearTimeout(timer);
    finishCleanup();
    await pending;
    setTlsClientForTest(null);
    await client.exit();
    for (const [name, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

test("the gateway health check refuses a name that resolves to a cloud-metadata address", async () => {
  // safeOutboundFetch resolves the name first (dns.promises) and the connection re-checks its own
  // lookup (dns.lookup); both answer the metadata address, so the key never leaves the process.
  process.env.QODER2API_URL = `http://${GATEWAY_HOST}:${port}`;
  const previousKey = process.env.QODER2API_KEY;
  process.env.QODER2API_KEY = "gateway-key-fixture";
  const stub = stubGatewayDns();
  try {
    const result = (await validateProviderApiKey({
      provider: "qoder",
      apiKey: PAT,
      providerSpecificData: ON,
    })) as { valid: boolean; securityBlocked?: boolean };
    assert.equal(result.valid, false);
    assert.equal(result.securityBlocked, true);
    assert.equal(seen.length, 0, "the gateway key was never sent");
  } finally {
    stub.restore();
    if (previousKey === undefined) delete process.env.QODER2API_KEY;
    else process.env.QODER2API_KEY = previousKey;
  }
});

// Keep this test last: it replaces globalThis.fetch, and modules loaded meanwhile keep the stub.
test("handleChat sends a legacy `functions` request to the DashScope key, directly and through a combo", async () => {
  const { handleChat } = await import("../../src/sse/handlers/chat.ts");
  const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
  const { createCombo } = await import("../../src/lib/db/combos.ts");
  await deleteProviderConnectionsByProvider("qoder");
  await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "PAT via qoder2api",
    apiKey: PAT,
    priority: 1,
    isActive: true,
    providerSpecificData: { authMode: "pat", transport: "qodercli", ...ON },
  });
  await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "DashScope key",
    apiKey: "dashscope-fixture",
    priority: 2,
    isActive: true,
    providerSpecificData: {},
  });
  await createCombo({
    name: "qoder-legacy-functions-fixture",
    strategy: "priority",
    models: ["qoder/kimi-k3"],
  });
  process.env.QODER2API_URL = origin;
  const previousFetch = globalThis.fetch;
  const hosts: string[] = [];
  globalThis.fetch = (async (input: unknown) => {
    const url = input instanceof Request ? input.url : String(input);
    hosts.push(new URL(url).host);
    return Response.json({
      id: "chatcmpl-fixture",
      choices: [
        { message: { role: "assistant", content: "from DashScope" }, finish_reason: "stop" },
      ],
    });
  }) as typeof fetch;
  try {
    for (const model of ["qoder/kimi-k3", "qoder-legacy-functions-fixture"]) {
      const response = await handleChat(
        new Request("http://localhost/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model,
            stream: false,
            messages: [{ role: "user", content: "Call lookup" }],
            functions: [{ name: "lookup", parameters: { type: "object" } }],
          }),
        })
      );
      const text = await response.text();
      assert.equal(response.status, 200, `${model}: ${text}`);
      assert.match(text, /from DashScope/);
      assert.equal(seen.length, 0, "nothing was sent to the gateway");
      assert.ok(
        hosts.length > 0 && hosts.every((host) => host.includes("dashscope")),
        hosts.join()
      );
    }
  } finally {
    globalThis.fetch = previousFetch;
    flushProxyLogsSync();
  }
});
