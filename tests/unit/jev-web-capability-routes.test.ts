/**
 * Jev decision routing on `/v1/search` and `/v1/web/fetch` capability routes (#23979).
 *
 * Covers flag-gated schema validation, UI strategy visibility, per-query / per-URL
 * target choice through `runWebEndpointCombo`, declared-order failover when the chosen
 * head fails or when System One errors / times out / returns low confidence, single-target
 * call skipping, and secret-free state construction.
 */
import assert from "node:assert/strict";
import test, { mock } from "node:test";

const JEV_FLAG = "COMBO_JEV_STRATEGY_ENABLED";
const ORIGINAL_JEV_FLAG = process.env[JEV_FLAG];

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const featureFlagsDb = await import("../../src/lib/db/featureFlags.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { createComboSchema, updateComboSchema } =
  await import("../../src/shared/validation/schemas/combo.ts");
const { isAllowedCapabilityRouteStrategy } =
  await import("../../open-sse/config/comboEndpoints.ts");
const { extractPromptForJevState } = await import("../../open-sse/services/combo/jevOrdering.ts");
const { runWebEndpointCombo } = await import("../../src/lib/combos/webEndpointCombo.ts");

test.beforeEach(() => {
  featureFlagsDb.removeFeatureFlagOverride(JEV_FLAG);
  delete process.env[JEV_FLAG];
});

test.afterEach(() => {
  featureFlagsDb.removeFeatureFlagOverride(JEV_FLAG);
  if (ORIGINAL_JEV_FLAG === undefined) delete process.env[JEV_FLAG];
  else process.env[JEV_FLAG] = ORIGINAL_JEV_FLAG;
});

test.after(() => {
  core.resetDbInstance();
});

test("capability route validation gates strategy jev on search and web-fetch behind COMBO_JEV_STRATEGY_ENABLED", () => {
  const searchPayload = {
    name: "web-jev-combo",
    models: [],
    routes: {
      search: {
        strategy: "jev",
        models: ["serper-search/web", "brave-search/web"],
      },
      "web-fetch": {
        strategy: "jev",
        models: ["firecrawl/fetch", "jina-reader/fetch"],
      },
    },
  };

  // Flag off: keeps the exact existing error message.
  const rejected = createComboSchema.safeParse(searchPayload);
  assert.equal(rejected.success, false);
  if (!rejected.success) {
    assert.deepEqual(
      rejected.error.issues.map((issue) => issue.message),
      ["Strategy jev is not supported for search", "Strategy jev is not supported for web-fetch"]
    );
  }
  assert.equal(isAllowedCapabilityRouteStrategy("search", "jev", { jevEnabled: false }), false);
  assert.equal(isAllowedCapabilityRouteStrategy("web-fetch", "jev", { jevEnabled: false }), false);

  // Flag on (env or dashboard DB override): search and web-fetch accept jev; non-web endpoints still reject it.
  featureFlagsDb.setFeatureFlagOverride(JEV_FLAG, "true");
  assert.equal(createComboSchema.safeParse(searchPayload).success, true);
  assert.equal(updateComboSchema.safeParse({ routes: searchPayload.routes }).success, true);
  assert.equal(isAllowedCapabilityRouteStrategy("search", "jev", { jevEnabled: true }), true);
  assert.equal(isAllowedCapabilityRouteStrategy("web-fetch", "jev", { jevEnabled: true }), true);
  assert.equal(isAllowedCapabilityRouteStrategy("music", "jev", { jevEnabled: true }), false);

  const nonWebRejected = updateComboSchema.safeParse({
    routes: {
      music: { strategy: "jev", models: ["elevenlabs/music_v1"] },
    },
  });
  assert.equal(nonWebRejected.success, false);
});

test("extractPromptForJevState builds secret-free state for search and web-fetch requests", () => {
  const searchState = extractPromptForJevState({
    query: "latest AAPL 10-K filing",
    search_type: "news",
    apiKey: "sk-must-never-leak",
    provider_options: { secretHeader: "bearer-top-secret" },
  });
  assert.equal(searchState, "[search:news] latest AAPL 10-K filing");
  assert.equal(searchState.includes("sk-must-never-leak"), false);
  assert.equal(searchState.includes("bearer-top-secret"), false);

  const fetchState = extractPromptForJevState({
    url: "https://alice:super-secret-pw@docs.example.com/guide?api_key=leak123&section=intro&token=tok456",
    format: "markdown",
    content: "PAGE_BODY_MUST_NEVER_BE_SENT",
    apiKey: "fc-secret-key",
  });
  assert.equal(fetchState.includes("super-secret-pw"), false);
  assert.equal(fetchState.includes("alice"), false);
  assert.equal(fetchState.includes("leak123"), false);
  assert.equal(fetchState.includes("tok456"), false);
  assert.equal(fetchState.includes("PAGE_BODY_MUST_NEVER_BE_SENT"), false);
  assert.equal(fetchState.includes("fc-secret-key"), false);
  assert.equal(fetchState.includes("docs.example.com/guide"), true);
  assert.equal(fetchState.includes("section=intro"), true);
});

test("runWebEndpointCombo routes search via Jev and retains declared fallbacks when winner fails", async () => {
  process.env[JEV_FLAG] = "true";
  await providersDb.createProviderConnection({
    provider: "typesafe",
    authType: "apikey",
    apiKey: "ts-web-route-secret",
    name: "typesafe-web-test",
    isActive: true,
    testStatus: "active",
  });

  await combosDb.createCombo({
    name: "search-jev-route",
    models: [],
    strategy: "priority",
    routes: {
      search: {
        strategy: "jev",
        config: { maxRetries: 0, disableSessionStickiness: true },
        models: [
          { kind: "model", id: "s1", providerId: "serper-search", model: "serper-search/web" },
          { kind: "model", id: "s2", providerId: "brave-search", model: "brave-search/web" },
          { kind: "model", id: "s3", providerId: "tavily-search", model: "tavily-search/web" },
        ],
      },
    },
  });

  let capturedPayload: {
    state?: string;
    questions?: { route?: { criteria?: Record<string, string | null> } };
  } | null = null;

  const fetchMock = mock.method(
    globalThis,
    "fetch",
    async (input: RequestInfo | URL, init?: RequestInit) => {
      assert.equal(String(input).includes("/v1/systemone"), true);
      const rawBody = String(init?.body ?? "");
      assert.equal(rawBody.includes("ts-web-route-secret"), false);
      capturedPayload = JSON.parse(rawBody);
      const ids = Object.keys(capturedPayload?.questions?.route?.criteria ?? {});
      // Pick the 2nd target (brave-search) with high confidence, giving others 0.02 (< 0.15 floor)
      // to verify web routes still keep all remaining targets in declared order for failover.
      const winner = ids[1];
      const probabilities = Object.fromEntries(ids.map((id) => [id, id === winner ? 0.94 : 0.02]));
      return Response.json({
        answers: {
          route: {
            type: "choice",
            choice: winner,
            probabilities,
            confidence: 0.92,
          },
        },
      });
    }
  );

  try {
    const attemptedProviders: string[] = [];
    const response = await runWebEndpointCombo({
      name: "search-jev-route",
      endpoint: "search",
      request: new Request("http://localhost/v1/search", { method: "POST" }),
      body: { query: "breaking earnings filing", search_type: "news" },
      policy: { allowed: true, apiKeyInfo: null, rejection: null } as never,
      allowedConnections: null,
      dispatch: async (provider) => {
        attemptedProviders.push(provider);
        if (provider === "brave-search") {
          return new Response(JSON.stringify({ error: { message: "rate limited" } }), {
            status: 429,
            headers: { "Content-Type": "application/json" },
          });
        }
        return Response.json({ provider, results: [{ title: "ok" }] });
      },
    });

    assert.equal(response.status, 200);
    assert.equal(capturedPayload?.state, "[search:news] breaking earnings filing");
    const criteriaValues = Object.values(capturedPayload?.questions?.route?.criteria ?? {});
    assert.equal(criteriaValues.length, 3);
    assert.ok(criteriaValues[0]?.includes("serper-search"));
    assert.ok(criteriaValues[1]?.includes("brave-search"));
    assert.ok(criteriaValues[2]?.includes("tavily-search"));
    // Winner (brave-search) ran first; on 429, failover walked declared order (serper-search next).
    assert.deepEqual(attemptedProviders, ["brave-search", "serper-search"]);
  } finally {
    fetchMock.mock.restore();
  }
});

test("runWebEndpointCombo falls open to declared order on error/low confidence and skips single-target calls", async () => {
  process.env[JEV_FLAG] = "true";
  await providersDb.createProviderConnection({
    provider: "typesafe",
    authType: "apikey",
    apiKey: "ts-web-fallback-key",
    name: "typesafe-web-fallback",
    isActive: true,
    testStatus: "active",
  });

  await combosDb.createCombo({
    name: "fetch-jev-multi",
    models: [],
    strategy: "priority",
    routes: {
      "web-fetch": {
        strategy: "jev",
        config: { maxRetries: 0, disableSessionStickiness: true },
        models: [
          { kind: "model", id: "f1", providerId: "firecrawl", model: "firecrawl/fetch" },
          { kind: "model", id: "f2", providerId: "jina-reader", model: "jina-reader/fetch" },
        ],
      },
    },
  });

  await combosDb.createCombo({
    name: "fetch-jev-single",
    models: [],
    strategy: "priority",
    routes: {
      "web-fetch": {
        strategy: "jev",
        config: { maxRetries: 0, disableSessionStickiness: true },
        models: [
          { kind: "model", id: "only", providerId: "jina-reader", model: "jina-reader/fetch" },
        ],
      },
    },
  });

  let systemOneCalls = 0;
  let simulateMode: "http_error" | "low_confidence" = "http_error";
  const fetchMock = mock.method(globalThis, "fetch", async () => {
    systemOneCalls += 1;
    if (simulateMode === "http_error") {
      return new Response("upstream timeout", { status: 504 });
    }
    return Response.json({
      answers: {
        route: {
          type: "choice",
          choice: "jev-option-2",
          probabilities: { "jev-option-1": 0.4, "jev-option-2": 0.6 },
          confidence: 0.3,
        },
      },
    });
  });

  try {
    // 1. Upstream HTTP error -> declared order (firecrawl first).
    const errorOrder: string[] = [];
    const res1 = await runWebEndpointCombo({
      name: "fetch-jev-multi",
      endpoint: "web-fetch",
      request: new Request("http://localhost/v1/web/fetch", { method: "POST" }),
      body: { url: "https://example.com/docs" },
      policy: { allowed: true, apiKeyInfo: null, rejection: null } as never,
      allowedConnections: null,
      dispatch: async (provider) => {
        errorOrder.push(provider);
        return Response.json({ provider, content: "ok" });
      },
    });
    assert.equal(res1.status, 200);
    assert.equal(systemOneCalls, 1);
    assert.deepEqual(errorOrder, ["firecrawl"]);

    // 2. Low confidence -> declared order (firecrawl first).
    simulateMode = "low_confidence";
    const lowConfOrder: string[] = [];
    const res2 = await runWebEndpointCombo({
      name: "fetch-jev-multi",
      endpoint: "web-fetch",
      request: new Request("http://localhost/v1/web/fetch", { method: "POST" }),
      body: { url: "https://example.com/pricing" },
      policy: { allowed: true, apiKeyInfo: null, rejection: null } as never,
      allowedConnections: null,
      dispatch: async (provider) => {
        lowConfOrder.push(provider);
        return Response.json({ provider, content: "ok" });
      },
    });
    assert.equal(res2.status, 200);
    assert.equal(systemOneCalls, 2);
    assert.deepEqual(lowConfOrder, ["firecrawl"]);

    // 3. Single-target route -> zero System One calls.
    const singleOrder: string[] = [];
    const res3 = await runWebEndpointCombo({
      name: "fetch-jev-single",
      endpoint: "web-fetch",
      request: new Request("http://localhost/v1/web/fetch", { method: "POST" }),
      body: { url: "https://example.com/only" },
      policy: { allowed: true, apiKeyInfo: null, rejection: null } as never,
      allowedConnections: null,
      dispatch: async (provider) => {
        singleOrder.push(provider);
        return Response.json({ provider, content: "ok" });
      },
    });
    assert.equal(res3.status, 200);
    assert.equal(systemOneCalls, 2, "single-target route must not call System One");
    assert.deepEqual(singleOrder, ["jina-reader"]);
  } finally {
    fetchMock.mock.restore();
  }
});
