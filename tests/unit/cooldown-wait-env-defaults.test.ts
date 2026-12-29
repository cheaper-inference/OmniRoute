/**
 * WAIT_FOR_COOLDOWN_* / COMBO_COOLDOWN_WAIT_* env defaults: a saved setting wins over the env
 * value, which wins over the built-in default, inside the limits a saved value has. With a
 * 12 s cap a longer cooldown answers at once with a retry time instead of being waited out.
 */
import test from "node:test";
import assert from "node:assert/strict";

const ENV_NAMES = [
  "WAIT_FOR_COOLDOWN_ENABLED",
  "WAIT_FOR_COOLDOWN_MAX_WAIT_MS",
  "WAIT_FOR_COOLDOWN_MAX_ATTEMPTS",
  "WAIT_FOR_COOLDOWN_BUDGET_MS",
  "COMBO_COOLDOWN_WAIT_ENABLED",
  "COMBO_COOLDOWN_WAIT_MAX_WAIT_MS",
  "COMBO_COOLDOWN_WAIT_MAX_ATTEMPTS",
  "COMBO_COOLDOWN_WAIT_BUDGET_MS",
] as const;

type EnvValues = Partial<Record<(typeof ENV_NAMES)[number], string>>;

function setEnv(values: EnvValues): void {
  for (const name of ENV_NAMES) {
    const value = values[name];
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
}

// The settings module reads the env once, when it is first imported below.
const SHORT_CAP: EnvValues = {
  WAIT_FOR_COOLDOWN_MAX_WAIT_MS: "12000",
  WAIT_FOR_COOLDOWN_MAX_ATTEMPTS: "2",
  WAIT_FOR_COOLDOWN_BUDGET_MS: "12000",
  COMBO_COOLDOWN_WAIT_MAX_WAIT_MS: "12000",
  COMBO_COOLDOWN_WAIT_MAX_ATTEMPTS: "2",
  COMBO_COOLDOWN_WAIT_BUDGET_MS: "12000",
};
setEnv(SHORT_CAP);

const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
const harness = await createChatPipelineHarness("cooldown-wait-env-defaults");
const { BaseExecutor, buildRequest, handleChat, resetStorage, seedConnection, settingsDb } =
  harness;
const { mergeResilienceSettings, resolveResilienceSettings } =
  await import("../../src/lib/resilience/settings.ts");
const { applyComboCooldownWaitEnv, applyWaitForCooldownEnv } =
  await import("../../src/lib/resilience/settings/cooldownWaitEnv.ts");
const { PATCH } = await import("../../src/app/api/resilience/route.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { clearAllModelLockouts, recordModelLockoutFailure } =
  await import("../../open-sse/services/accountFallback.ts");

const originalFetch = globalThis.fetch;
const originalDelayMs = BaseExecutor.RETRY_CONFIG.delayMs;

test.beforeEach(async () => {
  setEnv(SHORT_CAP);
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  clearAllModelLockouts();
  await resetStorage();
});

test.after(async () => {
  setEnv({});
  globalThis.fetch = originalFetch;
  BaseExecutor.RETRY_CONFIG.delayMs = originalDelayMs;
  clearAllModelLockouts();
  await harness.cleanup();
});

const DIRECT = {
  enabled: true,
  maxRetries: 5,
  maxRetryWaitSec: 90,
  maxRetryWaitMs: 90_000,
  budgetMs: 300_000,
};
const COMBO = { enabled: true, maxWaitMs: 90_000, maxAttempts: 5, budgetMs: 300_000 };

const DIRECT_CASES: Array<[string, EnvValues, Partial<typeof DIRECT>]> = [
  ["nothing set", {}, {}],
  [
    "empty and non-numeric values",
    { WAIT_FOR_COOLDOWN_MAX_WAIT_MS: "", WAIT_FOR_COOLDOWN_BUDGET_MS: "soon" },
    {},
  ],
  ["turned off", { WAIT_FOR_COOLDOWN_ENABLED: "false" }, { enabled: false }],
  ["unknown word for enabled", { WAIT_FOR_COOLDOWN_ENABLED: "maybe" }, {}],
  [
    "short wait",
    { WAIT_FOR_COOLDOWN_MAX_WAIT_MS: "12000" },
    { maxRetryWaitSec: 12, maxRetryWaitMs: 12_000 },
  ],
  [
    "part of a second rounds up",
    { WAIT_FOR_COOLDOWN_MAX_WAIT_MS: "500" },
    { maxRetryWaitSec: 1, maxRetryWaitMs: 1_000 },
  ],
  [
    "wait above the limit",
    { WAIT_FOR_COOLDOWN_MAX_WAIT_MS: "999999" },
    { maxRetryWaitSec: 300, maxRetryWaitMs: 300_000 },
  ],
  ["attempts above the limit", { WAIT_FOR_COOLDOWN_MAX_ATTEMPTS: "50" }, { maxRetries: 10 }],
  ["attempts below the limit", { WAIT_FOR_COOLDOWN_MAX_ATTEMPTS: "-1" }, { maxRetries: 0 }],
  ["budget above the limit", { WAIT_FOR_COOLDOWN_BUDGET_MS: "9999999" }, { budgetMs: 600_000 }],
  ["budget below one wait", { WAIT_FOR_COOLDOWN_BUDGET_MS: "1000" }, { budgetMs: 90_000 }],
];

for (const [label, env, expected] of DIRECT_CASES) {
  test(`Wait for Cooldown env default: ${label}`, () => {
    setEnv(env);
    assert.deepEqual(applyWaitForCooldownEnv(DIRECT), { ...DIRECT, ...expected });
  });
}

const COMBO_CASES: Array<[string, EnvValues, Partial<typeof COMBO>]> = [
  ["nothing set", {}, {}],
  ["non-numeric value", { COMBO_COOLDOWN_WAIT_MAX_WAIT_MS: "12s" }, {}],
  ["turned off", { COMBO_COOLDOWN_WAIT_ENABLED: "0" }, { enabled: false }],
  ["short wait", { COMBO_COOLDOWN_WAIT_MAX_WAIT_MS: "12000" }, { maxWaitMs: 12_000 }],
  ["wait above the limit", { COMBO_COOLDOWN_WAIT_MAX_WAIT_MS: "999999" }, { maxWaitMs: 300_000 }],
  ["attempts above the limit", { COMBO_COOLDOWN_WAIT_MAX_ATTEMPTS: "50" }, { maxAttempts: 10 }],
  ["budget above the limit", { COMBO_COOLDOWN_WAIT_BUDGET_MS: "9999999" }, {}],
  ["budget below one wait", { COMBO_COOLDOWN_WAIT_BUDGET_MS: "1000" }, { budgetMs: 90_000 }],
];

for (const [label, env, expected] of COMBO_CASES) {
  test(`combo cooldown wait env default: ${label}`, () => {
    setEnv(env);
    assert.deepEqual(applyComboCooldownWaitEnv(COMBO), { ...COMBO, ...expected });
  });
}

test("env values win over the defaults of an install that never saved these settings", async () => {
  const resolved = resolveResilienceSettings(await settingsDb.getSettings());
  assert.deepEqual(resolved.waitForCooldown, {
    enabled: true,
    maxRetries: 2,
    maxRetryWaitSec: 12,
    maxRetryWaitMs: 12_000,
    budgetMs: 12_000,
  });
  assert.deepEqual(resolved.comboCooldownWait, {
    enabled: true,
    maxWaitMs: 12_000,
    maxAttempts: 2,
    budgetMs: 12_000,
  });
});

test("without env values an install keeps 3 attempts of up to 30 s", async () => {
  setEnv({});
  const settings = await settingsDb.getSettings();
  assert.equal(settings.requestRetry, 3);
  assert.equal(settings.maxRetryIntervalSec, 30);
});

test("saved settings win over env values, field by field", async () => {
  await settingsDb.updateSettings({
    resilienceSettings: {
      waitForCooldown: { maxRetryWaitSec: 45, budgetMs: 200_000 },
      comboCooldownWait: { maxWaitMs: 60_000, budgetMs: 100_000 },
    },
  });
  const { waitForCooldown, comboCooldownWait } = resolveResilienceSettings(
    await settingsDb.getSettings()
  );
  assert.equal(waitForCooldown.maxRetryWaitMs, 45_000);
  assert.equal(waitForCooldown.budgetMs, 200_000);
  assert.equal(waitForCooldown.maxRetries, 2, "not saved, so the env value stays");
  assert.equal(comboCooldownWait.maxWaitMs, 60_000);
  assert.equal(comboCooldownWait.budgetMs, 100_000);
  assert.equal(comboCooldownWait.maxAttempts, 2, "not saved, so the env value stays");
});

test("a saved wait raises an env budget that is smaller than one wait", () => {
  const merged = mergeResilienceSettings(resolveResilienceSettings(null), {
    waitForCooldown: { maxRetryWaitSec: 40 },
    comboCooldownWait: { maxWaitMs: 40_000 },
  });
  assert.equal(merged.waitForCooldown.budgetMs, 40_000);
  assert.equal(merged.comboCooldownWait.budgetMs, 40_000);
});

/** The waits of an install that starts with only these env values. */
async function resolveAtBoot(env: EnvValues, resilienceSettings: Record<string, unknown> = {}) {
  setEnv(env);
  const settings = await settingsDb.getSettings();
  const freshModule: typeof import("../../src/lib/resilience/settings.ts") = await import(
    `../../src/lib/resilience/settings.ts?env=${encodeURIComponent(JSON.stringify(env))}`
  );
  return freshModule.resolveResilienceSettings({ ...settings, resilienceSettings });
}

test("a budget set on its own is held to the 30 s wait of a new install, not to 90 s", async () => {
  const { waitForCooldown } = await resolveAtBoot({ WAIT_FOR_COOLDOWN_BUDGET_MS: "30000" });
  assert.equal(waitForCooldown.maxRetryWaitMs, 30_000);
  assert.equal(waitForCooldown.budgetMs, 30_000);

  const tooSmall = await resolveAtBoot({ WAIT_FOR_COOLDOWN_BUDGET_MS: "1000" });
  assert.equal(tooSmall.waitForCooldown.budgetMs, 30_000, "never below one wait");
});

test("a combo budget set on its own is held to the saved combo wait", async () => {
  const env = { COMBO_COOLDOWN_WAIT_BUDGET_MS: "30000" };
  const saved = await resolveAtBoot(env, { comboCooldownWait: { maxWaitMs: 20_000 } });
  assert.equal(saved.comboCooldownWait.budgetMs, 30_000);

  const unsaved = await resolveAtBoot(env);
  assert.equal(unsaved.comboCooldownWait.budgetMs, 90_000, "never below one wait");
});

/** Saves a card of Settings → Resilience and returns what the database then holds. */
async function saveCard(body: Record<string, unknown>) {
  const response = await PATCH(
    new Request("http://localhost/api/resilience", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  assert.equal(response.status, 200, await response.text());
  const { resilienceSettings } = await settingsDb.getSettings();
  return resilienceSettings as Record<string, Record<string, unknown> | undefined>;
}

const OTHER_CARD = { requestQueue: { requestsPerMinute: 77 } };

test("a saved value that becomes equal to the env value stays saved", async () => {
  await saveCard({
    waitForCooldown: { budgetMs: 100_000 },
    comboCooldownWait: { maxWaitMs: 20_000, budgetMs: 100_000 },
  });
  await saveCard({
    waitForCooldown: { budgetMs: 12_000 },
    comboCooldownWait: { maxWaitMs: 12_000, budgetMs: 12_000 },
  });

  const stored = await saveCard(OTHER_CARD);
  assert.equal(stored.requestQueue?.requestsPerMinute, 77);
  assert.equal(stored.waitForCooldown?.budgetMs, 12_000);
  assert.deepEqual(stored.comboCooldownWait, { maxWaitMs: 12_000, budgetMs: 12_000 });
});

test("saving a card does not store the waits that only the env set", async () => {
  const stored = await saveCard(OTHER_CARD);
  assert.equal(stored.waitForCooldown, undefined);
  assert.equal(stored.comboCooldownWait, undefined);
});

test("saving a longer wait does not store the env budget it raises", async () => {
  const stored = await saveCard({ waitForCooldown: { maxRetryWaitSec: 45 } });
  assert.equal(stored.waitForCooldown?.maxRetryWaitSec, 45);
  assert.equal(stored.waitForCooldown?.budgetMs, undefined);

  const inUse = resolveResilienceSettings(await settingsDb.getSettings()).waitForCooldown;
  assert.equal(inUse.budgetMs, 45_000);
});

/** Total env budgets shorter than the wait in use, which therefore raises them. */
async function installWithRaisedBudgets() {
  setEnv({ WAIT_FOR_COOLDOWN_BUDGET_MS: "10000", COMBO_COOLDOWN_WAIT_BUDGET_MS: "30000" });
  await settingsDb.updateSettings({
    resilienceSettings: {
      waitForCooldown: { maxRetryWaitSec: 30 },
      comboCooldownWait: { maxWaitMs: 90_000 },
    },
  });
}

/** What the two cards send: always their four fields. */
const cards = (directBudgetMs: number, comboBudgetMs: number) => ({
  waitForCooldown: {
    enabled: true,
    maxRetries: 3,
    maxRetryWaitSec: 10,
    budgetMs: directBudgetMs,
  },
  comboCooldownWait: {
    enabled: true,
    maxWaitMs: 20_000,
    maxAttempts: 5,
    budgetMs: comboBudgetMs,
  },
});

test("lowering the wait does not store the total that the longer wait had raised", async () => {
  await installWithRaisedBudgets();
  const stored = await saveCard(cards(30_000, 90_000));
  assert.deepEqual(
    [stored.waitForCooldown?.budgetMs, stored.comboCooldownWait?.budgetMs],
    [undefined, undefined]
  );

  const inUse = resolveResilienceSettings(await settingsDb.getSettings());
  assert.equal(inUse.waitForCooldown.budgetMs, 10_000);
  assert.equal(inUse.comboCooldownWait.budgetMs, 30_000);
});

test("a total changed on purpose is stored, and stays when another card is saved", async () => {
  await installWithRaisedBudgets();
  const stored = await saveCard(cards(60_000, 60_000));
  assert.equal(stored.waitForCooldown?.budgetMs, 60_000);
  assert.equal(stored.comboCooldownWait?.budgetMs, 60_000);

  // 300 s is the built-in total. Saved over a shorter env total, it is still a choice.
  await saveCard(cards(300_000, 300_000));
  const later = await saveCard(OTHER_CARD);
  assert.equal(later.waitForCooldown?.budgetMs, 300_000);
  assert.equal(later.comboCooldownWait?.budgetMs, 300_000);
});

test("a direct request returns the 20 s cooldown at once under a 12 s cap", async () => {
  await seedConnection("openai", {
    rateLimitedUntil: new Date(Date.now() + 20_000).toISOString(),
  });
  let upstreamCalls = 0;
  globalThis.fetch = (async () => {
    upstreamCalls += 1;
    return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
  }) as typeof fetch;

  const startedAt = Date.now();
  const response = await handleChat(
    buildRequest({
      body: {
        model: "openai/gpt-4o-mini",
        stream: false,
        messages: [{ role: "user", content: "hello" }],
      },
    })
  );
  await response.text();

  assert.ok(response.status === 429 || response.status === 503, `status ${response.status}`);
  assert.equal(upstreamCalls, 0, "the request must not outwait the cooldown");
  assert.ok(Date.now() - startedAt < 12_000, "must answer within the cap");
  const retryAfterSec = Number(response.headers.get("retry-after"));
  assert.ok(retryAfterSec > 12 && retryAfterSec <= 20, `retry-after: ${retryAfterSec}`);
});

test("a combo returns a 20 s model cooldown at once under a 12 s cap", async () => {
  recordModelLockoutFailure("zai", "", "glm-5.3-flash", "rate_limit", 429, 0, null, {
    exactCooldownMs: 20_000,
  });
  const noop = () => {};
  const startedAt = Date.now();
  const response = await handleComboChat({
    body: {},
    combo: {
      name: "cooldown-wait-env",
      strategy: "priority",
      models: ["zai/glm-5.3-flash"],
      config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    },
    handleSingleModel: async () => new Response("{}", { status: 200 }),
    isModelAvailable: async () => true,
    log: { info: noop, warn: noop, error: noop, debug: noop },
    settings: null,
    allCombos: null,
  } as unknown as Parameters<typeof handleComboChat>[0]);

  assert.equal(response.status, 429);
  assert.ok(Date.now() - startedAt < 12_000, "must answer within the cap");
  const body = (await response.json()) as { error?: { retry_after?: number } };
  const retryAfterSec = body.error?.retry_after ?? 0;
  assert.ok(retryAfterSec > 12 && retryAfterSec <= 21, `retry_after: ${retryAfterSec}`);
});
