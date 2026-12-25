import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { after, test, type TestContext } from "node:test";

import {
  EmissaryStrategyImpl,
  type EmissaryRoutingContext,
  type EmissaryStrategyOptions,
} from "../../open-sse/services/autoCombo/emissaryStrategy.ts";
import {
  getStrategy,
  type RoutingContext,
  type RoutingDecision,
} from "../../open-sse/services/autoCombo/routerStrategy.ts";
import type { ProviderCandidate } from "../../open-sse/services/autoCombo/scoring.ts";
import { createEmissaryBreaker } from "../../open-sse/services/emissary/breaker.ts";
import type {
  EmissaryTransport,
  EmissaryTransportInit,
} from "../../open-sse/services/emissary/client.ts";
import type { EmissaryHost } from "../../open-sse/services/emissary/host.ts";
import { resolveEmissaryRoutingConfig } from "../../open-sse/services/emissary/schema.ts";
import {
  currentEmissaryScope,
  runWithEmissaryScope,
  type EmissaryDecision,
  type EmissaryOutcome,
} from "../../open-sse/services/emissary/scope.ts";
import { resetDbInstance, getDbInstance } from "../../src/lib/db/core.ts";
import { emissaryHost } from "../../src/lib/emissary/host.ts";
import { setNoLog } from "../../src/lib/compliance/noLog.ts";

after(() => resetDbInstance());

const COMBO = "my-combo";
const KEY = "sk-em-secret-key-value";
const PROMPT = "the private prompt text";
const OPUS = "anthropic/claude-opus-5-5";
const HAIKU = "anthropic/claude-haiku-5-5";
const HAIKU_OR = "openrouter/anthropic/claude-haiku-5.5";

const rules = getStrategy("rules");
const endpoint = { baseUrl: "https://emissary.test", apiKey: KEY };
const host: EmissaryHost = {
  modelFacts: async () => ({ price: null, contextWindow: null, supportsVision: null }),
  reportsUsage: () => true,
  isSubscriptionAuth: () => false,
  modelFormats: async () => ({}),
  isNoLog: (apiKeyId) => apiKeyId === "no-log-key",
};

type PoolEntry = ProviderCandidate & { modelStr: string };

function cand(modelStr: string, over: Partial<PoolEntry> = {}): PoolEntry {
  const slash = modelStr.indexOf("/");
  return {
    provider: modelStr.slice(0, slash),
    model: modelStr.slice(slash + 1),
    modelStr,
    quotaRemaining: 100,
    quotaTotal: 100,
    circuitBreakerState: "CLOSED",
    costPer1MTokens: 1,
    p95LatencyMs: 100,
    latencyStdDev: 10,
    errorRate: 0,
    ...over,
  };
}

const pool = [cand(OPUS, { costPer1MTokens: 25 }), cand(HAIKU), cand(HAIKU_OR)];

const models = [
  { label: "claude-opus-5.5", targets: [OPUS], effortRouting: true },
  { label: "claude-haiku-5.5", targets: [HAIKU, HAIKU_OR] },
];

function context(
  over: Partial<EmissaryRoutingContext> = {},
  config: Record<string, unknown> = {}
): RoutingContext {
  const resolution = resolveEmissaryRoutingConfig({
    routerModel: "router-1",
    default: "claude-opus-5.5",
    models,
    ...config,
  });
  assert.equal(resolution.valid, true, "the test config must pass the schema");
  return {
    taskType: "default",
    emissary: {
      resolution,
      comboName: COMBO,
      body: { model: COMBO, messages: [{ role: "user", content: PROMPT }] },
      sourceFormat: "openai",
      requestHeaders: null,
      apiKeyId: "key-1",
      apiKeyAllowedConnections: null,
      subscriptionModels: new Set(),
      invocationId: "inv-1",
      signal: null,
      ...over,
    },
  };
}

function json(value: unknown, status = 200): Response {
  return new Response(JSON.stringify(value), { status });
}

const pick = (model: string, effort: string | null = null) => ({ model, confidence: 0.9, effort });

function answer(...candidates: unknown[]): Record<string, unknown> {
  return { decision_id: "rd_1", reason: "routed", candidates };
}

const HAIKU_FIRST = answer(pick("claude-haiku-5.5", "low"), pick("claude-opus-5.5", "high"));

interface SentPayload {
  router_config: Record<string, unknown> & {
    target_models: { name: string; enabled: boolean; input_per_mtok?: number }[];
  };
  body: Record<string, unknown>;
  headers: Record<string, string>;
  session_id?: string;
  request_id?: string;
}

/** Answers every call with `respond`, and records what was sent. */
function recorder(respond: () => Response | Promise<Response>) {
  const sent: SentPayload[] = [];
  const inits: EmissaryTransportInit[] = [];
  const transport: EmissaryTransport = async (_url, init) => {
    inits.push(init);
    sent.push(JSON.parse(init.body ?? "null"));
    return respond();
  };
  return { sent, inits, transport };
}

function strategy(
  transport: EmissaryTransport,
  over: Partial<EmissaryStrategyOptions> = {}
): EmissaryStrategyImpl {
  return new EmissaryStrategyImpl({
    fallback: rules,
    transport,
    breaker: createEmissaryBreaker(),
    resolveEndpoint: async () => endpoint,
    ...over,
  });
}

/** One client request: its own scope, one combo resolution. */
function route(
  impl: EmissaryStrategyImpl,
  ctx: RoutingContext,
  candidates: ProviderCandidate[] = pool,
  requestHost: EmissaryHost = host
): Promise<RoutingDecision> {
  return runWithEmissaryScope(requestHost, () => impl.selectAsync(candidates, ctx));
}

/** The outcome the scope kept for `comboName`; asking again never decides again. */
async function keptOutcome(comboName = COMBO): Promise<EmissaryOutcome> {
  return currentEmissaryScope()!.decideOnce(comboName, async () => {
    throw new Error("no outcome was kept");
  });
}

function captureLogs(t: TestContext) {
  const lines: { level: string; line: string }[] = [];
  for (const level of ["debug", "log", "warn", "error"] as const) {
    t.mock.method(console, level, (...args: unknown[]) => {
      lines.push({ level, line: args.map(String).join(" ") });
    });
  }
  return lines;
}

// ── Emissary's decision ──────────────────────────────────────────────────────

test("the registry serves the emissary strategy, with rules as its fallback", () => {
  const registered = getStrategy("emissary");
  assert.equal(registered.name, "emissary");
  assert.deepEqual(registered.select(pool, context()), rules.select(pool, context()));
});

test("Emissary's order becomes ownedOrder", async () => {
  const { sent, transport } = recorder(() => json(HAIKU_FIRST));
  const decision = await route(strategy(transport), context());
  assert.equal(sent.length, 1);
  assert.equal(decision.model, "claude-haiku-5-5");
  assert.equal(decision.strategy, "emissary");
  assert.deepEqual(decision.ownedOrder, [[HAIKU, HAIKU_OR], [OPUS]]);
  assert.equal(
    decision.reason,
    "emissary: decision rd_1 routed picked claude-haiku-5.5@low of [claude-haiku-5.5, claude-opus-5.5]"
  );
  assert.equal(decision.candidatesConsidered, 3);
});

test("rules picks the connection inside the picked label", async () => {
  const slow = { p95LatencyMs: 9_000, quotaRemaining: 1, errorRate: 0.9 };
  const accounts = [
    cand(OPUS),
    cand(HAIKU, { connectionId: "c1", ...slow }),
    cand(HAIKU, { connectionId: "c2" }),
  ];
  const { transport } = recorder(() => json(HAIKU_FIRST));
  const decision = await route(strategy(transport), context(), accounts);
  assert.equal(decision.connectionId, "c2");
  assert.deepEqual(decision.ownedOrder, [[HAIKU], [OPUS]], "one entry for two accounts");
});

test("unmapped and repeated candidates are dropped; effort only where effortRouting is on", async () => {
  const { transport } = recorder(() =>
    json(
      answer(
        pick("gpt-9", "high"),
        pick("claude-opus-5.5", "high"),
        pick("claude-opus-5.5", "high"),
        pick("claude-haiku-5.5", "low")
      )
    )
  );
  await runWithEmissaryScope(host, async () => {
    const decision = await strategy(transport).selectAsync(pool, context());
    assert.deepEqual(decision.ownedOrder, [[OPUS], [HAIKU, HAIKU_OR]]);
    assert.equal(
      decision.reason,
      "emissary: decision rd_1 routed picked claude-opus-5.5@high of [claude-opus-5.5, claude-haiku-5.5]"
    );
    const kept = (await keptOutcome()) as EmissaryDecision;
    assert.deepEqual(Object.fromEntries(kept.effortByModel), { [OPUS]: "high" });
    assert.deepEqual(
      kept.candidates.map(({ label }) => label),
      ["claude-opus-5.5", "claude-haiku-5.5"]
    );
    assert.deepEqual(kept.endpoint, endpoint);
    assert.equal(kept.reportable, true);
    const scope = currentEmissaryScope()!;
    assert.equal(scope.beginAttempt(COMBO, OPUS)?.effort, "high");
    assert.equal(scope.beginAttempt(COMBO, HAIKU)?.effort, null);
  });
});

test("only unmapped candidates → no_mapped_candidate, and no decision is kept", async () => {
  const { transport } = recorder(() => json(answer(pick("gpt-9"))));
  await runWithEmissaryScope(host, async () => {
    const decision = await strategy(transport).selectAsync(pool, context());
    assert.equal(decision.reason, "emissary: fallback (no_mapped_candidate)");
    assert.deepEqual(await keptOutcome(), { fallback: "no_mapped_candidate" });
  });
});

test("a pick without a target in the pool is dropped", async () => {
  const { transport } = recorder(() => json(HAIKU_FIRST));
  const decision = await route(strategy(transport), context(), [cand(OPUS)]);
  assert.deepEqual(decision.ownedOrder, [[OPUS]]);
  assert.match(decision.reason, /picked claude-opus-5\.5@high of \[claude-opus-5\.5\]$/);
});

test("labels Emissary didn't return are left out of ownedOrder", async () => {
  const { transport } = recorder(() => json(answer(pick("claude-haiku-5.5"))));
  const decision = await route(strategy(transport), context());
  assert.deepEqual(decision.ownedOrder, [[HAIKU, HAIKU_OR]]);
  assert.match(decision.reason, /picked claude-haiku-5\.5 of \[claude-haiku-5\.5\]$/);
});

test("a mapping under a provider alias works end to end", async () => {
  const mapping = [
    { label: "gpt", targets: ["cx/gpt-5.5"], effortRouting: true },
    { label: "claude-opus-5.5", targets: [OPUS] },
  ];
  const { sent, transport } = recorder(() => json(answer(pick("gpt", "medium"))));
  await runWithEmissaryScope(
    {
      ...host,
      modelFacts: async () => ({
        price: { input: 2, output: 8, cacheRead: 1, cacheWrite: 3 },
        contextWindow: null,
        supportsVision: null,
      }),
    },
    async () => {
      const decision = await strategy(transport).selectAsync(
        [cand(OPUS), cand("codex/gpt-5.5")],
        context({ subscriptionModels: new Set(["codex/gpt-5.5"]) }, { models: mapping })
      );
      assert.equal(decision.provider, "codex");
      assert.deepEqual(decision.ownedOrder, [["codex/gpt-5.5"]]);
      const [gpt, opus] = sent[0].router_config.target_models;
      assert.equal(gpt.enabled, true);
      assert.equal(gpt.input_per_mtok, undefined, "a subscription model has no API price");
      assert.equal(opus.input_per_mtok, 2);
      const kept = (await keptOutcome()) as EmissaryDecision;
      assert.equal(kept.effortByModel.get("codex/gpt-5.5"), "medium");
      assert.equal(kept.labelByModel.get("codex/gpt-5.5"), "gpt");
    }
  );
});

test("a mapped model outside the pool still has its label for the usage report", async () => {
  const { transport } = recorder(() => json(HAIKU_FIRST));
  await runWithEmissaryScope(host, async () => {
    await strategy(transport).selectAsync([cand(HAIKU)], context());
    const kept = (await keptOutcome()) as EmissaryDecision;
    assert.equal(kept.labelByModel.get(OPUS), "claude-opus-5.5");
  });
});

const HAIKU_EFFORT = {
  models: [
    { label: "claude-opus-5.5", targets: [OPUS], effortRouting: true },
    { label: "claude-haiku-5.5", targets: [HAIKU, HAIKU_OR], effortRouting: true },
  ],
};

/** The effort a new attempt on `modelStr` gets from the request's decision. */
function attemptEffort(modelStr: string) {
  const attempt = currentEmissaryScope()!.beginAttempt(COMBO, modelStr);
  assert.ok(attempt, "the combo made a decision");
  return attempt.effort;
}

test("effort reaches a target whose provider breaker was open at decision time", async () => {
  const { transport } = recorder(() => json(answer(pick("claude-haiku-5.5", "low"))));
  await runWithEmissaryScope(host, async () => {
    const candidates = [cand(OPUS), cand(HAIKU), cand(HAIKU_OR, { circuitBreakerState: "OPEN" })];
    const decision = await strategy(transport).selectAsync(candidates, context({}, HAIKU_EFFORT));
    assert.deepEqual(decision.ownedOrder, [[HAIKU]]);
    assert.equal(attemptEffort(HAIKU), "low");
    assert.equal(attemptEffort(HAIKU_OR), "low");
  });
});

test("effort reaches the targets of a second resolution with another pool", async () => {
  const { sent, transport } = recorder(() => json(answer(pick("claude-haiku-5.5", "low"))));
  await runWithEmissaryScope(host, async () => {
    const impl = strategy(transport);
    await impl.selectAsync([cand(OPUS), cand(HAIKU)], context({}, HAIKU_EFFORT));
    const second = await impl.selectAsync([cand(HAIKU_OR)], context({}, HAIKU_EFFORT));
    assert.match(second.reason, /picked claude-haiku-5\.5@low/);
    assert.equal(attemptEffort(HAIKU_OR), "low");
  });
  assert.equal(sent.length, 1);
});

test("effort reaches a target under another spelling of its provider", async () => {
  for (const [target, other] of [
    ["codex/gpt-5.5", "cx/gpt-5.5"],
    ["cx/gpt-5.5", "codex/gpt-5.5"],
  ]) {
    const { transport } = recorder(() => json(answer(pick("gpt", "medium"))));
    const mapping = {
      default: "gpt",
      models: [{ label: "gpt", targets: [target], effortRouting: true }],
    };
    await runWithEmissaryScope(host, async () => {
      await strategy(transport).selectAsync([cand(target)], context({}, mapping));
      assert.equal(attemptEffort(target), "medium");
      assert.equal(attemptEffort(other), "medium");
    });
  }
});

test("no effort without effortRouting, nor for a label Emissary didn't return", async () => {
  // Opus has effortRouting but isn't returned; haiku is returned without effortRouting.
  const { transport } = recorder(() => json(answer(pick("claude-haiku-5.5", "low"))));
  await runWithEmissaryScope(host, async () => {
    const candidates = [cand(OPUS), cand(HAIKU), cand(HAIKU_OR, { circuitBreakerState: "OPEN" })];
    await strategy(transport).selectAsync(candidates, context());
    for (const modelStr of [OPUS, HAIKU, HAIKU_OR, "openai/gpt-9"]) {
      assert.equal(attemptEffort(modelStr), null, modelStr);
    }
  });
});

test("a second resolution in the same request reuses the decision against its own pool", async () => {
  const { sent, transport } = recorder(() => json(HAIKU_FIRST));
  await runWithEmissaryScope(host, async () => {
    const impl = strategy(transport);
    const first = await impl.selectAsync(pool, context());
    assert.deepEqual(first.ownedOrder, [[HAIKU, HAIKU_OR], [OPUS]]);
    const second = await impl.selectAsync([cand(HAIKU_OR), cand(OPUS)], context());
    assert.equal(second.provider, "openrouter");
    assert.deepEqual(second.ownedOrder, [[HAIKU_OR], [OPUS]]);
    const third = await impl.selectAsync([cand("openai/gpt-9")], context());
    assert.equal(third.provider, "openai");
    assert.equal(third.reason, "emissary: fallback (no_mapped_candidate)");
    assert.equal(third.ownedOrder, undefined);
  });
  assert.equal(sent.length, 1);
});

// ── The request ──────────────────────────────────────────────────────────────

test("the request", async () => {
  const { sent, transport } = recorder(() => json(HAIKU_FIRST));
  const impl = strategy(transport);
  const body = {
    model: COMBO,
    messages: [{ role: "user", content: PROMPT }],
    max_tokens: 5,
    user: "someone@example.com",
    metadata: { secret: 1 },
  };
  await route(impl, context({ body }));
  assert.deepEqual(sent[0].body, {
    model: COMBO,
    messages: [{ role: "user", content: PROMPT }],
    max_tokens: 5,
  });
  assert.deepEqual(sent[0].headers, {});
  assert.equal(sent[0].request_id, "inv-1");
  assert.equal("session_id" in sent[0], false);
  assert.equal(sent[0].router_config.name, COMBO);
  assert.equal(sent[0].router_config.is_zdr, true);

  await route(impl, context({ invocationId: null }, { isZdr: false }));
  assert.equal("request_id" in sent[1], false);
  assert.equal(sent[1].router_config.is_zdr, false);
});

test("session_id only comes from a client session header", async () => {
  const { sent, transport } = recorder(() => json(HAIKU_FIRST));
  const impl = strategy(transport);
  const hash = (apiKeyId: string) =>
    createHash("sha256")
      .update(JSON.stringify([apiKeyId, "ext:s-1"]))
      .digest("hex");
  const cases: [EmissaryRoutingContext["requestHeaders"], string | undefined][] = [
    [new Headers({ "x-session-id": "s-1" }), hash("key-1")],
    [{ "Session-Id": "s-1" }, hash("key-1")],
    [{ "x-omniroute-session": "s-1" }, hash("key-1")],
    [new Headers({ "user-agent": "curl" }), undefined],
    [{ "x-session-id": 7 }, undefined],
  ];
  for (const [requestHeaders, expected] of cases) {
    await route(impl, context({ requestHeaders }));
    assert.equal(sent.at(-1)!.session_id, expected);
  }
  await route(
    impl,
    context({ apiKeyId: "key-2", requestHeaders: new Headers({ "x-session-id": "s-1" }) })
  );
  assert.equal(sent.at(-1)!.session_id, hash("key-2"), "another key, another session");
});

test("a no-log key is routed with zero retention and nothing may be reported", async () => {
  const { sent, transport } = recorder(() => json(HAIKU_FIRST));
  await runWithEmissaryScope(host, async () => {
    const ctx = context({ apiKeyId: "no-log-key" }, { isZdr: false });
    const decision = await strategy(transport).selectAsync(pool, ctx);
    assert.equal(decision.strategy, "emissary");
    assert.equal(sent[0].router_config.is_zdr, true);
    assert.equal(((await keptOutcome()) as EmissaryDecision).reportable, false);
  });
});

test("the app's host reads the no-log flag", () => {
  getDbInstance();
  assert.equal(emissaryHost.isNoLog("emissary-no-log"), false);
  setNoLog("emissary-no-log", true);
  assert.equal(emissaryHost.isNoLog("emissary-no-log"), true);
  setNoLog("emissary-no-log", false);
});

test("enabled reflects the pool, without open-breaker candidates", async () => {
  const { sent, transport } = recorder(() => json(answer(pick("claude-opus-5.5"))));
  const impl = strategy(transport);
  const enabled = () =>
    Object.fromEntries(
      sent.at(-1)!.router_config.target_models.map((model) => [model.name, model.enabled])
    );
  const open = { circuitBreakerState: "OPEN" } as const;

  await route(impl, context(), [cand(OPUS), cand(HAIKU, open), cand(HAIKU_OR)]);
  assert.deepEqual(enabled(), { "claude-opus-5.5": true, "claude-haiku-5.5": true });
  const decision = await route(impl, context(), [
    cand(OPUS),
    cand(HAIKU, open),
    cand(HAIKU_OR, open),
  ]);
  assert.deepEqual(enabled(), { "claude-opus-5.5": true, "claude-haiku-5.5": false });
  assert.equal(decision.model, "claude-opus-5-5");
  await route(impl, context(), [cand(HAIKU)]);
  assert.deepEqual(enabled(), { "claude-opus-5.5": true, "claude-haiku-5.5": true });
});

test("the key comes from the configured connection, inside the caller's allowlist", async () => {
  const { transport } = recorder(() => json(HAIKU_FIRST));
  const asked: unknown[] = [];
  const impl = strategy(transport, {
    resolveEndpoint: async (args) => {
      asked.push(args);
      return endpoint;
    },
  });
  await route(impl, context({ apiKeyAllowedConnections: ["conn-1"] }, { connectionId: "conn-1" }));
  assert.deepEqual(asked, [{ connectionId: "conn-1", apiKeyAllowedConnections: ["conn-1"] }]);
});

// ── Fallbacks ────────────────────────────────────────────────────────────────

const networkError = async (): Promise<Response> => {
  throw new Error(`connect failed with ${KEY}`);
};
const noAnswer = () => new Promise<Response>(() => {});
const anAnswer = () => json(HAIKU_FIRST);

interface FallbackCase {
  reason: string;
  respond: () => Response | Promise<Response>;
  calls: number;
  over?: Partial<EmissaryRoutingContext>;
  config?: Record<string, unknown>;
  options?: Partial<EmissaryStrategyOptions>;
  host?: EmissaryHost;
}

const closedDoor = {
  allow: () => false,
  success: () => {},
  failure: () => {},
  release: () => {},
};
const brokenHost: EmissaryHost = {
  ...host,
  modelFacts: async () => {
    throw new Error("facts are broken");
  },
};

const FALLBACKS: FallbackCase[] = [
  { reason: "timeout", respond: noAnswer, calls: 1, config: { timeoutMs: 100 } },
  { reason: "network_error", respond: networkError, calls: 1 },
  { reason: "aborted", respond: anAnswer, calls: 0, over: { signal: AbortSignal.abort() } },
  { reason: "http_5xx, status 503", respond: () => json({}, 503), calls: 1 },
  { reason: "unauthorized, status 401", respond: () => json({}, 401), calls: 1 },
  { reason: "unauthorized, status 403", respond: () => json({}, 403), calls: 1 },
  {
    reason: "invalid_router_config, status 400",
    respond: () => json({ error: "Invalid router_config", details: [] }, 400),
    calls: 1,
  },
  { reason: "invalid_response, status 404", respond: () => json({}, 404), calls: 1 },
  { reason: "invalid_response, status 200", respond: () => new Response("<html>"), calls: 1 },
  { reason: "circuit_open", respond: anAnswer, calls: 0, options: { breaker: closedDoor } },
  {
    reason: "missing_credential",
    respond: anAnswer,
    calls: 0,
    options: { resolveEndpoint: async () => null },
  },
  {
    reason: "request_too_large",
    respond: anAnswer,
    calls: 0,
    over: { body: { messages: [{ role: "user", content: "x".repeat(4 * 1024 * 1024) }] } },
  },
  { reason: "no_mapped_candidate", respond: () => json(answer(pick("gpt-9"))), calls: 1 },
  {
    reason: "unsupported_request_type",
    respond: anAnswer,
    calls: 0,
    over: { sourceFormat: "gemini" },
  },
  { reason: "unsupported_request_type", respond: anAnswer, calls: 0, over: { sourceFormat: null } },
  // A bug while deciding.
  { reason: "invalid_response", respond: anAnswer, calls: 0, host: brokenHost },
];

test("every fallback serves the default label first", async (t) => {
  captureLogs(t);
  for (const { reason, respond, calls, over, config, options, host: caseHost } of FALLBACKS) {
    const { sent, transport } = recorder(respond);
    const ctx = context(over, config);
    await runWithEmissaryScope(caseHost ?? host, async () => {
      const decision = await strategy(transport, options).selectAsync(pool, ctx);
      assert.equal(decision.reason, `emissary: fallback (${reason})`);
      assert.equal(decision.model, "claude-opus-5-5", reason);
      assert.deepEqual(decision.ownedOrder, [[OPUS], [HAIKU, HAIKU_OR]], reason);
      assert.equal(sent.length, calls, reason);
      assert.equal(currentEmissaryScope()!.beginAttempt(COMBO, OPUS), null, "no effort is pinned");
    });
  }
});

test("the default's targets not in the pool → rules picks from the mapped pool", async () => {
  const { transport } = recorder(() => json({}, 503));
  const decision = await route(strategy(transport), context(), [
    cand("openai/gpt-9", { costPer1MTokens: 0.01, quotaTotal: 1000, p95LatencyMs: 1 }),
    cand(HAIKU),
  ]);
  assert.equal(decision.reason, "emissary: fallback (http_5xx, status 503)");
  assert.equal(decision.model, "claude-haiku-5-5");
  assert.equal(decision.ownedOrder, undefined);
});

test("supported request types reach Emissary", async () => {
  const { sent, transport } = recorder(() => json(HAIKU_FIRST));
  for (const sourceFormat of ["openai", "claude", "openai-responses"]) {
    const decision = await route(strategy(transport), context({ sourceFormat }));
    assert.equal(decision.strategy, "emissary", sourceFormat);
  }
  assert.equal(sent.length, 3);
});

test("no scope → unsupported_request_type, default first, no call", async () => {
  const { sent, transport } = recorder(() => json(HAIKU_FIRST));
  const decision = await strategy(transport).selectAsync(pool, context());
  assert.equal(decision.reason, "emissary: fallback (unsupported_request_type)");
  assert.deepEqual(decision.ownedOrder, [[OPUS], [HAIKU, HAIKU_OR]]);
  assert.equal(sent.length, 0);
});

test("an invalid config → not_configured, the rules pick, no call", async () => {
  const { sent, transport } = recorder(() => json(HAIKU_FIRST));
  const expected = rules.select(pool, context());
  for (const ctx of [
    context({ resolution: { valid: false } }),
    { taskType: "default" } satisfies RoutingContext,
  ]) {
    const decision = await route(strategy(transport), ctx);
    assert.deepEqual(decision, { ...expected, reason: "emissary: fallback (not_configured)" });
  }
  assert.equal(sent.length, 0);
});

test("another combo already decided → decided_upstream, no second call", async () => {
  const { sent, transport } = recorder(() => json(HAIKU_FIRST));
  await runWithEmissaryScope(host, async () => {
    const impl = strategy(transport);
    await impl.selectAsync(pool, context({ comboName: "outer" }));
    const decision = await impl.selectAsync(pool, context({ comboName: "inner" }));
    assert.equal(decision.reason, "emissary: fallback (decided_upstream)");
    assert.deepEqual(decision.ownedOrder, [[OPUS], [HAIKU, HAIKU_OR]]);
  });
  assert.equal(sent.length, 1);
});

test("Emissary down for one combo → the next falls back at once, without a call", async () => {
  const { sent, transport } = recorder(down);
  await runWithEmissaryScope(host, async () => {
    const impl = strategy(transport);
    for (const comboName of ["outer", "inner"]) {
      const decision = await impl.selectAsync(pool, context({ comboName }));
      assert.equal(decision.reason, DOWN, comboName);
      assert.deepEqual(decision.ownedOrder, [[OPUS], [HAIKU, HAIKU_OR]], comboName);
    }
  });
  assert.equal(sent.length, 1);
});

test("a bug outside the decision becomes invalid_response with the rules pick", async (t) => {
  const lines = captureLogs(t);
  const { sent, transport } = recorder(() => json(HAIKU_FIRST));
  const ctx = context();
  Object.defineProperty(ctx.emissary, "resolution", {
    get() {
      throw new Error(PROMPT);
    },
  });
  const decision = await route(strategy(transport), ctx);
  assert.equal(decision.reason, "emissary: fallback (invalid_response)");
  assert.equal(decision.model, rules.select(pool, context()).model);
  assert.equal(sent.length, 0);
  const errors = lines.filter(({ line }) => line.includes("internal_error"));
  assert.equal(errors.length, 1);
  assert.ok(errors[0].line.includes(COMBO), "the log names the combo");
  assert.ok(!JSON.stringify(lines).includes(PROMPT));
});

test("an empty pool throws, as in the other strategies", async () => {
  await assert.rejects(
    route(
      strategy(async () => json(HAIKU_FIRST)),
      context(),
      []
    )
  );
});

test("sync select returns the rules decision", () => {
  const decision = strategy(async () => json(HAIKU_FIRST)).select(pool, context());
  assert.deepEqual(decision, rules.select(pool, context()));
  assert.equal(decision.ownedOrder, undefined);
});

// ── Breaker ──────────────────────────────────────────────────────────────────

/** A strategy whose answers can be swapped between requests, on a clock the test moves. */
function breakerRig() {
  const rig = {
    now: 0,
    calls: 0,
    respond: (() => json({}, 503)) as () => Response | Promise<Response>,
    ask: async (over: Partial<EmissaryRoutingContext> = {}, config = {}) =>
      (await route(impl, context(over, config))).reason,
  };
  const impl = strategy(
    async () => {
      rig.calls += 1;
      return rig.respond();
    },
    { breaker: createEmissaryBreaker(() => rig.now) }
  );
  return rig;
}

const OPEN = "emissary: fallback (circuit_open)";
const DOWN = "emissary: fallback (http_5xx, status 503)";
const down = () => json({}, 503);

async function openBreaker(rig: ReturnType<typeof breakerRig>) {
  rig.respond = down;
  for (let i = 0; i < 3; i += 1) assert.equal(await rig.ask(), DOWN);
  assert.equal(await rig.ask(), OPEN);
  rig.calls = 0;
}

test("three failures in a row open the breaker: timeout, network error and 5xx count", async () => {
  for (const respond of [down, networkError, noAnswer]) {
    const rig = breakerRig();
    rig.respond = respond;
    for (let i = 0; i < 3; i += 1) {
      assert.notEqual(await rig.ask({}, { timeoutMs: 100 }), OPEN);
    }
    assert.equal(await rig.ask({}, { timeoutMs: 100 }), OPEN);
    assert.equal(rig.calls, 3);
  }
});

test("unauthorized, invalid_router_config and invalid_response don't count", async (t) => {
  captureLogs(t);
  for (const respond of [
    () => json({}, 401),
    () => json({ error: "Invalid router_config" }, 400),
    () => new Response("<html>"),
    () => json(answer(pick("gpt-9"))),
  ]) {
    const rig = breakerRig();
    rig.respond = respond;
    for (let i = 0; i < 5; i += 1) assert.notEqual(await rig.ask(), OPEN);
    assert.equal(rig.calls, 5);
  }
});

test("a success in between resets the count, an uncounted failure doesn't", async (t) => {
  captureLogs(t);
  const rig = breakerRig();
  const run = async (respond: () => Response) => {
    rig.respond = respond;
    return rig.ask();
  };
  await run(down);
  await run(down);
  assert.match(await run(anAnswer), /decision rd_1/);
  await run(down);
  await run(() => json({}, 401));
  await run(down);
  assert.equal(await run(down), DOWN);
  assert.equal(await run(anAnswer), OPEN);
});

test("after the cooldown one of two concurrent requests probes", async () => {
  const rig = breakerRig();
  await openBreaker(rig);
  rig.now = 29_999;
  assert.equal(await rig.ask(), OPEN);
  assert.equal(rig.calls, 0);

  rig.now = 30_000;
  assert.deepEqual(await Promise.all([rig.ask(), rig.ask()]), [DOWN, OPEN]);
  assert.equal(rig.calls, 1);
  rig.now = 59_999;
  assert.equal(await rig.ask(), OPEN, "a failed probe opens it again");

  rig.now = 60_000;
  rig.respond = anAnswer;
  assert.match(await rig.ask(), /decision rd_1/);
  assert.match(await rig.ask(), /decision rd_1/, "a successful probe closes it");
  rig.respond = down;
  assert.equal(await rig.ask(), DOWN);
  assert.equal(await rig.ask(), DOWN, "the count starts over");
});

test("the configured cooldown applies", async () => {
  const rig = breakerRig();
  const config = { circuitBreakerCooldownSeconds: 5 };
  for (let i = 0; i < 3; i += 1) await rig.ask({}, config);
  rig.now = 4_999;
  assert.equal(await rig.ask({}, config), OPEN);
  rig.now = 5_000;
  assert.equal(await rig.ask({}, config), DOWN);
});

test("a probe that ends without a verdict lets the next request probe", async (t) => {
  captureLogs(t);
  const tooLarge = { body: { messages: ["x".repeat(4 * 1024 * 1024)] } };
  const endings: [string, (rig: ReturnType<typeof breakerRig>) => Promise<string>][] = [
    [
      "unauthorized",
      (rig) => {
        rig.respond = () => json({}, 401);
        return rig.ask();
      },
    ],
    [
      "invalid_router_config",
      (rig) => {
        rig.respond = () => json({ error: "Invalid router_config" }, 400);
        return rig.ask();
      },
    ],
    ["aborted", (rig) => rig.ask({ signal: AbortSignal.abort() })],
    ["request_too_large", (rig) => rig.ask(tooLarge)],
    ["invalid_response", (rig) => rig.ask({ body: null as never })],
  ];
  for (const [reason, end] of endings) {
    const rig = breakerRig();
    await openBreaker(rig);
    rig.now = 30_000;
    assert.match(await end(rig), new RegExp(`fallback \\(${reason}`));
    rig.respond = anAnswer;
    assert.match(await rig.ask(), /decision rd_1/, `probed again after ${reason}`);
  }
});

test("circuitBreakerEnabled: false always calls", async () => {
  const rig = breakerRig();
  const config = { circuitBreakerEnabled: false };
  for (let i = 0; i < 5; i += 1) assert.equal(await rig.ask({}, config), DOWN);
  assert.equal(rig.calls, 5);
  assert.equal(await rig.ask(), DOWN, "nor does it count for later");
});

test("the breaker is keyed by combo and key, and never holds the key itself", async () => {
  const keys = new Set<string>();
  const breaker = createEmissaryBreaker();
  let apiKey = KEY;
  const impl = strategy(async () => down(), {
    breaker: {
      ...breaker,
      allow: (key) => {
        keys.add(key);
        return breaker.allow(key);
      },
    },
    resolveEndpoint: async () => ({ ...endpoint, apiKey }),
  });
  for (let i = 0; i < 3; i += 1) await route(impl, context());
  assert.equal((await route(impl, context())).reason, OPEN);
  assert.equal((await route(impl, context({ comboName: "other" }))).reason, DOWN);
  apiKey = "sk-em-another-key";
  assert.equal((await route(impl, context())).reason, DOWN);

  const digest = createHash("sha256").update(KEY).digest("hex");
  assert.equal(keys.size, 3);
  assert.ok([...keys][0].includes(digest));
  assert.ok(![...keys].some((key) => key.includes("sk-em")));
});

test("the breaker ignores late results once open", () => {
  let now = 0;
  const breaker = createEmissaryBreaker(() => now);
  for (let i = 0; i < 3; i += 1) breaker.failure("k", 1_000);
  now = 900;
  breaker.failure("k", 1_000);
  breaker.success("k");
  assert.equal(breaker.allow("k"), false, "a late success doesn't close it");
  now = 1_000;
  assert.equal(breaker.allow("k"), true, "a late failure doesn't extend it");
  assert.equal(breaker.allow("k"), false);
  breaker.success("k");
  assert.equal(breaker.allow("k"), true);
});

test("the breaker keeps nothing for a key without failures", (t) => {
  const breaker = createEmissaryBreaker(() => 0);
  const set = t.mock.method(Map.prototype, "set");
  breaker.failure("failed", 1_000);
  const entries = set.mock.calls.at(-1)!.this as Map<string, unknown>;
  assert.equal(entries.size, 1);
  for (const key of ["failed", "fine"]) {
    assert.equal(breaker.allow(key), true);
    breaker.success(key);
    breaker.release(key);
  }
  assert.equal(entries.size, 0);
});

test("client disconnect mid-call → aborted, the call is cancelled, nothing is counted", async () => {
  const seen: { before: boolean; signal: AbortSignal }[] = [];
  let client = new AbortController();
  const impl = strategy((_url, init) => {
    seen.push({ before: init.signal.aborted, signal: init.signal });
    setImmediate(() => client.abort());
    return new Promise<Response>(() => {});
  });
  for (let i = 0; i < 5; i += 1) {
    client = new AbortController();
    const decision = await route(impl, context({ signal: client.signal }));
    assert.equal(decision.reason, "emissary: fallback (aborted)");
    assert.equal(decision.model, "claude-opus-5-5");
  }
  assert.equal(seen.length, 5, "the breaker never opened");
  assert.ok(seen.every(({ before, signal }) => !before && signal.aborted));
});

// ── Logs ─────────────────────────────────────────────────────────────────────

test("no secrets or upstream text in logs or reasons", async (t) => {
  const lines = captureLogs(t);
  const reasons: string[] = [];
  const secrets = [KEY, PROMPT, "FREE-TEXT", "EVIL-LABEL", "MODEL-ID", "emissary.test"];
  const responses = [
    () =>
      json({
        ...answer(
          { ...pick("EVIL-LABEL"), model_id: "MODEL-ID" },
          { ...pick("claude-haiku-5.5"), model_id: "MODEL-ID" }
        ),
        reason: "FREE-TEXT reason",
        warnings: [
          { code: "label_mismatch", message: `FREE-TEXT ${KEY}` },
          { code: "FREE-TEXT code", message: "FREE-TEXT" },
        ],
      }),
    () => json(answer(pick("EVIL-LABEL"))),
    () =>
      json(
        {
          error: "Invalid router_config",
          details: [{ loc: ["target_models", 0, "name"], msg: "FREE-TEXT", input: "EVIL-LABEL" }],
        },
        400
      ),
    () => json({ error: `FREE-TEXT ${KEY}` }, 401),
    () => json({ error: "FREE-TEXT" }, 500),
    networkError,
  ];
  for (const respond of responses) {
    const { transport } = recorder(respond);
    reasons.push((await route(strategy(transport), context())).reason);
  }
  const { transport } = recorder(anAnswer);
  reasons.push((await route(strategy(transport), context(), pool, brokenHost)).reason);

  const output = JSON.stringify([lines, reasons]);
  for (const secret of secrets) assert.ok(!output.includes(secret), `leaked ${secret}`);
  assert.equal(
    reasons[0],
    "emissary: decision rd_1 unknown picked claude-haiku-5.5 of [claude-haiku-5.5]"
  );
  assert.ok(output.includes("label_mismatch"));
  assert.ok(output.includes("target_models.0.name"));
});

test("errors and warnings are logged once a minute per combo", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_000_000 });
  const lines = captureLogs(t);
  let respond = () => json({}, 401);
  const impl = strategy(async () => respond());
  const logged = async (level: string, text: string, comboName = COMBO) => {
    lines.length = 0;
    await route(impl, context({ comboName }));
    return lines.filter((entry) => entry.level === level && entry.line.includes(text)).length;
  };

  assert.equal(await logged("error", "unauthorized"), 1);
  assert.equal(await logged("error", "unauthorized"), 0);
  assert.equal(await logged("error", "unauthorized", "other"), 1, "another combo has its own");
  respond = () => json({ error: "Invalid router_config" }, 400);
  assert.equal(await logged("error", "invalid_router_config"), 1, "and so has another code");
  assert.equal(await logged("error", "invalid_router_config"), 0);
  t.mock.timers.tick(59_999);
  assert.equal(await logged("error", "invalid_router_config"), 0);
  t.mock.timers.tick(1);
  assert.equal(await logged("error", "invalid_router_config"), 1);

  const warnings = (...codes: string[]) =>
    json({ ...HAIKU_FIRST, warnings: codes.map((code) => ({ code, message: "m" })) });
  respond = () => warnings("no_session", "no_session");
  assert.equal(await logged("warn", "no_session"), 1);
  respond = () => warnings("no_session", "label_mismatch");
  assert.equal(await logged("warn", "label_mismatch"), 1);
  assert.ok(!lines.some(({ line }) => line.includes("no_session")));
  assert.equal(await logged("warn", "label_mismatch"), 0);
});
