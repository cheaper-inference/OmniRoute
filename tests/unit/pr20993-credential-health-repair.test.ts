// Behavioural cover for the credential-health repair. The branch's published head wrapped the
// exported executeProviderRequest in a stray closure, so it resolved `undefined` and every
// non-streaming dispatch answered 502 before reaching the upstream. The tests that existed were
// source-text assertions, so nothing went red. These drive the real functions.
import test from "node:test";
import assert from "node:assert/strict";

import {
  executeProviderRequest,
  makeResponseKeyHealthRecorder,
} from "../../open-sse/handlers/chatCore/executeProviderRequest.ts";
import { makeRequestDeps } from "../helpers/executeProviderRequestFixture.ts";
import {
  connectionsReadyNow,
  pinIsDurablyUnhealthy,
} from "../../open-sse/services/combo/dispatchPrelude.ts";
import { buildConnectedProviders } from "../../src/app/api/launch/providers/connectedProviders.ts";
import {
  resolveProviderAvailability,
  type ProviderConnectionAvailabilityInput,
} from "../../src/lib/providerAvailability.ts";
import { TERMINAL_TEST_STATUSES } from "../../src/shared/utils/parkedStatus.ts";

// Pinned by hand instead of read from the module under test: if the vocabulary ever gains a status
// that only one of the gates learns about, these literals are what notices.
const EXPECTED_TERMINAL = ["banned", "expired", "deactivated", "credits_exhausted"];
// quota_exhausted is a lastErrorType, not a stored testStatus; the status that means quota
// exhaustion is credits_exhausted, and it lives in EXPECTED_TERMINAL.
const NOT_TERMINAL = ["active", "rate_limited", "invalid", "unavailable"];

// Mirrors makeRequestDeps: if the fixture's canned request or credentials change, these follow.
const FIXTURE_MESSAGE = "offline";
const FIXTURE_CONNECTION_ID = "kh-real-dispatch";

// Further back than any staleness window the module can be configured with, so a stale verdict
// stays stale as wall-clock advances instead of silently becoming fresh.
const ANCIENT = new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString();

const CHAT_BODY = {
  id: "chatcmpl_fixture",
  object: "chat.completion",
  choices: [
    { index: 0, message: { role: "assistant", content: "offline-answer" }, finish_reason: "stop" },
  ],
  usage: { prompt_tokens: 3, completion_tokens: 1, total_tokens: 4 },
};

function offlineResponse() {
  return new Response(JSON.stringify(CHAT_BODY), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

function availability(
  overrides: Partial<ProviderConnectionAvailabilityInput>
): ProviderConnectionAvailabilityInput {
  return { isActive: true, hasCredential: true, testStatus: "active", ...overrides };
}

test("executeProviderRequest resolves the dispatch result instead of falling off its body", async () => {
  const deps = makeRequestDeps(offlineResponse(), () => {}, false);
  const sent: Array<{ model?: string; body?: unknown }> = [];
  // Decorate rather than replace, so every other member and the executor's own contract survive.
  const fixtureExecutor = deps.executor;
  deps.executor = {
    ...fixtureExecutor,
    execute: async (...args: Parameters<typeof fixtureExecutor.execute>) => {
      sent.push(args[0] as { model?: string; body?: unknown });
      return fixtureExecutor.execute.apply(fixtureExecutor, args);
    },
  };

  const result = await executeProviderRequest(deps, "fixture-model", false);

  assert.ok(result, "a dispatch that ran must resolve a result, not undefined or null");
  assert.equal(result.response.status, 200);

  // The upstream body has to survive the dispatch, so read it rather than comparing the Response
  // to itself.
  const body = JSON.parse(await result.response.text()) as typeof CHAT_BODY;
  assert.equal(body.choices[0].message.content, "offline-answer");
  assert.equal(
    result._executionCredentials?.connectionId,
    FIXTURE_CONNECTION_ID,
    "the credentials the attempt used must ride back with the result"
  );

  // What actually went upstream: a dispatch that dropped or mangled the model would still satisfy
  // everything above.
  assert.equal(sent.length, 1, "exactly one upstream attempt must be dispatched");
  assert.equal(sent[0].model, "fixture-model", "the requested model must reach the executor");
  const upstreamBody = sent[0].body as { model?: string; messages?: Array<{ content?: string }> };
  assert.equal(upstreamBody?.model, "fixture-model", "the request body must carry the model");
  assert.equal(
    upstreamBody?.messages?.[0]?.content,
    FIXTURE_MESSAGE,
    "the caller's messages must survive"
  );
});

test("a failed upstream still resolves a dispatch result instead of undefined", async () => {
  const deps = makeRequestDeps(offlineResponse(), () => {}, false);
  const attempted: Array<{ model?: string }> = [];
  deps.executor = {
    ...deps.executor,
    execute: async (...args: Parameters<typeof deps.executor.execute>) => {
      attempted.push(args[0] as { model?: string });
      return new Response(JSON.stringify({ error: { message: "upstream said no" } }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    },
  };

  const result = await executeProviderRequest(deps, "fixture-model", false);
  assert.ok(result, "a failed attempt must still resolve a result");
  assert.equal(result.response.status, 500, "the upstream status must survive");
  assert.equal(attempted.length, 1, "the failing attempt must have been dispatched once");
  assert.equal(attempted[0].model, "fixture-model", "the failure path must still use the model");
  const failureBody = JSON.parse(await result.response.clone().text()) as {
    error?: { message?: string };
  };
  assert.equal(
    failureBody.error?.message,
    "upstream said no",
    "the upstream error payload must not be swapped or dropped on the way back"
  );
});

test("the key-health recorder keeps the configured Retry-After cap", () => {
  type RecordArgs = [
    number,
    Record<string, unknown>,
    string | undefined,
    string,
    number | null,
    number,
  ];
  const calls: RecordArgs[] = [];
  const record = (...args: RecordArgs) => {
    calls.push(args);
  };

  const rateLimited = () =>
    new Response(JSON.stringify({ error: { message: "slow down" } }), {
      status: 429,
      headers: { "retry-after": "900" },
    });

  // Uncapped: whatever the upstream said.
  makeResponseKeyHealthRecorder(record as never, 7)(rateLimited(), { connectionId: "c" });
  assert.equal(calls.length, 1, "a rate-limited response must be recorded once");
  assert.equal(calls[0][0], 429);
  assert.equal(calls[0][4], 900_000, "without a cap the upstream Retry-After is used as-is");
  assert.equal(calls[0][5], 7, "the dispatch sequence must ride along");

  // Capped: the configured ceiling wins over a long upstream Retry-After.
  calls.length = 0;
  makeResponseKeyHealthRecorder(record as never, 8, 30_000)(rateLimited(), { connectionId: "c" });
  assert.equal(calls.length, 1);
  assert.equal(calls[0][4], 30_000, "the configured cap must bound the recorded Retry-After");
});

test("the parked vocabulary still matches what the gates are pinned against", () => {
  assert.deepEqual(
    [...TERMINAL_TEST_STATUSES].sort(),
    [...EXPECTED_TERMINAL].sort(),
    "a status added to or removed from the vocabulary must be reviewed here, not adopted by one gate alone"
  );
});

test("connectionsReadyNow answers from the pinned vocabulary, normalised", () => {
  const now = Date.now();

  for (const status of EXPECTED_TERMINAL) {
    assert.equal(
      connectionsReadyNow(undefined, [{ testStatus: status }], now),
      false,
      `${status} must not count as ready`
    );
  }

  // The stored field is written by other subsystems, so casing and padding must not matter.
  for (const stored of [" Banned ", "EXPIRED", "Deactivated", " credits_exhausted "]) {
    assert.equal(
      connectionsReadyNow(undefined, [{ testStatus: stored }], now),
      false,
      `${JSON.stringify(stored)} must be recognised as terminal after normalisation`
    );
  }

  for (const status of NOT_TERMINAL) {
    assert.equal(
      connectionsReadyNow(undefined, [{ testStatus: status }], now),
      true,
      `${status} is not parked and must count as ready`
    );
  }

  // A non-string stored value is not a status at all; the typeof guard must send it down the ready
  // path rather than letting it match a set member by coercion.
  for (const notAString of [null, undefined, 0, 42, {}, ["banned"]]) {
    assert.equal(
      connectionsReadyNow(undefined, [{ testStatus: notAString as unknown as string }], now),
      true,
      `${String(JSON.stringify(notAString))} is not a status and must not park the pool`
    );
  }

  // `some`: one usable member makes the pool ready, one parked member does not.
  assert.equal(
    connectionsReadyNow(undefined, [{ testStatus: "banned" }, { testStatus: "active" }], now),
    true,
    "a usable sibling makes the pool ready"
  );
  assert.equal(
    connectionsReadyNow(undefined, [{ testStatus: "banned" }, { testStatus: "expired" }], now),
    false,
    "a pool with no usable member is not ready"
  );
  // `some` over an empty pool is false: nothing can serve.
  assert.equal(connectionsReadyNow(undefined, [], now), false, "an empty pool is not ready");

  assert.equal(
    connectionsReadyNow("OPEN", [{ testStatus: "active" }], now),
    false,
    "an open circuit blocks a healthy pool"
  );
  assert.equal(
    connectionsReadyNow("HALF_OPEN", [{ testStatus: "active" }], now),
    true,
    "only OPEN blocks; any other circuit state falls through to the scan"
  );
});

test("connectionsReadyNow keeps its backoff and cooldown branches under the new status handling", () => {
  const now = Date.now();

  // A normalised non-terminal status must not rescue a pool that is backing off or cooling down.
  assert.equal(
    connectionsReadyNow(undefined, [{ testStatus: " Active ", backoffLevel: 1 }], now),
    false,
    "backoff still blocks a ready status"
  );
  assert.equal(
    connectionsReadyNow(
      undefined,
      [{ testStatus: "active", rateLimitedUntil: new Date(now + 60_000).toISOString() }],
      now
    ),
    false,
    "a future cooldown still blocks a ready status"
  );
  assert.equal(
    connectionsReadyNow(
      undefined,
      [{ testStatus: "active", rateLimitedUntil: new Date(now - 60_000).toISOString() }],
      now
    ),
    true,
    "an expired cooldown no longer blocks"
  );
  assert.equal(
    connectionsReadyNow(undefined, [{ testStatus: "active", rateLimitedUntil: "not-a-date" }], now),
    true,
    "an unparseable deadline is not a cooldown"
  );
});

test("pinIsDurablyUnhealthy treats every parked status as unusable and normalises it", () => {
  const now = Date.now();

  for (const status of EXPECTED_TERMINAL) {
    assert.equal(
      pinIsDurablyUnhealthy(undefined, [{ testStatus: status }], now),
      true,
      `a pool whose only member is ${status} is durably unhealthy`
    );
  }
  assert.equal(
    pinIsDurablyUnhealthy(undefined, [{ testStatus: " Banned " }], now),
    true,
    "a padded, mixed-case terminal status must not read as healthy"
  );

  for (const status of NOT_TERMINAL) {
    assert.equal(
      pinIsDurablyUnhealthy(undefined, [{ testStatus: status }], now),
      false,
      `${status} is retryable and must keep the pin`
    );
  }
  for (const stored of ["ACTIVE", " Rate_Limited ", "Unavailable"]) {
    assert.equal(
      pinIsDurablyUnhealthy(undefined, [{ testStatus: stored }], now),
      false,
      `${JSON.stringify(stored)} is retryable after normalisation and must keep the pin`
    );
  }
  for (const notAString of [null, undefined, 0, 42, {}, ["banned"]] as unknown[]) {
    assert.equal(
      pinIsDurablyUnhealthy(undefined, [{ testStatus: notAString as string }], now),
      false,
      `${String(JSON.stringify(notAString))} is not a status and must keep the pin`
    );
  }

  // `some`, not `every`: one healthy sibling keeps the pin where it is.
  assert.equal(
    pinIsDurablyUnhealthy(undefined, [{ testStatus: "banned" }, { testStatus: "active" }], now),
    false,
    "a healthy sibling keeps the pin"
  );
  assert.equal(
    pinIsDurablyUnhealthy(undefined, [{ testStatus: "banned" }, { testStatus: "expired" }], now),
    true,
    "every member parked means durably unhealthy"
  );
});

test("pinIsDurablyUnhealthy keeps its backoff threshold and cooldown grace", () => {
  const now = Date.now();

  // A deep backoff is durably down even when the stored status looks fine.
  assert.equal(
    pinIsDurablyUnhealthy(undefined, [{ testStatus: "active", backoffLevel: 3 }], now),
    true,
    "a member past the backoff threshold makes the pool durably unhealthy"
  );
  assert.equal(
    pinIsDurablyUnhealthy(undefined, [{ testStatus: "active", backoffLevel: 1 }], now, {
      backoffLevel: 3,
      graceMs: 60_000,
    }),
    false,
    "a member below the configured threshold still counts as usable"
  );
  assert.equal(
    pinIsDurablyUnhealthy(undefined, [{ testStatus: "active", backoffLevel: 3 }], now, {
      backoffLevel: 3,
      graceMs: 60_000,
    }),
    true,
    "the threshold is inclusive: a member sitting exactly on it is durably down"
  );
  assert.equal(
    pinIsDurablyUnhealthy(
      undefined,
      [{ testStatus: "active", rateLimitedUntil: new Date(now + 120_000).toISOString() }],
      now,
      { graceMs: 30_000 }
    ),
    true,
    "a cooldown longer than the grace window is durable"
  );
  assert.equal(
    pinIsDurablyUnhealthy(
      undefined,
      [{ testStatus: "active", rateLimitedUntil: new Date(now + 5_000).toISOString() }],
      now,
      { graceMs: 30_000 }
    ),
    false,
    "a cooldown inside the grace window keeps the pin"
  );
});

test("the launch view and the routing gate agree on every parked status", () => {
  const routable = (testStatus: string, isActive = true) =>
    resolveProviderAvailability(
      availability({ testStatus, isActive, lastErrorAt: new Date().toISOString() })
    ).state;

  const advertised = (provider: string, testStatus: string | null, isActive = true) =>
    buildConnectedProviders([{ provider, isActive, testStatus }], [], null).providers.map(
      (p) => p.id
    );

  for (const status of EXPECTED_TERMINAL) {
    // Both halves pinned explicitly, instead of deriving the expectation from the list under test.
    assert.ok(
      ["AUTH_EXPIRED", "QUOTA_EXHAUSTED", "DISABLED"].includes(routable(status)),
      `the router must park ${status} as a terminal state (was ${routable(status)})`
    );
    assert.deepEqual(
      advertised("openai", status),
      [],
      `the launch view must not advertise a ${status} connection the router refuses`
    );
  }

  for (const status of NOT_TERMINAL) {
    // The other direction, both halves: a status the router still retries must stay advertised.
    assert.equal(
      routable(status),
      "AVAILABLE",
      `${status} is not in the parked vocabulary, so the router keeps serving it`
    );
    assert.deepEqual(
      advertised("openai", status),
      ["openai"],
      `${status} is retryable and must stay advertised`
    );
  }

  // The launch view normalises the same stored field the router does.
  assert.deepEqual(
    advertised("openai", " Active "),
    ["openai"],
    "padded/cased status must normalise"
  );
  assert.deepEqual(
    advertised("openai", " BANNED "),
    [],
    "padded terminal status must not advertise"
  );

  // An inactive row is not a launch target whatever its test status says.
  assert.deepEqual(
    advertised("openai", "active", false),
    [],
    "an inactive connection must not advertise"
  );

  assert.equal(routable("active"), "AVAILABLE");
  assert.deepEqual(advertised("openai", "active"), ["openai"]);

  // A retryable status with a live cooldown is not available, and the view still advertises it: the
  // two gates disagree only about the parked vocabulary, not about cooldowns.
  assert.equal(
    resolveProviderAvailability(
      availability({
        testStatus: "rate_limited",
        rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
      })
    ).state,
    "UNHEALTHY",
    "a live cooldown makes the router treat the connection as retryable-unhealthy"
  );

  // The openrouter free-model exemption is the one place quota exhaustion stays usable.
  assert.deepEqual(
    advertised("openrouter", "credits_exhausted"),
    ["openrouter"],
    "openrouter still serves catalogued free models on an exhausted paid balance"
  );
});

test("a deactivated row resolves from the shape the writer actually stores", () => {
  // The only writer of testStatus="deactivated" also sets isActive:false, and the inactive check
  // runs before the status switch, so that is the shape worth pinning.
  assert.deepEqual(
    resolveProviderAvailability(
      availability({
        testStatus: "deactivated",
        isActive: false,
        lastErrorAt: new Date().toISOString(),
      })
    ),
    { state: "DISABLED" }
  );
  // Freshness still governs a terminal verdict that is not an operator disable.
  assert.deepEqual(
    resolveProviderAvailability(
      availability({ testStatus: "banned", lastErrorAt: new Date().toISOString() })
    ),
    { state: "DISABLED" }
  );
  assert.deepEqual(
    resolveProviderAvailability(availability({ testStatus: "banned", lastErrorAt: ANCIENT })),
    { state: "STALE_TERMINAL", previousState: "banned" }
  );
  assert.deepEqual(
    resolveProviderAvailability(
      availability({ testStatus: "expired", lastErrorAt: new Date().toISOString() })
    ),
    { state: "AUTH_EXPIRED", action: "REAUTHENTICATE" }
  );
});
