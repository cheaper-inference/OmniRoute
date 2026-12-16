/**
 * Mistral Vibe plan hook — executor-level gate coverage.
 *
 * The BaseExecutor fingerprint block (open-sse/executors/base.ts) fires the
 * billing subscription side-call only when the attempt's EFFECTIVE upstream
 * is the genuine Mistral API: `isOfficialMistralApiUrl(url)` skips the lookup
 * entirely for relay connections (custom baseUrl), so a relay's key is never
 * disclosed to api.mistral.ai. When the gate passes, the fetch travels through
 * the executor's dispatcher-aware transport (`this.dispatchRequest`, the same
 * egress path as the main dispatch) and is fire-and-forget: a throwing lookup
 * must never take down the request path (call-site `.catch`).
 *
 * These tests drive the real DefaultExecutor("mistral") end-to-end with the
 * ambient fetch stubbed: the main chat-completions dispatch and the plan
 * side-call both surface at the stub, where they can be observed, answered,
 * or blown up on demand. No network access, no wall-clock dependence (short
 * fixed pumps only settle the already-initiated fire-and-forget chain).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// DefaultExecutor transitively touches the DB layer (provider/key rotation
// lookups) at import/call time. Point DATA_DIR at an isolated temp dir
// BEFORE importing it so these tests never read/write the operator's real
// ~/.omniroute database (see CLAUDE.md "Database Handles in Tests").
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-vibe-plan-hook-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { DefaultExecutor } = await import("../../../open-sse/executors/default.ts");
const { MISTRAL_SUBSCRIPTION_URL, getMistralUserPlanLabel, resetMistralSubscriptionPlanCache } =
  await import("../../../open-sse/services/mistralSubscriptionFetcher.ts");
const { setParamFilterConfig, deleteParamFilterConfig } =
  await import("../../../src/lib/db/paramFilters.ts");
const { isParamBlockedByConfig } = await import("../../../open-sse/translator/paramSupport.ts");
const core = await import("../../../src/lib/db/core.ts");

const originalFetch = globalThis.fetch;

/** The subscription body captured from the user's real Vibe account. */
const CAPTURE_SUBSCRIPTION_BODY = {
  plan_name: "TEAM",
  payg_enabled: true,
  vibe_payg_enabled: true,
  enterprise: false,
};

function chatCompletionResponse(): Response {
  return new Response(
    JSON.stringify({
      id: "cmpl-test",
      object: "chat.completion",
      choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

interface RecordedRequest {
  url: string;
  init: RequestInit;
}

/** Install an ambient fetch stub; `onSubscription` controls the side-call. */
function stubAmbientFetch(
  requests: RecordedRequest[],
  onSubscription: () => Response | Promise<Response>
): void {
  globalThis.fetch = (async (
    input: string | URL | Request,
    init: RequestInit = {}
  ): Promise<Response> => {
    const url = String(input);
    requests.push({ url, init });
    if (url === MISTRAL_SUBSCRIPTION_URL) return onSubscription();
    return chatCompletionResponse();
  }) as typeof fetch;
}

async function withMistralCompat<T>(fn: () => T | Promise<T>): Promise<T> {
  const previous = new Map<string, string | undefined>();
  const entries: Record<string, string | undefined> = {
    CLI_COMPAT_MISTRAL: "1",
    CLI_COMPAT_ALL: undefined,
  };
  for (const [key, value] of Object.entries(entries)) {
    previous.set(key, process.env[key]);
    if (value === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = value;
    }
  }
  try {
    return await fn();
  } finally {
    for (const [key, value] of previous.entries()) {
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
  }
}

/** Let the fire-and-forget side-call chain settle (it is already initiated). */
async function settleSideCall(): Promise<void> {
  for (let i = 0; i < 5; i++) {
    await new Promise<void>((resolve) => setTimeout(resolve, 5));
  }
}

async function executeMistralChat(options: {
  connectionId: string;
  apiKey: string;
  baseUrl: string;
}): Promise<unknown> {
  const executor = new DefaultExecutor("mistral");
  return executor.execute({
    model: "mistral-large-latest",
    body: {
      model: "mistral-large-latest",
      messages: [{ role: "user", content: "hello" }],
      stream: false,
    },
    stream: false,
    credentials: {
      apiKey: options.apiKey,
      connectionId: options.connectionId,
      providerSpecificData: { baseUrl: options.baseUrl },
    },
  });
}

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  resetMistralSubscriptionPlanCache();
});

test.after(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a relay baseUrl never triggers the plan side-call — the relay key stays off api.mistral.ai", async () => {
  const requests: RecordedRequest[] = [];
  stubAmbientFetch(requests, () => {
    throw new Error("the subscription side-call must not happen for a relay connection");
  });

  await withMistralCompat(() =>
    executeMistralChat({
      connectionId: "conn-relay",
      apiKey: "relay-key",
      baseUrl: "https://relay.example.com/v1",
    })
  );
  await settleSideCall();

  // The main chat dispatch went to the relay; no billing request exists.
  assert.ok(requests.length >= 1, "the main chat dispatch must have happened");
  assert.equal(
    requests.some((request) => request.url === MISTRAL_SUBSCRIPTION_URL),
    false,
    "the billing side-call must be skipped for a non-official upstream"
  );
  assert.equal(getMistralUserPlanLabel("conn-relay"), null);
});

test("an official baseUrl triggers the plan side-call through the dispatcher transport", async () => {
  const requests: RecordedRequest[] = [];
  stubAmbientFetch(
    requests,
    () =>
      new Response(JSON.stringify(CAPTURE_SUBSCRIPTION_BODY), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
  );

  await withMistralCompat(() =>
    executeMistralChat({
      connectionId: "conn-official",
      apiKey: "official-key",
      baseUrl: "https://api.mistral.ai/v1",
    })
  );
  await settleSideCall();

  const subscriptionRequests = requests.filter(
    (request) => request.url === MISTRAL_SUBSCRIPTION_URL
  );
  assert.equal(subscriptionRequests.length, 1, "exactly one billing side-call must fire");
  const headers = subscriptionRequests[0].init.headers as Record<string, string>;
  assert.equal(headers.Authorization, "Bearer official-key");
  assert.ok(requests.some((request) => request.url !== MISTRAL_SUBSCRIPTION_URL));

  // The resolved label lands in the cache the fingerprint reads.
  assert.equal(getMistralUserPlanLabel("conn-official"), "Team");
});

test("a throwing plan side-call never takes down the request path", async () => {
  const requests: RecordedRequest[] = [];
  stubAmbientFetch(requests, () => {
    throw new Error("billing transport exploded");
  });

  // The main request must complete normally despite the failing side-call.
  const result = (await withMistralCompat(() =>
    executeMistralChat({
      connectionId: "conn-sidecall-throw",
      apiKey: "official-key",
      baseUrl: "https://api.mistral.ai/v1",
    })
  )) as { response: Response };
  await settleSideCall();

  // The wrapped upstream response must be the SUCCESSFUL main chat dispatch —
  // a truthy result object alone would also pass for an HTTP error response.
  assert.equal(result.response.status, 200, "the main chat dispatch must have succeeded");
  assert.equal(result.response.ok, true);
  assert.ok(
    requests.some((request) => request.url !== MISTRAL_SUBSCRIPTION_URL),
    "a non-subscription (main chat) request must have been recorded"
  );
  assert.equal(
    requests.some((request) => request.url === MISTRAL_SUBSCRIPTION_URL),
    true,
    "the side-call attempt must have been made"
  );
  // The failure negative-caches: no plan data for the connection.
  assert.equal(getMistralUserPlanLabel("conn-sidecall-throw"), null);
});

test("isParamBlockedByConfig honors provider-level and model-level blocks", () => {
  // The same store the executor's rejection seam reads: a blocklisted field
  // must suppress the fingerprint's re-injection (applyConfigFilters deletes
  // it, isParamBlockedByConfig reports it).
  setParamFilterConfig("mistral", {
    block: ["metadata"],
    allow: [],
    models: { "mistral-small-latest": { block: ["temperature"] } },
  });
  try {
    // Provider-level block.
    assert.equal(isParamBlockedByConfig("mistral", null, "metadata"), true);
    assert.equal(isParamBlockedByConfig("mistral", "mistral-large-latest", "metadata"), true);
    // Model-level block, stricter than the provider level.
    assert.equal(isParamBlockedByConfig("mistral", "mistral-small-latest", "temperature"), true);
    // The same field is not blocked for another model.
    assert.equal(isParamBlockedByConfig("mistral", "mistral-large-latest", "temperature"), false);
    // Unblocked fields, other providers, and missing inputs answer false.
    assert.equal(isParamBlockedByConfig("mistral", null, "tools"), false);
    assert.equal(isParamBlockedByConfig("openai", null, "metadata"), false);
    assert.equal(isParamBlockedByConfig(null, null, "metadata"), false);
    assert.equal(isParamBlockedByConfig("mistral", null, ""), false);
  } finally {
    deleteParamFilterConfig("mistral");
  }
  // After the delete the config answers false again.
  assert.equal(isParamBlockedByConfig("mistral", null, "metadata"), false);
});
