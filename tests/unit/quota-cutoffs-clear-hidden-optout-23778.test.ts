import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-quota-optout-23778-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
process.env.JWT_SECRET = "synthetic-jwt-secret-23778";
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-storage-key-23778";

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnectionById } =
  await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const providerByIdRoute = await import("../../src/app/api/providers/[id]/route.ts");
const { shouldApplyQuotaCutoff } = await import("../../src/sse/services/quotaPreflightPolicy.ts");
const { isCodexQuotaFilteringDisabled } =
  await import("../../src/lib/providers/codexQuotaFiltering.ts");
const { getQuotaCheckOptOutState } =
  await import("../../src/lib/providers/quotaPreflightOptOut.ts");
const { resolveQuotaLimitPolicy } = await import("../../src/sse/services/quotaLimitPolicy.ts");
const { evaluateCachedQuotaAvailability } = await import("../../src/lib/usage/availability.ts");

await updateSettings({ requireLogin: true, password: "synthetic-admin-password-hash" });

type StoredConnection = {
  id: string;
  provider: string;
  name: string;
  quotaWindowThresholds: Record<string, number> | null;
  providerSpecificData: Record<string, unknown>;
};

const basePolicy = {
  enabled: false,
  defaultThresholdPercent: 2,
  providerWindowDefaults: {},
};

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function seedConnection(
  provider: string,
  providerSpecificData: Record<string, unknown>,
  quotaWindowThresholds?: Record<string, number> | null
): Promise<StoredConnection> {
  const created = await createProviderConnection({
    provider,
    authType: "oauth",
    name: `${provider}-fixture-${Math.random().toString(36).slice(2, 8)}`,
    email: `${provider}-${Math.random().toString(36).slice(2, 8)}@example.invalid`,
    accessToken: "fixture-access-token",
    refreshToken: "fixture-refresh-token",
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    quotaWindowThresholds: quotaWindowThresholds ?? null,
    providerSpecificData,
  });
  return created as StoredConnection;
}

async function patchConnection(
  id: string,
  body: Record<string, unknown>,
  method: "PATCH" | "PUT" = "PATCH"
): Promise<{ status: number; json: Record<string, unknown>; stored: StoredConnection }> {
  const request = await makeManagementSessionRequest(`http://localhost/api/providers/${id}`, {
    method,
    body,
  });
  const handler = method === "PATCH" ? providerByIdRoute.PATCH : providerByIdRoute.PUT;
  const response = await handler(request, { params: Promise.resolve({ id }) });
  const json = (await response.json()) as Record<string, unknown>;
  const stored = (await getProviderConnectionById(id)) as StoredConnection;
  return { status: response.status, json, stored };
}

test("getQuotaCheckOptOutState inspects opt-out flags generically across providers", () => {
  assert.deepEqual(getQuotaCheckOptOutState(null), {
    quotaPreflightDisabled: false,
    limitPolicyDisabled: false,
    hasAnyOptOut: false,
    reenablePatch: {},
  });
  assert.deepEqual(
    getQuotaCheckOptOutState({ quotaPreflightEnabled: true, limitPolicy: { enabled: true } }),
    {
      quotaPreflightDisabled: false,
      limitPolicyDisabled: false,
      hasAnyOptOut: false,
      reenablePatch: {},
    }
  );
  assert.deepEqual(getQuotaCheckOptOutState({ quotaPreflightEnabled: false }), {
    quotaPreflightDisabled: true,
    limitPolicyDisabled: false,
    hasAnyOptOut: true,
    reenablePatch: { quotaPreflightEnabled: null },
  });
  assert.deepEqual(
    getQuotaCheckOptOutState({
      limitPolicy: { enabled: false, thresholdPercent: 85, windows: ["weekly"] },
    }),
    {
      quotaPreflightDisabled: false,
      limitPolicyDisabled: true,
      hasAnyOptOut: true,
      reenablePatch: {
        limitPolicy: { enabled: true, thresholdPercent: 85, windows: ["weekly"] },
      },
    }
  );
  assert.deepEqual(
    getQuotaCheckOptOutState({ quotaPreflightEnabled: false, limitPolicy: { enabled: false } }),
    {
      quotaPreflightDisabled: true,
      limitPolicyDisabled: true,
      hasAnyOptOut: true,
      reenablePatch: { quotaPreflightEnabled: null, limitPolicy: { enabled: true } },
    }
  );
});

for (const provider of ["claude", "antigravity", "ollama-cloud"] as const) {
  test(`PATCH non-empty quotaWindowThresholds clears stale quotaPreflightEnabled:false for ${provider}`, async () => {
    const conn = await seedConnection(provider, {
      quotaPreflightEnabled: false,
      workspaceId: `ws-${provider}`,
    });
    assert.equal(shouldApplyQuotaCutoff(provider, conn, basePolicy), false);

    const { status, stored } = await patchConnection(conn.id, {
      quotaWindowThresholds: { weekly: 10 },
    });
    assert.equal(status, 200);
    assert.deepEqual(stored.quotaWindowThresholds, { weekly: 10 });
    assert.equal(stored.providerSpecificData.quotaPreflightEnabled, undefined);
    assert.equal(stored.providerSpecificData.workspaceId, `ws-${provider}`);
    assert.equal(shouldApplyQuotaCutoff(provider, stored, basePolicy), true);

    if (provider === "ollama-cloud") {
      const verdict = evaluateCachedQuotaAvailability(
        stored,
        {
          fetchedAt: new Date().toISOString(),
          quotas: { weekly: { remainingPercentage: 5, resetAt: "2099-02-01T00:00:00Z" } },
        },
        basePolicy
      );
      assert.equal(verdict.usable, false);
      assert.equal(verdict.blockers.length > 0, true);
    }
  });
}

test("PATCH non-empty quotaWindowThresholds clears stale quotaPreflightEnabled:false for Codex and disables isCodexQuotaFilteringDisabled", async () => {
  const conn = await seedConnection("codex", {
    quotaPreflightEnabled: false,
    limitPolicy: { enabled: false },
    workspaceId: "ws-codex-23778",
  });
  assert.equal(isCodexQuotaFilteringDisabled("codex", conn.providerSpecificData), true);
  assert.equal(shouldApplyQuotaCutoff("codex", conn, basePolicy), false);

  const { status, stored } = await patchConnection(conn.id, {
    quotaWindowThresholds: { weekly: 10 },
  });
  assert.equal(status, 200);
  assert.deepEqual(stored.quotaWindowThresholds, { weekly: 10 });
  assert.equal(stored.providerSpecificData.quotaPreflightEnabled, undefined);
  assert.equal(stored.providerSpecificData.workspaceId, "ws-codex-23778");
  assert.equal(isCodexQuotaFilteringDisabled("codex", stored.providerSpecificData), false);
  assert.equal(shouldApplyQuotaCutoff("codex", stored, basePolicy), true);

  const verdict = evaluateCachedQuotaAvailability(
    stored,
    {
      fetchedAt: new Date().toISOString(),
      quotas: { weekly: { remainingPercentage: 5, resetAt: "2099-02-01T00:00:00Z" } },
    },
    basePolicy
  );
  assert.equal(verdict.usable, false);
});

test("PATCH with quotaWindowThresholds and unrelated providerSpecificData still clears stale quotaPreflightEnabled:false", async () => {
  const conn = await seedConnection("claude", {
    quotaPreflightEnabled: false,
    workspaceId: "ws-partial",
  });

  const { status, stored } = await patchConnection(conn.id, {
    quotaWindowThresholds: { session: 0 },
    providerSpecificData: { tag: "prod" },
  });
  assert.equal(status, 200);
  assert.deepEqual(stored.quotaWindowThresholds, { session: 0 });
  assert.equal(stored.providerSpecificData.quotaPreflightEnabled, undefined);
  assert.equal(stored.providerSpecificData.tag, "prod");
  assert.equal(stored.providerSpecificData.workspaceId, "ws-partial");
});

test("clearing stale quotaPreflightEnabled:false works even when it was the only key in providerSpecificData", async () => {
  const conn = await seedConnection("claude", { quotaPreflightEnabled: false });
  const { status, stored } = await patchConnection(
    conn.id,
    { quotaWindowThresholds: { weekly: 15 } },
    "PUT"
  );
  assert.equal(status, 200);
  assert.equal(stored.providerSpecificData.quotaPreflightEnabled, undefined);
  assert.deepEqual(stored.quotaWindowThresholds, { weekly: 15 });
});

test("explicit API opt-out in the same request preserves #2844 and #15574 contracts for Codex and non-Codex", async () => {
  const claude = await seedConnection("claude", { quotaPreflightEnabled: false });
  const claudeRes = await patchConnection(claude.id, {
    quotaWindowThresholds: { weekly: 10 },
    providerSpecificData: { quotaPreflightEnabled: false },
  });
  assert.equal(claudeRes.status, 200);
  assert.deepEqual(claudeRes.stored.quotaWindowThresholds, { weekly: 10 });
  assert.equal(claudeRes.stored.providerSpecificData.quotaPreflightEnabled, false);
  assert.equal(shouldApplyQuotaCutoff("claude", claudeRes.stored, basePolicy), false);

  const codex = await seedConnection("codex", {
    quotaPreflightEnabled: false,
    limitPolicy: { enabled: false },
  });
  const codexRes = await patchConnection(codex.id, {
    quotaWindowThresholds: { weekly: 10 },
    providerSpecificData: { quotaPreflightEnabled: false, limitPolicy: { enabled: false } },
  });
  assert.equal(codexRes.status, 200);
  assert.equal(codexRes.stored.providerSpecificData.quotaPreflightEnabled, false);
  assert.deepEqual(codexRes.stored.providerSpecificData.limitPolicy, { enabled: false });
  assert.equal(isCodexQuotaFilteringDisabled("codex", codexRes.stored.providerSpecificData), true);
  assert.equal(shouldApplyQuotaCutoff("codex", codexRes.stored, basePolicy), false);
});

test("explicit quotaPreflightEnabled:true alongside quotaWindowThresholds is preserved", async () => {
  const conn = await seedConnection("claude", { quotaPreflightEnabled: false });
  const { status, stored } = await patchConnection(conn.id, {
    quotaWindowThresholds: { weekly: 10 },
    providerSpecificData: { quotaPreflightEnabled: true },
  });
  assert.equal(status, 200);
  assert.equal(stored.providerSpecificData.quotaPreflightEnabled, true);
});

test("clearing cutoffs, empty threshold maps, or unrelated edits do not silently remove quotaPreflightEnabled:false", async () => {
  const conn = await seedConnection(
    "claude",
    { quotaPreflightEnabled: false },
    { weekly: 10, session: 5 }
  );

  for (const body of [
    { name: "renamed-account" },
    { quotaWindowThresholds: {} },
    { quotaWindowThresholds: { weekly: null } },
    { quotaWindowThresholds: null },
  ]) {
    const res = await patchConnection(conn.id, body);
    assert.equal(res.status, 200);
    assert.equal(
      res.stored.providerSpecificData.quotaPreflightEnabled,
      false,
      `opt-out must survive ${JSON.stringify(body)}`
    );
  }
});

test("reenablePatch preserves configured limitPolicy windows/thresholdPercent and re-enables enforcement for Codex and non-Codex", async () => {
  const claude = await seedConnection("claude", {
    quotaPreflightEnabled: false,
    limitPolicy: { enabled: false, thresholdPercent: 85, windows: ["weekly"] },
    workspaceId: "ws-claude-reenable",
  });
  const claudeOptOut = getQuotaCheckOptOutState(claude.providerSpecificData);
  const claudeRes = await patchConnection(
    claude.id,
    { providerSpecificData: claudeOptOut.reenablePatch },
    "PUT"
  );
  assert.equal(claudeRes.status, 200);
  assert.equal(claudeRes.stored.providerSpecificData.quotaPreflightEnabled, undefined);
  assert.deepEqual(claudeRes.stored.providerSpecificData.limitPolicy, {
    enabled: true,
    thresholdPercent: 85,
    windows: ["weekly"],
  });
  assert.deepEqual(resolveQuotaLimitPolicy("claude", claudeRes.stored.providerSpecificData), {
    enabled: true,
    thresholdPercent: 85,
    windows: ["weekly"],
  });

  const codex = await seedConnection("codex", {
    quotaPreflightEnabled: false,
    limitPolicy: { enabled: false, thresholdPercent: 90, windows: ["session", "weekly"] },
    allowPaidCredits: true,
    workspaceId: "ws-codex-reenable",
  });
  assert.equal(isCodexQuotaFilteringDisabled("codex", codex.providerSpecificData), true);
  const codexOptOut = getQuotaCheckOptOutState(codex.providerSpecificData);
  const codexRes = await patchConnection(
    codex.id,
    { providerSpecificData: codexOptOut.reenablePatch },
    "PUT"
  );
  assert.equal(codexRes.status, 200);
  assert.equal(codexRes.stored.providerSpecificData.quotaPreflightEnabled, undefined);
  assert.deepEqual(codexRes.stored.providerSpecificData.limitPolicy, {
    enabled: true,
    thresholdPercent: 90,
    windows: ["session", "weekly"],
  });
  assert.equal(codexRes.stored.providerSpecificData.allowPaidCredits, true);
  assert.equal(isCodexQuotaFilteringDisabled("codex", codexRes.stored.providerSpecificData), false);
});

test("explicit null patch clears quotaPreflightEnabled and limitPolicy without restoring via carryMissingKeys", async () => {
  const conn = await seedConnection("codex", {
    quotaPreflightEnabled: false,
    limitPolicy: { enabled: false },
    allowPaidCredits: true,
    workspaceId: "ws-reenable",
  });
  assert.equal(isCodexQuotaFilteringDisabled("codex", conn.providerSpecificData), true);

  const { status, stored } = await patchConnection(
    conn.id,
    { providerSpecificData: { quotaPreflightEnabled: null, limitPolicy: null } },
    "PUT"
  );
  assert.equal(status, 200);
  assert.equal(stored.providerSpecificData.quotaPreflightEnabled, undefined);
  assert.equal(stored.providerSpecificData.limitPolicy, undefined);
  assert.equal(stored.providerSpecificData.allowPaidCredits, true);
  assert.equal(stored.providerSpecificData.workspaceId, "ws-reenable");
  assert.equal(isCodexQuotaFilteringDisabled("codex", stored.providerSpecificData), false);
});
