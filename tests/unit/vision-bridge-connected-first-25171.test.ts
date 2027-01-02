/**
 * Vision Bridge puts the providers the operator connected first (#25171). A provider without an
 * account keeps its place when its local program is installed, and stays as the last resort.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-connected-first-"));
const ZCODE = path.join(TEST_DIR, "zcode");
process.env.DATA_DIR = TEST_DIR;
process.env.ZCODE_BIN = ZCODE;
process.env.ZCODE_SERVER_RUNTIME_ROOT = path.join(TEST_DIR, "no-zcode-runtime");
delete process.env.ZCODE_TRANSPORT;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { PROVIDER_MODELS } = await import("../../open-sse/config/providerModels.ts");
const { resetLocalCliAvailabilityCache } =
  await import("../../src/shared/services/localCliAvailability.ts");
const { hasUsableCredentialsForModel } =
  await import("../../src/lib/guardrails/visionBridgeCredentials.ts");
const { clearSelectionCache, getBestVisionModel } =
  await import("../../src/lib/guardrails/visionBridgeRouter.ts");

// Each pick looks up every registered model, which takes seconds. These tests need four providers.
const registry = { ...PROVIDER_MODELS };
for (const alias of Object.keys(PROVIDER_MODELS)) {
  if (!["opencode-go", "vag", "zc", "mmcode"].includes(alias)) delete PROVIDER_MODELS[alias];
}

test.before(async () => {
  for (const provider of ["opencode-go", "vercel-ai-gateway"]) {
    await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name: `${provider}-connected-first`,
      apiKey: `stub-${provider}`,
      isActive: true,
      testStatus: "active",
      providerSpecificData: {},
    });
  }
});

test.beforeEach(() => {
  delete process.env.ZCODE_TRANSPORT;
  fs.rmSync(ZCODE, { force: true });
  resetLocalCliAvailabilityCache();
  clearSelectionCache();
});

test.after(() => {
  Object.assign(PROVIDER_MODELS, registry);
  clearSelectionCache();
  resetLocalCliAvailabilityCache();
  core.resetDbInstance();
  fs.rmSync(TEST_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

for (const purpose of [undefined, "describe"] as const) {
  const label = purpose ?? "reroute";

  test(`${label}: an installed ZCode keeps the image, not the paid accounts`, async () => {
    fs.writeFileSync(ZCODE, "#!/bin/sh\n", { mode: 0o755 });
    assert.match(String(await getBestVisionModel({ purpose })), /^zc\//);
  });

  test(`${label}: without ZCode, the connected provider comes before one that nobody set up`, async () => {
    assert.match(String(await getBestVisionModel({ purpose })), /^(?:vag|opencode-go)\//);
  });

  test(`${label}: a provider without an account stays as the last resort`, async () => {
    const excludedModels = ["vag", "opencode-go"].flatMap((alias) =>
      PROVIDER_MODELS[alias].map(({ id }) => `${alias}/${id}`)
    );
    assert.match(String(await getBestVisionModel({ purpose, excludedModels })), /^mmcode\//);
  });
}

test("ZCODE_TRANSPORT=gateway needs no local ZCode program", async () => {
  assert.equal(await hasUsableCredentialsForModel("zc/glm-5.3-flash"), false);
  process.env.ZCODE_TRANSPORT = "gateway";
  resetLocalCliAvailabilityCache();
  assert.equal(await hasUsableCredentialsForModel("zc/glm-5.3-flash"), true);
});
