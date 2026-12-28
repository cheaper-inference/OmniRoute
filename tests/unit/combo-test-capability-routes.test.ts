import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #23977: a combo may serve only capability routes and hold no chat models. POST
// /api/combos/test must probe those route targets through their own endpoint instead of
// answering "Combo has no models".

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-test-capability-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "combo-test-capability-secret";

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const runtimePorts = await import("../../src/lib/runtime/ports.ts");
const route = await import("../../src/app/api/combos/test/route.ts");
const probeHelpers = await import("../../src/lib/combos/capabilityRouteProbe.ts");
const { SELF_HOP_HEADER, isOwnListenerSelfHop } = await import("../../open-sse/utils/selfHop.ts");

const originalFetch = globalThis.fetch;

type ComboTestResult = {
  model?: string;
  provider?: string;
  stepId?: string;
  connectionId?: string | null;
  status?: string;
  statusCode?: number;
  responseText?: string;
  error?: string;
  endpoint?: string;
};
type ComboTestBody = {
  results: ComboTestResult[];
  resolvedBy?: string | null;
};

function makeRequest(comboName: string) {
  return new Request("http://localhost/api/combos/test", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ comboName }),
  });
}

function expectedInternalUrl(pathname: string): string {
  return `http://127.0.0.1:${runtimePorts.getRuntimePorts().apiPort}${pathname}`;
}

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function createRoutesOnlyCombo() {
  return combosDb.createCombo({
    name: "search-only",
    models: [],
    strategy: "priority",
    routes: {
      search: {
        strategy: "priority",
        models: [
          {
            id: "search-only-s1-keenable-search",
            kind: "model",
            model: "keenable-search/web",
            providerId: "keenable-search",
            connectionId: "conn-keenable",
            weight: 0,
          },
          {
            id: "search-only-s2-parallel-search",
            kind: "model",
            model: "parallel-search/web",
            providerId: "parallel-search",
            weight: 0,
          },
        ],
      },
      "web-fetch": {
        strategy: "priority",
        models: [
          {
            id: "search-only-f1-firecrawl",
            kind: "model",
            model: "firecrawl/web",
            providerId: "firecrawl",
            weight: 0,
          },
        ],
      },
    },
  });
}

test.beforeEach(async () => {
  globalThis.fetch = originalFetch;
  await resetStorage();
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("web-fetch probe canonicalizes provider aliases for the native z.enum schema", () => {
  const req = probeHelpers.buildCapabilityProbeRequest("web-fetch", "keenable");
  assert.equal(req.path, "/v1/web/fetch");
  assert.equal(req.body.provider, "keenable-search");
  const context7Req = probeHelpers.buildCapabilityProbeRequest("web-fetch", "context7");
  assert.equal(context7Req.body.url, "https://context7.com/reactjs/react.dev");
});

test("capability route targets resolve in route order and skip routes without a probe", () => {
  const targets = probeHelpers.resolveCapabilityRouteProbe(
    {
      name: "search-only",
      models: [],
      routes: {
        search: {
          strategy: "priority",
          models: [
            {
              id: "s1",
              kind: "model",
              model: "keenable-search/web",
              providerId: "keenable-search",
            },
          ],
        },
        embeddings: {
          strategy: "priority",
          models: [{ id: "e1", kind: "model", model: "openai/text-embedding-3-small" }],
        },
      },
    },
    []
  ).targets;
  assert.equal(targets.length, 1);
  assert.equal(targets[0].endpoint, "search");
  assert.equal(targets[0].target.provider, "keenable-search");
});

test("combo test probes search and fetch route targets through their own endpoints", async () => {
  await createRoutesOnlyCombo();

  const fetchCalls: Array<{ url: string; init: RequestInit }> = [];
  globalThis.fetch = async (url, init = {}) => {
    fetchCalls.push({ url: String(url), init });
    const target = String(url);
    const body = target.endsWith("/v1/search")
      ? { results: [{ title: "Example", url: "https://example.com", snippet: "x" }] }
      : { provider: "firecrawl", url: "https://example.com", content: "# Example" };
    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };

  const response = await route.POST(makeRequest("search-only"));
  const body = (await response.json()) as ComboTestBody;

  assert.equal(response.status, 200);
  assert.equal(fetchCalls.length, 3);
  assert.deepEqual(
    fetchCalls.map((call) => call.url),
    [
      expectedInternalUrl("/v1/search"),
      expectedInternalUrl("/v1/search"),
      expectedInternalUrl("/v1/web/fetch"),
    ]
  );

  const firstSearchBody = JSON.parse(String(fetchCalls[0].init.body));
  assert.equal(firstSearchBody.provider, "keenable-search");
  assert.equal(firstSearchBody.max_results, 1);
  assert.equal(typeof firstSearchBody.query, "string");
  assert.equal("model" in firstSearchBody, false);
  assert.equal(
    (fetchCalls[0].init.headers as Record<string, string>)["X-Internal-Test"],
    "combo-health-check"
  );
  // The step pins conn-keenable: the probe must carry the pin so the route narrows to it.
  assert.equal(
    (fetchCalls[0].init.headers as Record<string, string>)["X-OmniRoute-Connection"],
    "conn-keenable"
  );
  assert.equal(
    (fetchCalls[1].init.headers as Record<string, string>)["X-OmniRoute-Connection"],
    undefined
  );
  assert.ok(
    isOwnListenerSelfHop((fetchCalls[0].init.headers as Record<string, string>)[SELF_HOP_HEADER])
  );

  const fetchBody = JSON.parse(String(fetchCalls[2].init.body));
  assert.equal(fetchBody.provider, "firecrawl");
  assert.equal(fetchBody.format, "markdown");
  assert.match(fetchBody.url, /^https:\/\/example\.com\/\?omniroute-probe=[0-9a-f]{8}$/);

  assert.equal(body.results.length, 3);
  assert.equal(body.results[0].status, "ok");
  assert.equal(body.results[0].provider, "keenable-search");
  assert.equal(body.results[0].responseText, "1 result");
  assert.equal(body.results[2].status, "ok");
  assert.equal(body.results[2].provider, "firecrawl");
  assert.equal(body.results[2].responseText, "9 chars");
  assert.equal(body.resolvedBy, "keenable-search/web");
});

test("combo test reports a failing route target with its upstream status", async () => {
  await createRoutesOnlyCombo();

  globalThis.fetch = async (url) =>
    String(url).endsWith("/v1/search")
      ? new Response(JSON.stringify({ error: { message: "Provider key is not valid" } }), {
          status: 401,
          headers: { "content-type": "application/json" },
        })
      : new Response(JSON.stringify({ content: "ok" }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });

  const response = await route.POST(makeRequest("search-only"));
  const body = (await response.json()) as ComboTestBody;

  assert.equal(response.status, 200);
  assert.equal(body.results[0].status, "error");
  assert.equal(body.results[0].statusCode, 401);
  assert.equal(body.results[0].error, "Provider key is not valid");
  assert.equal(body.results[0].endpoint, "search");
  assert.equal(body.results[2].status, "ok");
  assert.equal(body.results[2].endpoint, "web-fetch");
});

test("combo test still rejects a combo with no chat models and no probeable route", async () => {
  await combosDb.createCombo({
    name: "embeddings-only",
    models: [],
    routes: { embeddings: { models: ["openai/text-embedding-3-small"], strategy: "priority" } },
  });

  const response = await route.POST(makeRequest("embeddings-only"));
  const body = (await response.json()) as { error: string };

  assert.equal(response.status, 400);
  assert.equal(body.error, "Combo has no testable targets: its routes have no probe endpoint yet");
});

test("combo test keeps 'Combo has no models' for a combo with no targets at all", async () => {
  await combosDb.createCombo({ name: "empty-combo", models: [], strategy: "priority" });

  const response = await route.POST(makeRequest("empty-combo"));
  const body = (await response.json()) as { error: string };

  assert.equal(response.status, 400);
  assert.equal(body.error, "Combo has no models");
});

test("combo test does not count an empty fetch body as a healthy fetch", async () => {
  await createRoutesOnlyCombo();

  globalThis.fetch = async (url) =>
    String(url).endsWith("/v1/search")
      ? new Response(JSON.stringify({ results: [] }), {
          status: 200,
          headers: { "content-type": "application/json" },
        })
      : new Response(JSON.stringify({ provider: "firecrawl", url: "https://example.com" }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });

  const response = await route.POST(makeRequest("search-only"));
  const body = (await response.json()) as ComboTestBody;

  // Search with no hits is still a healthy provider (the probe query is nonsense).
  assert.equal(body.results[0].status, "ok");
  assert.equal(body.results[0].responseText, "0 results");
  // A fetch that returned only its own URL fetched nothing.
  assert.equal(body.results[2].status, "error");
  assert.match(String(body.results[2].error), /no web-fetch answer/);
});

test("combo test rejects a probe answered by a different provider", async () => {
  await createRoutesOnlyCombo();

  globalThis.fetch = async (url) =>
    String(url).endsWith("/v1/search")
      ? new Response(JSON.stringify({ results: [{ title: "x", url: "https://example.com" }] }), {
          status: 200,
          headers: { "content-type": "application/json" },
        })
      : new Response(JSON.stringify({ provider: "jina-reader", content: "# Example" }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });

  const response = await route.POST(makeRequest("search-only"));
  const body = (await response.json()) as ComboTestBody;

  assert.equal(body.results[2].status, "error");
  assert.match(String(body.results[2].error), /answered by jina-reader, not firecrawl/);
});

test("combo test answers 503 when a schedule excludes every route target", async () => {
  // A one-minute window twelve hours from now: configured, but never active at test time.
  const hour = String((new Date().getUTCHours() + 12) % 24).padStart(2, "0");
  await combosDb.createCombo({
    name: "scheduled-search",
    models: [],
    strategy: "priority",
    routes: {
      search: {
        strategy: "priority",
        models: [
          {
            id: "sched-s1",
            kind: "model",
            model: "keenable-search/web",
            providerId: "keenable-search",
            weight: 0,
            schedule: {
              timezone: "UTC",
              windows: [
                {
                  days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
                  start: `${hour}:00`,
                  end: `${hour}:01`,
                },
              ],
            },
          },
        ],
      },
    },
  });

  const response = await route.POST(makeRequest("scheduled-search"));
  const body = (await response.json()) as { error: string };

  assert.equal(response.status, 503);
  assert.equal(body.error, "Combo has no active targets at this time");
});

test("a probe answered by the canonical id of an aliased provider is still healthy", async () => {
  // A stored step may keep an alias (`keenable`) that /v1/search answers as its catalog id
  // (`keenable-search`). That is the same provider, not a mismatch.
  await combosDb.createCombo({
    name: "alias-search",
    models: [],
    strategy: "priority",
    routes: {
      search: {
        strategy: "priority",
        models: [
          {
            id: "alias-s1",
            kind: "model",
            model: "keenable/web",
            providerId: "keenable",
            weight: 0,
          },
        ],
      },
    },
  });

  globalThis.fetch = async () =>
    new Response(JSON.stringify({ provider: "keenable-search", results: [{ title: "x" }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });

  const response = await route.POST(makeRequest("alias-search"));
  const body = (await response.json()) as ComboTestBody;

  assert.equal(body.results[0].status, "ok");
});

test("a context7 fetch probe uses a library reference, not a page URL", () => {
  const probe = probeHelpers.buildCapabilityProbeRequest("web-fetch", "context7");
  assert.equal(probe.body.url, "https://context7.com/reactjs/react.dev");
  assert.equal(probe.body.provider, "context7");
});

test("search probes use a fresh query per call so the search cache cannot answer them", async () => {
  const queries = new Set<string>();
  const first = probeHelpers.buildCapabilityProbeRequest("search", "keenable-search");
  const second = probeHelpers.buildCapabilityProbeRequest("search", "keenable-search");
  queries.add(String(first.body.query));
  queries.add(String(second.body.query));
  assert.equal(queries.size, 2);
  assert.equal(first.body.query === second.body.query, false);
});
