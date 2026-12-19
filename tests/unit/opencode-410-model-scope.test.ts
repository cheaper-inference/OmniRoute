import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-opencode-410-model-scope-"));

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "opencode-410-model-scope-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");
const modelDeprecation = await import("../../open-sse/services/modelDeprecation.ts");
const { opencode_goProvider } =
  await import("../../open-sse/config/providers/registry/opencode/go/index.ts");

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// Retired-model 410 locks ONLY that model for ~24h (model-scoped, never connection-wide, #21882).
function assertRetiredModelLock(
  provider: string,
  connectionId: string,
  model: string,
  cooldownMs: number | undefined
) {
  const lock = fallback.getModelLockoutInfo(provider, connectionId, model);

  assert.ok(lock, "the retired model must hold an active lock");
  assert.ok(
    lock.remainingMs > ONE_DAY_MS - 60_000 && lock.remainingMs <= ONE_DAY_MS,
    `retired model lock must be ~24h, got ${lock.remainingMs}ms`
  );
  assert.equal(
    cooldownMs,
    ONE_DAY_MS,
    `reported cooldown must be 24h (${ONE_DAY_MS}ms), got ${cooldownMs}ms`
  );
}

const DEAD_MODEL = "mimo-v2.5-free";
const HEALTHY_MODEL = "mimo-v2.6-flash-free";

// OpenCode Zen answers a retired free model with a 410 whose body names the
// model and points at its successor (observed on the live Zen API).
const GONE_BODY = "Model mimo-v2.5-free has been deprecated. Use mimo-v2.6-flash-free instead.";

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedOpencodeConnection(provider: string, name: string) {
  return providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: `sk-${name}`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

for (const provider of ["opencode-zen", "opencode-go"]) {
  test(`${provider} 410 on a retired model stays model-scoped and leaves the connection usable`, async () => {
    const connection = await seedOpencodeConnection(provider, `${provider}-410-model-scope`);

    assert.equal(
      fallback.hasPerModelQuota(provider, DEAD_MODEL),
      true,
      `${provider} must use per-model failure scoping (one credential fronts many models)`
    );

    const result = await auth.markAccountUnavailable(
      connection.id,
      410,
      GONE_BODY,
      provider,
      DEAD_MODEL
    );

    assert.equal(result.shouldFallback, true);

    const after = await providersDb.getProviderConnectionById(connection.id);

    assert.equal(
      after?.rateLimitedUntil ?? null,
      null,
      `410 for one retired ${provider} model must not apply a connection-wide cooldown`
    );

    assert.equal(
      after?.testStatus,
      "active",
      `410 for one retired ${provider} model must leave the connection active`
    );

    assert.equal(
      fallback.isModelLocked(provider, connection.id, DEAD_MODEL),
      true,
      "the retired model itself should be locked"
    );

    assertRetiredModelLock(provider, connection.id, DEAD_MODEL, result.cooldownMs);

    assert.equal(
      fallback.isModelLocked(provider, connection.id, HEALTHY_MODEL),
      false,
      `a healthy sibling ${provider} model must remain unlocked`
    );

    const healthyCredentials = await auth.getProviderCredentials(
      provider,
      null,
      null,
      HEALTHY_MODEL
    );

    assert.equal(
      healthyCredentials?.connectionId,
      connection.id,
      `the same ${provider} connection must remain selectable for healthy sibling models`
    );
  });

  test(`${provider} 410 without a model name in the body still locks only that model`, async () => {
    const connection = await seedOpencodeConnection(provider, `${provider}-410-bare-body`);

    const result = await auth.markAccountUnavailable(
      connection.id,
      410,
      "Gone",
      provider,
      DEAD_MODEL
    );

    assert.equal(result.shouldFallback, true);

    const after = await providersDb.getProviderConnectionById(connection.id);

    assert.equal(
      after?.rateLimitedUntil ?? null,
      null,
      `a body-less 410 must not cool the whole ${provider} connection either`
    );

    assert.equal(after?.testStatus, "active", "the connection must stay active for sibling models");

    assert.equal(
      fallback.isModelLocked(provider, connection.id, DEAD_MODEL),
      true,
      "the retired model should be locked even when the body names no model"
    );

    assertRetiredModelLock(provider, connection.id, DEAD_MODEL, result.cooldownMs);
  });
}

test("opencode-go registry exposes live GLM-5.3 models and sync capability (#20686)", () => {
  // models[0] is the first OPENCODE_ZEN_GO_SHARED_MODELS row; glm-5.3 comes from that same list.
  assert.equal(opencode_goProvider.models[0].id, "kimi-k2.7-code");
  assert.equal(
    opencode_goProvider.models.some((m) => m.id === "glm-5.3"),
    true
  );
  assert.equal(opencode_goProvider.passthroughModels, true);
  assert.equal(opencode_goProvider.modelsUrl, "https://opencode.ai/zen/go/v1/models");
  assert.equal(
    opencode_goProvider.models.some((m) => m.id === "glm-5.3-flash"),
    true
  );
});

test("opencode-go glm-5.2 410 deprecation locks out only glm-5.2 without cooling connection (#20686)", async () => {
  const connection = await seedOpencodeConnection("opencode-go", "opencode-go-glm-52-deprecate");
  const DEPRECATED_GLM_BODY = "Model glm-5.2 has been deprecated. Use glm-5.3 instead.";

  const result = await auth.markAccountUnavailable(
    connection.id,
    410,
    DEPRECATED_GLM_BODY,
    "opencode-go",
    "glm-5.2"
  );

  assert.equal(result.shouldFallback, true);

  const after = await providersDb.getProviderConnectionById(connection.id);
  assert.equal(
    after?.rateLimitedUntil ?? null,
    null,
    "410 for deprecated glm-5.2 must not apply a connection-wide rate limit"
  );
  assert.equal(
    after?.testStatus,
    "active",
    "410 for deprecated glm-5.2 must keep the connection active"
  );
  assert.equal(
    fallback.isModelLocked("opencode-go", connection.id, "glm-5.2"),
    true,
    "glm-5.2 must be locked"
  );
  assert.equal(
    fallback.isModelLocked("opencode-go", connection.id, "glm-5.3"),
    false,
    "glm-5.3 must remain unlocked and active"
  );
});

test("glm-5.2 is not rewritten to glm-5.3 for any provider (#20686)", () => {
  // Twelve other registries (zai, qoder, ollama-cloud, ...) still serve glm-5.2 and chatCore
  // resolves the alias without a provider, so a built-in glm-5.2 -> glm-5.3 alias would rewrite
  // their traffic. opencode-go answers a retired glm-5.2 with a model-scoped 410 instead.
  for (const provider of [undefined, "opencode-go", "zai"]) {
    for (const id of ["glm-5.2", "glm-5.2-high", "glm-5.2-max"]) {
      assert.equal(modelDeprecation.resolveModelAlias(id, provider), id, `${provider}/${id}`);
    }
  }
});

test("other providers with a retired model also lock only that model (#21882)", async () => {
  const connection = await seedOpencodeConnection("gemini", "gemini-410-control");

  const result = await auth.markAccountUnavailable(
    connection.id,
    410,
    "Gone",
    "gemini",
    DEAD_MODEL
  );

  assert.equal(result.shouldFallback, true);
  assert.equal(result.cooldownMs, ONE_DAY_MS, "the retired Gemini model should report a 24h lock");

  const after = await providersDb.getProviderConnectionById(connection.id);
  assert.equal(after?.rateLimitedUntil ?? null, null);
  assert.equal(after?.testStatus, "active");
  assert.equal(fallback.isModelLocked("gemini", connection.id, DEAD_MODEL), true);
  assert.equal(fallback.isModelLocked("gemini", connection.id, HEALTHY_MODEL), false);

  const healthyCredentials = await auth.getProviderCredentials("gemini", null, null, HEALTHY_MODEL);
  assert.equal(
    healthyCredentials?.connectionId,
    connection.id,
    "the same Gemini connection must remain selectable for a healthy sibling model"
  );
});
