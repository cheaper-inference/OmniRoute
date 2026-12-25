import assert from "node:assert/strict";
import { getEventListeners } from "node:events";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { after, afterEach, test, type TestContext } from "node:test";

import {
  fetchRouterModels,
  requestRoute,
  resolveEmissaryEndpoint,
  sendUsageReport,
  type EmissaryResult,
  type EmissaryTransport,
  type EmissaryTransportInit,
} from "../../open-sse/services/emissary/client.ts";
import { defaultDecisionTransport } from "../../open-sse/services/decision/transport.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const endpoint = { baseUrl: "https://api.withemissary.com", apiKey: "test-key" };
const payload = { router_config: { name: "c" }, body: { model: "m" }, headers: {} };
const route = { decision_id: "rd_1", reason: "routed", candidates: [] };

/** Every failure result seen by any test, checked for leaks at the end. */
const failureResults: unknown[] = [];
function seen<T>(result: EmissaryResult<T>): EmissaryResult<T> {
  if (!result.ok) failureResults.push(result);
  return result;
}

function json(value: unknown, status = 200): Response {
  return new Response(JSON.stringify(value), { status });
}

function recorder(response: Response) {
  const calls: { url: string; init: EmissaryTransportInit }[] = [];
  const transport: EmissaryTransport = async (url, init) => {
    calls.push({ url, init });
    return response;
  };
  return { calls, transport };
}

/** A body that sends `first` and then never finishes. */
function stalled(status = 200, first = '{"decision_id":') {
  const state = { cancelled: false };
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(first));
    },
    cancel() {
      state.cancelled = true;
    },
  });
  return { state, response: new Response(body, { status }) };
}

/** A transport that never answers; records the signal it was given. */
function hanging() {
  const signals: AbortSignal[] = [];
  const transport: EmissaryTransport = (_url, init) => {
    signals.push(init.signal);
    return new Promise<Response>(() => {});
  };
  return { signals, transport };
}

const call = async (transport: EmissaryTransport, timeoutMs = 3000, signal?: AbortSignal) =>
  seen(await requestRoute(endpoint, payload, { timeoutMs, transport, signal }));

const ENV_NAMES = ["OMNIROUTE_EMISSARY_API_KEY", "OMNIROUTE_EMISSARY_BASE_URL"] as const;
// The default transport's outbound guard reads feature flags from the database.
after(() => resetDbInstance());
afterEach(() => {
  for (const name of ENV_NAMES) delete process.env[name];
});

test("route call", async () => {
  const { calls, transport } = recorder(
    json({
      decision_id: "rd_1",
      reason: "routed",
      candidates: [
        { model: "claude-haiku-5.5", model_id: "x", confidence: 0.9, effort: "low" },
        { model: "claude-opus-5.5", confidence: null, effort: "ultra" },
      ],
      warnings: [{ code: "no_session", message: "secret text" }],
    })
  );
  const result = await requestRoute(endpoint, payload, { timeoutMs: 3000, transport });
  assert.deepEqual(result, {
    ok: true,
    value: {
      decisionId: "rd_1",
      reason: "routed",
      warningCodes: ["no_session"],
      candidates: [
        { label: "claude-haiku-5.5", confidence: 0.9, effort: "low" },
        { label: "claude-opus-5.5", confidence: null, effort: null },
      ],
    },
  });
  assert.equal(calls[0].url, "https://api.withemissary.com/v1/route");
  assert.equal(calls[0].init.method, "POST");
  assert.equal(calls[0].init.redirect, "error");
  assert.equal(calls[0].init.headers.Authorization, "Bearer test-key");
  assert.equal(calls[0].init.headers["Content-Type"], "application/json");
  assert.equal(calls[0].init.headers["User-Agent"], "OmniRoute/1.0");
  assert.deepEqual(JSON.parse(calls[0].init.body ?? ""), payload);
});

test("malformed candidates are skipped and logged strings are bounded", async () => {
  const { transport } = recorder(
    json({
      decision_id: "rd_1",
      reason: "secret text",
      candidates: [null, "x", { confidence: 1 }, { model: 3 }, { model: "a", confidence: "1" }],
      warnings: [{ code: "bad code" }, { code: "x".repeat(101) }, 7, { code: "a.b:c-d_1" }],
    })
  );
  assert.deepEqual(await call(transport), {
    ok: true,
    value: {
      decisionId: "rd_1",
      reason: "unknown",
      warningCodes: ["unknown", "unknown", "a.b:c-d_1"],
      candidates: [{ label: "a", confidence: null, effort: null }],
    },
  });
});

test("failures by status", async () => {
  const cases: [Response, string][] = [
    [json({ error: "secret text" }, 500), "http_5xx"],
    [json({ error: "secret text" }, 503), "http_5xx"],
    [json({ error: "secret text" }, 401), "unauthorized"],
    [json({ error: "secret text" }, 403), "unauthorized"],
    [json({ error: "secret text" }, 404), "invalid_response"],
    [json({ error: "secret text" }, 400), "invalid_response"],
    [new Response("secret text", { status: 400 }), "invalid_response"],
    [new Response(null, { status: 302, headers: { location: "/x" } }), "invalid_response"],
  ];
  for (const [response, reason] of cases) {
    const status = response.status;
    assert.deepEqual(await call(recorder(response).transport), { ok: false, reason, status });
  }
});

test("invalid router config keeps only bounded field paths", async () => {
  const details = [
    { loc: ["target_models", 0, "name"], msg: "secret text" },
    { loc: ["target_models", "secret text", { secret: "text" }, "name"] },
    { loc: ["https://x.test/?t=secret text", "e".repeat(101), null, ["secret text"]] },
    { loc: Array.from({ length: 5 }, () => "d".repeat(99)) },
    { msg: "secret text" },
    ...Array.from({ length: 40 }, (_, i) => ({ loc: ["f", i] })),
  ];
  const result = await call(
    recorder(json({ error: "Invalid router_config", details }, 400)).transport
  );
  assert.ok(!result.ok);
  assert.equal(result.reason, "invalid_router_config");
  assert.equal(result.status, 400);
  assert.equal(result.fields?.length, 20);
  assert.equal(result.fields?.[0], "target_models.0.name");
  assert.equal(result.fields?.[1], "target_models.name");
  assert.equal(result.fields?.[2], `${"d".repeat(99)}.${"d".repeat(99)}.`);
});

test("a loc that can't be turned into a string is skipped", async () => {
  const details = [{ loc: [{ toString: 1, valueOf: 1 }, "name"] }];
  const result = await call(
    recorder(json({ error: "Invalid router_config", details }, 400)).transport
  );
  assert.deepEqual(result, {
    ok: false,
    reason: "invalid_router_config",
    status: 400,
    fields: ["name"],
  });
});

test("unreadable answers", async () => {
  const bodies: Response[] = [
    new Response("<html>secret text</html>"),
    new Response(null, { status: 200 }),
    json({ ...route, padding: "x".repeat(256 * 1024) }),
    json({ candidates: [] }),
    json({ ...route, decision_id: "" }),
    json({ ...route, decision_id: "." }),
    json({ ...route, decision_id: ".." }),
    json({ ...route, decision_id: "a\nb" }),
    json({ ...route, decision_id: "\ud800" }),
    json({ ...route, decision_id: "x".repeat(101) }),
    json({ ...route, decision_id: "secret text" }),
    json({ ...route, decision_id: "https://x.test/?t=S" }),
    json({ ...route, candidates: {} }),
    json(null),
  ];
  for (const response of bodies) {
    assert.deepEqual(await call(recorder(response).transport), {
      ok: false,
      reason: "invalid_response",
      status: 200,
    });
  }
});

test("thrown transport errors", async () => {
  const cases: [Record<string, string>, string][] = [
    [{}, "network_error"],
    [{ code: "NETWORK_ERROR" }, "network_error"],
    [{ code: "TIMEOUT" }, "timeout"],
    [{ name: "AbortError" }, "timeout"],
    [{ code: "REDIRECT_BLOCKED" }, "invalid_response"],
  ];
  for (const [fields, reason] of cases) {
    const transport: EmissaryTransport = async () => {
      throw Object.assign(new Error("secret text test-key https://api.withemissary.com"), fields);
    };
    assert.deepEqual(await call(transport), { ok: false, reason });
  }
});

test("a body that breaks midway is a network error", async () => {
  const body = new ReadableStream({
    pull(controller) {
      controller.error(new Error("secret text"));
    },
  });
  assert.deepEqual(await call(recorder(new Response(body)).transport), {
    ok: false,
    reason: "network_error",
    status: 200,
  });
});

test("timeout without an answer aborts the transport", async () => {
  const { signals, transport } = hanging();
  assert.deepEqual(await call(transport, 20), { ok: false, reason: "timeout" });
  assert.equal(signals[0].aborted, true);
});

test("a body that stalls after the headers times out and is cancelled", async () => {
  for (const status of [200, 400]) {
    const { state, response } = stalled(status);
    const result = await call(recorder(response).transport, 20);
    assert.ok(!result.ok);
    assert.equal(result.reason, "timeout");
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(state.cancelled, true);
  }
});

test("caller abort", async () => {
  const controller = new AbortController();
  const { signals, transport } = hanging();
  setTimeout(() => controller.abort(), 10);
  assert.deepEqual(await call(transport, 3000, controller.signal), {
    ok: false,
    reason: "aborted",
  });
  assert.equal(signals[0].aborted, true);

  // Already aborted: nothing is sent.
  assert.deepEqual(await call(transport, 3000, controller.signal), {
    ok: false,
    reason: "aborted",
  });
  assert.equal(signals.length, 1);
});

test("whichever of timeout and abort comes first wins", async () => {
  const controller = new AbortController();
  const transport: EmissaryTransport = (_url, init) => {
    init.signal.addEventListener("abort", () => controller.abort());
    return new Promise<Response>(() => {});
  };
  assert.deepEqual(await call(transport, 10, controller.signal), {
    ok: false,
    reason: "timeout",
  });
});

test("the caller's abort listener is removed on every path", async () => {
  const controller = new AbortController();
  const failing: EmissaryTransport = async () => {
    throw new Error("down");
  };
  for (const transport of [recorder(json(route)).transport, failing, hanging().transport]) {
    await call(transport, 10, controller.signal);
    assert.equal(getEventListeners(controller.signal, "abort").length, 0);
  }
});

test("a request over 4 MB is never sent", async () => {
  const { calls, transport } = recorder(json(route));
  const big = { ...payload, body: { input: "é".repeat(2 * 1024 * 1024) } };
  assert.deepEqual(seen(await requestRoute(endpoint, big, { timeoutMs: 3000, transport })), {
    ok: false,
    reason: "request_too_large",
  });
  assert.equal(calls.length, 0);
});

test("usage report", async () => {
  const report = { model: "claude-haiku-5.5", usage: { input_tokens: 1 }, status: 200 };
  const { calls, transport } = recorder(new Response(null, { status: 202 }));
  const options = { timeoutMs: 5000, transport };
  assert.deepEqual(await sendUsageReport(endpoint, "rd:1", report, options), {
    ok: true,
    value: null,
  });
  assert.equal(calls[0].url, "https://api.withemissary.com/v1/route/rd%3A1/usage");
  assert.equal(calls[0].init.method, "POST");
  assert.equal(calls[0].init.redirect, "error");
  assert.deepEqual(JSON.parse(calls[0].init.body ?? ""), report);

  for (const id of [".", "..", "", "\ud800", "rd/1", "secret text"]) {
    assert.deepEqual(seen(await sendUsageReport(endpoint, id, report, options)), {
      ok: false,
      reason: "invalid_response",
    });
  }
  assert.equal(calls.length, 1);

  // A 2xx body is never parsed.
  for (const response of [new Response("", { status: 202 }), new Response("secret text")]) {
    const result = await sendUsageReport(endpoint, "rd_1", report, {
      timeoutMs: 5000,
      transport: recorder(response).transport,
    });
    assert.deepEqual(result, { ok: true, value: null });
  }

  const failed = await sendUsageReport(endpoint, "rd_1", report, {
    timeoutMs: 5000,
    transport: recorder(json({ error: "secret text" }, 502)).transport,
  });
  assert.deepEqual(seen(failed), { ok: false, reason: "http_5xx", status: 502 });
});

test("endpoint from a named connection", async () => {
  process.env.OMNIROUTE_EMISSARY_API_KEY = "env-key";
  const lookups: unknown[] = [];
  const deps = {
    getCredentials: async (provider: string, allowlist: string[] | null) => {
      lookups.push([provider, allowlist]);
      return {
        apiKey: "stored-key",
        providerSpecificData: { baseUrl: "https://elsewhere.example" },
      };
    },
  };
  assert.deepEqual(
    await resolveEmissaryEndpoint({ connectionId: "c1", apiKeyAllowedConnections: ["c1"] }, deps),
    { baseUrl: "https://api.withemissary.com", apiKey: "stored-key" }
  );
  assert.deepEqual(lookups, [["emissary", ["c1"]]]);
  assert.equal(
    await resolveEmissaryEndpoint({ connectionId: "c1", apiKeyAllowedConnections: ["c2"] }, deps),
    null
  );
  // A named connection with no key never falls through to the environment.
  for (const getCredentials of [
    async () => null,
    async () => ({ allRateLimited: true }),
    async () => {
      throw new Error("db down");
    },
  ]) {
    assert.equal(await resolveEmissaryEndpoint({ connectionId: "c1" }, { getCredentials }), null);
  }
});

test("endpoint from the environment", async () => {
  const deps = {
    getCredentials: async () => assert.fail("no connection is named"),
  };
  assert.equal(await resolveEmissaryEndpoint({}, deps), null);

  process.env.OMNIROUTE_EMISSARY_API_KEY = " env-key ";
  assert.deepEqual(await resolveEmissaryEndpoint({}, deps), {
    baseUrl: "https://api.withemissary.com",
    apiKey: "env-key",
  });

  process.env.OMNIROUTE_EMISSARY_BASE_URL = "https://staging.example/base/";
  assert.deepEqual(await resolveEmissaryEndpoint({}, deps), {
    baseUrl: "https://staging.example/base",
    apiKey: "env-key",
  });

  for (const base of [
    "https://user:pass@staging.example",
    "ftp://staging.example",
    "not a url",
    "http://localhost:20128",
    "http://127.0.0.1:20128/v1",
  ]) {
    process.env.OMNIROUTE_EMISSARY_BASE_URL = base;
    assert.equal(await resolveEmissaryEndpoint({}, deps), null, base);
  }
});

test("router models parse leniently", async () => {
  const label = (name: string, providerModel: string, efforts: string[]) => ({
    name,
    providers: { anthropic: providerModel },
    maker: "anthropic",
    context_window: 200000,
    facts: {},
    efforts,
  });
  const coding = {
    id: "emissary-model-router-shared-v4",
    status: "active",
    stage: "stable",
    display_name: "Coding Router v4",
    recommended: {
      confidence: 0.7,
      presets: [
        {
          id: "balanced",
          name: "Balanced",
          description: "Opus for hard turns",
          default: "claude-opus-5.5",
          models: ["claude-opus-5.5"],
          effort_routing: ["claude-opus-5.5"],
          confidence: 0.7,
        },
        { name: "no default or models" },
        null,
      ],
    },
    models: [
      { ...label("claude-opus-5.5", "claude-opus-5-5", ["low", "high"]), input_per_mtok: 4 },
      label("claude-haiku-5.5", "claude-haiku-5-5", []),
      { providers: {} },
      "junk",
    ],
  };
  const bare = {
    id: "bare",
    recommended: "junk",
    models: [{ name: "a", providers: { x: 1, y: "z" }, efforts: "low", input_per_mtok: "4" }],
  };
  const { calls, transport } = recorder(
    json({
      default: coding.id,
      router_models: [coding, bare, { id: "no-labels", models: [] }, { models: [] }, null],
    })
  );
  const result = await fetchRouterModels(endpoint, { timeoutMs: 3000, transport });
  assert.equal(calls[0].url, "https://api.withemissary.com/v1/router-models");
  assert.equal(calls[0].init.method, "GET");
  assert.equal(calls[0].init.body, undefined);
  assert.equal(calls[0].init.redirect, "error");
  assert.deepEqual(result, {
    ok: true,
    value: {
      default: coding.id,
      routerModels: [
        {
          id: coding.id,
          displayName: "Coding Router v4",
          status: "active",
          stage: "stable",
          recommendedConfidence: 0.7,
          presets: [
            {
              id: "balanced",
              name: "Balanced",
              description: "Opus for hard turns",
              default: "claude-opus-5.5",
              models: ["claude-opus-5.5"],
              effortRouting: ["claude-opus-5.5"],
              confidence: 0.7,
            },
          ],
          models: [
            {
              label: "claude-opus-5.5",
              providers: { anthropic: "claude-opus-5-5" },
              efforts: ["low", "high"],
              inputPerMtok: 4,
            },
            {
              label: "claude-haiku-5.5",
              providers: { anthropic: "claude-haiku-5-5" },
              efforts: [],
              inputPerMtok: null,
            },
          ],
        },
        {
          id: "bare",
          displayName: "bare",
          status: "",
          stage: "",
          recommendedConfidence: null,
          presets: [],
          models: [{ label: "a", providers: { y: "z" }, efforts: [], inputPerMtok: null }],
        },
      ],
    },
  });

  for (const body of [{}, { router_models: {} }, []]) {
    const bad = await fetchRouterModels(endpoint, {
      timeoutMs: 3000,
      transport: recorder(json(body)).transport,
    });
    assert.deepEqual(seen(bad), { ok: false, reason: "invalid_response", status: 200 });
  }
});

/** The transport's outbound guard: with these set, it could refuse the local server. */
const GUARD_ENV_NAMES = [
  "OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS",
  "OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS",
  "OUTBOUND_SSRF_GUARD_ENABLED",
];

function clearGuardEnv(t: TestContext): void {
  for (const name of GUARD_ENV_NAMES) {
    const value = process.env[name];
    if (value === undefined) continue;
    delete process.env[name];
    t.after(() => {
      process.env[name] = value;
    });
  }
}

test("the default transport refuses redirects and tries once", async (t) => {
  clearGuardEnv(t);
  const hits: string[] = [];
  const server = createServer((request, response) => {
    hits.push(request.url ?? "");
    if (request.url === "/v1/route") response.writeHead(307, { location: "/target" });
    else response.writeHead(503);
    response.end();
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  const { port } = server.address() as AddressInfo;
  const local = { baseUrl: `http://127.0.0.1:${port}`, apiKey: "test-key" };

  // The first call also loads the network modules, which can take seconds.
  const redirected = await requestRoute(local, payload, { timeoutMs: 30_000 });
  assert.deepEqual(seen(redirected), { ok: false, reason: "invalid_response" });
  assert.deepEqual(hits, ["/v1/route"]);

  // One attempt is also safeOutboundFetch's default, so this doesn't show that `retry` is off.
  hits.length = 0;
  const unavailable = await fetchRouterModels(local, { timeoutMs: 30_000 });
  assert.deepEqual(seen(unavailable), { ok: false, reason: "http_5xx", status: 503 });
  assert.deepEqual(hits, ["/v1/router-models"]);
});

test("the default transport refuses a metadata address before any request", async (t) => {
  clearGuardEnv(t);
  await assert.rejects(
    defaultDecisionTransport("http://169.254.169.254/v1/route", {
      method: "GET",
      headers: {},
      timeoutMs: 3000,
      signal: new AbortController().signal,
      redirect: "error",
    }),
    { code: "URL_GUARD_BLOCKED" }
  );
});

test("no failure result carries the key, a URL or upstream text", () => {
  assert.ok(failureResults.length > 20);
  const text = JSON.stringify(failureResults);
  for (const secret of ["test-key", "withemissary", "secret text"]) {
    assert.ok(!text.includes(secret), secret);
  }
});
