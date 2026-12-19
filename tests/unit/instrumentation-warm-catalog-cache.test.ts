/**
 * Behavioral regression test for warmModelCatalogCache() (src/instrumentation-node.ts).
 *
 * Covers the shared base on password-protected installs, success and failure
 * logging, and the conditional OpenRouter disk-cache warmup.
 *
 * mock.module() is unavailable in this tsx/ESM + Node native test-runner setup
 * (see tests/unit/proxyfetch-undici-retry.test.ts), so globalThis.fetch — a
 * plain mutable global, not a frozen ESM binding — is monkey-patched directly
 * (same pattern as Math.random in tests/unit/apikey-connection-health-check.test.ts).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const originalNodeEnv = process.env.NODE_ENV;
const originalDataDir = process.env.DATA_DIR;
const originalApiKeySecret = process.env.API_KEY_SECRET;
process.env.NODE_ENV = "test";
process.env.API_KEY_SECRET = "warm-catalog-test-api-key-secret";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-warm-catalog-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const apiKeys = await import("../../src/lib/db/apiKeys.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { warmModelCatalogCache, isBackgroundServicesDisabled, shouldStartE2EBatchProcessor } =
  await import("../../src/instrumentation-node.ts");
const {
  getUnifiedModelsResponse,
  getCatalogBaseBuildCountForTests,
  __resetCatalogBuilderRunsForTest,
} = await import("../../src/app/api/v1/models/catalog.ts");
const { aiHordeImageCatalog } = await import("../../open-sse/services/aihordeImageCatalog.ts");

async function resetStorage() {
  apiKeys.resetApiKeyState();
  core.resetDbInstance();
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      if (fs.existsSync(TEST_DATA_DIR)) {
        fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      }
      break;
    } catch (error) {
      const code = (error as { code?: string } | undefined)?.code;
      if ((code === "EBUSY" || code === "EPERM") && attempt < 9) {
        await new Promise((resolve) => setTimeout(resolve, 50 * (attempt + 1)));
      } else {
        throw error;
      }
    }
  }
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.after(async () => {
  apiKeys.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = originalNodeEnv;
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalApiKeySecret === undefined) delete process.env.API_KEY_SECRET;
  else process.env.API_KEY_SECRET = originalApiKeySecret;
});

const REAL_FETCH = globalThis.fetch;
let fetchCallCount = 0;

function isOpenRouterCatalogUrl(input: RequestInfo | URL): boolean {
  const url = String(input instanceof Request ? input.url : input);
  return url.includes("openrouter.ai");
}

/**
 * The catalog refresh also asks OpenRouter for the decisions list
 * (`output_modalities=decisions`). Only the base catalog request proves the warmed cache is reused.
 */
function isBaseOpenRouterCatalogUrl(input: RequestInfo | URL): boolean {
  if (!isOpenRouterCatalogUrl(input)) return false;
  const url = new URL(String(input instanceof Request ? input.url : input));
  return !url.searchParams.has("output_modalities");
}

function installFakeOpenRouterFetch(): void {
  fetchCallCount = 0;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    if (isBaseOpenRouterCatalogUrl(input)) fetchCallCount++;
    return new Response(JSON.stringify({ data: [{ id: "test/fake-model", architecture: {} }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
}

function installFailingOpenRouterFetch(): void {
  fetchCallCount = 0;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    if (isOpenRouterCatalogUrl(input)) fetchCallCount++;
    throw new Error("simulated OpenRouter network failure");
  }) as typeof fetch;
}

function restoreRealFetch(): void {
  globalThis.fetch = REAL_FETCH;
}

test("warmModelCatalogCache warms the OpenRouter catalog once, and a real request with a different apiKey reuses it", async () => {
  await resetStorage();
  installFakeOpenRouterFetch();
  try {
    await providersDb.createProviderConnection({
      provider: "openrouter",
      authType: "apikey",
      name: "test-openrouter",
      apiKey: "sk-or-test",
      isActive: true,
    });

    await warmModelCatalogCache();
    assert.equal(fetchCallCount, 1, "warmup should fetch the base OpenRouter catalog exactly once");

    const key = await apiKeys.createApiKey("OpenRouter warmup client", "warm-catalog-test");
    const realReq = new Request("http://127.0.0.1/v1/models", {
      headers: { Authorization: `Bearer ${key.key}` },
    });
    const response = await getUnifiedModelsResponse(realReq);
    assert.equal(response.status, 200);
    await response.text();
    assert.equal(
      fetchCallCount,
      1,
      "a real request with a different apiKey should reuse the warmed OpenRouter cache, not re-fetch"
    );
  } finally {
    restoreRealFetch();
  }
});

test("warmModelCatalogCache makes no OpenRouter network call when no OpenRouter connection is configured", async () => {
  await resetStorage();
  installFakeOpenRouterFetch();
  try {
    // No openrouter connection created — warmup must not make an
    // unconditional third-party network call for deployments that never use it.
    await warmModelCatalogCache();
    assert.equal(
      fetchCallCount,
      0,
      "warmup should not call the OpenRouter API without a configured connection"
    );
  } finally {
    restoreRealFetch();
  }
});

for (const store of [true, false]) {
  test(`warmModelCatalogCache ${store ? "skips" : "refreshes"} AI Horde in the ${store ? "Store" : "standard"} edition`, async (t) => {
    await resetStorage();
    __resetCatalogBuilderRunsForTest();
    aiHordeImageCatalog.clear();
    t.after(() => aiHordeImageCatalog.clear());
    const env = {
      OMNIROUTE_STORE_EDITION: store ? "1" : "0",
      AIHORDE_CATALOG_BACKGROUND_REFRESH_ENABLED: "false",
    };
    for (const [name, value] of Object.entries(env)) {
      const original = process.env[name];
      process.env[name] = value;
      t.after(() => {
        if (original === undefined) delete process.env[name];
        else process.env[name] = original;
      });
    }
    await providersDb.createProviderConnection({
      provider: "aihorde",
      authType: "apikey",
      name: "test-horde",
      apiKey: "test-horde-key",
      isActive: true,
    });
    const key = await apiKeys.createApiKey("AI Horde warmup client", "warm-catalog-test");
    const request = new Request("http://127.0.0.1/v1/models", {
      headers: { authorization: `Bearer ${key.key}` },
    });
    const ensureFresh = t.mock.method(aiHordeImageCatalog, "ensureFresh");
    const refresh = t.mock.method(aiHordeImageCatalog, "refresh", async () => {});
    let now = Date.now();
    t.mock.method(Date, "now", () => now);

    await warmModelCatalogCache();

    const expectedWarmupCalls = store ? 0 : 1;
    assert.deepEqual(
      [ensureFresh.mock.callCount(), refresh.mock.callCount()],
      [expectedWarmupCalls, expectedWarmupCalls]
    );
    if (store) {
      assert.equal((await getUnifiedModelsResponse(request)).status, 200);
      assert.equal(ensureFresh.mock.callCount(), 0, "the request reuses the warm base");
      now += 60_001;
      let revalidate: (() => Promise<unknown>) | undefined;
      const response = await getUnifiedModelsResponse(
        request,
        {},
        {
          scheduleBackgroundRefresh: (task) => {
            revalidate = task;
          },
        }
      );
      assert.equal(response.status, 200);
      assert.ok(revalidate, "the expired response schedules background revalidation");
      await revalidate();
      assert.equal(ensureFresh.mock.callCount(), 1, "an expired base refreshes Horde on demand");
      assert.equal(refresh.mock.callCount(), 1);
    }
  });
}

test("warmModelCatalogCache never rejects, even when the OpenRouter fetch fails", async () => {
  await resetStorage();
  await providersDb.createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    name: "test-openrouter-failing",
    apiKey: "sk-or-test-fail",
    isActive: true,
  });
  installFailingOpenRouterFetch();
  try {
    await assert.doesNotReject(() => warmModelCatalogCache());
    assert.ok(fetchCallCount > 0, "precondition: the fetch was actually attempted and failed");
  } finally {
    restoreRealFetch();
  }
});

async function captureWarmupLogs(): Promise<string[]> {
  const lines: string[] = [];
  const originalLog = console.log;
  const originalWarn = console.warn;
  console.log = (...args: unknown[]) => {
    lines.push(args.map(String).join(" "));
  };
  console.warn = (...args: unknown[]) => {
    lines.push(args.map(String).join(" "));
  };
  try {
    await warmModelCatalogCache();
  } finally {
    console.log = originalLog;
    console.warn = originalWarn;
  }
  return lines;
}

test("warmModelCatalogCache builds the base and logs success when /v1/models requires auth", async () => {
  await resetStorage();
  const originalPassword = process.env.INITIAL_PASSWORD;
  process.env.INITIAL_PASSWORD = "warmup-test-password";
  try {
    const request = new Request("http://127.0.0.1/v1/models");
    assert.equal((await getUnifiedModelsResponse(request)).status, 401);
    const before = getCatalogBaseBuildCountForTests();
    const lines = await captureWarmupLogs();
    assert.equal(getCatalogBaseBuildCountForTests(), before + 1);
    assert.equal(lines.filter((line) => line === "[STARTUP] Model catalog cache warmed").length, 1);
    const key = await apiKeys.createApiKey("Password-protected warmup client", "warm-catalog-test");
    const response = await getUnifiedModelsResponse(
      new Request(request, { headers: { authorization: `Bearer ${key.key}` } })
    );
    assert.equal(response.status, 200);
    await response.text();
    assert.equal(getCatalogBaseBuildCountForTests(), before + 1);
  } finally {
    if (originalPassword === undefined) delete process.env.INITIAL_PASSWORD;
    else process.env.INITIAL_PASSWORD = originalPassword;
  }
});

test("warmModelCatalogCache warns on a failed base build and never logs it as warmed", async (t) => {
  await resetStorage();
  t.mock.method(
    globalThis,
    "setImmediate",
    () => {
      throw new Error("simulated catalog build failure");
    },
    { times: 1 }
  );
  const lines = await captureWarmupLogs();
  assert.ok(
    lines.some((line) =>
      line.includes(
        "[STARTUP] Model catalog warmup failed (non-fatal): simulated catalog build failure"
      )
    ),
    JSON.stringify(lines)
  );
  assert.ok(!lines.some((line) => line.includes("[STARTUP] Model catalog cache warmed")));
});

test("isBackgroundServicesDisabled correctly parses environment flag values", () => {
  const originalEnv = process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
  try {
    for (const truthyVal of ["1", "true", "TRUE", "yes", "YES", "on", "ON", " true ", " 1 "]) {
      process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES = truthyVal;
      assert.equal(
        isBackgroundServicesDisabled(),
        true,
        `Expected "${truthyVal}" to be parsed as background services disabled`
      );
    }

    for (const falsyVal of ["0", "false", "no", "off", "random", "", undefined]) {
      if (falsyVal === undefined) {
        delete process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
      } else {
        process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES = falsyVal;
      }
      assert.equal(
        isBackgroundServicesDisabled(),
        false,
        `Expected "${falsyVal}" to NOT disable background services`
      );
    }
  } finally {
    if (originalEnv !== undefined) {
      process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES = originalEnv;
    } else {
      delete process.env.OMNIROUTE_DISABLE_BACKGROUND_SERVICES;
    }
  }
});

test("the isolated E2E batch processor requires both explicit test flags", () => {
  const base = {
    NODE_ENV: "development",
    OMNIROUTE_DISABLE_BACKGROUND_SERVICES: "true",
  } as NodeJS.ProcessEnv;

  assert.equal(
    isBackgroundServicesDisabled(base),
    true,
    "the normal background kill switch remains on"
  );
  assert.equal(
    shouldStartE2EBatchProcessor({ ...base, OMNIROUTE_E2E_ENABLE_BATCH_PROCESSOR: "1" }),
    false,
    "the batch flag alone must not enable the E2E exception"
  );
  assert.equal(
    shouldStartE2EBatchProcessor({ ...base, OMNIROUTE_E2E_BOOTSTRAP_MODE: "open" }),
    false,
    "open E2E bootstrap alone must not enable the batch worker"
  );
  assert.equal(
    shouldStartE2EBatchProcessor({
      ...base,
      OMNIROUTE_E2E_BOOTSTRAP_MODE: "open",
      OMNIROUTE_E2E_ENABLE_BATCH_PROCESSOR: "1",
    }),
    true,
    "both explicit E2E flags enable only the isolated batch-worker exception"
  );
  assert.equal(
    shouldStartE2EBatchProcessor({
      ...base,
      NODE_ENV: "production",
      OMNIROUTE_E2E_BOOTSTRAP_MODE: "open",
      OMNIROUTE_E2E_ENABLE_BATCH_PROCESSOR: "1",
    }),
    false,
    "production startup must not enable the E2E exception"
  );
  assert.equal(
    shouldStartE2EBatchProcessor({
      NODE_ENV: "development",
      OMNIROUTE_E2E_BOOTSTRAP_MODE: "open",
      OMNIROUTE_E2E_ENABLE_BATCH_PROCESSOR: "1",
    } as NodeJS.ProcessEnv),
    false,
    "the exception requires the background-services kill switch"
  );
});

// #14076 — registerNodejs() is too heavy to boot in a unit test, so this pins
// the call-site structure instead: the startup warmup must sit INSIDE the
// `if (!isBackgroundServicesDisabled())` block, otherwise
// OMNIROUTE_DISABLE_BACKGROUND_SERVICES=1 still triggers the OpenRouter
// catalog network fetch at boot.
test("registerNodejs only warms the model catalog when background services are enabled", () => {
  const source = fs.readFileSync(
    path.join(import.meta.dirname, "../../src/instrumentation-node.ts"),
    "utf8"
  );
  const registerStart = source.indexOf("export async function registerNodejs(");
  assert.ok(registerStart >= 0, "registerNodejs() must exist");
  const body = source.slice(registerStart);
  const callIndex = body.indexOf("void warmModelCatalogCache();");
  assert.ok(callIndex >= 0, "registerNodejs() must still warm the catalog");
  const gate = "if (!isBackgroundServicesDisabled()) {";
  const gateIndex = body.lastIndexOf(gate, callIndex);
  assert.ok(gateIndex >= 0, "warmModelCatalogCache() must be preceded by the background gate");
  let depth = 0;
  for (let i = gateIndex + gate.length - 1; i < callIndex; i++) {
    if (body[i] === "{") depth++;
    else if (body[i] === "}") depth--;
  }
  assert.ok(depth > 0, "warmModelCatalogCache() must run inside the background-services gate");
});
