/**
 * Opt-in cross-key model cooldown: distinct keys failing the same (provider, model)
 * with a transient 5xx (502/503/504) within the window cool the model across all
 * keys for the short cooldown, without poisoning sibling models or counting 429s.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cross-key-cooldown-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "cross-key-cooldown-test-secret";

const crossKey = await import("../../open-sse/services/accountFallback/crossKeyModelCooldown.ts");
const accountFallback = await import("../../open-sse/services/accountFallback.ts");
const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");

const ENV_KEYS = [
  "OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED",
  "OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD",
  "OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS",
  "OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS",
  "OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_STATUS_CODES",
  "OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS",
];

function clearEnv() {
  for (const key of ENV_KEYS) delete process.env[key];
}

function enableEnv(overrides: Record<string, string> = {}) {
  process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED = "true";
  for (const [key, value] of Object.entries(overrides)) process.env[key] = value;
}

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedOpenAi(name: string) {
  const created = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name,
    apiKey: `sk-cross-key-${name}`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  assert.ok(created?.id);
  return created.id as string;
}

test.beforeEach(async () => {
  clearEnv();
  crossKey.resetCrossKeyModelCooldowns();
  accountFallback.clearAllModelLockouts();
  await resetStorage();
});

test.after(() => {
  clearEnv();
  crossKey.resetCrossKeyModelCooldowns();
  accountFallback.clearAllModelLockouts();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("disabled by default; enabling uses documented defaults and rejects invalid values", () => {
  const off = crossKey.resolveCrossKeyModelCooldownSettings();
  assert.equal(off.enabled, false);

  enableEnv();
  const defaults = crossKey.resolveCrossKeyModelCooldownSettings();
  assert.equal(defaults.enabled, true);
  assert.equal(defaults.distinctKeyThreshold, 2);
  assert.equal(defaults.windowMs, 120_000);
  assert.equal(defaults.cooldownMs, 45_000);
  assert.deepEqual(
    [...defaults.statusCodes].sort((a, b) => a - b),
    [502, 503, 504]
  );
  assert.equal(defaults.providers, null);

  enableEnv({
    OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD: "1",
    OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS: "nope",
    OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS: "0",
    OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_STATUS_CODES: "429,503",
    OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS: " Gemini , CX ",
  });
  const tuned = crossKey.resolveCrossKeyModelCooldownSettings();
  assert.equal(tuned.distinctKeyThreshold, 2, "threshold cannot drop below two distinct keys");
  assert.equal(tuned.windowMs, 120_000);
  assert.equal(tuned.cooldownMs, 45_000);
  assert.deepEqual([...tuned.statusCodes], [503], "429 is never accepted as a qualifying status");
  assert.deepEqual(
    [...(tuned.providers ?? [])].sort(),
    ["codex", "gemini"],
    "provider filter trims, canonicalizes and lowercases"
  );

  enableEnv({ OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_STATUS_CODES: "429,400,200" });
  const fallbackStatuses = crossKey.resolveCrossKeyModelCooldownSettings().statusCodes;
  assert.deepEqual(
    [...fallbackStatuses].sort((a, b) => a - b),
    [502, 503, 504]
  );
});

test("single key failing repeatedly never triggers cross-key cooldown", () => {
  enableEnv();
  const base = 1_700_000_000_000;
  for (let i = 0; i < 6; i += 1) {
    const result = crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId: "conn-a",
      model: "gemini-2.5-pro",
      status: 503,
      now: base + i * 100,
    });
    assert.equal(result.counted, true);
    assert.equal(result.distinctKeys, 1);
    assert.equal(result.cooldownTriggered, false);
  }
  assert.equal(crossKey.isCrossKeyModelCoolingDown("gemini", "gemini-2.5-pro", base + 600), false);
});

test("two distinct keys in-window trigger a cooldown scoped strictly to (provider, model)", () => {
  enableEnv();
  const base = 1_700_000_000_000;
  const first = crossKey.recordCrossKeyModelFailure({
    provider: "gemini",
    connectionId: "conn-a",
    model: "gemini-2.5-pro",
    status: 503,
    now: base,
  });
  assert.equal(first.cooldownTriggered, false);

  const second = crossKey.recordCrossKeyModelFailure({
    provider: "gemini",
    connectionId: "conn-b",
    model: "gemini-2.5-pro",
    status: 502,
    now: base + 100,
  });
  assert.equal(second.counted, true);
  assert.equal(second.cooldownTriggered, true);
  assert.equal(second.distinctKeys, 2);
  assert.equal(second.until, base + 100 + 45_000);

  const info = crossKey.getCrossKeyModelCooldownInfo("gemini", "gemini-2.5-pro", base + 200);
  assert.ok(info);
  assert.equal(info.reason, "cross_key_model_cooldown");
  assert.equal(info.remainingMs, 44_900);
  assert.equal(info.lockedAt, new Date(base + 100).toISOString());
  assert.equal(info.failureCount, 2);
  assert.equal(info.errorCode, 502);
  assert.equal(crossKey.isCrossKeyModelCoolingDown("gemini", "gemini-2.5-pro", base + 200), true);
  assert.equal(
    crossKey.isCrossKeyModelCoolingDown("gemini", "gemini-2.5-flash", base + 200),
    false,
    "sibling model stays routable"
  );
  assert.equal(
    crossKey.isCrossKeyModelCoolingDown("openai", "gemini-2.5-pro", base + 200),
    false,
    "same model under another provider stays routable"
  );
});

test("429 never counts even when configured, and only configured transient 5xx qualify", () => {
  enableEnv({ OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_STATUS_CODES: "429,503" });
  for (const connectionId of ["conn-a", "conn-b"]) {
    const result = crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId,
      model: "gemini-2.5-pro",
      status: 429,
      now: 1000,
    });
    assert.equal(result.counted, false);
  }
  assert.equal(crossKey.isCrossKeyModelCoolingDown("gemini", "gemini-2.5-pro", 1000), false);

  assert.equal(
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId: "conn-a",
      model: "gemini-2.5-pro",
      status: 503,
      now: 1000,
    }).cooldownTriggered,
    false
  );
  assert.equal(
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId: "conn-b",
      model: "gemini-2.5-pro",
      status: 503,
      now: 1010,
    }).cooldownTriggered,
    true
  );

  crossKey.resetCrossKeyModelCooldowns();
  enableEnv({ OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_STATUS_CODES: "500" });
  for (const status of [502, 503, 504]) {
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId: "conn-a",
      model: `model-${status}`,
      status,
      now: 2000,
    });
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId: "conn-b",
      model: `model-${status}`,
      status,
      now: 2001,
    });
    assert.equal(
      crossKey.isCrossKeyModelCoolingDown("gemini", `model-${status}`, 2002),
      false,
      `status ${status} is not in the configured list`
    );
  }
  for (const connectionId of ["conn-a", "conn-b"]) {
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId,
      model: "model-500",
      status: 500,
      now: 2000,
    });
  }
  assert.equal(crossKey.isCrossKeyModelCoolingDown("gemini", "model-500", 2001), true);
});

test("default qualifying statuses fire for 502, 503 and 504 only", () => {
  enableEnv();
  for (const status of [502, 503, 504]) {
    const model = `qualifies-${status}`;
    assert.equal(
      crossKey.recordCrossKeyModelFailure({
        provider: "gemini",
        connectionId: "conn-a",
        model,
        status,
        now: 3000,
      }).cooldownTriggered,
      false
    );
    assert.equal(
      crossKey.recordCrossKeyModelFailure({
        provider: "gemini",
        connectionId: "conn-b",
        model,
        status,
        now: 3001,
      }).cooldownTriggered,
      true,
      `status ${status} qualifies`
    );
  }
  for (const status of [500, 501, 505, 400]) {
    const model = `ignored-${status}`;
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId: "conn-a",
      model,
      status,
      now: 3000,
    });
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId: "conn-b",
      model,
      status,
      now: 3001,
    });
    assert.equal(crossKey.isCrossKeyModelCoolingDown("gemini", model, 3002), false);
  }
});

test("failures outside the failure window do not combine", () => {
  enableEnv({
    OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS: "1000",
    OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS: "5000",
  });
  crossKey.recordCrossKeyModelFailure({
    provider: "gemini",
    connectionId: "conn-a",
    model: "gemini-2.5-pro",
    status: 503,
    now: 10_000,
  });
  const late = crossKey.recordCrossKeyModelFailure({
    provider: "gemini",
    connectionId: "conn-b",
    model: "gemini-2.5-pro",
    status: 503,
    now: 11_001,
  });
  assert.equal(late.distinctKeys, 1);
  assert.equal(late.cooldownTriggered, false);
  assert.equal(crossKey.isCrossKeyModelCoolingDown("gemini", "gemini-2.5-pro", 11_002), false);
});

test("provider filter limits the guard to listed canonical providers", () => {
  enableEnv({ OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS: "gemini,cx" });
  for (const connectionId of ["conn-a", "conn-b"]) {
    const result = crossKey.recordCrossKeyModelFailure({
      provider: "openai",
      connectionId,
      model: "gpt-4o",
      status: 503,
      now: 20_000,
    });
    assert.equal(result.counted, false);
  }
  assert.equal(crossKey.isCrossKeyModelCoolingDown("openai", "gpt-4o", 20_001), false);

  for (const connectionId of ["conn-a", "conn-b"]) {
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId,
      model: "gemini-2.5-pro",
      status: 503,
      now: 20_000,
    });
  }
  assert.equal(crossKey.isCrossKeyModelCoolingDown("gemini", "gemini-2.5-pro", 20_001), true);

  for (const connectionId of ["conn-a", "conn-b"]) {
    crossKey.recordCrossKeyModelFailure({
      provider: "codex",
      connectionId,
      model: "gpt-5.4",
      status: 503,
      now: 20_000,
    });
  }
  assert.equal(crossKey.isCrossKeyModelCoolingDown("cx", "gpt-5.4", 20_001), true);
});

test("cooldown expires and stale failure/cooldown state is pruned on read", () => {
  enableEnv({
    OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS: "1000",
    OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS: "200",
  });
  crossKey.recordCrossKeyModelFailure({
    provider: "gemini",
    connectionId: "conn-a",
    model: "gemini-2.5-pro",
    status: 503,
    now: 30_000,
  });
  crossKey.recordCrossKeyModelFailure({
    provider: "gemini",
    connectionId: "conn-b",
    model: "gemini-2.5-pro",
    status: 503,
    now: 30_000,
  });
  assert.equal(crossKey.getTrackedCrossKeyModelCooldownCount(), 1);
  assert.equal(crossKey.isCrossKeyModelCoolingDown("gemini", "gemini-2.5-pro", 30_199), true);
  assert.equal(crossKey.isCrossKeyModelCoolingDown("gemini", "gemini-2.5-pro", 30_200), false);
  assert.equal(
    crossKey.getTrackedCrossKeyModelCooldownCount(),
    0,
    "expired cooldown entry is dropped on read"
  );

  crossKey.recordCrossKeyModelFailure({
    provider: "gemini",
    connectionId: "conn-a",
    model: "gemini-2.5-flash",
    status: 503,
    now: 40_000,
  });
  assert.equal(crossKey.getTrackedCrossKeyModelCooldownCount(), 1);
  assert.equal(crossKey.getCrossKeyModelCooldownInfo("gemini", "gemini-2.5-flash", 41_001), null);
  assert.equal(
    crossKey.getTrackedCrossKeyModelCooldownCount(),
    0,
    "stale in-window failure entry is dropped on read"
  );
});

test("clearModelLock, success decay and clearAllModelLockouts clear cross-key cooldowns", async (t) => {
  let clock = Date.now();
  t.mock.method(Date, "now", () => clock);
  enableEnv();

  function trip() {
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId: "conn-a",
      model: "gemini-2.5-pro",
      status: 503,
      now: clock,
    });
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId: "conn-b",
      model: "gemini-2.5-pro",
      status: 503,
      now: clock,
    });
    assert.equal(accountFallback.isModelLocked("gemini", "conn-other", "gemini-2.5-pro"), true);
  }

  trip();
  assert.equal(accountFallback.clearModelLock("gemini", "conn-a", "gemini-2.5-pro"), true);
  assert.equal(accountFallback.isModelLocked("gemini", "conn-other", "gemini-2.5-pro"), false);

  trip();
  const lockInfo = accountFallback.getModelLockoutInfo("gemini", "conn-other", "gemini-2.5-pro");
  assert.equal(lockInfo?.reason, "cross_key_model_cooldown");
  assert.equal(
    accountFallback.scanTransientModelLock("gemini", "gemini-2.5-pro")?.reason,
    "cross_key_model_cooldown"
  );

  const decayed = accountFallback.decayModelFailureCount("gemini", "conn-other", "gemini-2.5-pro");
  assert.deepEqual(decayed, { cleared: true, newFailureCount: 0 });
  assert.equal(accountFallback.isModelLocked("gemini", "conn-other", "gemini-2.5-pro"), false);

  trip();
  accountFallback.clearAllModelLockouts();
  assert.equal(accountFallback.isModelLocked("gemini", "conn-other", "gemini-2.5-pro"), false);
  assert.equal(crossKey.getTrackedCrossKeyModelCooldownCount(), 0);
});

test("combo retry scan reports the cross-key expiry when it covers every key", async (t) => {
  const clock = Date.now();
  t.mock.method(Date, "now", () => clock);
  enableEnv({ OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS: "45000" });

  // conn-a also holds a shorter per-key transient lock; every key stays blocked by
  // the cross-key cooldown until it expires, so the scan must report 45s, not 5s.
  accountFallback.lockModel("gemini", "conn-a", "gemini-2.5-pro", "server_error", 5_000);
  for (const connectionId of ["conn-a", "conn-b"]) {
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId,
      model: "gemini-2.5-pro",
      status: 503,
      now: clock,
    });
  }

  const scan = accountFallback.scanTransientModelLock("gemini", "gemini-2.5-pro");
  assert.equal(scan?.reason, "cross_key_model_cooldown");
  assert.equal(scan?.remainingMs, 45_000);
});

test("tracked state is bounded and stale entries are pruned on write", () => {
  enableEnv();
  const now = 50_000;
  const limit = crossKey.CROSS_KEY_MODEL_COOLDOWN_STATE_LIMIT;
  for (let i = 0; i < limit + 25; i += 1) {
    crossKey.recordCrossKeyModelFailure({
      provider: "gemini",
      connectionId: "conn-a",
      model: `bounded-model-${i}`,
      status: 503,
      now,
    });
  }
  assert.equal(crossKey.getTrackedCrossKeyModelCooldownCount(), limit);

  crossKey.recordCrossKeyModelFailure({
    provider: "gemini",
    connectionId: "conn-a",
    model: "fresh-model",
    status: 503,
    now: now + 120_001,
  });
  assert.equal(crossKey.getTrackedCrossKeyModelCooldownCount(), 1);
});

test("credential selection skips every key for the cooled model but keeps siblings eligible", async (t) => {
  let clock = Date.now();
  t.mock.method(Date, "now", () => clock);
  await resetStorage();
  const first = await seedOpenAi("cross-key-1");
  const second = await seedOpenAi("cross-key-2");
  enableEnv();

  crossKey.recordCrossKeyModelFailure({
    provider: "openai",
    connectionId: first,
    model: "gpt-4o",
    status: 503,
    now: clock,
  });
  assert.equal(accountFallback.isModelLocked("openai", second, "gpt-4o"), false);

  crossKey.recordCrossKeyModelFailure({
    provider: "openai",
    connectionId: second,
    model: "gpt-4o",
    status: 503,
    now: clock,
  });
  assert.equal(accountFallback.isModelLocked("openai", first, "gpt-4o"), true);
  assert.equal(accountFallback.isModelLocked("openai", second, "gpt-4o"), true);

  const blocked = await auth.getProviderCredentials("openai", null, null, "gpt-4o");
  assert.equal(blocked.allRateLimited, true);
  assert.equal(blocked.cooldownScope, "model");
  assert.equal(blocked.cooldownModel, "gpt-4o");
  assert.ok(new Date(blocked.retryAfter).getTime() > clock);

  const sibling = await auth.getProviderCredentials("openai", null, null, "gpt-4o-mini");
  assert.ok(sibling.connectionId, "sibling model remains selectable on the same connections");

  clock += 45_000;
  const recovered = await auth.getProviderCredentials("openai", null, null, "gpt-4o");
  assert.ok(recovered.connectionId, "selection recovers once the cooldown expires");
});

test("markAccountUnavailable records qualifying failures from distinct keys but ignores 429", async (t) => {
  let clock = Date.now();
  t.mock.method(Date, "now", () => clock);
  await resetStorage();
  const first = await seedOpenAi("mark-cross-key-1");
  const second = await seedOpenAi("mark-cross-key-2");
  enableEnv();

  await auth.markAccountUnavailable(first, 503, "Service Unavailable", "openai", "gpt-4o");
  assert.equal(crossKey.isCrossKeyModelCoolingDown("openai", "gpt-4o", clock), false);

  await auth.markAccountUnavailable(second, 503, "Service Unavailable", "openai", "gpt-4o");
  assert.equal(crossKey.isCrossKeyModelCoolingDown("openai", "gpt-4o", clock), true);
  assert.equal(accountFallback.isModelLocked("openai", first, "gpt-4o"), true);
  assert.equal(accountFallback.isModelLocked("openai", second, "gpt-4o-mini"), false);

  await auth.markAccountUnavailable(first, 429, "Rate limit exceeded", "openai", "gpt-4o-429");
  await auth.markAccountUnavailable(second, 429, "Rate limit exceeded", "openai", "gpt-4o-429");
  assert.equal(crossKey.isCrossKeyModelCoolingDown("openai", "gpt-4o-429", clock), false);
});
