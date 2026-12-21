/**
 * Regression suite (#21995):
 * 1. A bare model ID whose vision capability is unknown at the unprefixed string level
 *    must consult resolved routing/alias target capabilities and unanimous provider-scoped
 *    custom/synced vision declarations before triggering Vision Bridge describe calls.
 * 2. When the describe path does run on multi-image histories, calls must run with bounded
 *    concurrency (preventing N-way base64 loopback storms) and short-circuit remaining
 *    unstarted images on provider-wide 429 / 503 / circuit-breaker failures.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-vb-21995-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_API_KEY_SECRET = process.env.API_KEY_SECRET;
process.env.API_KEY_SECRET ??= randomUUID();
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../../src/lib/db/core.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../../src/lib/db/providers.ts");
const { createApiKey, updateApiKeyPermissions, getApiKeyMetadata } =
  await import("../../../src/lib/db/apiKeys.ts");
const { setModelAlias } = await import("../../../src/lib/db/models.ts");
const { invalidateDbCache } = await import("../../../src/lib/db/readCache.ts");
const { resetSyncedVisionVerdictMemoForTests } =
  await import("../../../src/lib/db/models/syncedAvailableModelVision.ts");
const { VisionBridgeGuardrail } = await import("../../../src/lib/guardrails/visionBridge.ts");
const { getResolvedModelCapabilities } = await import("../../../src/lib/modelCapabilities.ts");
const {
  isVisionBridgeCircuitOrRateLimitError,
  resolveBareModelVisionTarget,
  runBoundedVisionDescriptions,
} = await import("../../../src/lib/guardrails/visionBridgeDescribePool.ts");
const { resetGuardrailsForTests } = await import("../../../src/lib/guardrails/registry.ts");
const { getSharedBridgeCacheFor } =
  await import("../../../src/lib/guardrails/modalityBridge/bridgeCache.ts");
const { resolveVisionBridgeRuntimeSettings } =
  await import("../../../src/shared/constants/modalityBridgeDefaults.ts");
import type { GuardrailContext } from "../../../src/lib/guardrails/base.ts";
import type { VisionModelConfig } from "../../../src/lib/guardrails/visionBridgeHelpers.ts";

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_API_KEY_SECRET === undefined) delete process.env.API_KEY_SECRET;
  else process.env.API_KEY_SECRET = ORIGINAL_API_KEY_SECRET;
});

function resetDbState() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  invalidateDbCache();
  resetSyncedVisionVerdictMemoForTests();
  resetGuardrailsForTests({ registerDefaults: false });
}

function makeMultiImagePayload(model: string, count: number, tag: string) {
  const content: Array<Record<string, unknown>> = [{ type: "text", text: "Inspect screenshots" }];
  for (let i = 1; i <= count; i++) {
    content.push({
      type: "image_url",
      image_url: { url: `https://example.com/${tag}-img-${i}.png` },
    });
  }
  return {
    model,
    messages: [{ role: "user", content }],
  };
}

function baseSettings() {
  return {
    visionBridgeEnabled: true,
    visionBridgeModel: "ddgw/claude-haiku-4-5",
    visionBridgePrompt: "Describe this image concisely.",
    visionBridgeTimeout: 30000,
    visionBridgeMaxImages: 10,
  };
}

function silentLog(): GuardrailContext["log"] {
  const noop = () => {};
  return {
    debug: noop,
    info: noop,
    warn: noop,
    error: noop,
  } as unknown as GuardrailContext["log"];
}

test("#21995: bare model skips vision bridge when provider customModels declares supportsVision:true", async () => {
  resetDbState();
  const db = core.getDbInstance();
  // Register a custom model under `codex` whose bare ID has no static MODEL_SPECS entry.
  const bareModel = "bare-sol-21995-medium";
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run("codex", JSON.stringify([{ id: bareModel, name: bareModel, supportsVision: true }]));

  let visionCalls = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      callVisionModel: async (_uri: string, _cfg: VisionModelConfig) => {
        visionCalls++;
        return "should not run";
      },
      hasUsableCredentials: async () => null,
    },
  });

  const payload = makeMultiImagePayload(bareModel, 6, "custom-skip");
  const result = await guardrail.preCall(payload, { model: bareModel, log: silentLog() });

  assert.equal(result.block, false);
  assert.equal(
    visionCalls,
    0,
    "bare model with unanimous customModels supportsVision:true must skip vision bridge"
  );
  assert.equal(result.modifiedPayload, undefined, "original images must pass through untouched");
});

test("#21995: bare model alias pointing to a vision-capable provider/model skips vision bridge", async () => {
  resetDbState();
  // Avoid any substring in VISION_MODEL_ID_FRAGMENTS (e.g. "vision") so only alias resolution decides.
  const bareAlias = "my-bare-sol-alias-21995";
  await setModelAlias(bareAlias, "command-code/gpt-5.5");
  invalidateDbCache();

  let visionCalls = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      callVisionModel: async () => {
        visionCalls++;
        return "should not run";
      },
      hasUsableCredentials: async () => null,
    },
  });

  const payload = makeMultiImagePayload(bareAlias, 4, "alias-skip");
  const result = await guardrail.preCall(payload, { model: bareAlias, log: silentLog() });

  assert.equal(result.block, false);
  assert.equal(
    visionCalls,
    0,
    "bare alias resolving to a vision-capable target must not fire vision bridge calls"
  );
  assert.equal(result.modifiedPayload, undefined);
});

test("#23641: a bare alias uses its target instead of its own vision-looking model name", async () => {
  resetDbState();
  const alias = "claude-opus-5-5";
  const target = "openai/text-only-model-23641";
  const bridgeModel = "openai/gpt-4o";
  assert.equal(
    getResolvedModelCapabilities(alias).supportsVision,
    true,
    "fixture alias looks native"
  );
  const db = core.getDbInstance();
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run(
    "openai",
    JSON.stringify([
      { id: "text-only-model-23641", name: "Text-only model", supportsVision: false },
    ])
  );
  await setModelAlias(alias, target);
  invalidateDbCache();
  assert.equal(getResolvedModelCapabilities(target).supportsVision, false);
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => ({
        ...baseSettings(),
        visionBridgeModel: bridgeModel,
        visionBridgeRerouteTextOnly: true,
      }),
      resolveComboVisionDecision: async () => "not-combo",
      hasUsableCredentials: async (model) => model === bridgeModel || model === target,
      callVisionModel: async () => assert.fail("text-only reroute must preserve the raw image"),
    },
  });
  const result = await guardrail.preCall(
    makeMultiImagePayload(alias, 1, "alias-capabilities-23641"),
    {
      model: alias,
      log: silentLog(),
    }
  );

  assert.equal(result.block, false);
  assert.equal((result.modifiedPayload as Record<string, unknown>)?.model, bridgeModel);
  assert.equal((result.meta as Record<string, unknown> | undefined)?.fromModel, alias);
  assert.equal((result.meta as Record<string, unknown> | undefined)?.imagesKept, 1);
});

test("#23641: an alias name cannot prove vision for an undeclared target", async (t) => {
  resetDbState();
  const alias = "claude-opus-5-5";
  const target = "openai/undeclared-model-23641";
  const bridgeModel = "openai/gpt-4o";
  assert.equal(getResolvedModelCapabilities(alias).supportsVision, true);
  await setModelAlias(alias, target);
  invalidateDbCache();
  assert.equal(getResolvedModelCapabilities(target).supportsVision, null);

  const settings = {
    ...baseSettings(),
    visionBridgeModel: bridgeModel,
    visionBridgeRerouteTextOnly: true,
    modalityBridgeCacheEnabled: true,
  };
  const cache = getSharedBridgeCacheFor(resolveVisionBridgeRuntimeSettings(settings));
  // Do not seed or read real cache values: verify only the expected store contract.
  const lookup = t.mock.method(cache, "get", () => undefined);
  const store = t.mock.method(cache, "set", () => {});
  let describeCalls = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => settings,
      resolveComboVisionDecision: async () => "not-combo",
      hasUsableCredentials: async (model) => model === bridgeModel || model === target,
      callVisionModel: async () => {
        describeCalls++;
        return "This is the original image.";
      },
    },
  });
  const result = await guardrail.preCall(makeMultiImagePayload(alias, 1, "alias-unknown-23641"), {
    model: alias,
    log: silentLog(),
  });

  assert.equal(result.block, false);
  assert.equal((result.modifiedPayload as Record<string, unknown>)?.model, alias);
  assert.equal((result.meta as Record<string, unknown> | undefined)?.rerouted, undefined);
  assert.equal(describeCalls, 1);
  assert.deepEqual(
    [lookup.mock.callCount(), store.mock.callCount()],
    [0, 0],
    "a resolved bare alias must neither read nor write the shared caption cache"
  );
});

test("#23654: captions are reused only with the same verified account and effective prompt", async () => {
  resetDbState();
  const alias = "bare-caption-scope-23654";
  const target = "openai/undeclared-caption-target-23654";
  const bridgeModel = "openai/gpt-4o";
  await setModelAlias(alias, target);
  const connection = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "synthetic caption account",
    apiKey: "fixture-only-vision-account",
  });
  invalidateDbCache();
  async function makeKey(name: string) {
    const key = await createApiKey(name, "fixture-machine");
    await updateApiKeyPermissions(key.id, { allowedConnections: [connection.id] });
    const info = await getApiKeyMetadata(key.key);
    assert.ok(info?.keyHash);
    return info as unknown as Record<string, unknown>;
  }
  const firstKey = await makeKey("first-fixture-key");
  const secondKey = await makeKey("second-fixture-key");
  const settings = {
    ...baseSettings(),
    modalityBridgeVisionMode: "describe",
    modalityBridgeVisionModel: bridgeModel,
    modalityBridgeVisionTaskAware: true,
    modalityBridgeCacheEnabled: true,
  };
  const cache = getSharedBridgeCacheFor(resolveVisionBridgeRuntimeSettings(settings));
  cache.clear();
  let calls = 0;
  let reportRoute = true;
  let reportedModel = "gpt-4o";
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => settings,
      resolveComboVisionDecision: async () => "not-combo",
      hasUsableCredentials: async () => true,
      callVisionModel: async (_image, configuration) => {
        calls++;
        if (reportRoute) {
          configuration.onCaptionRoute?.({
            connectionId: connection.id,
            provider: "openai",
            model: reportedModel,
          });
        }
        return "Synthetic caption";
      },
    },
  });

  const run = (
    key: Record<string, unknown>,
    prompt: string,
    image = "data:image/png;base64,aW1hZ2UtZml4dHVyZQ==",
    followUp?: string
  ) =>
    guardrail.preCall(
      {
        model: alias,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: image } },
            ],
          },
          ...(followUp ? [{ role: "user", content: followUp }] : []),
        ],
      },
      {
        model: alias,
        apiKeyInfo: key,
        log: silentLog(),
      }
    );

  assert.equal((await run(firstKey, "Read the title")).block, false);
  await run(firstKey, "Read the title");
  assert.equal(calls, 1, "identical context captions once");
  await run(firstKey, "Read the footnote");
  assert.equal(calls, 2, "changed task focus gets a fresh caption");
  await run(secondKey, "Read the title");
  assert.equal(calls, 3, "another caller cannot reuse the entry");

  await updateProviderConnection(connection.id, { apiKey: "fixture-only-rotated-vision-account" });
  await run(firstKey, "Read the title");
  assert.equal(calls, 4, "connection rotation invalidates existing captions");

  reportRoute = false;
  await run(firstKey, "Read the date");
  await run(firstKey, "Read the date");
  assert.equal(calls, 6, "a caption without a verified producer is never reused");

  reportRoute = true;
  reportedModel = "gpt-4o-mini";
  await run(firstKey, "Read the date");
  await run(firstKey, "Read the date");
  assert.equal(calls, 8, "a different producer model is never reused");

  reportedModel = "gpt-4o";
  const remote = "https://example.com/mutable-caption-input.png";
  await run(firstKey, "Read the title", remote);
  await run(firstKey, "Read the title", remote);
  assert.equal(calls, 10, "a mutable URL is not proof of unchanged image bytes");

  settings.modalityBridgeVisionTaskAware = false;
  await run(firstKey, "Read the title");
  await run(firstKey, "Read the title", undefined, "Summarize it");
  assert.equal(
    calls,
    11,
    "a resent transcript reuses the caption if the effective prompt is unchanged"
  );

  await run({ ...firstKey, launchSession: { id: "fixture-launch-session" } }, "Read the title");
  await run({ ...firstKey, keyHash: null }, "Read the title");
  assert.equal(calls, 13, "a derived or unproven principal cannot read direct-key captions");
  cache.clear();
});

test("#23654: an unpinned API key can reuse a verified caption on its single loopback account", async (t) => {
  resetDbState();
  const { getRuntimePorts } = await import("../../../src/lib/runtime/ports.ts");
  const loopback = `http://localhost:${getRuntimePorts().port}/v1`;
  const controls = ["VISION_BRIDGE_BASE_URL", "VISION_BRIDGE_API_KEY", "OPENAI_API_KEY"] as const;
  const previousEnv = controls.map((name) => [name, process.env[name]] as const);
  process.env.VISION_BRIDGE_BASE_URL = loopback;
  delete process.env.VISION_BRIDGE_API_KEY;
  delete process.env.OPENAI_API_KEY;
  t.after(() => {
    for (const [name, value] of previousEnv) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });

  const alias = "unpinned-caption-23654";
  await setModelAlias(alias, "openai/undeclared-unpinned-23654");
  const account = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "fixture account one",
    apiKey: "fixture-only-unpinned-one",
  });
  async function makeKey(name: string) {
    const key = await createApiKey(name, "fixture-machine");
    const info = await getApiKeyMetadata(key.key);
    assert.ok(info?.keyHash);
    return info as unknown as Record<string, unknown>;
  }
  const key = await makeKey("unpinned-caption-fixture");
  const otherKey = await makeKey("other-caption-fixture");

  const settings = {
    ...baseSettings(),
    modalityBridgeVisionMode: "describe",
    modalityBridgeVisionModel: "openai/gpt-4o",
    modalityBridgeVisionTaskAware: false,
    modalityBridgeCacheEnabled: true,
  };
  const cache = getSharedBridgeCacheFor(resolveVisionBridgeRuntimeSettings(settings));
  cache.clear();
  t.after(() => cache.clear());
  const calls: VisionModelConfig[] = [];
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => settings,
      resolveComboVisionDecision: async () => "not-combo",
      hasUsableCredentials: async () => true,
      callVisionModel: async (_image, config) => {
        calls.push(config);
        config.onCaptionRoute?.({
          provider: "openai",
          model: "gpt-4o",
          connectionId: account.id,
        });
        return "Fixture caption";
      },
    },
  });
  const run = (apiKeyInfo?: Record<string, unknown>) =>
    guardrail.preCall(
      {
        model: alias,
        messages: [
          {
            role: "user",
            content: [
              { type: "image_url", image_url: { url: "data:image/png;base64,Zml4dHVyZQ==" } },
            ],
          },
        ],
      },
      { model: alias, apiKeyInfo, log: silentLog() }
    );

  await run(key);
  await run(key);
  assert.equal(calls.length, 1, "the same authenticated unpinned caller describes once");
  assert.equal(calls[0].keyScope?.apiKeyId, key.id);

  await run(otherKey);
  await run(otherKey);
  assert.equal(calls.length, 2, "another authenticated key gets its own caption");

  await run();
  await run();
  assert.equal(calls.length, 4, "anonymous traffic cannot use keyed captions");
  assert.equal(calls[3].keyScope, undefined);

  process.env.VISION_BRIDGE_BASE_URL = "https://example.com/v1";
  await run(key);
  await run(key);
  assert.equal(calls.length, 6, "an external endpoint cannot use loopback captions");
  assert.equal(calls[5].keyScope, undefined);
  process.env.VISION_BRIDGE_BASE_URL = loopback;

  process.env.VISION_BRIDGE_API_KEY = "fixture-operator-key";
  await run(key);
  await run(key);
  assert.equal(calls.length, 8, "an operator-keyed transport is not repurposed for caption reuse");
  assert.equal(calls[7].keyScope, undefined);
  delete process.env.VISION_BRIDGE_API_KEY;

  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "fixture account two",
    apiKey: "fixture-only-unpinned-two",
  });
  invalidateDbCache();
  await run(key);
  await run(key);
  assert.equal(calls.length, 10, "a second account prevents reuse of the formerly unique route");
  assert.equal(calls[9].keyScope, undefined);
});

test("#23654: the default direct describe reuses only the same authenticated caller's caption", async (t) => {
  resetDbState();
  const { callVisionModel } = await import("../../../src/lib/guardrails/visionBridgeHelpers.ts");
  const controls = [
    "VISION_BRIDGE_BASE_URL",
    "VISION_BRIDGE_API_KEY",
    "OPENAI_API_URL",
    "OPENAI_API_KEY",
  ];
  const previousEnv = controls.map((name) => [name, process.env[name]] as const);
  for (const name of controls) delete process.env[name];
  process.env.OPENAI_API_KEY = "fixture-direct-openai";
  t.after(() => {
    for (const [name, value] of previousEnv) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });
  const alias = "direct-caption-23654";
  await setModelAlias(alias, "openai/text-only-direct-caption-23654");
  core
    .getDbInstance()
    .prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
    )
    .run(
      "openai",
      JSON.stringify([
        { id: "text-only-direct-caption-23654", name: "Text-only fixture", supportsVision: false },
      ])
    );
  invalidateDbCache();
  const makeKey = async (name: string) => {
    const key = await createApiKey(name, "fixture-machine");
    const info = await getApiKeyMetadata(key.key);
    assert.ok(info?.keyHash);
    return info as unknown as Record<string, unknown>;
  };
  const key = await makeKey("direct-caption");
  const other = await makeKey("direct-caption-other");
  const settings = {
    ...baseSettings(),
    modalityBridgeVisionMode: "describe",
    modalityBridgeVisionModel: "openai/gpt-4o-mini",
    modalityBridgeVisionTaskAware: true,
    modalityBridgeCacheEnabled: true,
  };
  const cache = getSharedBridgeCacheFor(resolveVisionBridgeRuntimeSettings(settings));
  cache.clear();
  t.after(() => cache.clear());
  let calls = 0;
  let redirected = false;
  const fetchImpl: typeof fetch = async (url) => {
    calls++;
    const response = Response.json({ choices: [{ message: { content: "Fixture caption" } }] });
    Object.defineProperties(response, {
      url: { value: String(url) },
      redirected: { value: redirected },
    });
    return response;
  };
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => settings,
      resolveComboVisionDecision: async () => "not-combo",
      hasUsableCredentials: async () => true,
      callVisionModel: (image, config) =>
        callVisionModel(
          image,
          { ...config, fetchImpl },
          undefined,
          { maxFallbackAttempts: 1 },
          {
            hasUsableCredentials: async () => true,
          }
        ),
    },
  });
  async function run(apiKeyInfo?: Record<string, unknown>, focus = "Read the title") {
    const result = await guardrail.preCall(
      {
        model: alias,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: focus },
              { type: "image_url", image_url: { url: "data:image/png;base64,Zml4dHVyZQ==" } },
            ],
          },
        ],
      },
      { model: alias, apiKeyInfo, log: silentLog() }
    );
    assert.ok(result.modifiedPayload);
  }
  await run(key);
  await run(key);
  assert.equal(calls, 1, "the default model reuses an unchanged caption for the same caller");
  await run(other);
  await run(other);
  assert.equal(calls, 2, "a second caller has a separate entry");
  await run();
  await run();
  assert.equal(calls, 4, "anonymous requests never share a caption");
  await run(key, "Read the date");
  await run(key, "Read the date");
  assert.equal(calls, 5, "a changed task-aware prompt does not reuse the title caption");
  process.env.OPENAI_API_KEY = "fixture-direct-openai-rotated";
  await run(key);
  assert.equal(calls, 6, "operator provider credential rotation invalidates the existing entry");
  redirected = true;
  await run(key, "Read the author");
  await run(key, "Read the author");
  assert.equal(calls, 8, "redirected results are not cached");
  redirected = false;
  process.env.VISION_BRIDGE_BASE_URL = "https://example.com/v1";
  await run(key);
  await run(key);
  assert.equal(calls, 10, "a custom endpoint neither reads nor writes direct OpenAI entries");
});

test("#23641: a routed target on the forced bridge list is still described", async () => {
  resetDbState();
  const alias = "claude-opus-5-5";
  let describeCalls = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      resolveComboVisionDecision: async () => "not-combo",
      resolveBareModelVision: async () => ({
        supportsVision: true,
        resolvedModel: "opencode-go/deepseek-v4-flash",
      }),
      hasUsableCredentials: async () => true,
      callVisionModel: async () => {
        describeCalls++;
        return "This is the original image.";
      },
    },
  });
  const result = await guardrail.preCall(makeMultiImagePayload(alias, 1, "alias-forced-23641"), {
    model: alias,
    log: silentLog(),
  });

  assert.equal(result.block, false);
  assert.equal((result.modifiedPayload as Record<string, unknown>)?.model, alias);
  assert.equal((result.meta as Record<string, unknown> | undefined)?.rerouted, undefined);
  assert.equal(describeCalls, 1);
});

test("#21995: conflicting customModels vision flags across providers do NOT falsely skip", async () => {
  resetDbState();
  const db = core.getDbInstance();
  const bareModel = "ambiguous-bare-21995";
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run("codex", JSON.stringify([{ id: bareModel, supportsVision: true }]));
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run("openai", JSON.stringify([{ id: bareModel, supportsVision: false }]));

  let visionCalls = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      callVisionModel: async () => {
        visionCalls++;
        return "described";
      },
      hasUsableCredentials: async () => null,
    },
  });

  const payload = makeMultiImagePayload(bareModel, 1, "ambiguous");
  const result = await guardrail.preCall(payload, { model: bareModel, log: silentLog() });

  assert.equal(result.block, false);
  assert.equal(visionCalls, 1, "conflicting customModels verdicts stay unknown and run describe");
  assert.equal((result.modifiedPayload as { model?: string })?.model, bareModel);
});

test("#21995: describe path bounds concurrent in-flight vision calls and preserves image ordering", async () => {
  resetDbState();
  const bareModel = "deepseek-coder-6.7b"; // known bare-unknown fixture from #14003

  let inFlight = 0;
  let maxInFlight = 0;
  let totalCalls = 0;

  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      callVisionModel: async (imageUri: string) => {
        totalCalls++;
        inFlight++;
        maxInFlight = Math.max(maxInFlight, inFlight);
        await new Promise((r) => setTimeout(r, 15));
        inFlight--;
        return `caption-for-${imageUri.split("/").pop()}`;
      },
      hasUsableCredentials: async () => null,
    },
  });

  const payload = makeMultiImagePayload(bareModel, 8, "bounded");
  const result = await guardrail.preCall(payload, { model: bareModel, log: silentLog() });

  assert.equal(result.block, false);
  assert.equal(totalCalls, 8);
  assert.ok(
    maxInFlight <= 2,
    `expected bounded concurrency <= 2, observed ${maxInFlight} simultaneous calls`
  );
  const meta = result.meta as { descriptions?: string[] };
  assert.equal(meta.descriptions?.length, 8);
  for (let i = 1; i <= 8; i++) {
    assert.equal(meta.descriptions?.[i - 1], `[Image ${i}]: caption-for-bounded-img-${i}.png`);
  }
});

test("#21995: describe path short-circuits remaining unstarted images on 503 circuit-breaker or 429 rate-limit", async () => {
  resetDbState();
  const bareModel = "deepseek-coder-6.7b";

  for (const [label, errMsg] of [
    ["503-circuit-open", "Vision API error 503: DuckDuckGo circuit breaker open"],
    ["429-rate-limited", "Vision API error 429: Failed to acquire VQD token: rate limited"],
  ] as const) {
    let calls = 0;
    const guardrail = new VisionBridgeGuardrail({
      deps: {
        getSettings: async () => baseSettings(),
        callVisionModel: async () => {
          calls++;
          await new Promise((r) => setTimeout(r, 10));
          throw new Error(errMsg);
        },
        hasUsableCredentials: async () => null,
      },
    });

    const payload = makeMultiImagePayload(bareModel, 8, `shortcircuit-${label}`);
    const result = await guardrail.preCall(payload, { model: bareModel, log: silentLog() });

    assert.equal(result.block, false);
    assert.ok(
      calls <= 2,
      `${label}: expected short-circuit after <= 2 in-flight calls, observed ${calls}`
    );

    // Unknown-vision bare model preserves raw images on describe failure (#4012).
    const modified = result.modifiedPayload as {
      messages: Array<{ content: Array<{ type: string }> }>;
    };
    const remainingImages = modified.messages[0].content.filter((p) => p.type === "image_url");
    assert.equal(
      remainingImages.length,
      8,
      `${label}: raw images must be preserved for bare unknown model`
    );
  }
});

test("#21995: non-throttle per-image errors (e.g. 400 corrupt image) do NOT short-circuit other images", async () => {
  resetDbState();
  const bareModel = "deepseek-coder-6.7b";

  let calls = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      callVisionModel: async (imageUri: string) => {
        calls++;
        if (imageUri.includes("img-1")) {
          throw new Error("Vision API error 400: invalid image encoding");
        }
        return `ok-${imageUri.split("/").pop()}`;
      },
      hasUsableCredentials: async () => null,
    },
  });

  const payload = makeMultiImagePayload(bareModel, 4, "partial-400");
  const result = await guardrail.preCall(payload, { model: bareModel, log: silentLog() });

  assert.equal(result.block, false);
  assert.equal(calls, 4, "per-image 400 must not short-circuit valid sibling images");
  const meta = result.meta as { descriptions?: string[] };
  assert.equal(meta.descriptions?.[0], "[Image 1]: (unavailable)");
  assert.equal(meta.descriptions?.[1], "[Image 2]: ok-partial-400-img-2.png");
  assert.equal(meta.descriptions?.[2], "[Image 3]: ok-partial-400-img-3.png");
  assert.equal(meta.descriptions?.[3], "[Image 4]: ok-partial-400-img-4.png");
});

test("#21995: bare model skips vision bridge when syncedAvailableModels unanimously declares supportsVision:true", async () => {
  resetDbState();
  const db = core.getDbInstance();
  const bareModel = "synced-bare-sol-21995";
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('syncedAvailableModels', ?, ?)"
  ).run(
    "codex:conn-1",
    JSON.stringify([{ id: bareModel, name: bareModel, source: "imported", supportsVision: true }])
  );
  resetSyncedVisionVerdictMemoForTests();

  let visionCalls = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      callVisionModel: async () => {
        visionCalls++;
        return "should not run";
      },
      hasUsableCredentials: async () => null,
    },
  });

  const payload = makeMultiImagePayload(bareModel, 5, "synced-skip");
  const result = await guardrail.preCall(payload, { model: bareModel, log: silentLog() });

  assert.equal(result.block, false);
  assert.equal(visionCalls, 0);
  assert.equal(result.modifiedPayload, undefined);
});

test("#21995: cached images still resolve when uncached siblings trigger a 503 short-circuit", async () => {
  resetDbState();
  const bareModel = "deepseek-coder-6.7b";

  // Turn 1: warm cache for image 1.
  const warmGuardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      callVisionModel: async () => "cached-turn1-caption",
      hasUsableCredentials: async () => null,
    },
  });
  await warmGuardrail.preCall(makeMultiImagePayload(bareModel, 1, "cache-mix"), {
    model: bareModel,
    log: silentLog(),
  });

  // Turn 2: image 1 is cached, images 2..6 are uncached and backend trips circuit breaker.
  let uncachedCalls = 0;
  const tripGuardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      callVisionModel: async () => {
        uncachedCalls++;
        await new Promise((r) => setTimeout(r, 10));
        throw new Error("Vision API error 503: DuckDuckGo circuit breaker open");
      },
      hasUsableCredentials: async () => null,
    },
  });

  const result = await tripGuardrail.preCall(makeMultiImagePayload(bareModel, 6, "cache-mix"), {
    model: bareModel,
    log: silentLog(),
  });

  assert.equal(result.block, false);
  assert.ok(uncachedCalls <= 2, `expected <= 2 uncached calls after 503, got ${uncachedCalls}`);
  const meta = result.meta as { descriptions?: string[] };
  assert.equal(meta.descriptions?.[0], "[Image 1]: cached-turn1-caption");
  assert.equal(meta.descriptions?.[1], "[Image 2]: (unavailable)");
});

test("#21995 review: bare alias targeting a credentialed text-only model checks resolved target credentials and does NOT reroute", async () => {
  resetDbState();
  const db = core.getDbInstance();
  const bareAlias = "my-bare-text-alias-21995";
  const resolvedTarget = "openai/text-only-21995";
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run(
    "openai",
    JSON.stringify([{ id: "text-only-21995", name: "text-only-21995", supportsVision: false }])
  );
  await setModelAlias(bareAlias, resolvedTarget);

  const checkedModels: string[] = [];
  let describeCalls = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      callVisionModel: async () => {
        describeCalls++;
        return "described-on-credentialed-alias";
      },
      hasUsableCredentials: async (candidate: string) => {
        checkedModels.push(candidate);
        // Simulate real DB behavior: bare alias has no provider prefix so returns false,
        // while the resolved provider/model target has usable credentials.
        return candidate === resolvedTarget;
      },
    },
  });

  const result = await guardrail.preCall(makeMultiImagePayload(bareAlias, 1, "alias-cred-keep"), {
    model: bareAlias,
    log: silentLog(),
  });

  assert.equal(result.block, false);
  assert.ok(
    checkedModels.includes(resolvedTarget),
    `expected credential check on resolved target ${resolvedTarget}, got ${JSON.stringify(checkedModels)}`
  );
  assert.equal(
    (result.meta as { rerouted?: boolean } | undefined)?.rerouted,
    undefined,
    "credentialed bare alias must NOT be whole-request rerouted"
  );
  assert.equal(describeCalls, 1, "should keep bare alias and describe image");
  assert.equal((result.modifiedPayload as { model?: string } | undefined)?.model, bareAlias);
});

test("#21995 review: bare alias targeting an UNUSABLE text-only model preserves reroute fallback", async () => {
  resetDbState();
  const db = core.getDbInstance();
  const bareAlias = "my-unusable-text-alias-21995";
  const resolvedTarget = "openai/text-only-21995";
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run(
    "openai",
    JSON.stringify([{ id: "text-only-21995", name: "text-only-21995", supportsVision: false }])
  );
  await setModelAlias(bareAlias, resolvedTarget);

  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => ({
        ...baseSettings(),
        visionBridgeModel: "openai/gpt-4o",
      }),
      callVisionModel: async () => "should-reroute-not-describe",
      hasUsableCredentials: async (candidate: string) => candidate === "openai/gpt-4o",
    },
  });

  const result = await guardrail.preCall(
    makeMultiImagePayload(bareAlias, 1, "alias-unusable-reroute"),
    {
      model: bareAlias,
      log: silentLog(),
    }
  );

  assert.equal(result.block, false);
  assert.equal((result.meta as { rerouted?: boolean } | undefined)?.rerouted, true);
  assert.equal((result.modifiedPayload as { model?: string } | undefined)?.model, "openai/gpt-4o");
});

test("#21995 review: standalone 429/503 inside non-throttle URL message does NOT trip circuit short-circuit", async () => {
  assert.equal(
    isVisionBridgeCircuitOrRateLimitError(
      new Error("Vision API error 400: failed to decode image https://example.com/503.png")
    ),
    false
  );
  assert.equal(
    isVisionBridgeCircuitOrRateLimitError(
      new Error("Vision API error 400: asset_429.png exceeds max dimension")
    ),
    false
  );
  assert.equal(
    isVisionBridgeCircuitOrRateLimitError(new Error("Vision API error 503: Service Unavailable")),
    true
  );
  assert.equal(
    isVisionBridgeCircuitOrRateLimitError(new Error("HTTP 429 Too Many Requests")),
    true
  );
  assert.equal(
    isVisionBridgeCircuitOrRateLimitError(Object.assign(new Error("upstream"), { status: 429 })),
    true
  );

  resetDbState();
  const bareModel = "deepseek-coder-6.7b";
  let calls = 0;
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => baseSettings(),
      callVisionModel: async (imageUri: string) => {
        calls++;
        if (imageUri.includes("img-1")) {
          throw new Error(
            "Vision API error 400: failed to decode image https://example.com/503.png"
          );
        }
        return `ok-${imageUri.split("/").pop()}`;
      },
      hasUsableCredentials: async () => null,
    },
  });

  const result = await guardrail.preCall(makeMultiImagePayload(bareModel, 4, "url-503-400"), {
    model: bareModel,
    log: silentLog(),
  });
  assert.equal(result.block, false);
  assert.equal(calls, 4, "400 error mentioning 503.png must not trip circuit short-circuit");
});

for (const [message, expectedCalls] of [
  ["Vision API error 400: failed to decode image https://example.com/503.png", [0, 1, 2]],
  ["429.png failed to decode", [0, 1, 2]],
  ["503.png failed to decode", [0, 1, 2]],
  ["status 429", [0]],
  ["HTTP 503", [0]],
  ["error code: 429", [0]],
  ["upstream error 503", [0]],
] as const) {
  test(`#21995: describe calls after ${JSON.stringify(message)}`, async () => {
    const calls: number[] = [];
    await runBoundedVisionDescriptions([{ index: 0 }, { index: 1 }, { index: 2 }], {
      concurrency: 1,
      describeUncached: async ({ index }) => {
        calls.push(index);
        if (index === 0) throw new Error(message);
        return `image ${index}`;
      },
      formatResult: (_item, description) => description,
    });

    assert.deepEqual(calls, expectedCalls);
  });
}

test("#21995 review: conflicting customModels entries return unknown without falling through to syncedAvailableModels", async () => {
  resetDbState();
  const db = core.getDbInstance();
  const bareModel = "conflicting-bare-sol-21995";
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run("provider-a", JSON.stringify([{ id: bareModel, name: bareModel, supportsVision: true }]));
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('customModels', ?, ?)"
  ).run("provider-b", JSON.stringify([{ id: bareModel, name: bareModel, supportsVision: false }]));
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('syncedAvailableModels', ?, ?)"
  ).run(
    "provider-c:conn-1",
    JSON.stringify([{ id: bareModel, name: bareModel, source: "imported", supportsVision: true }])
  );
  resetSyncedVisionVerdictMemoForTests();

  const verdict = await resolveBareModelVisionTarget(bareModel);
  assert.equal(verdict.supportsVision, null);
  assert.equal(verdict.resolvedModel, null);
});
