/**
 * #24539: Mistral keeps serving after the included budget when pay-as-you-go is on, but the
 * connection was skipped at 100% without an upstream attempt.
 */
import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import {
  assignQuotaScrapingProviderData,
  EMPTY_QUOTA_SCRAPING_FIELDS,
} from "../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/quotaScrapingFieldValues.ts";

const { closeDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { defersQuotaCutoff } = await import("../../src/lib/providers/quotaCutoffOptIns.ts");
const { buildConnectionQuotaAvailability } = await import("../../src/lib/usage/availability.ts");
const { evaluateQuotaCutoff } = await import("../../open-sse/services/quotaPreflight.ts");
const { setQuotaCache } = await import("../../src/domain/quotaCache.ts");
const { getProviderCredentialsWithQuotaPreflight } = await import("../../src/sse/services/auth.ts");
const { getUsageForProvider } = await import("../../open-sse/services/usage.ts");

test.after(() => closeDbInstance());

const spent = {
  usage_percentage: 100,
  initial_budget: 20,
  currency: "EUR",
  reset_at: new Date(Date.now() + 86_400_000).toISOString(),
};

/** Cache the usage of a Mistral account with spent budgets, as a usage refresh does. */
async function spentAccount(
  t: TestContext,
  provider: string,
  plan: string,
  providerSpecificData: object
) {
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    const url = String(input instanceof Request ? input.url : input);
    if (url.endsWith("/whoami")) return Response.json({ plan_type: plan });
    if (url.endsWith("/budget")) return Response.json({ vibe_budget: spent, api_budget: spent });
    return new Response(null, { status: 404 });
  });
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    name: crypto.randomUUID(),
    apiKey: crypto.randomUUID(),
    providerSpecificData,
  });
  const usage = (await getUsageForProvider({
    id: connection.id,
    provider,
    apiKey: "key",
    providerSpecificData,
  })) as { quotas: Record<string, { remainingPercentage: number }> };
  setQuotaCache(connection.id, provider, usage.quotas);
  const serves = async () => {
    const selected = (await getProviderCredentialsWithQuotaPreflight(provider, null, [
      connection.id,
    ])) as { connectionId?: string } | null;
    return selected?.connectionId === connection.id;
  };
  const allow = (allowPaidCredits: boolean) =>
    updateProviderConnection(connection.id, { providerSpecificData: { allowPaidCredits } });
  return { connection, usage, serves, allow };
}

for (const [provider, plan, budget] of [
  ["mistral", "API", "API Budget"],
  ["mistral-vibe", "CHAT", "Vibe Budget"],
]) {
  test(`${provider}: a spent budget blocks, unless pay-as-you-go is allowed right now`, async (t) => {
    const { usage, serves, allow } = await spentAccount(t, provider, plan, {});
    assert.equal(usage.quotas[budget].remainingPercentage, 0, "the spent budget is shown");
    assert.equal(await serves(), false, "off by default");
    // The cached usage stays the same: only the setting decides, in both directions.
    await allow(true);
    assert.equal(await serves(), true);
    await allow(false);
    assert.equal(await serves(), false, "no paid request after the switch is turned off");
  });
}

test("the switch is explicit consent: no other value and no other provider counts", () => {
  assert.equal(defersQuotaCutoff("mistral", { allowPaidCredits: true }), true);
  for (const value of [undefined, null, false, "true", 1]) {
    assert.equal(defersQuotaCutoff("mistral", { allowPaidCredits: value }), false);
  }
  assert.equal(defersQuotaCutoff("mistral", undefined), false);
  assert.equal(defersQuotaCutoff("openai", { allowPaidCredits: true }), false);
});

test("a live usage check does not stop an account that may use pay-as-you-go", () => {
  const quota = { used: 20, total: 20, percentUsed: 1, limitReached: true };
  const check = (allowPaidCredits: boolean) =>
    evaluateQuotaCutoff(quota, undefined, {
      provider: "mistral",
      providerSpecificData: { allowPaidCredits },
    }).proceed;
  assert.equal(check(false), false);
  assert.equal(check(true), true);
});

test("the usage page shows the account as usable, and why", async (t) => {
  const { connection, usage } = await spentAccount(t, "mistral", "API", {});
  const account = (allowPaidCredits: boolean) =>
    buildConnectionQuotaAvailability(
      { ...connection, providerSpecificData: { allowPaidCredits } },
      { ...usage, fetchedAt: new Date().toISOString() } as never,
      { enabled: true, defaultThresholdPercent: 2, providerWindowDefaults: {} }
    ).account;
  assert.equal(account(false).usable, false);
  assert.equal(account(true).usable, true);
  assert.deepEqual(account(true).allowanceReasons, ["extraUsage"]);
});

test("the connection form saves the switch for Mistral only, on and off", () => {
  const save = (provider: string, allowPaidCredits?: boolean) => {
    const target: Record<string, unknown> = {};
    const values = { ...EMPTY_QUOTA_SCRAPING_FIELDS, allowPaidCredits };
    assignQuotaScrapingProviderData(provider, values, target);
    return target;
  };
  for (const provider of ["mistral", "mistral-vibe"]) {
    assert.deepEqual(save(provider, true), { allowPaidCredits: true });
    assert.deepEqual(save(provider, false), { allowPaidCredits: false });
  }
  assert.deepEqual(save("ollama-cloud", true), {});
});
