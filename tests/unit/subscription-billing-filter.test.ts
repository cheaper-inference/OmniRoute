import test from "node:test";
import assert from "node:assert/strict";
import {
  analyticsBillingFilterSchema,
  getAlwaysSubscriptionProviderIds,
  getCatalogSubscriptionProviderIds,
  isSubscriptionBilledUsage,
  matchesBillingFilter,
} from "../../src/lib/usage/subscriptionBilling.ts";

test("isSubscriptionBilledUsage classifies OAuth coding subscriptions as subscription-billed", () => {
  for (const id of [
    "codex",
    "cx",
    "claude",
    "cc",
    "github",
    "cursor",
    "kimi-coding",
    "chatgpt-web",
    "grok-web",
    "codex-app-server",
    "opencode-go",
  ]) {
    assert.equal(isSubscriptionBilledUsage(id), true, `${id} should be subscription-billed`);
  }
});

test("isSubscriptionBilledUsage classifies direct API providers as metered API-billed", () => {
  for (const id of ["openai", "anthropic", "openrouter", "gemini", "groq", "deepseek"]) {
    assert.equal(isSubscriptionBilledUsage(id), false, `${id} should be API-billed`);
  }
});

test("isSubscriptionBilledUsage honors connection auth_type for dual-auth providers", () => {
  assert.equal(isSubscriptionBilledUsage("codex", "oauth"), true);
  assert.equal(isSubscriptionBilledUsage("codex", "apikey"), false);
  assert.equal(isSubscriptionBilledUsage("cline", "oauth"), true);
  assert.equal(isSubscriptionBilledUsage("cline", "apikey"), false);
  assert.equal(isSubscriptionBilledUsage("openai", "oauth"), true);
  assert.equal(isSubscriptionBilledUsage("openai", "cookie"), true);
  assert.equal(isSubscriptionBilledUsage("openai", "apikey"), false);
});

test("isSubscriptionBilledUsage keeps explicit flat-rate coding plans as subscription even with apikey auth", () => {
  assert.equal(isSubscriptionBilledUsage("kimi-coding-apikey", "apikey"), true);
  assert.equal(isSubscriptionBilledUsage("opencode-go", "apikey"), true);
  assert.equal(isSubscriptionBilledUsage("claude", "apikey"), true);
});

test("matchesBillingFilter and schema validate and partition traffic cleanly", () => {
  assert.equal(analyticsBillingFilterSchema.parse(undefined), "all");
  assert.equal(analyticsBillingFilterSchema.parse("api"), "api");
  assert.equal(analyticsBillingFilterSchema.parse("subscription"), "subscription");
  assert.equal(analyticsBillingFilterSchema.safeParse("invalid").success, false);

  assert.equal(matchesBillingFilter("all", "codex", "oauth"), true);
  assert.equal(matchesBillingFilter("all", "openai", "apikey"), true);
  assert.equal(matchesBillingFilter("api", "openai", "apikey"), true);
  assert.equal(matchesBillingFilter("api", "codex", "oauth"), false);
  assert.equal(matchesBillingFilter("api", "codex", "apikey"), true);
  assert.equal(matchesBillingFilter("subscription", "codex", "oauth"), true);
  assert.equal(matchesBillingFilter("subscription", "openai", "apikey"), false);

  assert.ok(getAlwaysSubscriptionProviderIds().includes("claude"));
  assert.ok(getCatalogSubscriptionProviderIds().includes("codex"));
  assert.ok(!getCatalogSubscriptionProviderIds().includes("openai"));
});
