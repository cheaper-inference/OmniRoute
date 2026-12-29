import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-quota-optout-23778-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
process.env.JWT_SECRET = randomBytes(32).toString("hex");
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

type Stored = {
  id: string;
  provider: string;
  quotaWindowThresholds: Record<string, number> | null;
  providerSpecificData: Record<string, unknown>;
};

const basePolicy = { enabled: false, defaultThresholdPercent: 2, providerWindowDefaults: {} };
let seq = 0;

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function seed(
  provider: string,
  providerSpecificData: Record<string, unknown>,
  quotaWindowThresholds: Record<string, number> | null = null
): Promise<Stored> {
  const n = ++seq;
  return (await createProviderConnection({
    provider,
    authType: "oauth",
    name: `${provider}-${n}`,
    email: `${provider}-${n}@example.invalid`,
    accessToken: "fixture-access-token",
    refreshToken: "fixture-refresh-token",
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    quotaWindowThresholds,
    providerSpecificData,
  })) as Stored;
}

async function patch(id: string, body: Record<string, unknown>, method: "PATCH" | "PUT" = "PATCH") {
  const req = await makeManagementSessionRequest(`http://localhost/api/providers/${id}`, {
    method,
    body,
  });
  const res = await (method === "PATCH" ? providerByIdRoute.PATCH : providerByIdRoute.PUT)(req, {
    params: Promise.resolve({ id }),
  });
  assert.equal(res.status, 200);
  return (await getProviderConnectionById(id)) as Stored;
}

test("getQuotaCheckOptOutState builds minimal re-enable patches across providers", () => {
  assert.equal(getQuotaCheckOptOutState(null).hasAnyOptOut, false);
  assert.equal(
    getQuotaCheckOptOutState({ quotaPreflightEnabled: true, limitPolicy: { enabled: true } })
      .hasAnyOptOut,
    false
  );
  assert.deepEqual(getQuotaCheckOptOutState({ quotaPreflightEnabled: false }).reenablePatch, {
    quotaPreflightEnabled: null,
  });
  assert.deepEqual(
    getQuotaCheckOptOutState({
      quotaPreflightEnabled: false,
      limitPolicy: { enabled: false, thresholdPercent: 85, windows: ["weekly"] },
    }).reenablePatch,
    {
      quotaPreflightEnabled: null,
      limitPolicy: { enabled: true, thresholdPercent: 85, windows: ["weekly"] },
    }
  );
});

for (const provider of ["claude", "antigravity", "ollama-cloud", "codex"] as const) {
  test(`PATCH non-empty quotaWindowThresholds clears stale quotaPreflightEnabled:false for ${provider}`, async () => {
    const psd =
      provider === "codex"
        ? { quotaPreflightEnabled: false, limitPolicy: { enabled: false }, workspaceId: "ws-1" }
        : { quotaPreflightEnabled: false, workspaceId: "ws-1" };
    const conn = await seed(provider, psd);
    assert.equal(shouldApplyQuotaCutoff(provider, conn, basePolicy), false);
    if (provider === "codex")
      assert.equal(isCodexQuotaFilteringDisabled("codex", conn.providerSpecificData), true);

    const stored = await patch(conn.id, { quotaWindowThresholds: { weekly: 10 } });
    assert.deepEqual(stored.quotaWindowThresholds, { weekly: 10 });
    assert.equal(stored.providerSpecificData.quotaPreflightEnabled, undefined);
    assert.equal(stored.providerSpecificData.workspaceId, "ws-1");
    assert.equal(shouldApplyQuotaCutoff(provider, stored, basePolicy), true);

    if (provider === "codex" || provider === "ollama-cloud") {
      if (provider === "codex")
        assert.equal(isCodexQuotaFilteringDisabled("codex", stored.providerSpecificData), false);
      const verdict = evaluateCachedQuotaAvailability(
        stored,
        {
          fetchedAt: new Date().toISOString(),
          quotas: { weekly: { remainingPercentage: 5, resetAt: "2099-02-01T00:00:00Z" } },
        },
        basePolicy
      );
      assert.equal(verdict.usable, false);
    }
  });
}

test("PATCH clears stale opt-out for 0% threshold, partial PSD, and single-key PSD", async () => {
  const partial = await seed("claude", { quotaPreflightEnabled: false, workspaceId: "ws-p" });
  const updatedPartial = await patch(partial.id, {
    quotaWindowThresholds: { session: 0 },
    providerSpecificData: { tag: "prod" },
  });
  assert.equal(updatedPartial.providerSpecificData.quotaPreflightEnabled, undefined);
  assert.equal(updatedPartial.providerSpecificData.tag, "prod");
  assert.equal(updatedPartial.providerSpecificData.workspaceId, "ws-p");

  const singleKey = await seed("claude", { quotaPreflightEnabled: false });
  const updatedSingle = await patch(singleKey.id, { quotaWindowThresholds: { weekly: 15 } }, "PUT");
  assert.equal(updatedSingle.providerSpecificData.quotaPreflightEnabled, undefined);
  assert.deepEqual(updatedSingle.quotaWindowThresholds, { weekly: 15 });
});

test("explicit API opt-out (#2844/#15574), explicit true, and non-cutoff edits preserve quotaPreflightEnabled", async () => {
  const claude = await seed("claude", { quotaPreflightEnabled: false });
  const keptFalse = await patch(claude.id, {
    quotaWindowThresholds: { weekly: 10 },
    providerSpecificData: { quotaPreflightEnabled: false },
  });
  assert.equal(keptFalse.providerSpecificData.quotaPreflightEnabled, false);
  assert.equal(shouldApplyQuotaCutoff("claude", keptFalse, basePolicy), false);

  const keptTrue = await patch(claude.id, {
    quotaWindowThresholds: { weekly: 10 },
    providerSpecificData: { quotaPreflightEnabled: true },
  });
  assert.equal(keptTrue.providerSpecificData.quotaPreflightEnabled, true);

  const preEnabled = await seed("claude", { quotaPreflightEnabled: true });
  const stayedTrue = await patch(preEnabled.id, { quotaWindowThresholds: { weekly: 15 } });
  assert.equal(stayedTrue.providerSpecificData.quotaPreflightEnabled, true);

  const codex = await seed("codex", {
    quotaPreflightEnabled: false,
    limitPolicy: { enabled: false },
  });
  const codexKept = await patch(codex.id, {
    quotaWindowThresholds: { weekly: 10 },
    providerSpecificData: { quotaPreflightEnabled: false, limitPolicy: { enabled: false } },
  });
  assert.equal(isCodexQuotaFilteringDisabled("codex", codexKept.providerSpecificData), true);

  const untouched = await seed("claude", { quotaPreflightEnabled: false }, { weekly: 10 });
  for (const body of [
    { name: "renamed" },
    { quotaWindowThresholds: {} },
    { quotaWindowThresholds: { weekly: null } },
    { quotaWindowThresholds: null },
  ]) {
    const res = await patch(untouched.id, body);
    assert.equal(res.providerSpecificData.quotaPreflightEnabled, false);
  }
});

test("reenablePatch clears quotaPreflightEnabled and re-enables limitPolicy while preserving windows/threshold", async () => {
  for (const provider of ["claude", "codex"] as const) {
    const conn = await seed(provider, {
      quotaPreflightEnabled: false,
      limitPolicy: { enabled: false, thresholdPercent: 85, windows: ["weekly"] },
      allowPaidCredits: true,
    });
    const stored = await patch(
      conn.id,
      { providerSpecificData: getQuotaCheckOptOutState(conn.providerSpecificData).reenablePatch },
      "PUT"
    );
    assert.equal(stored.providerSpecificData.quotaPreflightEnabled, undefined);
    assert.equal(stored.providerSpecificData.allowPaidCredits, true);
    assert.deepEqual(stored.providerSpecificData.limitPolicy, {
      enabled: true,
      thresholdPercent: 85,
      windows: ["weekly"],
    });
    assert.equal(resolveQuotaLimitPolicy(provider, stored.providerSpecificData).enabled, true);
    if (provider === "codex") {
      assert.equal(isCodexQuotaFilteringDisabled("codex", stored.providerSpecificData), false);
    }
  }
});
