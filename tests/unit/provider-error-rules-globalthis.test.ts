/**
 * Root-cause regression guard for operator provider error rules and catch-all defaults.
 *
 * Next.js standalone builds emit separate webpack module graphs / server chunks for
 * startup hydration (`instrumentation.ts` → `applyRuntimeSettings` →
 * `setOperatorProviderErrorRules` / `setOperatorProviderErrorDefaults`) and the
 * per-request chat handler (`open-sse/services/accountFallback.ts` →
 * `getProviderErrorRuleMatch` / `getOperatorErrorRuleMatch` / `hasOperatorRuleForProvider`).
 *
 * When those caches were plain module-local `let` variables, boot-time hydration and
 * settings-route updates only populated one chunk's copy while the chat handler chunk
 * continued reading empty `{}` maps, silently dropping saved `providerErrorRules` and
 * `providerErrorDefaults` after restart. Backing both maps with `globalThis` ensures all
 * module instances share the same state (matching the #2470 / #5312 / #5777 / #13995 pattern).
 *
 * These tests fail on the plain-`let` implementation (it neither writes to `globalThis`
 * nor reads values hydrated into `globalThis` by another module instance) and pass once
 * both stores live on `globalThis`.
 */
import test from "node:test";
import assert from "node:assert/strict";
import type {
  OperatorProviderErrorDefault,
  OperatorProviderErrorRule,
} from "../../open-sse/config/providerErrorRules.ts";

const RULES_GLOBAL_KEY = "__omniroute_operatorProviderErrorRules__";
const DEFAULTS_GLOBAL_KEY = "__omniroute_operatorProviderErrorDefaults__";

const g = globalThis as unknown as Record<string, unknown>;

const core = await import("../../src/lib/db/core.ts");
const errorRules = await import("../../open-sse/config/providerErrorRules.ts");
const { checkFallbackError } = await import("../../open-sse/services/accountFallback.ts");
const runtimeSettings = await import("../../src/lib/config/runtimeSettings.ts");

test.beforeEach(() => {
  delete g[RULES_GLOBAL_KEY];
  delete g[DEFAULTS_GLOBAL_KEY];
  errorRules.setOperatorProviderErrorRules(undefined);
  errorRules.setOperatorProviderErrorDefaults(undefined);
  runtimeSettings.resetRuntimeSettingsStateForTests();
});

test.after(() => {
  delete g[RULES_GLOBAL_KEY];
  delete g[DEFAULTS_GLOBAL_KEY];
  errorRules.setOperatorProviderErrorRules(undefined);
  errorRules.setOperatorProviderErrorDefaults(undefined);
  runtimeSettings.resetRuntimeSettingsStateForTests();
  core.resetDbInstance();
});

test("setOperatorProviderErrorRules writes through globalThis (not a per-module let)", () => {
  errorRules.setOperatorProviderErrorRules({
    "Custom-Provider": [
      {
        status: 429,
        match: "free usage limit reached",
        scope: "model",
        reason: "rate_limit_exceeded",
        cooldownMs: 60_000,
      },
    ],
  });

  const stored = g[RULES_GLOBAL_KEY] as Record<string, OperatorProviderErrorRule[]> | undefined;
  assert.ok(stored, "operatorProviderErrorRules must live on globalThis");
  assert.equal(stored["custom-provider"]?.length, 1);
  assert.equal(stored["custom-provider"]?.[0]?.cooldownMs, 60_000);
});

test("operator error rule readers observe rules written by another module instance via globalThis", () => {
  // Simulate another webpack chunk (e.g. instrumentation startup) hydrating globalThis
  // without calling setOperatorProviderErrorRules on this module instance.
  g[RULES_GLOBAL_KEY] = {
    "custom-provider": [
      {
        status: 429,
        match: "free usage limit reached",
        scope: "model",
        reason: "rate_limit_exceeded",
        cooldownMs: 60_000,
      },
    ],
  };

  assert.equal(errorRules.hasOperatorRuleForProvider("custom-provider"), true);
  assert.equal(errorRules.honorsRuleLockScope("custom-provider"), true);
  assert.equal(
    errorRules.resolveRuleMatchBody(
      "custom-provider",
      { code: "rate_limited" },
      "Free usage limit reached"
    ),
    "Free usage limit reached"
  );

  const direct = errorRules.getOperatorErrorRuleMatch(
    "custom-provider",
    429,
    "Free usage limit reached"
  );
  assert.ok(direct, "getOperatorErrorRuleMatch must read globalThis");
  assert.equal(direct.scope, "model");
  assert.equal(direct.cooldownMs, 60_000);

  const matched = errorRules.getProviderErrorRuleMatch(
    "custom-provider",
    429,
    null,
    "Free usage limit reached"
  );
  assert.ok(matched, "getProviderErrorRuleMatch must read globalThis");
  assert.equal(matched.cooldownMs, 60_000);

  const fallback = checkFallbackError(429, "Free usage limit reached", 0, null, "custom-provider");
  assert.equal(fallback.shouldFallback, true);
  assert.equal(fallback.cooldownMs, 60_000);
  assert.equal(fallback.ruleScope, "model");
});

test("setOperatorProviderErrorDefaults writes through globalThis and is observable across chunks", () => {
  errorRules.setOperatorProviderErrorDefaults({
    "Custom-Provider": { cooldownMs: 45_000, scope: "model", reason: "rate_limit_exceeded" },
  });

  const stored = g[DEFAULTS_GLOBAL_KEY] as Record<string, OperatorProviderErrorDefault> | undefined;
  assert.ok(stored, "operatorProviderErrorDefaults must live on globalThis");
  assert.equal(stored["custom-provider"]?.cooldownMs, 45_000);

  // Now simulate another chunk hydrating a fresh catch-all default directly on globalThis.
  g[DEFAULTS_GLOBAL_KEY] = {
    "other-provider": { cooldownMs: 90_000, scope: "connection" },
  };

  assert.equal(errorRules.hasOperatorRuleForProvider("other-provider"), true);
  const matched = errorRules.getProviderErrorRuleMatch("other-provider", 429, null, "rate limited");
  assert.ok(matched, "getProviderErrorRuleMatch must read operator defaults from globalThis");
  assert.equal(matched.cooldownMs, 90_000);
  assert.equal(matched.scope, "connection");
  assert.equal(matched.fromOperatorDefault, true);
});

test("applyRuntimeSettings hydrates and clears globalThis providerErrorRules and defaults", async () => {
  await runtimeSettings.applyRuntimeSettings(
    {
      providerErrorRules: {
        "custom-provider": [
          {
            status: 429,
            match: "free usage limit reached",
            scope: "model",
            reason: "rate_limit_exceeded",
            cooldownMs: 60_000,
          },
        ],
      },
      providerErrorDefaults: {
        "fallback-provider": { cooldownMs: 30_000, scope: "connection" },
      },
    },
    { force: true }
  );

  const rules = g[RULES_GLOBAL_KEY] as Record<string, OperatorProviderErrorRule[]> | undefined;
  const defaults = g[DEFAULTS_GLOBAL_KEY] as
    Record<string, OperatorProviderErrorDefault> | undefined;
  assert.equal(rules?.["custom-provider"]?.[0]?.cooldownMs, 60_000);
  assert.equal(defaults?.["fallback-provider"]?.cooldownMs, 30_000);

  await runtimeSettings.applyRuntimeSettings(
    { providerErrorRules: {}, providerErrorDefaults: {} },
    { force: true }
  );
  assert.deepEqual(g[RULES_GLOBAL_KEY], {});
  assert.deepEqual(g[DEFAULTS_GLOBAL_KEY], {});
});
