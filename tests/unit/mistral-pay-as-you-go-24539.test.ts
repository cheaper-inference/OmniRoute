/**
 * #24539: Mistral keeps serving after the included budget when pay-as-you-go is on, but the
 * connection was skipped at 100% without an upstream attempt. Shapes: https://docs.mistral.ai/openapi.yaml
 */
import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import {
  assignQuotaScrapingProviderData,
  EMPTY_QUOTA_SCRAPING_FIELDS,
} from "../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/quotaScrapingFieldValues.ts";

const { closeDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { setQuotaCache } = await import("../../src/domain/quotaCache.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
const { getUsageForProvider } = await import("../../open-sse/services/usage.ts");

test.after(() => closeDbInstance());

const spent = {
  usage_percentage: 100,
  initial_budget: 20,
  currency: "EUR",
  reset_at: new Date(Date.now() + 86_400_000).toISOString(),
};

type Subscription = { payg_enabled: boolean; vibe_payg_enabled: boolean } | null;

/** Read the usage of a Mistral account with spent budgets, and ask for its credentials. */
async function select(
  t: TestContext,
  opts: { provider?: string; allow?: boolean; subscription: Subscription; plan?: string }
) {
  const provider = opts.provider ?? "mistral";
  const providerSpecificData = opts.allow === undefined ? {} : { allowPaidCredits: opts.allow };
  const urls: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    const url = String(input instanceof Request ? input.url : input);
    urls.push(url);
    if (url.endsWith("/whoami")) return Response.json({ plan_type: opts.plan ?? "API" });
    if (url.endsWith("/budget")) return Response.json({ vibe_budget: spent, api_budget: spent });
    return opts.subscription
      ? Response.json({ plan_name: "TEAM", enterprise: false, ...opts.subscription })
      : new Response(null, { status: 403 });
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
  })) as { quotas: Record<string, { used: number; displayName: string }> };
  setQuotaCache(connection.id, provider, usage.quotas);
  const selected = (await getProviderCredentials(provider, null, [connection.id])) as {
    connectionId?: string;
    allRateLimited?: boolean;
  };
  return {
    served: selected?.connectionId === connection.id,
    askedForSubscription: urls.some((url) => url.endsWith("/v1/billing/subscription")),
    quotas: usage.quotas,
  };
}

const on = { payg_enabled: true, vibe_payg_enabled: false };

test("with the opt-in and pay-as-you-go, the connection serves after the included budget", async (t) => {
  const { served, quotas } = await select(t, { allow: true, subscription: on });
  assert.equal(served, true);
  assert.equal(quotas["API Budget"].used, 20, "the spent budget is still shown");
  assert.equal(quotas["API Budget"].displayName, "API Budget: 20 EUR + pay-as-you-go");
});

test("without the opt-in nothing changes, and the subscription is not read", async (t) => {
  for (const allow of [undefined, false]) {
    const result = await select(t, { allow, subscription: on });
    assert.equal(result.served, false);
    assert.equal(result.askedForSubscription, false);
    assert.equal(result.quotas["API Budget"].displayName, "API Budget: 20 EUR");
  }
});

test("the budget still blocks when pay-as-you-go is off or not known", async (t) => {
  const off = { payg_enabled: false, vibe_payg_enabled: true };
  assert.equal((await select(t, { allow: true, subscription: off })).served, false);
  assert.equal((await select(t, { allow: true, subscription: null })).served, false);
});

test("the Vibe budget follows its own pay-as-you-go switch", async (t) => {
  const vibe = { provider: "mistral-vibe", plan: "CHAT", allow: true };
  const vibeOn = { payg_enabled: false, vibe_payg_enabled: true };
  assert.equal((await select(t, { ...vibe, subscription: vibeOn })).served, true);
  assert.equal((await select(t, { ...vibe, subscription: on })).served, false);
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
