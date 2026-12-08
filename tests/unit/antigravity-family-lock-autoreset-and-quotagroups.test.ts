import test from "node:test";
import assert from "node:assert/strict";

// Load usage.ts up-front so proxyFetch initialization completes before fetch mocks.
await import("../../open-sse/services/usage.ts");

const accountFallback = await import("../../open-sse/services/accountFallback.ts");
const { RateLimitReason } = await import("../../open-sse/config/constants.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const providerLimits = await import("../../src/lib/usage/providerLimits.ts");

const originalFetch = globalThis.fetch;

async function withMockedFetch(fetchImpl: typeof fetch, fn: () => Promise<void>) {
  const prev = globalThis.fetch;
  globalThis.fetch = fetchImpl;
  try {
    await fn();
  } finally {
    globalThis.fetch = prev;
  }
}

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  accountFallback.clearAllModelLockouts();
});

type ProviderSpecificDataWithLocks = {
  antigravityFamilyRateLimitedUntil?: Record<string, string>;
};

test("clearRecoveredAntigravityFamilyLocks clears recovered gemini/argon locks while keeping exhausted claude and non-quota locks", async () => {
  const future = new Date(Date.now() + 600_000).toISOString();
  const created = await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    accessToken: "ag-tok-reset",
    refreshToken: "ag-ref-reset",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      antigravityFamilyRateLimitedUntil: {
        gemini: future,
        claude: future,
        argon: future,
      },
    },
  });
  const id = String(created.id);

  try {
    accountFallback.lockModel(
      "antigravity",
      id,
      "gemini-family-lock",
      RateLimitReason.QUOTA_EXHAUSTED,
      600_000
    );
    accountFallback.lockModel(
      "agy",
      id,
      "family:gemini",
      RateLimitReason.QUOTA_EXHAUSTED,
      600_000
    );
    accountFallback.lockModel(
      "antigravity",
      id,
      "gemini-3-flash",
      RateLimitReason.QUOTA_EXHAUSTED,
      600_000
    );
    accountFallback.lockModel(
      "antigravity",
      id,
      "claude-family-lock",
      RateLimitReason.QUOTA_EXHAUSTED,
      600_000
    );
    accountFallback.lockModel(
      "antigravity",
      id,
      "claude-sonnet-4-5",
      RateLimitReason.QUOTA_EXHAUSTED,
      600_000
    );
    accountFallback.lockModel(
      "antigravity",
      id,
      "argon-family-lock",
      RateLimitReason.QUOTA_EXHAUSTED,
      600_000
    );
    accountFallback.lockModel(
      "antigravity",
      id,
      "gemini-4-argon-medium",
      RateLimitReason.QUOTA_EXHAUSTED,
      600_000
    );
    accountFallback.lockExactModel(
      "antigravity",
      id,
      "gemini-3-pro",
      RateLimitReason.SERVER_ERROR,
      600_000
    );

    const updated = await providerLimits.clearRecoveredAntigravityFamilyLocks(
      created as Parameters<typeof providerLimits.clearRecoveredAntigravityFamilyLocks>[0],
      {
        quotas: {
          "gemini-3-flash": { remainingPercentage: 80 },
          "claude-sonnet-4-5": { remainingPercentage: 0 },
          "gemini-4-argon-medium": { remainingPercentage: 50 },
        },
      }
    );

    const updatedLocks = (updated.providerSpecificData as ProviderSpecificDataWithLocks | undefined)
      ?.antigravityFamilyRateLimitedUntil;
    assert.deepEqual(updatedLocks, { claude: future });

    const persisted = (await providersDb.getProviderConnectionById(id)) as {
      providerSpecificData?: ProviderSpecificDataWithLocks;
    };
    assert.deepEqual(persisted.providerSpecificData?.antigravityFamilyRateLimitedUntil, {
      claude: future,
    });

    assert.equal(accountFallback.isModelLocked("antigravity", id, "gemini-family-lock"), false);
    assert.equal(accountFallback.isModelLocked("agy", id, "family:gemini"), false);
    assert.equal(accountFallback.isModelLocked("antigravity", id, "gemini-3-flash"), false);
    assert.equal(accountFallback.isModelLocked("antigravity", id, "argon-family-lock"), false);
    assert.equal(accountFallback.isModelLocked("antigravity", id, "gemini-4-argon-medium"), false);

    assert.equal(accountFallback.isModelLocked("antigravity", id, "claude-family-lock"), true);
    assert.equal(accountFallback.isModelLocked("antigravity", id, "claude-sonnet-4-5"), true);
    assert.equal(accountFallback.isModelLocked("antigravity", id, "gemini-3-pro"), true);
  } finally {
    await providersDb.deleteProviderConnection(id);
  }
});

test("clearRecoveredAntigravityFamilyLocks ignores stale or error usage payloads and evaluates quotaGroups windows", async () => {
  const future = new Date(Date.now() + 600_000).toISOString();
  const created = await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    accessToken: "ag-tok-stale-guard",
    refreshToken: "ag-ref-stale-guard",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      antigravityFamilyRateLimitedUntil: {
        argon: future,
      },
    },
  });
  const id = String(created.id);

  try {
    const connArg = created as Parameters<
      typeof providerLimits.clearRecoveredAntigravityFamilyLocks
    >[0];

    const staleResult = await providerLimits.clearRecoveredAntigravityFamilyLocks(connArg, {
      _stale: true,
      quotas: { "gemini-4-argon-medium": { remainingPercentage: 90 } },
    });
    assert.deepEqual(
      (staleResult.providerSpecificData as ProviderSpecificDataWithLocks | undefined)
        ?.antigravityFamilyRateLimitedUntil,
      { argon: future }
    );

    const errorResult = await providerLimits.clearRecoveredAntigravityFamilyLocks(connArg, {
      message: "Antigravity error: temporary failure",
      quotas: { "gemini-4-argon-medium": { remainingPercentage: 90 } },
    });
    assert.deepEqual(
      (errorResult.providerSpecificData as ProviderSpecificDataWithLocks | undefined)
        ?.antigravityFamilyRateLimitedUntil,
      { argon: future }
    );

    const groupRecovered = await providerLimits.clearRecoveredAntigravityFamilyLocks(connArg, {
      quotas: {},
      quotaGroups: [
        {
          id: "gemini_4_argon",
          windows: { weekly: { remainingPercentage: 65 } },
        },
      ],
    });
    assert.equal(
      (groupRecovered.providerSpecificData as ProviderSpecificDataWithLocks | undefined)
        ?.antigravityFamilyRateLimitedUntil,
      undefined
    );
  } finally {
    await providersDb.deleteProviderConnection(id);
  }
});

test("fetchLiveProviderLimits forces forceRefresh when antigravityFamilyRateLimitedUntil is active and auto-resets recovered family", async () => {
  const future = new Date(Date.now() + 600_000).toISOString();
  const resetTime = new Date(Date.now() + 3_600_000).toISOString();
  const created = await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    accessToken: "ag-tok-live-force",
    refreshToken: "ag-ref-live-force",
    expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    providerSpecificData: {
      projectId: "proj-live-force",
      antigravityFamilyRateLimitedUntil: { gemini: future },
    },
  });
  const id = String(created.id);

  try {
    accountFallback.lockModel(
      "antigravity",
      id,
      "gemini-family-lock",
      RateLimitReason.QUOTA_EXHAUSTED,
      600_000
    );
    accountFallback.lockModel(
      "antigravity",
      id,
      "gemini-4-hydrogen-high",
      RateLimitReason.QUOTA_EXHAUSTED,
      600_000
    );

    // Seed stale 0% cache first with forceRefresh=false; active family lock must bypass cache.
    let callCount = 0;
    await withMockedFetch(
      (async (url) => {
        const urlStr = String(url);
        if (urlStr.includes("loadCodeAssist")) {
          return new Response(JSON.stringify({ currentTier: { id: "free-tier" } }), {
            status: 200,
            headers: { "content-type": "application/json" },
          });
        }
        if (urlStr.includes("retrieveUserQuotaSummary")) {
          return new Response(JSON.stringify({ groups: [] }), {
            status: 200,
            headers: { "content-type": "application/json" },
          });
        }
        if (urlStr.includes("fetchAvailableModels")) {
          callCount += 1;
          return new Response(
            JSON.stringify({
              models: {
                "gemini-4-hydrogen-high": {
                  quotaInfo: { remainingFraction: callCount === 1 ? 0 : 0.75, resetTime },
                },
              },
            }),
            { status: 200, headers: { "content-type": "application/json" } }
          );
        }
        return new Response(JSON.stringify({ buckets: [] }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }) as typeof fetch,
      async () => {
        // First call populates the 60s cache with 0% (lock stays active).
        const first = await providerLimits.fetchLiveProviderLimits(id);
        assert.equal(
          (first.connection.providerSpecificData as ProviderSpecificDataWithLocks | undefined)
            ?.antigravityFamilyRateLimitedUntil?.gemini,
          future
        );

        // Second call (still within 60s cache TTL, forceRefresh=false) must forceRefresh because
        // antigravityFamilyRateLimitedUntil is active, observe 75%, and clear the lock.
        const second = await providerLimits.fetchLiveProviderLimits(id);
        assert.equal(callCount, 2, "active family lock must force live refresh bypassing 60s cache");
        assert.equal(
          (second.connection.providerSpecificData as ProviderSpecificDataWithLocks | undefined)
            ?.antigravityFamilyRateLimitedUntil,
          undefined
        );
        assert.equal(accountFallback.isModelLocked("antigravity", id, "gemini-family-lock"), false);
        assert.equal(
          accountFallback.isModelLocked("antigravity", id, "gemini-4-hydrogen-high"),
          false
        );
      }
    );
  } finally {
    await providersDb.deleteProviderConnection(id);
  }
});
