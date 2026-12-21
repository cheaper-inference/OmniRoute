import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";
import type {
  AutoProviderCandidate,
  ComboRelayOptions,
  ResolvedComboTarget,
} from "../../open-sse/services/combo/types.ts";

const previousDataDir = process.env.DATA_DIR;
const { cleanup } = createTempDataDir("combo-occupancy-");
const { DEFAULT_WEIGHTS } = await import("../../open-sse/services/autoCombo/scoring.ts");
const { buildAutoCandidates, handleComboChat } = await import("../../open-sse/services/combo.ts");
const { applyPromptCacheAffinity, resolvePromptCacheAffinityKey } =
  await import("../../open-sse/services/combo/promptCacheAffinity.ts");
const { evaluateAutoCandidates, resolveAutoStrategyOrder } =
  await import("../../open-sse/services/combo/resolveAutoStrategy.ts");
const { reserveOAuthSession } = await import("../../open-sse/services/oauthSessionOccupancy.ts");
const { clearSessions, extractExternalSessionId, generateSessionId, touchSession } =
  await import("../../open-sse/services/sessionManager.ts");
const { DEFAULT_RESILIENCE_SETTINGS } = await import("../../src/lib/resilience/settings.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { extractSessionAffinityKey } = await import("../../src/sse/services/sessionAffinityPin.ts");

const provider = "mock-occupancy";
const model = "sample";
const target: ResolvedComboTarget = {
  kind: "model",
  provider,
  providerId: provider,
  stepId: "step",
  executionKey: "step",
  modelStr: provider + "/" + model,
  connectionId: null,
  label: null,
  weight: 1,
};

function routingKeys(name: string) {
  const headers = new Headers({ "x-session-id": name });
  const sessionId = extractExternalSessionId(headers);
  const occupancySessionKey = extractSessionAffinityKey({}, headers);
  assert.ok(sessionId && occupancySessionKey);
  assert.notEqual(sessionId, occupancySessionKey);
  return { sessionId, occupancySessionKey };
}
const owner = routingKeys("owner");
const other = routingKeys("other");

async function closePair() {
  const accounts = [];
  for (const name of ["first", "second"]) {
    const connection = await createProviderConnection({
      provider,
      authType: "oauth",
      name,
      isActive: true,
    });
    accounts.push({ ...target, authType: "oauth", connectionId: String(connection.id) });
  }
  // Account IDs vary per database. Pick a prompt where foreign traffic breaks a close tie.
  for (let i = 0; i < 256; i++) {
    const body = {
      messages: [
        { role: "system", content: "fixture-" + i },
        { role: "user", content: "hi" },
      ],
    };
    const [warm, idle] = applyPromptCacheAffinity(accounts, body).targets;
    assert.ok(warm.connectionId && idle.connectionId);
    const release = reserveOAuthSession(warm.connectionId, owner.occupancySessionKey);
    try {
      const foreign = applyPromptCacheAffinity(
        accounts,
        body,
        true,
        "global",
        other.occupancySessionKey
      );
      if (foreign.targets[0] === idle)
        return { body, warm: warm.connectionId, idle: idle.connectionId };
    } finally {
      release();
    }
  }
  assert.fail("expected two accounts with a close cache score");
}

let pair: Awaited<ReturnType<typeof closePair>>;
test.before(async () => {
  pair = await closePair();
});
test.after(async () => {
  clearSessions();
  await cleanup();
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
});

for (const strategy of ["round-robin", "cache-optimized", "priority"]) {
  test(
    strategy + " keeps overlapping turns local and spreads a different conversation",
    async () => {
      const combo = {
        name: "occupancy-" + strategy,
        strategy,
        config: { maxRetries: 0, disableSessionStickiness: true },
        models: [{ kind: "model", model, provider, id: target.stepId }],
      };
      async function route(relayOptions: ComboRelayOptions, enabled = true) {
        let selected: string | null = null;
        const response = await handleComboChat({
          body: {
            ...pair.body,
            model: combo.name,
            prompt_cache_key: resolvePromptCacheAffinityKey(pair.body)?.key,
          },
          combo,
          relayOptions,
          settings: { promptCacheAffinityEnabled: enabled },
          isModelAvailable: async () => true,
          log: { info() {}, warn() {}, debug() {} },
          handleSingleModel: async (_body, _model, served) => {
            selected = served && "connectionId" in served ? served.connectionId : null;
            return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
          },
        });
        assert.equal(response.status, 200);
        return selected;
      }
      assert.equal(await route(owner), pair.warm);
      const release = reserveOAuthSession(pair.warm, owner.occupancySessionKey);
      try {
        const selected = await Promise.all([
          route(owner),
          route(other),
          route({ sessionId: owner.occupancySessionKey }),
        ]);
        assert.deepEqual(selected, [pair.warm, pair.idle, pair.warm]);
        if (strategy === "round-robin") assert.equal(await route(owner, false), null);
      } finally {
        release();
      }
      assert.equal(await route(other), pair.warm);
    }
  );
}

test("auto scores occupancy and cache locality separately from conversation history", async () => {
  touchSession(owner.sessionId, pair.idle);
  const release = reserveOAuthSession(pair.warm, owner.occupancySessionKey);
  try {
    const evaluate = (keys: typeof owner) =>
      evaluateAutoCandidates({
        ...keys,
        targets: [target],
        comboName: "occupancy-auto",
        body: pair.body,
        taskType: "chat",
        weights: DEFAULT_WEIGHTS,
        buildAutoCandidates,
        apiKeyAllowedConnections: [pair.warm, pair.idle],
      });
    const same = await evaluate(owner);
    const foreign = await evaluate(other);
    const warm = same.candidates.find((item) => item.connectionId === pair.warm);
    const idle = same.candidates.find((item) => item.connectionId === pair.idle);
    const occupied = foreign.candidates.find((item) => item.connectionId === pair.warm);
    assert.equal(warm?.sessionAvailability, 1);
    assert.equal(warm?.cacheAffinity, 1);
    assert.equal(idle?.contextAffinity, 1);
    assert.equal(occupied?.sessionAvailability, 0.5);
    assert.equal(occupied?.cacheAffinity, 0);
  } finally {
    release();
  }
});

async function scorePair(
  relayOptions: ComboRelayOptions,
  promptCacheAffinityEnabled?: boolean,
  body: Record<string, unknown> = pair.body
) {
  const candidates: AutoProviderCandidate[] = [];
  const result = await resolveAutoStrategyOrder({
    orderedTargets: [target],
    body,
    combo: { name: "occupancy-auto", strategy: "auto", models: [target] },
    settings: { promptCacheAffinityEnabled },
    config: {},
    relayOptions,
    resilienceSettings: DEFAULT_RESILIENCE_SETTINGS,
    log: { info() {}, warn() {}, debug() {} },
    buildAutoCandidates: async (...args) => {
      const built = await buildAutoCandidates(...args);
      candidates.push(...built);
      return built;
    },
  });
  assert.ok(!("earlyResponse" in result));
  const warm = candidates.find((item) => item.connectionId === pair.warm);
  const idle = candidates.find((item) => item.connectionId === pair.idle);
  assert.ok(warm && idle);
  return {
    availability: warm.sessionAvailability,
    warmAffinity: warm.cacheAffinity,
    idleAffinity: idle.cacheAffinity,
  };
}

const sameSession = { availability: 1, warmAffinity: 1, idleAffinity: 0 };
const foreignSession = { availability: 0.5, warmAffinity: 0, idleAffinity: 1 };

test("matching first inputs do not exempt a different conversation from account load", async () => {
  const first = { ...pair.body, model: "first-combo" };
  const second = { ...pair.body, model: "second-combo" };
  const sessionId = generateSessionId(second);
  const occupancySessionKey = extractSessionAffinityKey(second);
  assert.ok(sessionId && occupancySessionKey);
  assert.notEqual(generateSessionId(first), sessionId);
  assert.match(occupancySessionKey, /^input:sha256:/);
  assert.equal(extractSessionAffinityKey(first), occupancySessionKey);

  const release = reserveOAuthSession(pair.warm, occupancySessionKey);
  try {
    assert.deepEqual(
      await scorePair({ sessionId, occupancySessionKey }, true, second),
      foreignSession
    );
  } finally {
    release();
  }
});

test("auto uses the conversation ID for both scores when prompt-cache affinity is off", async () => {
  const release = reserveOAuthSession(pair.warm, owner.occupancySessionKey);
  try {
    assert.deepEqual(await scorePair(owner), sameSession);
    assert.deepEqual(await scorePair(owner, true), sameSession);
    assert.deepEqual(await scorePair(owner, false), foreignSession);
  } finally {
    release();
  }
  const legacy = reserveOAuthSession(pair.warm, owner.sessionId);
  try {
    assert.deepEqual(await scorePair(owner, false), sameSession);
  } finally {
    legacy();
  }
});
