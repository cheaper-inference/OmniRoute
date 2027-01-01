/**
 * Regression test for #25171:
 * 1. `opencode-go/deepseek-v4.1-flash`, `opencode-go/deepseek-flash`, and
 *    `vercel-ai-gateway/deepseek/deepseek-v4.1-flash-1214` (plus sibling
 *    v4.1-flash variants) must resolve `supportsVision: true` without
 *    globalizing a DeepSeek name heuristic to unverified gateways or
 *    overriding explicit `supportsVision: false` declarations.
 * 2. Vision Bridge auto-target selection must exclude unavailable local-CLI
 *    no-auth providers (`zcode`/`zc`, `auggie`/`aug`) when their binary/runtime
 *    is missing on the host, and prefer operator-connected providers over
 *    unconnected synthetic no-auth providers on whole-request reroutes.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-25171-"));
const ENV_KEYS = [
  "DATA_DIR",
  "ZCODE_BIN",
  "ZCODE_SERVER_RUNTIME_ROOT",
  "ZCODE_SERVER_NODE",
  "ZCODE_SERVER_ENTRY",
  "AUGGIE_BIN",
  "CLI_AUGGIE_BIN",
] as const;
const ORIGINAL_ENV = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));
for (const key of ENV_KEYS) delete process.env[key];
process.env.DATA_DIR = TEST_DIR;

const FAKE_ZCODE_BIN = path.join(TEST_DIR, "zcode");
process.env.ZCODE_BIN = FAKE_ZCODE_BIN;
process.env.ZCODE_SERVER_RUNTIME_ROOT = path.join(TEST_DIR, "no-zcode-runtime");
process.env.AUGGIE_BIN = path.join(TEST_DIR, "no-auggie");

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { opencode_goProvider } =
  await import("../../open-sse/config/providers/registry/opencode/go/index.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");
const { isVisionModelId } = await import("../../src/shared/constants/visionModels.ts");
const { resetLocalCliAvailabilityCache } =
  await import("../../src/shared/services/localCliAvailability.ts");
const {
  getUsableConnectionsForModel,
  hasUsableCredentialsForModel,
  isUnavailableLocalCliProvider,
} = await import("../../src/lib/guardrails/visionBridgeCredentials.ts");
const { clearSelectionCache, getBestVisionModel } =
  await import("../../src/lib/guardrails/visionBridgeRouter.ts");
const { VisionBridgeGuardrail } = await import("../../src/lib/guardrails/visionBridge.ts");
const { resetGuardrailsForTests } = await import("../../src/lib/guardrails/registry.ts");

function writeFakeBinary(filePath: string): void {
  fs.writeFileSync(filePath, "#!/bin/sh\n", { mode: 0o755 });
}

test.beforeEach(async () => {
  resetGuardrailsForTests({ registerDefaults: false });
  clearSelectionCache();
  resetLocalCliAvailabilityCache();
  fs.rmSync(FAKE_ZCODE_BIN, { force: true });
  const existing = await providersDb.getProviderConnections({});
  if (existing.length > 0) {
    await providersDb.deleteProviderConnections(existing.map((c) => String(c.id)));
  }
});

test.after(() => {
  clearSelectionCache();
  resetLocalCliAvailabilityCache();
  core.resetDbInstance();
  for (const key of ENV_KEYS) {
    if (ORIGINAL_ENV[key] === undefined) delete process.env[key];
    else process.env[key] = ORIGINAL_ENV[key];
  }
  fs.rmSync(TEST_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#25171 opencode-go static registry flags deepseek-v4.1-flash and deepseek-flash as vision-capable", () => {
  const models = opencode_goProvider.models ?? [];
  for (const id of ["deepseek-v4.1-flash", "deepseek-flash"]) {
    const row = models.find((entry) => entry.id === id);
    assert.ok(row, `opencode-go must register ${id}`);
    assert.equal(row.supportsVision, true, `opencode-go/${id} must declare supportsVision: true`);
    const caps = getResolvedModelCapabilities(`opencode-go/${id}`, { persistedOverrides: false });
    assert.equal(caps.supportsVision, true, `getResolvedModelCapabilities(opencode-go/${id})`);
  }
});

test("#25171 vercel-ai-gateway deepseek-v4.1-flash variants resolve supportsVision: true without globalizing", () => {
  for (const modelId of [
    "vercel-ai-gateway/deepseek/deepseek-v4.1-flash-1214",
    "vag/deepseek/deepseek-v4.1-flash-1214",
    "vercel-ai-gateway/deepseek/deepseek-v4.1-flash",
    "vercel-ai-gateway/deepseek/deepseek-v4.1-flash-1017",
    "vercel-ai-gateway/deepseek/deepseek-v4.1-flash-1214-fast",
    "vercel-ai-gateway/deepseek/deepseek-v4.1-flash-1214-ultrafast",
  ]) {
    const caps = getResolvedModelCapabilities(modelId, { persistedOverrides: false });
    assert.equal(caps.provider, "vercel-ai-gateway", modelId);
    assert.equal(caps.supportsVision, true, `${modelId} must resolve supportsVision: true`);
  }

  // Scope and text-only guards must remain intact.
  assert.equal(
    getResolvedModelCapabilities("cloudgpu/deepseek-v4.1-flash", { persistedOverrides: false })
      .supportsVision,
    false,
    "explicit registry supportsVision: false must keep winning"
  );
  assert.notEqual(
    getResolvedModelCapabilities("codearts/deepseek-v4.1-flash", { persistedOverrides: false })
      .supportsVision,
    true,
    "unverified gateways must not inherit provider-scoped vision evidence"
  );
  assert.notEqual(
    getResolvedModelCapabilities("vercel-ai-gateway/deepseek/deepseek-v4-flash", {
      persistedOverrides: false,
    }).supportsVision,
    true,
    "vercel-ai-gateway deepseek-v4-flash is text-only"
  );
  assert.notEqual(
    getResolvedModelCapabilities("opencode-go/deepseek-v4-pro", { persistedOverrides: false })
      .supportsVision,
    true,
    "deepseek-v4-pro must remain non-vision"
  );
  assert.equal(isVisionModelId("deepseek-flash"), false);
});

test("#25171 Vision Bridge skips rerouting image requests to opencode-go and vercel-ai-gateway deepseek-v4.1-flash", async () => {
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => ({
        visionBridgeEnabled: true,
        modalityBridgeVisionMode: "auto",
        modalityBridgeCacheEnabled: false,
      }),
      callVisionModel: async () => {
        throw new Error("vision describer must not run for vision-capable targets");
      },
    },
  });

  for (const model of [
    "opencode-go/deepseek-v4.1-flash",
    "vercel-ai-gateway/deepseek/deepseek-v4.1-flash-1214",
  ]) {
    const result = await guardrail.preCall(
      {
        model,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: "Describe this image" },
              { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0KGgo=" } },
            ],
          },
        ],
      },
      { model }
    );
    assert.equal(result.block, false, model);
    assert.equal(result.modifiedPayload, undefined, `${model} must not be rerouted or rewritten`);
  }
});

test("#25171 unavailable zcode binary is excluded by Vision Bridge credentials and auto-router", async () => {
  assert.equal(isUnavailableLocalCliProvider("zc"), true);
  assert.equal(isUnavailableLocalCliProvider("zcode"), true);
  assert.equal(await hasUsableCredentialsForModel("zc/glm-5.3-flash"), false);
  assert.deepEqual(await getUsableConnectionsForModel("zc/glm-5.3-flash"), []);

  // Replicate #25171 setup: only opencode-go and vercel-ai-gateway connected, no zcode binary.
  await providersDb.createProviderConnection({
    provider: "opencode-go",
    authType: "apikey",
    name: "opencode-go-25171",
    apiKey: "sk-opencode-go-test",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  await providersDb.createProviderConnection({
    provider: "vercel-ai-gateway",
    authType: "apikey",
    name: "vercel-ai-gateway-25171",
    apiKey: "sk-vercel-test",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });

  const picked = await getBestVisionModel({});
  assert.ok(picked, "must select a connected vision model");
  assert.doesNotMatch(
    picked,
    /^(?:zc|zcode|aug|auggie|cxa|codex-app-server|mmcode|minimax-code)\//,
    `must pick from connected providers instead of unconnected no-auth provider (got ${picked})`
  );
  assert.match(picked, /^(?:vercel-ai-gateway|vag|opencode-go)\//);
});

test("#25171 installing the zcode binary makes zcode selectable again once availability cache resets", async () => {
  assert.equal(await hasUsableCredentialsForModel("zc/glm-5.3-flash"), false);

  writeFakeBinary(FAKE_ZCODE_BIN);
  resetLocalCliAvailabilityCache();
  clearSelectionCache();

  assert.equal(isUnavailableLocalCliProvider("zc"), false);
  assert.equal(await hasUsableCredentialsForModel("zc/glm-5.3-flash"), true);

  const picked = await getBestVisionModel(
    {},
    {
      hasUsableCredentials: async (model) => model.startsWith("zc/"),
    }
  );
  assert.equal(picked, "zc/glm-5.3-flash");

  // Removing the binary invalidates the cached zcode selection on the next lookup.
  fs.rmSync(FAKE_ZCODE_BIN, { force: true });
  resetLocalCliAvailabilityCache();
  const afterRemoval = await getBestVisionModel(
    {},
    {
      hasUsableCredentials: async (model) => model.startsWith("zc/"),
    }
  );
  assert.equal(afterRemoval, null);
});
