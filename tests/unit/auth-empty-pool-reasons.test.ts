import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import pino from "pino";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-auth-pool-reasons-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "auth-pool-reasons-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const auth = await import("../../src/sse/services/auth.ts");
const { setQuotaCache } = await import("../../src/domain/quotaCache.ts");
const { logger: rootLogger } = await import("../../src/shared/utils/logger.ts");

type Selection = {
  allRateLimited?: boolean;
  connectionId?: string;
  lastError?: string | null;
  rejectReasons?: Record<string, number>;
};

async function select(...args: Parameters<typeof auth.getProviderCredentials>) {
  return (await auth.getProviderCredentials(...args)) as Selection;
}

async function resetStorage() {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seed(name: string, overrides: Record<string, unknown> = {}) {
  const created = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name,
    apiKey: `sk-${name}`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  if (Object.keys(overrides).length > 0) {
    await providersDb.updateProviderConnection(created.id, overrides);
  }
  return created.id as string;
}

test.beforeEach(resetStorage);
test.after(async () => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("an empty pool reports how many connections each filter class removed", async () => {
  await seed("cooled", { rateLimitedUntil: new Date(Date.now() + 60_000).toISOString() });
  await seed("cooled-too", { rateLimitedUntil: new Date(Date.now() + 90_000).toISOString() });
  await seed("banned", { testStatus: "banned" });
  const skipped = await seed("skipped");

  const result = await select("openai", skipped);

  assert.equal(result.allRateLimited, true);
  assert.deepEqual(result.rejectReasons, { excluded: 1, rateLimited: 2, terminalStatus: 1 });
});

test("reject reasons carry class names and counts only", async () => {
  const id = await seed("cooled", {
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
  });

  const result = await select("openai");

  assert.deepEqual(result.rejectReasons, { rateLimited: 1 });
  assert.ok(!JSON.stringify(result.rejectReasons).includes(id), "no connection id in the summary");
});

/** AUTH log lines written while `run` executes. */
async function captureAuthLog(run: () => Promise<unknown>): Promise<string[]> {
  const stream = (rootLogger as unknown as Record<symbol, { write: (line: string) => unknown }>)[
    pino.symbols.streamSym
  ];
  const originalWrite = stream.write;
  const lines: string[] = [];
  stream.write = function (line: string) {
    lines.push(line);
    return originalWrite.call(this, line);
  };
  try {
    await run();
  } finally {
    stream.write = originalWrite;
  }
  return lines
    .map((line) => JSON.parse(line) as { tag?: string; msg?: string })
    .filter((entry) => entry.tag === "AUTH")
    .map((entry) => entry.msg ?? "");
}

const QUOTA_POLICY = { limitPolicy: { enabled: true, thresholdPercent: 75, windows: ["daily"] } };

async function seedOverQuota(name: string) {
  const id = await seed(name, { providerSpecificData: QUOTA_POLICY });
  setQuotaCache(id, "openai", {
    daily: {
      remainingPercentage: 10,
      resetAt: new Date(Date.now() + 60_000).toISOString(),
    },
  });
  return id;
}

async function quotaPolicyLine() {
  let result: Selection = {};
  const messages = await captureAuthLog(async () => {
    result = await select("openai", null, null, "gpt-4o");
  });
  const lines = messages.filter((message) => message.includes("quota policy filtered"));
  assert.equal(lines.length, 1);
  return { line: lines[0], result };
}

test("quota policy exhaustion also logs the accounts removed before the quota check", async () => {
  await seedOverQuota("over-quota");
  const ids = [
    await seed("no-model", { providerSpecificData: { excludedModels: ["gpt-4o"] } }),
    await seed("cooled", { rateLimitedUntil: new Date(Date.now() + 60_000).toISOString() }),
    await seed("peak", {
      providerSpecificData: {
        peakHourProtection: {
          enabled: true,
          mode: "block",
          windows: [
            { startUtc: "00:00", endUtc: "12:00" },
            { startUtc: "12:00", endUtc: "00:00" },
          ],
        },
      },
    }),
  ];

  const { line, result } = await quotaPolicyLine();

  assert.match(String(result.lastError), /configured quota threshold/);
  assert.match(line, /quota policy filtered 1 account\(s\): /);
  assert.ok(
    line.endsWith(" | pre-filtered: modelExcluded=1, peakHourProtected=1, rateLimited=1"),
    line
  );
  for (const id of ids) assert.ok(!line.includes(id.slice(0, 8)), "counts only, no connection id");
});

test("quota policy exhaustion logs no pre-filtered summary when every account reached it", async () => {
  await seedOverQuota("over-quota");
  await seedOverQuota("over-quota-too");

  const { line, result } = await quotaPolicyLine();

  assert.match(String(result.lastError), /configured quota threshold/);
  assert.match(line, /quota policy filtered 2 account\(s\): /);
  assert.doesNotMatch(line, /pre-filtered/);
});

test("the pre-filtered summary stays out of the log while an account is still usable", async () => {
  await seedOverQuota("over-quota");
  await seed("no-model", { providerSpecificData: { excludedModels: ["gpt-4o"] } });
  const usable = await seed("usable");

  const { line, result } = await quotaPolicyLine();

  assert.equal(result.connectionId, usable);
  assert.doesNotMatch(line, /pre-filtered/);
});
