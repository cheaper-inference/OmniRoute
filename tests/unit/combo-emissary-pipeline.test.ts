import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";

import { EmissaryStrategyImpl } from "../../open-sse/services/autoCombo/emissaryStrategy.ts";
import { NadirStrategyImpl } from "../../open-sse/services/autoCombo/nadirStrategy.ts";
import { getStrategy, registerStrategy } from "../../open-sse/services/autoCombo/routerStrategy.ts";
import { buildAutoCandidates, handleComboChat } from "../../open-sse/services/combo.ts";
import {
  getComboTrace,
  resetComboTraceStore,
} from "../../open-sse/services/combo/decisionTrace.ts";
import { applyPromptCacheAffinity } from "../../open-sse/services/combo/promptCacheAffinity.ts";
import { resolveAutoStrategyOrder } from "../../open-sse/services/combo/resolveAutoStrategy.ts";
import {
  __setStickinessHeadroomFetcherForTests,
  clearAllStickyBindings,
  recordStickyBinding,
} from "../../open-sse/services/combo/sessionStickiness.ts";
import {
  resolveComboTargetPipeline,
  type ResolveComboTargetPipelineDeps,
  type ResolvedComboTargetPipeline,
} from "../../open-sse/services/combo/targetResolution.ts";
import type {
  AutoProviderCandidate,
  ComboLike,
  HandleComboChatOptions,
  ResolvedComboTarget,
} from "../../open-sse/services/combo/types.ts";
import { createEmissaryBreaker } from "../../open-sse/services/emissary/breaker.ts";
import type { EmissaryTransport } from "../../open-sse/services/emissary/client.ts";
import type { EmissaryHost } from "../../open-sse/services/emissary/host.ts";
import { runWithEmissaryScope } from "../../open-sse/services/emissary/scope.ts";
import { resetEvalRoutingCache } from "../../open-sse/services/evalRouting.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { saveEvalRun } from "../../src/lib/db/evals.ts";
import {
  removeModelContextOverride,
  setModelContextOverride,
} from "../../src/lib/db/modelContextOverrides.ts";
import { createProviderConnection, getProviderConnections } from "../../src/lib/db/providers.ts";
import { deleteProviderConnection } from "../../src/lib/db/providers/deletion.ts";
import { emissaryHost } from "../../src/lib/emissary/host.ts";

const COMBO = "emissary-combo";
const PROMPT = "the private prompt text";
const OPUS = "anthropic/claude-opus-5-5";
const GPT = "openai/gpt-5.2"; // sent as Chat Completions
const GEMINI = "openrouter/google/gemini-3-pro";
const KIRO = "kiro/claude-sonnet-5"; // reports no token counts
const MINI = "openai/gpt-4o-mini"; // 128k context; opus takes 1M
const LONG = "openai/gpt-4.1-mini"; // 1M context

const log = { info() {}, warn() {}, error() {}, debug() {} };
const resilienceSettings = {
  providerCooldown: { enabled: false },
  quotaPreflight: { enabled: false },
} as ResolveComboTargetPipelineDeps["resilienceSettings"];

after(() => {
  __setStickinessHeadroomFetcherForTests(null);
  resetDbInstance();
});

beforeEach(async () => {
  const rows = (await getProviderConnections({})) as { id: string }[];
  for (const { id } of rows) await deleteProviderConnection(id);
  clearAllStickyBindings();
  resetEvalRoutingCache();
  resetComboTraceStore();
  __setStickinessHeadroomFetcherForTests(async () => ({ util5h: 0, util7d: 0 }));
});

let connectionCount = 0;

async function connect(provider: string, over: Record<string, unknown> = {}): Promise<string> {
  connectionCount += 1;
  const row = await createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: `sk-test-${connectionCount}`,
    name: `account-${connectionCount}`,
    isActive: true,
    testStatus: "active",
    ...over,
  });
  return String((row as { id: unknown }).id);
}

const connectAll = () =>
  Promise.all([connect("anthropic"), connect("openai"), connect("openrouter")]);

const DEFAULT_MAPPING: Record<string, string[]> = {
  opus: [OPUS],
  gpt: [GPT],
  gemini: [GEMINI],
};

function emissaryCombo(
  args: {
    models?: unknown[];
    mapping?: Record<string, string[]>;
    auto?: Record<string, unknown>;
    emissary?: Record<string, unknown>;
  } = {}
): ComboLike {
  const { models = [OPUS, GPT, GEMINI], mapping = DEFAULT_MAPPING, auto, emissary } = args;
  return {
    id: "c1",
    name: COMBO,
    strategy: "auto",
    models,
    config: {
      auto: {
        routerStrategy: "emissary",
        explorationRate: 0,
        emissary: {
          routerModel: "router-1",
          default: Object.keys(mapping)[0],
          models: Object.entries(mapping).map(([label, targets]) => ({ label, targets })),
          ...emissary,
        },
        ...auto,
      },
    },
  };
}

interface SentRoute {
  router_config: { target_models: { name: string; enabled: boolean }[] };
  headers: Record<string, string>;
  session_id?: string;
  request_id?: string;
}

/** Emissary answers every route call with these labels, best first, or with an error status. */
function emissaryAnswers(answer: string[] | number): SentRoute[] {
  const sent: SentRoute[] = [];
  const transport: EmissaryTransport = async (_url, init) => {
    sent.push(JSON.parse(init.body ?? "null"));
    if (typeof answer === "number") return new Response("{}", { status: answer });
    const candidates = answer.map((model) => ({ model, confidence: 0.9, effort: "low" }));
    return Response.json({ decision_id: "rd_1", reason: "routed", candidates });
  };
  registerStrategy(
    "emissary",
    new EmissaryStrategyImpl({
      fallback: getStrategy("rules"),
      breaker: createEmissaryBreaker(),
      resolveEndpoint: async () => ({ baseUrl: "https://emissary.test", apiKey: "sk-em-secret" }),
      transport,
    })
  );
  return sent;
}

const enabledLabels = (sent: SentRoute[]) =>
  Object.fromEntries(
    sent[0].router_config.target_models.map(({ name, enabled }) => [name, enabled])
  );

type PipelineOverrides = Partial<Omit<ResolveComboTargetPipelineDeps, "config">> & {
  config?: Record<string, unknown>;
};

function pipelineDeps(over: PipelineOverrides = {}): ResolveComboTargetPipelineDeps {
  return {
    body: { messages: [{ role: "user", content: PROMPT }] },
    combo: emissaryCombo(),
    strategy: "auto",
    settings: null,
    allCombos: null,
    relayOptions: null,
    signal: null,
    sourceFormat: "openai",
    apiKeyAllowedConnections: null,
    log,
    resilienceSettings,
    handleSingleModelWithTimeout: async () => new Response("{}"),
    buildAutoCandidates,
    ...over,
    config: (over.config ?? {}) as ResolveComboTargetPipelineDeps["config"],
  };
}

/** One client request that resolves the combo once. */
async function resolve(
  over: PipelineOverrides = {},
  host: EmissaryHost = emissaryHost
): Promise<ResolvedComboTargetPipeline> {
  const result = await runWithEmissaryScope(host, () =>
    resolveComboTargetPipeline(pipelineDeps(over))
  );
  if ("earlyResponse" in result) assert.fail(`early ${result.earlyResponse.status}`);
  return result;
}

const modelsOf = (targets: ResolvedComboTarget[]) => targets.map(({ modelStr }) => modelStr);

/** Each model once, in the order they are first tried. */
async function modelOrder(over: PipelineOverrides = {}): Promise<string[]> {
  return [...new Set(modelsOf((await resolve(over)).orderedTargets))];
}

/** One client request through the whole combo; every target answers 200. */
async function chat(over: Partial<HandleComboChatOptions> = {}) {
  const served: string[] = [];
  const response = await runWithEmissaryScope(emissaryHost, () =>
    handleComboChat({
      body: { messages: [{ role: "user", content: PROMPT }], stream: false },
      combo: emissaryCombo(),
      handleSingleModel: async (_body, modelStr) => {
        served.push(modelStr);
        return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
      },
      isModelAvailable: () => true,
      log,
      settings: null,
      relayOptions: null,
      allCombos: null,
      sourceFormat: "openai",
      ...over,
    })
  );
  return { response, served };
}

const usageOff = { providerSpecificData: { disableStreamOptions: true } };

// ── The pool ─────────────────────────────────────────────────────────────────

test("only mapped models, no catalog expansion", async () => {
  await connectAll();
  const sent = emissaryAnswers(["gpt", "opus"]);
  const mapping = { opus: [OPUS], gpt: [GPT] };
  assert.deepEqual(await modelOrder({ combo: emissaryCombo({ mapping }) }), [GPT, OPUS]);
  assert.equal(sent.length, 1);

  // Without combo steps, an auto combo takes every model of every active provider.
  assert.deepEqual(await modelOrder({ combo: emissaryCombo({ mapping, models: [] }) }), []);
  const scoped = await modelOrder({
    combo: emissaryCombo({ mapping, models: [] }),
    body: { messages: "" }, // no input tokens
    apiKeyAllowedConnections: [await connect("openai")],
  });
  assert.deepEqual(scoped, []);
});

const accountsOf = (targets: ResolvedComboTarget[]) =>
  targets.map(({ modelStr, connectionId }) => [modelStr, connectionId]);

test("restricted key: a mapped model it has no account for is nowhere in the order", async () => {
  const [, openai] = await connectAll();
  const sent = emissaryAnswers(["opus", "gpt"]);
  const over = {
    // The default label is always sent as enabled, so opus isn't it.
    combo: emissaryCombo({ models: [OPUS, GPT], mapping: { gpt: [GPT], opus: [OPUS] } }),
    apiKeyAllowedConnections: [openai],
  };
  assert.deepEqual(accountsOf((await resolve(over)).orderedTargets), [[GPT, openai]]);
  assert.deepEqual(enabledLabels(sent), { opus: false, gpt: true });

  const noTokens = await resolve({ ...over, body: { messages: "" } });
  assert.deepEqual(accountsOf(noTokens.orderedTargets), [[GPT, openai]]);
});

test("restricted key: a step pinned to another account is nowhere in the order", async () => {
  const [anthropic, openai] = await connectAll();
  const denied = await connect("openai");
  emissaryAnswers(["gpt", "opus"]);
  const models = [
    { kind: "model", id: "one", model: GPT, providerId: "openai", connectionId: denied },
    { kind: "model", id: "two", model: GPT, providerId: "openai", connectionId: openai },
    OPUS,
  ];
  const { orderedTargets } = await resolve({
    combo: emissaryCombo({ models }),
    apiKeyAllowedConnections: [openai, anthropic],
  });
  assert.deepEqual(accountsOf(orderedTargets), [
    [GPT, openai],
    [OPUS, anthropic],
  ]);
});

test("restricted key without an account for any mapped model: answers like a rules combo", async () => {
  await connectAll();
  const groq = await connect("groq");
  const sent = emissaryAnswers(["gpt", "opus"]);
  const answers = [];
  for (const routerStrategy of ["rules", "emissary"]) {
    const { response, served } = await chat({
      combo: emissaryCombo({ models: [OPUS, GPT], auto: { routerStrategy } }),
      apiKeyAllowedConnections: [groq],
      // The app's check looks for an account the key may use.
      isModelAvailable: (_modelStr, target) => target?.provider === "groq",
    });
    assert.deepEqual(served, [], routerStrategy);
    answers.push([response.status, (await response.json()).error.code]);
  }
  assert.ok(Number(answers[0][0]) >= 400);
  assert.deepEqual(answers[1], answers[0]);
  assert.equal(sent.length, 0);
});

test("restricted key: every permitted account of a model, and no other", async () => {
  const [anthropic, first] = await connectAll();
  const [second, denied] = [await connect("openai"), await connect("openai")];
  emissaryAnswers(["gpt", "opus"]);
  const { orderedTargets } = await resolve({
    combo: emissaryCombo({ models: [OPUS, GPT] }),
    apiKeyAllowedConnections: [first, second, anthropic],
  });
  assert.deepEqual(modelsOf(orderedTargets), [GPT, GPT, OPUS]);
  const accounts = orderedTargets.map(({ connectionId }) => connectionId);
  assert.deepEqual(accounts.slice(0, 2).sort(), [first, second].sort());
  assert.equal(accounts[2], anthropic);
  assert.ok(!accounts.includes(denied));
});

test("a combo without steps stays empty", async () => {
  const [, openai] = await connectAll();
  emissaryAnswers(["opus"]);
  for (const apiKeyAllowedConnections of [null, [openai]]) {
    const combo = emissaryCombo({ models: [] });
    assert.deepEqual(await modelOrder({ combo, apiKeyAllowedConnections }), []);
  }
});

test("a mapping to a model no longer in the combo is ignored", async () => {
  await connectAll();
  const sent = emissaryAnswers(["gemini", "gpt", "opus"]);
  const order = await modelOrder({ combo: emissaryCombo({ models: [OPUS, GPT] }) });
  assert.deepEqual(order, [GPT, OPUS]);
  assert.deepEqual(enabledLabels(sent), { opus: true, gpt: true, gemini: false });
});

test("only stale mappings: the combo's other models serve, and Emissary isn't asked", async () => {
  await connectAll();
  const sent = emissaryAnswers(["opus"]);
  const other = "openai/gpt-4.1";
  const combo = emissaryCombo({ models: [other], mapping: { opus: [OPUS] } });
  const messages = [{ role: "user", content: PROMPT }];
  const tools = [{ type: "function", function: { name: "f", parameters: { type: "object" } } }];
  for (const body of [
    { messages, stream: false },
    { messages, stream: false, tools },
  ]) {
    const { response, served } = await chat({ combo, body });
    assert.equal(response.status, 200);
    assert.deepEqual(served, [other]);
  }
  assert.equal(sent.length, 0);
});

test("models that can't report usage never reach Emissary", async () => {
  await connectAll();
  await connect("kiro");
  const mapping = { opus: [OPUS], kiro: [KIRO] };
  const sent = emissaryAnswers(["kiro", "opus"]);
  const order = await modelOrder({ combo: emissaryCombo({ models: [KIRO, OPUS], mapping }) });
  assert.deepEqual(order, [OPUS]);
  assert.deepEqual(enabledLabels(sent), { opus: true, kiro: false });
});

test("none left → 400 emissary_usage_required, without calling Emissary or a provider", async () => {
  await connect("kiro");
  await connect("openai", usageOff);
  const sent = emissaryAnswers(["gpt"]);
  const { response, served } = await chat({
    body: { messages: [{ role: "user", content: PROMPT }], stream: true },
    combo: emissaryCombo({ models: [KIRO, GPT], mapping: { gpt: [GPT], kiro: [KIRO] } }),
  });
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.code, "emissary_usage_required");
  assert.deepEqual([sent.length, served.length], [0, 0]);
});

test("usage off but the client isn't streaming → routed normally", async () => {
  await connect("openai", usageOff);
  const sent = emissaryAnswers(["gpt"]);
  const combo = emissaryCombo({ models: [GPT], mapping: { gpt: [GPT] } });
  const { response, served } = await chat({ combo });
  assert.equal(response.status, 200);
  assert.deepEqual([sent.length, served], [1, [GPT]]);

  // No `stream` in the body: the client's Accept header decides.
  const body = { messages: [{ role: "user", content: PROMPT }] };
  const requestHeaders = new Headers({ accept: "text/event-stream" });
  const streaming = await chat({ combo, body, requestHeaders });
  assert.equal(streaming.response.status, 400);
  assert.equal(sent.length, 1);
});

test("the strategy gets the request's headers, session and invocation id", async () => {
  await connectAll();
  const sent = emissaryAnswers(["gpt", "opus"]);
  const requestHeaders = new Headers({ "x-session-id": "s-1", cookie: "secret" });
  const relayOptions = { apiKeyId: "key-1" };
  const { response } = await chat({ requestHeaders, relayOptions });
  assert.deepEqual(sent[0].headers, { "x-session-id": "s-1" });
  assert.match(sent[0].session_id ?? "", /^[0-9a-f]{64}$/);
  assert.equal(sent[0].request_id, response.headers.get("X-OmniRoute-Combo-Trace"));
});

test("a client that disconnected is not routed", async () => {
  await connectAll();
  const sent = emissaryAnswers(["gpt"]);
  const order = await modelOrder({ signal: AbortSignal.abort() });
  assert.equal(order[0], OPUS, "the default");
  assert.equal(sent.length, 0);
});

test("an invalid config keeps every combo target and serves without Emissary", async () => {
  await connectAll();
  await connect("kiro");
  const sent = emissaryAnswers(["gpt"]);
  const combo = emissaryCombo({ models: [OPUS, GPT, KIRO], emissary: { routerModel: "" } });
  assert.deepEqual((await modelOrder({ combo })).sort(), [OPUS, KIRO, GPT].sort());
  assert.equal(sent.length, 0);
});

test("outside a request scope: mapped targets only, default first, no usage check", async () => {
  await connect("openai", usageOff);
  const sent = emissaryAnswers(["opus", "gpt"]);
  const combo = emissaryCombo({ mapping: { gpt: [GPT], opus: [OPUS] } });
  const body = { messages: [{ role: "user", content: PROMPT }], stream: true };
  const result = await resolveComboTargetPipeline(pipelineDeps({ combo, body }));
  assert.ok("orderedTargets" in result);
  assert.deepEqual([...new Set(modelsOf(result.orderedTargets))], [GPT, OPUS]);
  assert.equal(sent.length, 0);
});

// ── The order ────────────────────────────────────────────────────────────────

test("Emissary's order survives a sticky session on the second model", async () => {
  const [, openai] = await connectAll();
  emissaryAnswers(["opus", "gpt", "gemini"]);
  const { sticky } = await resolve();
  assert.ok(sticky.messageHash);
  recordStickyBinding(sticky.messageHash, openai, COMBO);
  const again = await resolve();
  assert.equal(again.sticky.stuck, true, "the session did stick to the second model's account");
  assert.deepEqual([...new Set(modelsOf(again.orderedTargets))], [OPUS, GPT, GEMINI]);
});

test("Emissary's order survives eval-score routing", async () => {
  await connectAll();
  emissaryAnswers(["opus", "gpt", "gemini"]);
  for (const [modelStr, passed] of [
    [OPUS, 1],
    [GPT, 5],
    [GEMINI, 10],
  ] as const) {
    saveEvalRun({
      suiteId: "s1",
      suiteName: "Suite",
      target: { type: "model", id: modelStr, label: modelStr },
      summary: { total: 10, passed, failed: 10 - passed, passRate: passed * 10 },
      avgLatencyMs: 100,
      results: [],
    });
  }
  const config = { evalRouting: { enabled: true, qualityWeight: 1, latencyWeight: 0 } };
  assert.deepEqual(await modelOrder({ config }), [OPUS, GPT, GEMINI]);
});

test("Emissary's order survives a request that task-aware routing would move", async () => {
  await connectAll();
  const small = "openai/gpt-5-mini";
  const mapping = { small: [small], opus: [OPUS] };
  emissaryAnswers(["small", "opus"]);
  const body = {
    messages: [{ role: "user", content: `security audit: ${"debug this race ".repeat(4_000)}` }],
    reasoning_effort: "high",
  };
  const combo = emissaryCombo({ models: [OPUS, small], mapping });
  assert.deepEqual(await modelOrder({ combo, body }), [small, OPUS]);
});

test("Emissary's order survives prompt-cache affinity", async () => {
  const [anthropic, openai, openrouter] = await connectAll();
  emissaryAnswers(["opus", "gpt", "gemini"]);
  const { orderedTargets } = await resolve();
  // A cache key that sends the third model's account ahead of the second's.
  const body = Array.from({ length: 200 }, (_, index) => ({
    prompt_cache_key: `key-${index}`,
    messages: [{ role: "user", content: PROMPT }],
  })).find((candidate) => {
    const moved = applyPromptCacheAffinity(orderedTargets.slice(0, 3), candidate).targets;
    return moved.indexOf(orderedTargets[2]) < moved.indexOf(orderedTargets[1]);
  });
  assert.ok(body);
  const result = await resolve({ body });
  assert.deepEqual(modelsOf(result.orderedTargets.slice(0, 3)), [OPUS, GPT, GEMINI]);
  assert.deepEqual(
    result.orderedTargets.slice(0, 3).map(({ connectionId }) => connectionId),
    [anthropic, openai, openrouter],
    "each account is tried once before any is repeated"
  );
});

test("a pick with only reserve accounts still goes first", async () => {
  const [anthropic, openai, openrouter] = await connectAll();
  const sent = emissaryAnswers(["opus", "gpt", "gemini"]);
  const accountPreferences = { [anthropic]: "reserve", [openrouter]: "preferred" };
  const combo = emissaryCombo({ auto: { accountPreferences } });
  const { orderedTargets } = await resolve({ combo });
  assert.deepEqual(
    orderedTargets.map(({ connectionId }) => connectionId),
    [anthropic, openai, openrouter]
  );
  assert.deepEqual(enabledLabels(sent), { opus: true, gpt: true, gemini: true });
});

test("within a label accounts go preferred, normal, reserve; excluded ones never", async () => {
  const [reserve, normal, preferred, excluded] = await Promise.all(
    Array.from({ length: 4 }, () => connect("openai"))
  );
  const anthropic = await connect("anthropic");
  emissaryAnswers(["gpt", "opus"]);
  const accountPreferences = {
    [reserve]: "reserve",
    [preferred]: "preferred",
    [excluded]: "excluded",
  };
  const combo = emissaryCombo({ models: [OPUS, GPT], auto: { accountPreferences } });
  const accounts = async (sessionAccount: string | null) =>
    (
      await resolve({
        combo,
        relayOptions: { lookupSessionAffinityConnectionId: async () => sessionAccount },
      })
    ).orderedTargets.map(({ connectionId }) => connectionId);
  const expected = [preferred, normal, reserve, anthropic];
  assert.deepEqual(await accounts(null), expected);
  assert.deepEqual(await accounts(reserve), expected, "a session can't skip a tier");
});

test("within a label, the session's account still goes first", async () => {
  const [first, second] = [await connect("openai"), await connect("openai")];
  const anthropic = await connect("anthropic");
  emissaryAnswers(["gpt", "opus"]);
  const combo = emissaryCombo({ models: [OPUS, GPT] });
  const { sticky } = await resolve({ combo });
  assert.ok(sticky.messageHash);
  // Without the kept order the other label would be first, and its account the one looked up.
  recordStickyBinding(sticky.messageHash, anthropic, COMBO);
  for (const account of [first, second]) {
    const { orderedTargets } = await resolve({
      combo,
      relayOptions: {
        lookupSessionAffinityConnectionId: async (provider) =>
          provider === "openai" ? account : null,
      },
    });
    assert.equal(orderedTargets[0].connectionId, account);
    assert.deepEqual(modelsOf(orderedTargets.slice(0, 3)), [GPT, GPT, OPUS]);
  }
});

test("same model pinned to two accounts", async () => {
  const [first, second] = [await connect("openai"), await connect("openai", usageOff)];
  await connect("anthropic");
  emissaryAnswers(["gpt", "opus"]);
  const models = [
    OPUS,
    { kind: "model", id: "one", model: GPT, providerId: "openai", connectionId: first },
    { kind: "model", id: "two", model: GPT, providerId: "openai", connectionId: second },
  ];
  const accounts = async (stream: boolean) => {
    const { orderedTargets } = await resolve({
      combo: emissaryCombo({ models }),
      body: { messages: [{ role: "user", content: PROMPT }], stream },
    });
    const gpt = orderedTargets.filter(({ modelStr }) => modelStr === GPT);
    assert.deepEqual(orderedTargets.slice(0, gpt.length), gpt, "one label, ahead of the next");
    return gpt.map(({ connectionId }) => connectionId).sort();
  };
  assert.deepEqual(await accounts(false), [first, second].sort());
  assert.deepEqual(await accounts(true), [first], "the account with usage off is left out");
});

test("a quota-blocked account stays behind every label", async () => {
  const [first, second] = [await connect("openai"), await connect("openai")];
  await connect("anthropic");
  emissaryAnswers(["gpt", "opus"]);
  const models = [
    { kind: "model", id: "one", model: GPT, providerId: "openai", connectionId: first },
    { kind: "model", id: "two", model: GPT, providerId: "openai", connectionId: second },
    OPUS,
  ];
  const blocking: typeof buildAutoCandidates = async (...args) =>
    (await buildAutoCandidates(...args)).map((candidate) => ({
      ...candidate,
      quotaCutoffBlocked: candidate.connectionId === first,
    }));
  const { orderedTargets } = await resolve({
    combo: emissaryCombo({ models }),
    buildAutoCandidates: blocking,
  });
  assert.equal(orderedTargets[0].connectionId, second);
  assert.equal(orderedTargets[1].modelStr, OPUS);
  assert.ok(orderedTargets.findIndex(({ connectionId }) => connectionId === first) > 1);
});

test("a fallback keeps its order too: the default, then the other mapped models", async () => {
  const [, openai] = await connectAll();
  emissaryAnswers(503);
  const { sticky } = await resolve();
  assert.ok(sticky.messageHash);
  recordStickyBinding(sticky.messageHash, openai, COMBO);
  const order = await modelOrder();
  assert.equal(order[0], OPUS);
  assert.deepEqual([...order].sort(), [OPUS, GPT, GEMINI].sort());
});

// ── Requests too large for a model ───────────────────────────────────────────

const words = (tokens: number) => "word".repeat(tokens); // four characters count as one token

/** 140k tokens. The resolver's own filter reads only `messages`. */
const largeResponses = {
  body: { input: [{ role: "user", content: words(140_000) }], stream: false },
  sourceFormat: "openai-responses",
};
const miniCombo = (args: Parameters<typeof emissaryCombo>[0] = {}) =>
  emissaryCombo({ models: [MINI, OPUS], mapping: { opus: [OPUS], mini: [MINI] }, ...args });

/** Every entry of `last` comes after every other model's. */
function assertLast(targets: ResolvedComboTarget[], last: string, message?: string) {
  const order = modelsOf(targets);
  assert.ok(order.includes(last), message);
  assert.ok(
    order.slice(order.indexOf(last)).every((modelStr) => modelStr === last),
    `${message ?? ""} ${order.join(", ")}`
  );
}

test("a Responses request too large for the picked model goes to one that takes it", async () => {
  await connectAll();
  const sent = emissaryAnswers(["mini", "opus"]);
  const { response, served } = await chat({ combo: miniCombo(), ...largeResponses });
  assert.equal(response.status, 200);
  assert.deepEqual(served, [OPUS]);
  assert.deepEqual(enabledLabels(sent), { opus: true, mini: false });
  const { orderedTargets } = await resolve({ combo: miniCombo(), ...largeResponses });
  assertLast(orderedTargets, MINI);
});

test("max_tokens counts too", async () => {
  await connectAll();
  const sent = emissaryAnswers(["mini", "opus"]);
  const messages = [{ role: "user", content: words(120_000) }];
  const body = { messages, max_tokens: 16_000, stream: false };
  const { served } = await chat({ combo: miniCombo(), body });
  assert.deepEqual(served, [OPUS]);
  assert.deepEqual(enabledLabels(sent), { opus: true, mini: false });
  assertLast((await resolve({ combo: miniCombo(), body })).orderedTargets, MINI);

  // Without it the same request fits.
  const fits = await chat({ combo: miniCombo(), body: { messages, stream: false } });
  assert.deepEqual(fits.served, [MINI]);
});

test("a model that can't write that much isn't offered, unless the limit is only advice", async () => {
  await connectAll();
  const body = { messages: [{ role: "user", content: PROMPT }], max_tokens: 20_000 };
  for (const outputLimitAdvisory of [false, true]) {
    const sent = emissaryAnswers(["mini", "opus"]); // mini writes at most 16,384 tokens
    const order = await modelOrder({ combo: miniCombo(), body, config: { outputLimitAdvisory } });
    assert.deepEqual(enabledLabels(sent), { opus: true, mini: outputLimitAdvisory });
    assert.equal(order[0], outputLimitAdvisory ? MINI : OPUS);
  }
});

test("a context window the operator set is trusted over the estimate", async (t) => {
  await connectAll();
  setModelContextOverride("openai", "gpt-4o-mini", 128_000, "manual");
  t.after(() => removeModelContextOverride("openai", "gpt-4o-mini"));
  const sent = emissaryAnswers(["mini", "opus"]);
  const { served } = await chat({ combo: miniCombo(), ...largeResponses });
  assert.deepEqual(enabledLabels(sent), { opus: true, mini: true });
  assert.deepEqual(served, [MINI]);
});

test("Emissary is down and the default is too small: one that takes the request first", async () => {
  const [anthropic, openai] = await connectAll();
  const sent = emissaryAnswers(503);
  const mapping = { mini: [MINI], opus: [OPUS] };
  // Account preferences sort after the context check.
  const auto = { accountPreferences: { [openai]: "preferred", [anthropic]: "reserve" } };
  const combo = miniCombo({ mapping, auto });
  const { orderedTargets } = await resolve({ combo, ...largeResponses });
  assert.deepEqual(modelsOf(orderedTargets), [OPUS, MINI]);

  const { served } = await chat({ combo: miniCombo({ mapping }), ...largeResponses });
  assert.deepEqual([sent.length, served], [2, [OPUS]]);
});

test("a penalised account that takes the request goes before a model that can't", async () => {
  const [anthropic] = await connectAll();
  emissaryAnswers(["mini", "opus"]);
  const penalising: typeof buildAutoCandidates = async (...args) =>
    (await buildAutoCandidates(...args)).map((candidate) => ({
      ...candidate,
      statusPenalty: candidate.connectionId === anthropic,
    }));
  const { orderedTargets } = await resolve({
    combo: miniCombo({ auto: { accountPreferences: { unrelated: "reserve" } } }),
    buildAutoCandidates: penalising,
    ...largeResponses,
  });
  assert.deepEqual(modelsOf(orderedTargets), [OPUS, MINI]);
});

test("no model takes the request: all are offered, in Emissary's order", async () => {
  await connectAll();
  const sent = emissaryAnswers(["mini", "4o"]);
  const other = "openai/gpt-4o"; // 128k context
  const combo = emissaryCombo({ models: [other, MINI], mapping: { "4o": [other], mini: [MINI] } });
  assert.deepEqual(await modelOrder({ combo, ...largeResponses }), [MINI, other]);
  assert.deepEqual(enabledLabels(sent), { "4o": true, mini: true });
});

test("a label is offered when one of its models takes the request, and that one serves", async () => {
  await connectAll();
  const sent = emissaryAnswers(["mixed", "opus"]);
  const combo = emissaryCombo({
    models: [MINI, OPUS, LONG],
    mapping: { opus: [OPUS], mixed: [MINI, LONG] },
  });
  const { orderedTargets } = await resolve({ combo, ...largeResponses });
  assert.deepEqual(enabledLabels(sent), { opus: true, mixed: true });
  assert.deepEqual([...new Set(modelsOf(orderedTargets))], [LONG, OPUS, MINI]);
  assertLast(orderedTargets, MINI);
});

// ── A bug before the strategy ────────────────────────────────────────────────

test("a bug in the usage check doesn't fail the request", async (t) => {
  await connectAll();
  const lines: string[] = [];
  for (const level of ["debug", "log", "warn", "error"] as const) {
    t.mock.method(console, level, (...args: unknown[]) => lines.push(args.map(String).join(" ")));
  }
  const bug = () => {
    throw new Error(PROMPT);
  };
  const hosts: EmissaryHost[] = [
    { ...emissaryHost, reportsUsage: bug },
    { ...emissaryHost, isSubscriptionAuth: bug },
  ];
  for (const host of hosts) {
    emissaryAnswers(["gpt", "opus"]);
    const combo = emissaryCombo({
      models: [GEMINI, OPUS, GPT],
      mapping: { opus: [OPUS], gpt: [GPT] },
    });
    const { orderedTargets } = await resolve({ combo }, host);
    assert.deepEqual([...new Set(modelsOf(orderedTargets))], [GPT, OPUS]);
  }
  const failures = lines.filter((line) => line.includes("internal_error"));
  assert.equal(failures.length, 1, "once a minute per combo");
  assert.ok(failures[0].includes(COMBO));
  assert.ok(!lines.join("\n").includes(PROMPT));
});

// ── The trace ────────────────────────────────────────────────────────────────

const routerDecisionOf = (response: Response) =>
  getComboTrace(response.headers.get("X-OmniRoute-Combo-Trace") ?? "")?.routerDecision;

test("the trace holds the decision", async () => {
  await connectAll();
  emissaryAnswers(["gpt", "unmapped-label", "opus"]);
  const { response } = await chat();
  const routed = routerDecisionOf(response);
  assert.deepEqual(routed, {
    router: "emissary",
    decisionId: "rd_1",
    routerModel: "router-1",
    candidates: [
      { label: "gpt", confidence: 0.9, effort: "low" },
      { label: "opus", confidence: 0.9, effort: "low" },
    ],
    fallback: null,
  });

  emissaryAnswers(503);
  const failed = await chat();
  assert.equal(failed.response.status, 200);
  assert.deepEqual(routerDecisionOf(failed.response), {
    router: "emissary",
    decisionId: null,
    routerModel: "router-1",
    candidates: [],
    fallback: "http_5xx",
  });

  const unconfigured = await chat({ combo: emissaryCombo({ emissary: { models: [] } }) });
  assert.equal(routerDecisionOf(unconfigured.response)?.fallback, "not_configured");
  assert.equal(routerDecisionOf(unconfigured.response)?.routerModel, null);

  for (const { response: traced } of [{ response }, failed]) {
    const trace = getComboTrace(traced.headers.get("X-OmniRoute-Combo-Trace") ?? "");
    assert.doesNotMatch(JSON.stringify(trace), /private prompt|sk-em-secret|unmapped-label/);
  }
});

// ── Every other strategy ─────────────────────────────────────────────────────

/** Clear winners on every factor, so no random tie-break changes the order. */
const fixedCandidates: typeof buildAutoCandidates = async (targets) =>
  targets.map((target): AutoProviderCandidate => {
    const place = [KIRO, GPT, OPUS].indexOf(target.modelStr);
    return {
      stepId: target.stepId,
      executionKey: target.executionKey,
      modelStr: target.modelStr,
      provider: target.provider,
      model: target.modelStr.slice(target.modelStr.indexOf("/") + 1),
      quotaRemaining: 100 - place * 45,
      quotaTotal: 100,
      circuitBreakerState: "CLOSED",
      costPer1MTokens: 0.01 + place * 20,
      p95LatencyMs: 10 + place * 5_000,
      latencyStdDev: 1 + place * 900,
      errorRate: place * 0.4,
    };
  });

test("rules, nadir, decision and jev combos give the same order as before", async (t) => {
  t.mock.method(Math, "random", () => 0);
  let hostCalls = 0;
  const spyHost = new Proxy(emissaryHost, {
    get(host, name, receiver) {
      hostCalls += 1;
      return Reflect.get(host, name, receiver);
    },
  });
  const combo = (routerStrategy: string): ComboLike => {
    const base = emissaryCombo({ models: [OPUS, GPT, KIRO] });
    return { ...base, config: { auto: { ...(base.config?.auto as object), routerStrategy } } };
  };
  // Nadir calls its public API even without a key, so its answer is a fake here.
  registerStrategy(
    "nadir",
    new NadirStrategyImpl({
      fallback: getStrategy("rules"),
      transport: async () => Response.json({ selected_model: "claude-opus-5-5" }),
    })
  );
  // The orders these combos gave before the emissary strategy was wired in.
  const before: Record<string, string[]> = {
    rules: [KIRO, GPT, OPUS],
    nadir: [OPUS, KIRO, GPT],
    decision: [KIRO, GPT, OPUS],
  };
  for (const [routerStrategy, order] of Object.entries(before)) {
    const over = { combo: combo(routerStrategy), buildAutoCandidates: fixedCandidates };
    const { orderedTargets } = await resolve(over, spyHost);
    assert.deepEqual(modelsOf(orderedTargets), order, routerStrategy);
    const deps = { settings: null, ...pipelineDeps(over), orderedTargets };
    const resolved = await resolveAutoStrategyOrder(deps);
    assert.ok("orderedTargets" in resolved);
    assert.equal(resolved.ownedRank, undefined, routerStrategy);
  }
  const jev = await resolve({ combo: combo("emissary"), strategy: "jev" }, spyHost);
  assert.deepEqual(modelsOf(jev.orderedTargets), [OPUS, GPT, KIRO]);
  assert.equal(hostCalls, 0, "nothing asked whether a model reports usage");
});
