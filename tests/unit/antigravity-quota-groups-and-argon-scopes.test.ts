import test from "node:test";
import assert from "node:assert/strict";

// Load usage.ts up-front so proxyFetch initialization completes before fetch mocks.
await import("../../open-sse/services/usage.ts");

const { getAntigravityUsage } = await import("../../open-sse/services/usage/antigravity.ts");
const { availabilityScopes } = await import("../../src/lib/usage/availabilityScopes.ts");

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
});

type QuotaGroupWindow = {
  quotaSource?: string;
  remainingPercentage?: number;
};

type QuotaGroupEntry = {
  id?: string;
  models?: string[];
  windows?: {
    weekly?: QuotaGroupWindow;
    session?: QuotaGroupWindow;
  };
};

test("getAntigravityUsage preserves gemini_4_argon and additively synthesizes missing quotaGroups", async () => {
  const resetTime = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  await withMockedFetch(
    (async (url) => {
      const urlStr = String(url);
      if (urlStr.includes("loadCodeAssist")) {
        return new Response(
          JSON.stringify({
            currentTier: { id: "g1-ultra-tier" },
            cloudaicompanionProject: "proj-argon-1",
          }),
          { status: 200, headers: { "content-type": "application/json" } }
        );
      }
      if (urlStr.includes("retrieveUserQuotaSummary")) {
        // Partial summary: only gemini_4_argon returned; gemini and claude_gpt missing.
        return new Response(
          JSON.stringify({
            groups: [
              {
                groupId: "gemini_4_argon",
                displayName: "Gemini 4 Argon",
                buckets: [
                  {
                    bucketId: "gemini-argon-wtu-weekly",
                    window: "weekly",
                    remaining: { remainingFraction: 0.65, resetTime },
                  },
                ],
              },
            ],
          }),
          { status: 200, headers: { "content-type": "application/json" } }
        );
      }
      if (urlStr.includes("fetchAvailableModels")) {
        return new Response(
          JSON.stringify({
            models: {
              "gemini-3-flash": { quotaInfo: { remainingFraction: 0.8, resetTime } },
              "claude-sonnet-4-5": { quotaInfo: { remainingFraction: 0.4, resetTime } },
              "gemini-4-argon-medium": { quotaInfo: { remainingFraction: 0.65, resetTime } },
            },
          }),
          { status: 200, headers: { "content-type": "application/json" } }
        );
      }
      if (urlStr.includes("retrieveUserQuota")) {
        return new Response(JSON.stringify({ buckets: [] }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }
      return new Response("not found", { status: 404 });
    }) as typeof fetch,
    async () => {
      const usage = await getAntigravityUsage(
        "antigravity",
        "tok-additive-partial-1",
        { projectId: "proj-argon-1" },
        "proj-argon-1",
        "conn-additive-partial-1",
        { forceRefresh: true, includeWeeklySummary: true }
      );
      assert.ok(Array.isArray(usage.quotaGroups));
      const groups = usage.quotaGroups as QuotaGroupEntry[];
      assert.equal(groups.length, 3);

      const argon = groups.find((g) => g.id === "gemini_4_argon");
      assert.ok(argon, "gemini_4_argon group must be preserved");
      assert.equal(argon.windows?.weekly?.quotaSource, "retrieveUserQuotaSummary");
      assert.equal(argon.windows?.weekly?.remainingPercentage, 65);
      assert.deepEqual(argon.models, ["gemini-4-argon-medium"]);

      const gemini = groups.find((g) => g.id === "gemini");
      assert.ok(gemini, "missing gemini group must be synthesized");
      assert.equal(gemini.windows?.session?.quotaSource, "synthesizedFromModels");
      assert.equal(gemini.windows?.session?.remainingPercentage, 80);
      assert.deepEqual(gemini.models, ["gemini-3-flash"]);

      const claude = groups.find((g) => g.id === "claude_gpt");
      assert.ok(claude, "missing claude_gpt group must be synthesized");
      assert.equal(claude.windows?.session?.quotaSource, "synthesizedFromModels");
      assert.equal(claude.windows?.session?.remainingPercentage, 40);
      assert.deepEqual(claude.models, ["claude-sonnet-4-5"]);
    }
  );
});

test("getAntigravityUsage synthesizes gemini_4_argon only when argon models exist in quotas", async () => {
  const resetTime = new Date(Date.now() + 60 * 60 * 1000).toISOString();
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
        return new Response(
          JSON.stringify({
            models: {
              "gemini-3-flash": { quotaInfo: { remainingFraction: 0.9, resetTime } },
              "claude-sonnet-4-5": { quotaInfo: { remainingFraction: 0.5, resetTime } },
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
      const usage = await getAntigravityUsage(
        "agy",
        "tok-no-argon-1",
        undefined,
        undefined,
        "conn-no-argon-1",
        { forceRefresh: true }
      );
      const groups = usage.quotaGroups as QuotaGroupEntry[];
      assert.deepEqual(
        groups.map((g) => g.id),
        ["gemini", "claude_gpt"]
      );
    }
  );
});

test("availabilityScopes maps gemini_4_argon to argon family, additively synthesizes missing groups, and preserves familyCooldowns inference", () => {
  const scopes = availabilityScopes("antigravity", {
    quotaGroups: [{ id: "gemini_4_argon", models: [] }],
    quotas: {
      gemini_4_argon_weekly: { remainingPercentage: 70 },
      argon_weekly: { remainingPercentage: 70 },
      "gemini-4-argon-medium": { remainingPercentage: 70 },
      "claude-sonnet-4-5": { remainingPercentage: 50 },
      claude_gpt_session: { remainingPercentage: 50 },
    },
  });

  const groupScopes = scopes.filter((s) => s.kind === "group");
  const argon = groupScopes.find((s) => s.id === "gemini_4_argon");
  assert.ok(argon, "gemini_4_argon group scope must exist");
  assert.ok(argon.models?.includes("gemini-4-argon-medium"));
  assert.deepEqual(argon.windows, ["gemini_4_argon_weekly", "argon_weekly"]);

  const claude = groupScopes.find((s) => s.id === "claude_gpt");
  assert.ok(claude, "missing claude_gpt group must be additively synthesized from quotas");
  assert.deepEqual(claude.models, ["claude-sonnet-4-5"]);
  assert.deepEqual(claude.windows, ["claude_gpt_session"]);

  // Preserve familyCooldowns inference when quotaGroups and quotas are empty.
  const cooldownScopes = availabilityScopes(
    "antigravity",
    { quotas: {} },
    { argon: new Date(Date.now() + 60_000).toISOString() }
  );
  const cooldownGroups = cooldownScopes.filter((s) => s.kind === "group").map((s) => s.id);
  assert.ok(cooldownGroups.includes("gemini"));
  assert.ok(cooldownGroups.includes("claude_gpt"));
  assert.ok(cooldownGroups.includes("gemini_4_argon"));
});

test("availabilityScopes excludes gemini_4_argon_* windows from regular gemini evidence", () => {
  const scopes = availabilityScopes("antigravity", {
    quotaGroups: [{ id: "gemini_4_argon", models: ["gemini-4-argon-medium"] }],
    quotas: {
      gemini_4_argon_weekly: { remainingPercentage: 70 },
      argon_weekly: { remainingPercentage: 70 },
      "gemini-4-argon-medium": { remainingPercentage: 70 },
    },
  });
  const groupIds = scopes.filter((s) => s.kind === "group").map((s) => s.id);
  assert.deepEqual(groupIds, ["gemini_4_argon"]);
});

test("getAntigravityUsage resets synthesized quota group percentage when resetAt has passed", async () => {
  const pastReset = "2020-01-01T00:00:00Z";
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
        return new Response(
          JSON.stringify({
            models: {
              "gemini-3-flash": { quotaInfo: { remainingFraction: 0.2, resetTime: pastReset } },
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
      const usage = await getAntigravityUsage(
        "antigravity",
        "tok-expired-reset-1",
        undefined,
        undefined,
        "conn-expired-reset-1",
        { forceRefresh: true }
      );
      const groups = usage.quotaGroups as QuotaGroupEntry[];
      const gemini = groups.find((g) => g.id === "gemini");
      assert.ok(gemini);
      assert.equal(gemini.windows?.session?.remainingPercentage, 100);
    }
  );
});
