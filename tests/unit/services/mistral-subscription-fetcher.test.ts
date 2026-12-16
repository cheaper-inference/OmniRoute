/**
 * mistralSubscriptionFetcher — org plan label for the Mistral Vibe fingerprint.
 *
 * The Vibe CLI reports its org's plan in `metadata.user_plan` (capture:
 * "Team"). OmniRoute resolves the same label from Mistral's billing endpoint
 * with the connection's own key, TTL-caches it (positive 1h, negative 5 min),
 * coalesces concurrent lookups, persists it on the connection
 * (providerSpecificData.mistralUserPlan) and serves it synchronously to the
 * fingerprint's metadata injection.
 *
 * All network access goes through the injected `fetchImpl`; all time through
 * the injected `now` — the suite never touches the network and is independent
 * of wall-clock timing. The persistence path is observable through the
 * registered-connection-store seam (registerConnectionStore), which this
 * process installs with a recording fake.
 */
import assert from "node:assert/strict";
import test from "node:test";

const {
  MISTRAL_VIBE_USER_PLAN_PERSIST_KEY,
  MISTRAL_SUBSCRIPTION_URL,
  isOfficialMistralApiUrl,
  mapMistralPlanNameToVibeUserPlan,
  parseMistralSubscriptionPlan,
  getMistralUserPlanLabel,
  warmMistralUserPlanFromConnectionData,
  refreshMistralSubscriptionPlan,
  resetMistralSubscriptionPlanCache,
} = await import("../../../open-sse/services/mistralSubscriptionFetcher.ts");
const { registerConnectionStore } =
  await import("../../../open-sse/utils/registeredConnectionStore.ts");

/** Recorded mergeConnectionProviderSpecificData calls of the fake store. */
const persistedPatches: Array<{ id: string; patch: Record<string, unknown> }> = [];

/** Install the recording connection store (the process-wide default here). */
function installRecordingStore(): void {
  registerConnectionStore({
    getProviderConnectionById: async () => null,
    mergeConnectionProviderSpecificData: async (id: string, patch: Record<string, unknown>) => {
      persistedPatches.push({ id, patch });
    },
  });
}
installRecordingStore();

test.afterEach(() => {
  resetMistralSubscriptionPlanCache();
  persistedPatches.length = 0;
});

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

/** The subscription body captured from the user's real Vibe account. */
const CAPTURE_SUBSCRIPTION_BODY = {
  plan_name: "TEAM",
  payg_enabled: true,
  vibe_payg_enabled: true,
  enterprise: false,
};

function countingFetch(bodies: unknown[]): { fetchImpl: typeof fetch; calls: () => number } {
  let calls = 0;
  const fetchImpl: typeof fetch = async () => {
    const body = bodies[Math.min(calls, bodies.length - 1)];
    calls++;
    return jsonResponse(body);
  };
  return { fetchImpl, calls: () => calls };
}

// ---------- plan name mapping ----------------------------------------------

test("mapMistralPlanNameToVibeUserPlan maps the billing plan_name to Vibe labels", () => {
  // Capture-verified rows (Free/Team); the other two are best-effort.
  assert.equal(mapMistralPlanNameToVibeUserPlan("TEAM"), "Team");
  assert.equal(mapMistralPlanNameToVibeUserPlan("FREE"), "Free");
  assert.equal(mapMistralPlanNameToVibeUserPlan("INDIVIDUAL"), "Individual");
  assert.equal(mapMistralPlanNameToVibeUserPlan("EDU"), "Edu");
  // plan_name arrives UPPERCASE from the endpoint; lookups are case-insensitive.
  assert.equal(mapMistralPlanNameToVibeUserPlan("team"), "Team");
  assert.equal(mapMistralPlanNameToVibeUserPlan("Team"), "Team");
  // Unknown non-empty plan names get a generic title case.
  assert.equal(mapMistralPlanNameToVibeUserPlan("enterprise-plus"), "Enterprise-plus");
  // Anything else resolves to null (the field is omitted on the wire).
  assert.equal(mapMistralPlanNameToVibeUserPlan(""), null);
  assert.equal(mapMistralPlanNameToVibeUserPlan("   "), null);
  assert.equal(mapMistralPlanNameToVibeUserPlan(42), null);
  assert.equal(mapMistralPlanNameToVibeUserPlan(null), null);
  assert.equal(mapMistralPlanNameToVibeUserPlan(undefined), null);
});

test("parseMistralSubscriptionPlan reads the captured subscription payload", () => {
  assert.equal(parseMistralSubscriptionPlan(CAPTURE_SUBSCRIPTION_BODY), "Team");
  assert.equal(parseMistralSubscriptionPlan({ plan_name: "FREE", payg_enabled: false }), "Free");
  // Malformed payloads resolve to null, never throw.
  assert.equal(parseMistralSubscriptionPlan(null), null);
  assert.equal(parseMistralSubscriptionPlan(undefined), null);
  assert.equal(parseMistralSubscriptionPlan([1, 2]), null);
  assert.equal(parseMistralSubscriptionPlan("nope"), null);
  assert.equal(parseMistralSubscriptionPlan({}), null);
});

// ---------- official-origin gate ---------------------------------------------

test("isOfficialMistralApiUrl accepts only the genuine https://api.mistral.ai origin", () => {
  // The official origin passes — including the pinned billing endpoint.
  assert.equal(isOfficialMistralApiUrl(MISTRAL_SUBSCRIPTION_URL), true);
  assert.equal(isOfficialMistralApiUrl("https://api.mistral.ai/v1/chat/completions"), true);
  assert.equal(isOfficialMistralApiUrl("https://api.mistral.ai"), true);
  // Relay / custom hosts fail the gate.
  assert.equal(isOfficialMistralApiUrl("https://relay.example.com/v1"), false);
  assert.equal(isOfficialMistralApiUrl("https://api.mistral-relay.internal/v1"), false);
  // Lookalike hostnames fail — a different registrable domain, not a
  // subdomain of api.mistral.ai.
  assert.equal(isOfficialMistralApiUrl("https://api.mistral.evil.com/v1"), false);
  assert.equal(isOfficialMistralApiUrl("https://api.mistral.ai.evil.com/v1"), false);
  // Plain http fails.
  assert.equal(isOfficialMistralApiUrl("http://api.mistral.ai/v1"), false);
  // Port sensitivity (URL origin normalization): the explicit default port
  // stays official; a non-default port is a different origin.
  assert.equal(isOfficialMistralApiUrl("https://api.mistral.ai:443/v1/chat/completions"), true);
  assert.equal(isOfficialMistralApiUrl("https://api.mistral.ai:8443/v1/chat/completions"), false);
  // Unparsable input fails closed.
  assert.equal(isOfficialMistralApiUrl("not a url"), false);
  assert.equal(isOfficialMistralApiUrl(""), false);
});

// ---------- synchronous label read -------------------------------------------

test("getMistralUserPlanLabel serves nothing without a connection or cache entry", () => {
  assert.equal(getMistralUserPlanLabel(undefined), null);
  assert.equal(getMistralUserPlanLabel(null), null);
  assert.equal(getMistralUserPlanLabel("never-seen"), null);
});

// ---------- refresh ----------------------------------------------------------

test("refresh resolves the Team label from a 200 subscription response", async () => {
  const { fetchImpl, calls } = countingFetch([CAPTURE_SUBSCRIPTION_BODY]);

  const label = await refreshMistralSubscriptionPlan({
    connectionId: "conn-team",
    apiKey: " test-key ",
    fetchImpl,
    now: () => 0,
  });

  assert.equal(label, "Team");
  assert.equal(calls(), 1);
  assert.equal(getMistralUserPlanLabel("conn-team"), "Team");
});

test("refresh sends the billing GET with the connection's bearer key", async () => {
  let capturedUrl = "";
  let capturedInit: RequestInit | undefined;
  const fetchImpl: typeof fetch = async (input, init) => {
    capturedUrl = String(input);
    capturedInit = init;
    return jsonResponse(CAPTURE_SUBSCRIPTION_BODY);
  };

  await refreshMistralSubscriptionPlan({
    connectionId: "conn-request-shape",
    apiKey: "  test-key  ", // trimmed before use
    fetchImpl,
    now: () => 0,
  });

  assert.equal(capturedUrl, MISTRAL_SUBSCRIPTION_URL);
  assert.equal(capturedInit?.method, "GET");
  const headers = capturedInit?.headers as Record<string, string>;
  assert.equal(headers.Authorization, "Bearer test-key");
  assert.equal(headers.Accept, "application/json");
  // The lookup is abortable (10s timeout wired through a real signal).
  assert.ok(capturedInit?.signal);
});

test("a 403 permission denial resolves to no plan data and cancels the unread error body", async () => {
  let bodyCancelCalls = 0;
  let jsonCalls = 0;
  // Duck-typed error response: the fetcher must CANCEL the unread body (so
  // the undici socket returns to the pool) and never read it — only then can
  // its content never reach the logger. The cancel returns a REJECTED
  // promise, the real shape of canceling an already-errored undici body —
  // production swallows it via .catch, and the mock thereby takes the real
  // non-2xx path instead of falling into the generic catch.
  const errorResponse = {
    ok: false,
    status: 403,
    body: {
      cancel: () => {
        bodyCancelCalls++;
        return Promise.reject(new TypeError("terminated"));
      },
    },
    json: () => {
      jsonCalls++;
      return Promise.resolve({ detail: "Permission denied" });
    },
  };
  let calls = 0;
  const fetchImpl = (_url: string, _init: RequestInit): Promise<Response> => {
    calls++;
    return Promise.resolve(errorResponse as unknown as Response);
  };

  const label = await refreshMistralSubscriptionPlan({
    connectionId: "conn-403",
    apiKey: "test-key",
    fetchImpl,
    now: () => 0,
  });

  assert.equal(label, null);
  assert.equal(getMistralUserPlanLabel("conn-403"), null);
  assert.equal(bodyCancelCalls, 1, "the unread error body must be canceled exactly once");
  assert.equal(jsonCalls, 0, "the error body must never be read");
  // The never-reject contract holds even though cancel() rejected.

  // Negative cache: within 5 minutes the denied endpoint is not re-fetched.
  await refreshMistralSubscriptionPlan({
    connectionId: "conn-403",
    apiKey: "test-key",
    fetchImpl,
    now: () => 4 * 60 * 1000,
  });
  assert.equal(calls, 1);
});

test("the negative TTL expires after 5 minutes and fetches again", async () => {
  let calls = 0;
  const statusFetch: typeof fetch = async () => {
    calls++;
    return jsonResponse({ detail: "Permission denied" }, 403);
  };

  await refreshMistralSubscriptionPlan({
    connectionId: "conn-neg-ttl",
    apiKey: "test-key",
    fetchImpl: statusFetch,
    now: () => 0,
  });
  await refreshMistralSubscriptionPlan({
    connectionId: "conn-neg-ttl",
    apiKey: "test-key",
    fetchImpl: statusFetch,
    now: () => 4 * 60 * 1000, // still inside the 5-minute negative TTL
  });
  assert.equal(calls, 1);

  await refreshMistralSubscriptionPlan({
    connectionId: "conn-neg-ttl",
    apiKey: "test-key",
    fetchImpl: statusFetch,
    now: () => 5 * 60 * 1000, // at the boundary the negative cache expires
  });
  assert.equal(calls, 2);
});

test("a resolved label is re-fetched at most once per hour", async () => {
  const { fetchImpl, calls } = countingFetch([CAPTURE_SUBSCRIPTION_BODY]);

  await refreshMistralSubscriptionPlan({
    connectionId: "conn-pos-ttl",
    apiKey: "test-key",
    fetchImpl,
    now: () => 0,
  });

  const withinTtl = await refreshMistralSubscriptionPlan({
    connectionId: "conn-pos-ttl",
    apiKey: "test-key",
    fetchImpl,
    now: () => 59 * 60 * 1000,
  });
  assert.equal(withinTtl, "Team");
  assert.equal(calls(), 1);

  const atTtl = await refreshMistralSubscriptionPlan({
    connectionId: "conn-pos-ttl",
    apiKey: "test-key",
    fetchImpl,
    now: () => 60 * 60 * 1000,
  });
  assert.equal(atTtl, "Team");
  assert.equal(calls(), 2);
});

test("concurrent refreshes coalesce into a single fetch", async () => {
  let releaseFetch: () => void = () => {};
  const gate = new Promise<void>((resolve) => {
    releaseFetch = resolve;
  });
  let calls = 0;
  const fetchImpl: typeof fetch = async () => {
    calls++;
    await gate;
    return jsonResponse(CAPTURE_SUBSCRIPTION_BODY);
  };

  const first = refreshMistralSubscriptionPlan({
    connectionId: "conn-coalesce",
    apiKey: "test-key",
    fetchImpl,
    now: () => 0,
  });
  const second = refreshMistralSubscriptionPlan({
    connectionId: "conn-coalesce",
    apiKey: "test-key",
    fetchImpl,
    now: () => 0,
  });
  releaseFetch();

  assert.equal(await first, "Team");
  assert.equal(await second, "Team");
  assert.equal(calls, 1);
});

test("a network failure resolves to null and negative-caches briefly", async () => {
  let failingCalls = 0;
  const failingFetch: typeof fetch = async () => {
    failingCalls++;
    throw new Error("connection reset");
  };

  const label = await refreshMistralSubscriptionPlan({
    connectionId: "conn-net-error",
    apiKey: "test-key",
    fetchImpl: failingFetch,
    now: () => 0,
  });
  assert.equal(label, null);
  assert.equal(getMistralUserPlanLabel("conn-net-error"), null);
  assert.equal(failingCalls, 1);

  // Within the negative TTL no new fetch happens.
  const { fetchImpl: probeFetch, calls: probeCalls } = countingFetch([CAPTURE_SUBSCRIPTION_BODY]);
  const stillNegative = await refreshMistralSubscriptionPlan({
    connectionId: "conn-net-error",
    apiKey: "test-key",
    fetchImpl: probeFetch,
    now: () => 60 * 1000,
  });
  assert.equal(stillNegative, null);
  assert.equal(probeCalls(), 0);
});

test("the lookup never rejects — a transport throwing at any stage resolves null", async () => {
  // The transport construction (and everything up to the call) sits inside
  // the fetcher's try, so even a synchronously throwing fetchImpl is
  // swallowed into a null result with a negative cache entry.
  const syncThrowingFetch = (_url: string, _init: RequestInit): Promise<Response> => {
    throw new Error("transport construction failed");
  };
  const syncThrowLabel = await refreshMistralSubscriptionPlan({
    connectionId: "conn-sync-throw",
    apiKey: "test-key",
    fetchImpl: syncThrowingFetch,
    now: () => 0,
  });
  assert.equal(syncThrowLabel, null);
  assert.equal(getMistralUserPlanLabel("conn-sync-throw"), null);

  // A 200 whose body is not JSON also resolves null instead of rejecting.
  const invalidJsonFetch = (_url: string, _init: RequestInit): Promise<Response> => {
    return Promise.resolve(new Response("not json", { status: 200 }));
  };
  const invalidJsonLabel = await refreshMistralSubscriptionPlan({
    connectionId: "conn-bad-json",
    apiKey: "test-key",
    fetchImpl: invalidJsonFetch,
    now: () => 0,
  });
  assert.equal(invalidJsonLabel, null);
  assert.equal(getMistralUserPlanLabel("conn-bad-json"), null);
});

test("a synchronously throwing transport stays retryable — the in-flight registration precedes any settle", async () => {
  // The settled-promise-stuck case CodeRabbit described: without the
  // registration-before-settle ordering, a sync-throwing fetchImpl settled
  // the in-flight promise before planInFlight.set registered it, so the
  // finally's delete missed the entry and every later lookup for this
  // connection returned the same settled null forever — no retry, ever.
  let calls = 0;
  const syncThrowingFetch = (_url: string, _init: RequestInit): Promise<Response> => {
    calls++;
    throw new Error("transport construction failed");
  };

  const first = await refreshMistralSubscriptionPlan({
    connectionId: "conn-inflight-sync",
    apiKey: "test-key",
    fetchImpl: syncThrowingFetch,
    now: () => 0,
  });
  assert.equal(first, null);
  assert.equal(calls, 1);

  // Within the 5-minute negative TTL the negative cache answers — no fetch.
  const withinTtl = await refreshMistralSubscriptionPlan({
    connectionId: "conn-inflight-sync",
    apiKey: "test-key",
    fetchImpl: syncThrowingFetch,
    now: () => 60 * 1000,
  });
  assert.equal(withinTtl, null);
  assert.equal(calls, 1, "the negative TTL must serve the cached no-data answer");

  // Past the TTL the lookup must fetch again — the settled promise must NOT
  // be stuck in the in-flight map.
  const pastTtl = await refreshMistralSubscriptionPlan({
    connectionId: "conn-inflight-sync",
    apiKey: "test-key",
    fetchImpl: syncThrowingFetch,
    now: () => 5 * 60 * 1000 + 1,
  });
  assert.equal(pastTtl, null);
  assert.equal(calls, 2, "after the negative TTL the lookup must be retryable");
});

test("an async-rejecting transport follows the same retryable lifecycle", async () => {
  let calls = 0;
  const rejectingFetch = (_url: string, _init: RequestInit): Promise<Response> => {
    calls++;
    return Promise.reject(new Error("connection reset"));
  };

  const first = await refreshMistralSubscriptionPlan({
    connectionId: "conn-inflight-async",
    apiKey: "test-key",
    fetchImpl: rejectingFetch,
    now: () => 0,
  });
  assert.equal(first, null);
  assert.equal(calls, 1);

  const withinTtl = await refreshMistralSubscriptionPlan({
    connectionId: "conn-inflight-async",
    apiKey: "test-key",
    fetchImpl: rejectingFetch,
    now: () => 60 * 1000,
  });
  assert.equal(withinTtl, null);
  assert.equal(calls, 1);

  const pastTtl = await refreshMistralSubscriptionPlan({
    connectionId: "conn-inflight-async",
    apiKey: "test-key",
    fetchImpl: rejectingFetch,
    now: () => 5 * 60 * 1000 + 1,
  });
  assert.equal(pastTtl, null);
  assert.equal(calls, 2);
});

test("refresh without a connection id or usable key never fetches", async () => {
  const { fetchImpl, calls } = countingFetch([CAPTURE_SUBSCRIPTION_BODY]);

  const noConnection = await refreshMistralSubscriptionPlan({
    connectionId: null,
    apiKey: "test-key",
    fetchImpl,
    now: () => 0,
  });
  const noKey = await refreshMistralSubscriptionPlan({
    connectionId: "conn-no-creds",
    apiKey: null,
    fetchImpl,
    now: () => 0,
  });
  const blankKey = await refreshMistralSubscriptionPlan({
    connectionId: "conn-no-creds",
    apiKey: "   ",
    fetchImpl,
    now: () => 0,
  });

  assert.equal(noConnection, null);
  assert.equal(noKey, null);
  assert.equal(blankKey, null);
  assert.equal(calls(), 0);
});

test("connections are isolated — labels never cross-leak", async () => {
  let call = 0;
  const fetchImpl: typeof fetch = async () => {
    const body = call === 0 ? CAPTURE_SUBSCRIPTION_BODY : { plan_name: "FREE" };
    call++;
    return jsonResponse(body);
  };

  await refreshMistralSubscriptionPlan({
    connectionId: "conn-iso-a",
    apiKey: "test-key",
    fetchImpl,
    now: () => 0,
  });
  await refreshMistralSubscriptionPlan({
    connectionId: "conn-iso-b",
    apiKey: "test-key",
    fetchImpl,
    now: () => 0,
  });

  assert.equal(getMistralUserPlanLabel("conn-iso-a"), "Team");
  assert.equal(getMistralUserPlanLabel("conn-iso-b"), "Free");
  assert.equal(getMistralUserPlanLabel("conn-iso-c"), null);

  // Warming one connection does not seed another.
  warmMistralUserPlanFromConnectionData("conn-iso-c", {
    [MISTRAL_VIBE_USER_PLAN_PERSIST_KEY]: "Team",
  });
  assert.equal(getMistralUserPlanLabel("conn-iso-c"), "Team");
  assert.equal(getMistralUserPlanLabel("conn-iso-d"), null);
});

// ---------- persistence ------------------------------------------------------

test("a resolved label is persisted to the connection's providerSpecificData", async () => {
  const { fetchImpl } = countingFetch([CAPTURE_SUBSCRIPTION_BODY]);

  const label = await refreshMistralSubscriptionPlan({
    connectionId: "conn-persist",
    apiKey: "test-key",
    fetchImpl,
    now: () => 0,
  });

  assert.equal(label, "Team");
  const persisted = persistedPatches.find((entry) => entry.id === "conn-persist");
  assert.ok(persisted, "the label must be persisted through the connection store");
  assert.deepEqual(persisted.patch, { [MISTRAL_VIBE_USER_PLAN_PERSIST_KEY]: "Team" });
});

test("a failing persistence store never breaks the refresh", async () => {
  registerConnectionStore({
    getProviderConnectionById: async () => null,
    mergeConnectionProviderSpecificData: async () => {
      throw new Error("db unavailable");
    },
  });
  try {
    const { fetchImpl } = countingFetch([CAPTURE_SUBSCRIPTION_BODY]);
    const label = await refreshMistralSubscriptionPlan({
      connectionId: "conn-persist-fail",
      apiKey: "test-key",
      fetchImpl,
      now: () => 0,
    });

    assert.equal(label, "Team");
    assert.equal(getMistralUserPlanLabel("conn-persist-fail"), "Team");
  } finally {
    // The store registration is process-wide (Symbol.for): restore the
    // recording store so later tests keep observing persistence.
    installRecordingStore();
  }
});

// ---------- warm-from-persisted-data ----------------------------------------

test("warmMistralUserPlanFromConnectionData serves a persisted label immediately", () => {
  warmMistralUserPlanFromConnectionData("conn-warm", {
    [MISTRAL_VIBE_USER_PLAN_PERSIST_KEY]: "  Team  ",
  });
  assert.equal(getMistralUserPlanLabel("conn-warm"), "Team");

  // A warmed entry never overwrites an existing cache entry.
  warmMistralUserPlanFromConnectionData("conn-warm", {
    [MISTRAL_VIBE_USER_PLAN_PERSIST_KEY]: "Free",
  });
  assert.equal(getMistralUserPlanLabel("conn-warm"), "Team");
});

test("warm skips unusable persisted values without seeding the cache", () => {
  warmMistralUserPlanFromConnectionData("conn-warm-bad", {
    [MISTRAL_VIBE_USER_PLAN_PERSIST_KEY]: 42,
  });
  warmMistralUserPlanFromConnectionData("conn-warm-bad", {
    [MISTRAL_VIBE_USER_PLAN_PERSIST_KEY]: "   ",
  });
  warmMistralUserPlanFromConnectionData("conn-warm-bad", null);
  warmMistralUserPlanFromConnectionData("conn-warm-bad", undefined);
  warmMistralUserPlanFromConnectionData(null, { [MISTRAL_VIBE_USER_PLAN_PERSIST_KEY]: "Team" });
  assert.equal(getMistralUserPlanLabel("conn-warm-bad"), null);
});

test("a warmed label still triggers a fresh lookup on the next refresh", async () => {
  warmMistralUserPlanFromConnectionData("conn-warm-refresh", {
    [MISTRAL_VIBE_USER_PLAN_PERSIST_KEY]: "Team",
  });
  const { fetchImpl, calls } = countingFetch([CAPTURE_SUBSCRIPTION_BODY]);

  // fetchedAt = 0 on a warmed entry, so the first hook re-fetches.
  const label = await refreshMistralSubscriptionPlan({
    connectionId: "conn-warm-refresh",
    apiKey: "test-key",
    fetchImpl,
    now: () => 5_000_000_000,
  });

  assert.equal(calls(), 1);
  assert.equal(label, "Team");
});

// ---------- cache lifecycle --------------------------------------------------

test("the plan cache is bounded — the oldest entry is evicted at the cap", () => {
  // Seed one entry per connection id up to and past the 10_000 cap
  // (10_002 distinct ids → the two oldest are evicted).
  for (let i = 0; i <= 10_001; i++) {
    warmMistralUserPlanFromConnectionData(`conn-bounded-${i}`, {
      [MISTRAL_VIBE_USER_PLAN_PERSIST_KEY]: "Free",
    });
  }
  // The oldest entries were evicted to make room; recent ones are intact.
  assert.equal(getMistralUserPlanLabel("conn-bounded-0"), null);
  assert.equal(getMistralUserPlanLabel("conn-bounded-1"), null);
  assert.equal(getMistralUserPlanLabel("conn-bounded-2"), "Free");
  assert.equal(getMistralUserPlanLabel("conn-bounded-9999"), "Free");
  assert.equal(getMistralUserPlanLabel("conn-bounded-10001"), "Free");
});

test("resetMistralSubscriptionPlanCache drops every cached label", async () => {
  const { fetchImpl, calls } = countingFetch([CAPTURE_SUBSCRIPTION_BODY]);
  await refreshMistralSubscriptionPlan({
    connectionId: "conn-reset",
    apiKey: "test-key",
    fetchImpl,
    now: () => 0,
  });
  assert.equal(getMistralUserPlanLabel("conn-reset"), "Team");

  resetMistralSubscriptionPlanCache();
  assert.equal(getMistralUserPlanLabel("conn-reset"), null);

  // After the reset the next refresh fetches again.
  const afterReset = await refreshMistralSubscriptionPlan({
    connectionId: "conn-reset",
    apiKey: "test-key",
    fetchImpl,
    now: () => 0,
  });
  assert.equal(afterReset, "Team");
  assert.equal(calls(), 2);
});
