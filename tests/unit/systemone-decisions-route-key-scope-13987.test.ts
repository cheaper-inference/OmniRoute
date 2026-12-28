/**
 * #13987 — route-level coverage for POST/GET /v1/systemone.
 *
 * The decisions route mirrors /v1/classify, so it must apply the same
 * API-key policy and the same connection scope (GHSA-3w2r): a key restricted
 * to specific connections can only be served by those connections, and a key
 * whose scope admits no connection is refused without an upstream call.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { useDecollidedMigrationsDir } from "./helpers/decollidedMigrationsDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-systemone-route-13987-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "systemone-route-test-secret";
useDecollidedMigrationsDir();

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const systemOneRoute = await import("../../src/app/api/v1/systemone/route.ts");
const catalogCache = await import("../../src/app/api/v1/models/catalogCache.ts");

const DEAD_CONNECTION_ID = "00000000-0000-4000-8000-00000000dead";
const VALID_BODY = {
  model: "typesafe/jev-latest",
  state: "The customer asks for a refund",
  questions: { risk: { type: "choice", choices: ["low", "high"] } },
};

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function seedConnection(provider: string, name: string, apiKey: string) {
  return providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
}

function postRequest(pathname: string, body: unknown, bearer?: string) {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (bearer) headers.Authorization = `Bearer ${bearer}`;
  return new Request(`http://localhost${pathname}`, {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

/** Captures the upstream Authorization header of every provider call. */
function stubUpstream() {
  const originalFetch = globalThis.fetch;
  const upstreamAuth: string[] = [];
  globalThis.fetch = (async (_url: RequestInfo | URL, init: RequestInit = {}) => {
    upstreamAuth.push(new Headers(init.headers).get("authorization") ?? "");
    return new Response(
      JSON.stringify({
        model: "typesafe/jev-latest",
        answers: { risk: { type: "choice", choice: "low", confidence: 1 } },
        usage: { input_tokens: 10, output_tokens: 2, cost: 0.00001 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;
  return { upstreamAuth, restore: () => (globalThis.fetch = originalFetch) };
}

test("#13987 route: the connection-scoped key is served only by its allowed connection", async () => {
  // B is created first, so it would win an unrestricted pool selection.
  const connB = await seedConnection("typesafe", "systemone-conn-B", "sk-typesafe-B");
  const connA = await seedConnection("typesafe", "systemone-conn-A", "sk-typesafe-A");
  assert.notEqual(connA.id, connB.id);
  const key = await apiKeysDb.createApiKey("systemone-restricted-to-A", "machine-13987", [], {
    allowedConnections: [String(connA.id)],
  });
  const disjointKey = await apiKeysDb.createApiKey("systemone-elsewhere", "machine-13987", [], {
    allowedConnections: [DEAD_CONNECTION_ID],
  });
  apiKeysDb.clearApiKeyCaches();

  const upstream = stubUpstream();
  try {
    for (let i = 0; i < 3; i++) {
      const response = await systemOneRoute.POST(postRequest("/v1/systemone", VALID_BODY, key.key));
      assert.equal(response.status, 200, await response.clone().text());
      const payload = (await response.json()) as { answers?: unknown };
      assert.ok(payload.answers, "answers pass through");
    }
    assert.equal(upstream.upstreamAuth.length, 3);
    assert.deepEqual(
      [...new Set(upstream.upstreamAuth)],
      ["Bearer sk-typesafe-A"],
      "a connection-scoped key must only reach its allowed connection"
    );

    // The scope admits no connection that serves the provider: refused, no upstream call.
    upstream.upstreamAuth.length = 0;
    const denied = await systemOneRoute.POST(
      postRequest("/v1/systemone", VALID_BODY, disjointKey.key)
    );
    assert.notEqual(denied.status, 200, "no allowed connection -> no decision");
    assert.ok(denied.status >= 400 && denied.status < 600);
    assert.ok(!(await denied.text()).includes("at /"), "no stack trace leaks");
    assert.equal(upstream.upstreamAuth.length, 0, "no upstream call outside the key's scope");
  } finally {
    upstream.restore();
  }
});

test("#13987 route: a scoped key is refused when the requested provider has no in-scope connection", async () => {
  const connOnly = await seedConnection("openrouter", "systemone-or-conn", "sk-or-only");
  const typesafeScopedKey = await apiKeysDb.createApiKey(
    "systemone-or-elsewhere",
    "machine-13987",
    [],
    { allowedConnections: [String(connOnly.id)] }
  );
  apiKeysDb.clearApiKeyCaches();

  const upstream = stubUpstream();
  try {
    // typesafe/* needs a typesafe connection; the key is only scoped to an openrouter one.
    const response = await systemOneRoute.POST(
      postRequest("/v1/systemone", VALID_BODY, typesafeScopedKey.key)
    );
    assert.notEqual(response.status, 200);
    assert.equal(upstream.upstreamAuth.length, 0, "the typesafe pool is never used out of scope");
    assert.ok(
      !upstream.upstreamAuth.includes("Bearer sk-typesafe-A") &&
        !upstream.upstreamAuth.includes("Bearer sk-typesafe-B")
    );
  } finally {
    upstream.restore();
  }
});

test("#13987 route: key model policy rejects a model outside allowedModels", async () => {
  const restricted = await apiKeysDb.createApiKey("systemone-models", "machine-13987", [], {
    allowedModels: ["openrouter/*"],
  });
  apiKeysDb.clearApiKeyCaches();

  const upstream = stubUpstream();
  try {
    const response = await systemOneRoute.POST(
      postRequest("/v1/systemone", VALID_BODY, restricted.key)
    );
    assert.ok([401, 403].includes(response.status), `status ${response.status}`);
    assert.equal(upstream.upstreamAuth.length, 0);
  } finally {
    upstream.restore();
  }
});

test("#13987 route: malformed JSON, schema failures and unknown models answer 400", async () => {
  const key = await apiKeysDb.createApiKey("systemone-open", "machine-13987");
  apiKeysDb.clearApiKeyCaches();

  const badJson = await systemOneRoute.POST(postRequest("/v1/systemone", "{not json", key.key));
  assert.equal(badJson.status, 400);

  const noQuestions = await systemOneRoute.POST(
    postRequest("/v1/systemone", { state: "s", questions: {} }, key.key)
  );
  assert.equal(noQuestions.status, 400);

  const chatModel = await systemOneRoute.POST(
    postRequest("/v1/systemone", { ...VALID_BODY, model: "openai/gpt-6" }, key.key)
  );
  assert.equal(chatModel.status, 400);
  assert.match(await chatModel.text(), /Unknown decisions model/);
});

test("EVREN decisions respect distinct model-limited credentials and caller scope", async () => {
  const connLaya = await providersDb.createProviderConnection({
    provider: "evren",
    authType: "apikey",
    name: "evren-laya-only",
    apiKey: "test-evren-laya-key",
    priority: 1,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { excludedModels: ["clef"] },
  });
  const connClef = await providersDb.createProviderConnection({
    provider: "evren",
    authType: "apikey",
    name: "evren-clef-only",
    apiKey: "test-evren-clef-key",
    priority: 2,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { excludedModels: ["laya"] },
  });
  const key = await apiKeysDb.createApiKey("evren-model-routing", "machine-13987", [], {
    allowedConnections: [String(connLaya.id), String(connClef.id)],
  });
  const scoped = await apiKeysDb.createApiKey("evren-laya-only", "machine-13987", [], {
    allowedConnections: [String(connLaya.id)],
  });
  apiKeysDb.clearApiKeyCaches();

  const seen: string[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    if (String(url).endsWith("/quota")) {
      return Response.json({
        daily_limit_tokens: 1000,
        daily_remaining_tokens: 900,
        daily_reset_at: "2099-01-01T00:00:00Z",
      });
    }
    assert.match(String(url), /evren-llmapi\.ssyz\.org\.tr\/v1\/systemone$/);
    const model = JSON.parse(String(init?.body)).model;
    const authorization = new Headers(init?.headers).get("authorization");
    seen.push(model);
    assert.equal(authorization, `Bearer test-evren-${model}-key`);
    return Response.json({ model, answers: { risk: { type: "choice", choice: "low" } } });
  };
  try {
    for (const model of ["clef", "laya"]) {
      const response = await systemOneRoute.POST(
        postRequest("/v1/systemone", { ...VALID_BODY, model: `evren/${model}` }, key.key)
      );
      assert.equal(response.status, 200, await response.clone().text());
    }
    const denied = await systemOneRoute.POST(
      postRequest("/v1/systemone", { ...VALID_BODY, model: "evren/clef" }, scoped.key)
    );
    assert.notEqual(denied.status, 200);
    assert.deepEqual(seen, ["clef", "laya"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("#13987 route: OPTIONS advertises GET/POST and GET lists a models envelope", async (t) => {
  const options = systemOneRoute.OPTIONS();
  assert.match(options.headers.get("Access-Control-Allow-Methods") ?? "", /POST/);
  assert.match(options.headers.get("Access-Control-Allow-Methods") ?? "", /GET/);

  const request = new Request("http://localhost/v1/systemone");
  const decisionModels = [
    { id: "typesafe/jev-latest", type: "decisions" },
    { id: "fixture/mixed-model", supported_endpoints: ["chat", "decisions"] },
  ];
  const chatModel = { id: "openai/gpt-6", supported_endpoints: ["chat"] };

  // Seed the current cache generation after the earlier tests' DB writes.
  // This test checks the route's filtering without depending on a cold catalog build.
  catalogCache.__resetCatalogBuilderRunsForTest();
  t.after(catalogCache.__resetCatalogBuilderRunsForTest);
  catalogCache.__setCatalogCacheEntryForTest(request, {
    body: JSON.stringify({ object: "list", data: [...decisionModels, chatModel] }),
    headers: { "Content-Type": "application/json" },
    status: 200,
    expiresAt: Number.POSITIVE_INFINITY,
  });

  const listing = await systemOneRoute.GET(request);
  assert.equal(listing.status, 200, listing.ok ? undefined : await listing.text());
  const payload = (await listing.json()) as { object?: string; data?: unknown[] };
  assert.equal(payload.object, "list");
  assert.ok(Array.isArray(payload.data));
  for (const entry of payload.data ?? []) {
    const model = entry as { type?: string; supported_endpoints?: string[] };
    assert.ok(
      model.type === "decisions" || (model.supported_endpoints ?? []).includes("decisions"),
      "only decisions-capable models are listed"
    );
  }
  assert.deepEqual(payload.data, decisionModels);
  assert.equal(catalogCache.__getCatalogBuilderRunsForTest(), 0);
});
