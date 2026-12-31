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
const { describeWebJevCandidateLabel, extractWebJevState } =
  await import("../../open-sse/services/combo/jevWebCapabilities.ts");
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

test("extractWebJevState builds secret-free state for search and web-fetch requests", () => {
  const searchState = extractWebJevState({
    query: "latest AAPL 10-K filing",
    search_type: "news",
    apiKey: "sk-must-never-leak",
    provider_options: { secretHeader: "bearer-top-secret" },
  });
  assert.ok(searchState);
  assert.equal(searchState, "[search:news] latest AAPL 10-K filing");
  assert.equal(searchState.includes("sk-must-never-leak"), false);
  assert.equal(searchState.includes("bearer-top-secret"), false);

  const fetchState = extractWebJevState({
    url: "https://alice:super-secret-pw@docs.example.com/guide?api_key=leak123&x-goog-api-key=goog789&section=intro&token=tok456#access_token=fragsecret999",
    format: "markdown",
    content: "PAGE_BODY_MUST_NEVER_BE_SENT",
    apiKey: "fc-secret-key",
  });
  assert.ok(fetchState);
  assert.equal(fetchState.includes("super-secret-pw"), false);
  assert.equal(fetchState.includes("alice"), false);
  assert.equal(fetchState.includes("leak123"), false);
  assert.equal(fetchState.includes("goog789"), false);
  assert.equal(fetchState.includes("tok456"), false);
  assert.equal(fetchState.includes("fragsecret999"), false);
  assert.equal(fetchState.includes("access_token"), false);
  assert.equal(fetchState.includes("PAGE_BODY_MUST_NEVER_BE_SENT"), false);
  assert.equal(fetchState.includes("fc-secret-key"), false);
  assert.equal(fetchState.includes("docs.example.com/guide"), true);
  assert.equal(fetchState.includes("section=intro"), true);

  // Web extractor ignores extra chat-style fields and candidate labels omit account metadata.
  assert.equal(
    extractWebJevState({
      query: "public search query",
      prompt: "PRIVATE_PROMPT_MUST_NOT_LEAK",
      messages: [{ role: "user", content: "PRIVATE_MSG_MUST_NOT_LEAK" }],
      input: "PRIVATE_INPUT_MUST_NOT_LEAK",
    }),
    "public search query"
  );
  const label = describeWebJevCandidateLabel(
    {
      providerId: "brave-search",
      modelStr: "brave-search/web",
      label: "alice-personal-account@company.internal",
    },
    "search"
  );
  assert.equal(label.includes("alice-personal-account"), false);
  assert.equal(label.includes("brave-search"), true);
});

test("the chat excerpt never picks up a search query, a page URL or a rerank query", () => {
  assert.equal(extractPromptForJevState({ query: "private search" }), "");
  assert.equal(extractPromptForJevState({ url: "https://example.com/private" }), "");
  assert.equal(extractPromptForJevState({ query: "private rerank", documents: ["a", "b"] }), "");
});

for (const [endpoint, body, state, models] of [
  [
    "search",
    { query: "private search" },
    "private search",
    ["serper-search/web", "brave-search/web"],
  ],
  [
    "web-fetch",
    { url: "https://example.com/private" },
    "https://example.com/private",
    ["firecrawl/fetch", "jina-reader/fetch"],
  ],
] as const) {
  test(`${endpoint} asks TypeSafe only when the combo chose Jev for ${endpoint}`, async () => {
    process.env[JEV_FLAG] = "true";
    await providersDb.createProviderConnection({
      provider: "typesafe",
      authType: "apikey",
      apiKey: `ts-${endpoint}-scope-key`,
      name: `typesafe-${endpoint}-scope`,
      isActive: true,
      testStatus: "active",
    });
    const config = { maxRetries: 0, disableSessionStickiness: true };
    const chatOnly = `${endpoint}-chat-only-jev`;
    const ownRoute = `${endpoint}-own-jev`;
    await combosDb.createCombo({ name: chatOnly, strategy: "jev", config, models: [...models] });
    await combosDb.createCombo({
      name: ownRoute,
      strategy: "priority",
      models: [],
      routes: { [endpoint]: { strategy: "jev", config, models: [...models] } },
    });

    const sentStates: string[] = [];
    const fetchMock = mock.method(
      globalThis,
      "fetch",
      async (_input: RequestInfo | URL, init?: RequestInit) => {
        sentStates.push(String(JSON.parse(String(init?.body ?? "{}")).state));
        return Response.json({
          answers: {
            route: {
              type: "choice",
              choice: "jev-option-2",
              probabilities: { "jev-option-1": 0.05, "jev-option-2": 0.95 },
              confidence: 0.95,
            },
          },
        });
      }
    );
    const firstProvider = async (name: string) => {
      const attempted: string[] = [];
      const response = await runWebEndpointCombo({
        name,
        endpoint,
        request: new Request("http://localhost/v1/web", { method: "POST" }),
        body: { ...body },
        policy: { allowed: true, apiKeyInfo: null, rejection: null } as never,
        allowedConnections: null,
        dispatch: async (provider) => {
          attempted.push(provider);
          return Response.json({ provider });
        },
      });
      assert.equal(response.status, 200);
      return attempted[0];
    };

    try {
      // Jev chosen for chat only: nothing leaves, and the saved order stands.
      assert.equal(await firstProvider(chatOnly), models[0].split("/")[0]);
      assert.deepEqual(sentStates, []);
      // Jev chosen for this endpoint: one question, and its pick runs first.
      assert.equal(await firstProvider(ownRoute), models[1].split("/")[0]);
      assert.deepEqual(sentStates, [state]);
    } finally {
      fetchMock.mock.restore();
    }
  });
}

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
      body: {
        query: "breaking earnings filing",
        search_type: "news",
        prompt: "PRIVATE_CATCHALL_PROMPT_DO_NOT_SEND",
      },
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
    assert.equal(
      String(capturedPayload?.state ?? "").includes("PRIVATE_CATCHALL_PROMPT_DO_NOT_SEND"),
      false
    );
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

test("runWebEndpointCombo retains combo-ref declared fallbacks on web Jev routes", async () => {
  process.env[JEV_FLAG] = "true";
  await providersDb.createProviderConnection({
    provider: "typesafe",
    authType: "apikey",
    apiKey: "ts-combo-ref-web-key",
    name: "typesafe-combo-ref-web",
    isActive: true,
    testStatus: "active",
  });

  await combosDb.createCombo({
    name: "search-fallback-child",
    models: [],
    strategy: "priority",
    routes: {
      search: {
        strategy: "priority",
        config: { maxRetries: 0 },
        models: [
          { kind: "model", id: "c1", providerId: "tavily-search", model: "tavily-search/web" },
        ],
      },
    },
  });

  await combosDb.createCombo({
    name: "search-jev-with-combo-ref",
    models: [],
    strategy: "priority",
    routes: {
      search: {
        strategy: "jev",
        config: { maxRetries: 0, disableSessionStickiness: true },
        models: [
          {
            kind: "model",
            id: "p1",
            providerId: "brave-search",
            model: "brave-search/web",
            label: "private-account-label",
          },
          { kind: "combo-ref", id: "ref1", comboName: "search-fallback-child" },
        ],
      },
    },
  });

  let capturedCriteria = "";
  let capturedState = "";
  const fetchMock = mock.method(
    globalThis,
    "fetch",
    async (_input: RequestInfo | URL, init?: RequestInit) => {
      const payload = JSON.parse(String(init?.body ?? "{}"));
      capturedState = String(payload?.state ?? "");
      capturedCriteria = JSON.stringify(payload?.questions?.route?.criteria ?? {});
      const ids = Object.keys(payload?.questions?.route?.criteria ?? {});
      const winner = ids[0];
      const probabilities = Object.fromEntries(ids.map((id) => [id, id === winner ? 0.96 : 0.02]));
      return Response.json({
        answers: {
          route: {
            type: "choice",
            choice: winner,
            probabilities,
            confidence: 0.95,
          },
        },
      });
    }
  );

  try {
    const attempted: string[] = [];
    const res = await runWebEndpointCombo({
      name: "search-jev-with-combo-ref",
      endpoint: "search",
      request: new Request("http://localhost/v1/search", { method: "POST" }),
      body: { query: "combo ref failover query", prompt: "PRIVATE_PROMPT_IN_REF_DISPATCH" },
      policy: { allowed: true, apiKeyInfo: null, rejection: null } as never,
      allowedConnections: null,
      dispatch: async (provider) => {
        attempted.push(provider);
        if (provider === "brave-search") {
          return new Response(JSON.stringify({ error: { message: "rate limited" } }), {
            status: 429,
            headers: { "Content-Type": "application/json" },
          });
        }
        return Response.json({ provider, results: [{ title: "from-combo-ref-fallback" }] });
      },
    });
    assert.equal(res.status, 200);
    assert.equal(capturedState, "combo ref failover query");
    assert.equal(capturedCriteria.includes("private-account-label"), false);
    assert.deepEqual(attempted, ["brave-search", "tavily-search"]);
  } finally {
    fetchMock.mock.restore();
  }
});
