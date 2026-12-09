import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-allowance-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "claude-allowance-fixture-secret";

const { _resetClaudeOauthUsageCooldown } =
  await import("../../open-sse/services/claudeUsageCooldown.ts");
const { _resetClaudeUsagePollingState, getClaudeUsageEndpointReadAt } =
  await import("../../open-sse/services/usage/claude.ts");
const { GET: readLiveUsage } = await import("../../src/app/api/usage/[connectionId]/route.ts");
const { GET: readCachedUsage } = await import("../../src/app/api/usage/provider-limits/route.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { setProviderLimitsCache } = await import("../../src/lib/db/providerLimits.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");

const previousObservation = "2026-12-05T10:00:00.000Z";
const rateLimitedMessage = "Claude usage is rate limited (429). Retry later.";
const providerUsageUrl = "https://api.anthropic.com/api/oauth/usage";
const allowance = {
  is_enabled: true,
  monthly_limit: 6000,
  used_credits: 1500,
  currency: "USD",
  decimal_places: 2,
};
const exhaustedAllowance = { ...allowance, used_credits: 6000 };
const originalFetch = globalThis.fetch;

test.beforeEach(() => {
  _resetClaudeUsagePollingState();
  _resetClaudeOauthUsageCooldown();
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

async function createConnection(name: string) {
  const accessToken = "fixture-token-" + name;
  const connection = await createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    accessToken,
    isActive: true,
    expiresAt: "2099-01-01T00:00:00.000Z",
  });
  assert.equal(getClaudeUsageEndpointReadAt(accessToken), null);
  return String(connection.id);
}

function stubUsageEndpoint(response: Response) {
  let usageRequests = 0;
  globalThis.fetch = async (input) => {
    if (String(input) !== providerUsageUrl) return new Response(null, { status: 503 });
    usageRequests += 1;
    return response.clone();
  };
  return () => usageRequests;
}

async function getLiveUsage(connectionId: string) {
  const response = await readLiveUsage(new Request("http://localhost/api/usage/" + connectionId), {
    params: Promise.resolve({ connectionId }),
  });
  assert.equal(response.status, 200);
  return response.json();
}

async function reopenAndGetCachedUsage(connectionId: string) {
  resetDbInstance();
  const response = await readCachedUsage();
  assert.equal(response.status, 200);
  return (await response.json()).caches[connectionId];
}

function seedCachedUsage(
  connectionId: string,
  previousAllowance: { is_enabled: boolean },
  quotas: Record<string, unknown> = {}
) {
  const extraUsage = { ...previousAllowance, provider_internal_field: "ignore" };
  setProviderLimitsCache(connectionId, {
    quotas,
    modelQuotas: {},
    fetchedAt: previousObservation,
    plan: "Max",
    message: null,
    source: "manual",
    extraUsage,
    bankedResetCredits: 3,
  });
}

for (const fixture of [
  { name: "with a quota window", quotas: { session: { remainingPercentage: 90 } } },
  { name: "with only the allowance", quotas: {} },
]) {
  test("a cold Claude 429 preserves USD 45 " + fixture.name, async () => {
    const id = await createConnection(fixture.name);
    seedCachedUsage(id, allowance, fixture.quotas);
    const upstreamReads = stubUsageEndpoint(new Response(null, { status: 429 }));

    const usage = await getLiveUsage(id);
    const cachedUsage = await reopenAndGetCachedUsage(id);
    assert.deepEqual(
      {
        upstreamReads: upstreamReads(),
        live: usage.extraUsage,
        remounted: cachedUsage.extraUsage,
        stale: usage._stale,
        observation: usage._staleSince,
        savedObservation: cachedUsage.fetchedAt,
        reason: usage._staleReason,
        quotaWindows: usage.quotas,
        liveResetCredits: usage.bankedResetCredits,
        cachedResetCredits: cachedUsage.bankedResetCredits,
      },
      {
        upstreamReads: 1,
        live: allowance,
        remounted: allowance,
        stale: true,
        observation: previousObservation,
        savedObservation: previousObservation,
        reason: rateLimitedMessage,
        quotaWindows: fixture.quotas,
        liveResetCredits: undefined,
        cachedResetCredits: undefined,
      }
    );
  });
}

for (const [name, previousAllowance] of [
  ["a disabled allowance", { is_enabled: false }],
  ["a reported zero", exhaustedAllowance],
] as const) {
  test("a cold Claude 429 preserves " + name, async () => {
    const id = await createConnection(name);
    seedCachedUsage(id, previousAllowance);
    const upstreamReads = stubUsageEndpoint(new Response(null, { status: 429 }));

    const usage = await getLiveUsage(id);
    assert.equal(upstreamReads(), 1);
    assert.equal(usage._stale, true);
    assert.deepEqual(usage.extraUsage, previousAllowance);
  });
}

test("a fresh Claude response replaces the old spending amount with a reported zero", async () => {
  const id = await createConnection("fresh zero");
  seedCachedUsage(id, allowance);
  const upstreamReads = stubUsageEndpoint(Response.json({ extra_usage: exhaustedAllowance }));

  const usage = await getLiveUsage(id);
  const cachedUsage = await reopenAndGetCachedUsage(id);
  assert.equal(upstreamReads(), 1);
  assert.equal(usage._stale, undefined);
  assert.deepEqual(usage.extraUsage, exhaustedAllowance);
  assert.deepEqual(cachedUsage.extraUsage, exhaustedAllowance);
  assert.notEqual(cachedUsage.fetchedAt, previousObservation);
});

test("a cold Claude 429 without a prior observation leaves the spending unknown", async () => {
  const id = await createConnection("no observation");
  const upstreamReads = stubUsageEndpoint(new Response(null, { status: 429 }));

  const usage = await getLiveUsage(id);
  const cachedUsage = await reopenAndGetCachedUsage(id);
  assert.equal(upstreamReads(), 1);
  assert.equal(usage.extraUsage, undefined);
  assert.equal(cachedUsage.extraUsage, undefined);
  assert.equal(usage._stale, undefined);
  assert.equal(usage.message, rateLimitedMessage);
});
