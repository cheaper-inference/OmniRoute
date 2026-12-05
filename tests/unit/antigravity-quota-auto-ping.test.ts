import assert from "node:assert/strict";
import test from "node:test";

import type { BaseExecutor } from "../../open-sse/executors/base.ts";
import type { AntigravityExecuteInput } from "../../open-sse/executors/antigravity.ts";
import type {
  QuotaAutoPingConnection,
  QuotaAutoPingDeps,
} from "../../src/lib/services/quotaAutoPing.ts";

const { createQuotaAutoPingState, runQuotaAutoPingTick, resolveQuotaAutoPingModel } =
  await import("../../src/lib/services/quotaAutoPing.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => resetDbInstance());

const RESET_AT = "2026-11-20T12:00:00.000Z";
const RESET_MS = Date.parse(RESET_AT);
const NEXT_RESET = "2026-11-20T17:00:00.000Z";

function setup(quotas: (now: number) => Record<string, unknown>) {
  let now = RESET_MS - 60_000;
  const pings: AntigravityExecuteInput[] = [];
  const quotaReads: (string | undefined)[] = [];
  const updates: { id: string; data: Record<string, unknown> }[] = [];
  const accounts = [
    { id: "enabled", authType: "oauth", isActive: true },
    { id: "disabled", authType: "oauth", isActive: false },
    { id: "absent", authType: "oauth", isActive: true },
    { id: "opted-out", authType: "oauth", isActive: true },
    { id: "api-key", authType: "apikey", isActive: true },
  ].map<QuotaAutoPingConnection>((account) => ({
    ...account,
    provider: "antigravity",
    accessToken: `token-${account.id}`,
  }));
  const deps = {
    getSettings: async () => ({
      antigravityAutoPing: {
        connections: { enabled: true, disabled: true, "opted-out": false, "api-key": true },
      },
    }),
    getProviderConnections: async ({ provider, isActive }) => {
      assert.equal(provider, "antigravity");
      assert.equal(isActive, true);
      return accounts;
    },
    updateProviderConnection: async (id, data) => {
      updates.push({ id, data });
      Object.assign(
        accounts.find((account) => account.id === id),
        data
      );
    },
    refreshAndUpdateCredentials: async (connection) => {
      assert.equal(connection.id, "enabled");
      return { connection };
    },
    getCodexUsage: async () => assert.fail("Antigravity must use its own quota reader"),
    getAntigravityUsage: async (connection: QuotaAutoPingConnection) => {
      quotaReads.push(connection.accessToken);
      return { quotas: quotas(now) };
    },
    throttleQuotaFetch: async () => {},
    resolveProxyForConnection: async () => null,
    runWithProxyContext: async (_proxy, callback) => callback(),
    getExecutor: async (provider) => {
      assert.equal(provider, "antigravity");
      const executor: Pick<BaseExecutor, "execute"> = {
        execute: async (input) => {
          pings.push(input);
          return {
            response: new Response(
              'data: {"response":{"candidates":[{"finishReason":"MAX_TOKENS"}]}}\n\n'
            ),
            url: "",
            headers: {},
            transformedBody: input.body,
          };
        },
      };
      return executor as BaseExecutor;
    },
    canExecuteProvider: () => true,
    isConnectionUnavailableToAuxiliaryActivity: async () => false,
    resolvePingModel: resolveQuotaAutoPingModel,
  } satisfies QuotaAutoPingDeps;
  const state = createQuotaAutoPingState();
  const tick = async (at: number) => {
    now = at;
    await runQuotaAutoPingTick(deps, state, () => now);
  };
  return { tick, pings, updates, quotaReads };
}

for (const modelOnly of [false, true]) {
  test(`pings an opted-in Antigravity OAuth account once after its ${modelOnly ? "per-model" : "aggregate"} reset`, async () => {
    const { tick, pings, updates, quotaReads } = setup((now) => ({
      [modelOnly ? "gemini-4-hydrogen-medium" : "gemini_session"]: {
        resetAt: now < RESET_MS || !modelOnly ? RESET_AT : NEXT_RESET,
        remainingPercentage: 100,
      },
      "gemini-4-hydrogen-high": { resetAt: NEXT_RESET, remainingPercentage: 0 },
      claude_gpt_weekly: { remainingPercentage: 0 },
      gemini_4_argon_weekly: { remainingPercentage: 0 },
    }));

    await tick(RESET_MS - 60_000);
    assert.equal(pings.length, 0, "before the scheduled reset");
    await tick(RESET_MS + 60_000);
    await tick(RESET_MS + 2 * 60_000);
    await tick(RESET_MS + 20 * 60_000);

    assert.equal(pings.length, 1, "one generation request per reset");
    assert.deepEqual(new Set(quotaReads), new Set(["token-enabled"]));
    assert.equal(pings[0].credentials.connectionId, "enabled");
    assert.equal(pings[0].model, "gemini-4-hydrogen-low");
    assert.equal(pings[0].quotaAutoPing, true);
    assert.deepEqual(pings[0].body, {
      model: "gemini-4-hydrogen-low",
      request: {
        contents: [{ role: "user", parts: [{ text: "hi" }] }],
        generationConfig: { maxOutputTokens: 1 },
      },
    });
    assert.deepEqual(updates, [
      {
        id: "enabled",
        data: { lastPingedResetKey: RESET_AT, lastPingAt: "2026-11-20T12:01:00.000Z" },
      },
    ]);
  });
}

test("does not ping when the Gemini weekly quota is exhausted", async () => {
  const { tick, pings, updates } = setup(() => ({
    gemini_session: { resetAt: RESET_AT, remainingPercentage: 100 },
    gemini_weekly: { remainingPercentage: 0 },
  }));
  await tick(RESET_MS - 60_000);
  await tick(RESET_MS + 60_000);
  assert.equal(pings.length, 0);
  assert.equal(updates.length, 0);
});

test("the settings schema validates the Antigravity opt-in map, which defaults to empty", async () => {
  const { updateSettingsSchema } = await import("../../src/shared/validation/settingsSchemas.ts");
  const { getSettings } = await import("../../src/lib/db/settings.ts");
  assert.deepEqual((await getSettings()).antigravityAutoPing, { connections: {} });
  const settings = { antigravityAutoPing: { connections: { enabled: true, disabled: false } } };
  assert.deepEqual(updateSettingsSchema.parse(settings), settings);
  assert.equal(
    updateSettingsSchema.safeParse({ antigravityAutoPing: { connections: { enabled: "true" } } })
      .success,
    false
  );
});

test("the Antigravity executor sends one quota-only request even when credits are forced on", async (t) => {
  const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
  const {
    seedAntigravityIdeVersionCache,
    seedAntigravityCliVersionCache,
    clearAntigravityVersionCaches,
  } = await import("../../open-sse/services/antigravityVersion.ts");
  const { ANTIGRAVITY_AUTO_PING_MODEL } =
    await import("../../src/shared/constants/quotaAutoPing.ts");
  const { PROXY_FETCH_NO_REPLAY } =
    await import("../../open-sse/utils/proxyFetchTransportSupport.ts");
  const creditsSetting = process.env.ANTIGRAVITY_CREDITS;
  process.env.ANTIGRAVITY_CREDITS = "always";
  seedAntigravityIdeVersionCache("2.1.1");
  seedAntigravityCliVersionCache("1.5.25");
  t.after(() => {
    clearAntigravityVersionCaches();
    if (creditsSetting === undefined) delete process.env.ANTIGRAVITY_CREDITS;
    else process.env.ANTIGRAVITY_CREDITS = creditsSetting;
  });

  const send = t.mock.method(globalThis, "fetch", async (_url, init?: RequestInit) => {
    assert.equal(init?.[PROXY_FETCH_NO_REPLAY], true);
    const body = JSON.parse(String(init?.body));
    assert.equal(body.enabledCreditTypes, undefined);
    assert.equal(body.request.generationConfig.maxOutputTokens, 1);
    return new Response(null, { status: 429 });
  });
  const executor = new AntigravityExecutor();
  const result = await executor.execute({
    model: ANTIGRAVITY_AUTO_PING_MODEL,
    stream: true,
    quotaAutoPing: true,
    body: {
      request: {
        contents: [{ role: "user", parts: [{ text: "hi" }] }],
        generationConfig: { maxOutputTokens: 1 },
      },
    },
    credentials: { accessToken: "token", projectId: "project-1" },
  });
  assert.equal(result.response.status, 429);
  assert.equal(send.mock.callCount(), 1);
});
