import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-virtual-auto-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;

process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const virtualFactory = await import("../../open-sse/services/autoCombo/virtualFactory.ts");
const noAuthReadiness = await import("../../open-sse/services/autoCombo/noAuthReadiness.ts");

// Stub available local runtimes so this suite can assert the full emulated-tool-calling
// membership. The boot probes are covered in noauth-autocombo-allowlist.test.ts.
for (const provider of ["devin-cli-agentic", "cloudflare-playground", "duckduckgo-web"]) {
  noAuthReadiness.registerNoAuthReadiness(provider, () => true);
}

type VirtualComboResult = Awaited<ReturnType<typeof virtualFactory.createVirtualAutoCombo>>;

// No-auth pool membership, mirrored from tests/unit/noauth-autocombo-allowlist.test.ts
// (the dedicated guard). Kept explicit here on purpose: adding `toolCalling: "emulated"`
// to a NOAUTH_PROVIDERS entry must show up as a deliberate, reviewed diff in both files.
const ALLOWED_NOAUTH_PROVIDERS = ["cloudflare-playground", "devin-cli-agentic", "duckduckgo-web"];
const EXCLUDED_NOAUTH_PROVIDERS = [
  "aihorde",
  "auggie",
  "codex-app-server",
  "veoaifree-web",
  "zcode",
];

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await resetStorage();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });

  if (ORIGINAL_DATA_DIR === undefined) {
    delete process.env.DATA_DIR;
  } else {
    process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  }
});

test("createVirtualAutoCombo returns an executable auto combo for API-key connections", async () => {
  await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "OpenAI",
    apiKey: "sk-test-openai",
    defaultModel: "gpt-4o-mini",
  });

  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("fast");

  assert.equal(combo.strategy, "auto");
  assert.ok(combo.models.length >= 1);
  const openaiModel = combo.models.find(
    (model) => model.providerId === "openai" && model.model === "openai/gpt-4o-mini"
  );
  assert.ok(openaiModel, "the configured default must remain among registry candidates");
  assert.equal(openaiModel.kind, "model");
  assert.equal(combo.autoConfig.routerStrategy, "lkgp");
  assert.ok(combo.autoConfig.candidatePool.includes("openai"));
});

test("createVirtualAutoCombo includes OAuth accessToken connections with real expiry fields", async () => {
  await providersDb.createProviderConnection({
    provider: "anthropic",
    authType: "oauth",
    email: "oauth@example.com",
    accessToken: "oauth-access-token",
    tokenExpiresAt: new Date(Date.now() + 60_000).toISOString(),
    defaultModel: "claude-sonnet-4-5",
  });

  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("coding");

  assert.equal(combo.strategy, "auto");
  assert.ok(combo.models.length >= 1);
  assert.ok(
    combo.models.some(
      (model) => model.providerId === "anthropic" && model.model === "anthropic/claude-sonnet-4-5"
    ),
    "the configured default must remain among registry candidates"
  );
  assert.ok(combo.autoConfig.candidatePool.includes("anthropic"));
});

test("createVirtualAutoCombo includes configured web-session providers without apiKey fields", async () => {
  await providersDb.createProviderConnection({
    provider: "kimi-web",
    authType: "apikey",
    name: "Kimi Web Session",
    providerSpecificData: { token: "kimi-web-session-token" },
    defaultModel: "k3",
  });

  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("coding");

  const kimiWeb = combo.models.find(
    (model) => model.providerId === "kimi-web" && model.model === "kimi-web/k3"
  );
  assert.ok(kimiWeb, "the configured web-session model should be an auto candidate");
  assert.ok(combo.autoConfig.candidatePool.includes("kimi-web"));
});

test("createVirtualAutoCombo excludes web-session providers with empty required token data", async () => {
  await providersDb.createProviderConnection({
    provider: "kimi-web",
    authType: "apikey",
    name: "Kimi Web Empty Session",
    providerSpecificData: { token: "   " },
    defaultModel: "k3",
  });

  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("coding");

  assert.equal(
    combo.models.some((model) => model.providerId === "kimi-web"),
    false,
    "web-session providers with empty required token data must not be auto-combo candidates"
  );
  assert.equal(combo.autoConfig.candidatePool.includes("kimi-web"), false);
});

test("createVirtualAutoCombo excludes web-session providers with irrelevant providerSpecificData", async () => {
  await providersDb.createProviderConnection({
    provider: "perplexity-web",
    authType: "apikey",
    name: "Perplexity Web Invalid Session",
    providerSpecificData: { unrelated: "value" },
    defaultModel: "pplx-auto",
  });

  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("coding");

  assert.equal(
    combo.models.some((model) => model.providerId === "perplexity-web"),
    false,
    "web-session providers with irrelevant providerSpecificData must not be auto-combo candidates"
  );
  assert.equal(combo.autoConfig.candidatePool.includes("perplexity-web"), false);
});

test("createVirtualAutoCombo groups same-provider web sessions behind one logical model", async () => {
  const connA = await providersDb.createProviderConnection({
    provider: "kimi-web",
    authType: "apikey",
    name: "Kimi Web Session A",
    providerSpecificData: { token: "kimi-web-session-token-a" },
    defaultModel: "k3",
  });
  const connB = await providersDb.createProviderConnection({
    provider: "kimi-web",
    authType: "apikey",
    name: "Kimi Web Session B",
    providerSpecificData: { token: "kimi-web-session-token-b" },
    defaultModel: "k3",
  });

  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("coding");

  const kimiWebModel = combo.models.find(
    (model) => model.providerId === "kimi-web" && model.model === "kimi-web/k3"
  );
  assert.ok(kimiWebModel, "the provider model should remain in the candidate pool");
  assert.equal(kimiWebModel.connectionId, null);
  assert.deepEqual(
    new Set(kimiWebModel.allowedConnectionIds),
    new Set([connA.id, connB.id]),
    "same-provider web sessions should remain available as account fallbacks"
  );
  assert.equal(
    combo.autoConfig.candidatePool.filter((provider) => provider === "kimi-web").length,
    1,
    "provider pool remains provider-scoped while model entries preserve connection identity"
  );
});

test("createVirtualAutoCombo excludes trigger-bypassed retired Qwen rows", async () => {
  const db = core.getDbInstance();
  db.exec(`
    DROP TRIGGER provider_connections_retire_qwen_web_insert;
    DROP TRIGGER provider_connections_retire_qwen_web_update;
  `);

  await providersDb.createProviderConnection({
    provider: "qwen-web",
    authType: "apikey",
    name: "Retired Qwen Web",
    apiKey: "retired-qwen-web-key",
    defaultModel: "qwen3.8-max",
  });
  await providersDb.createProviderConnection({
    provider: "qw",
    authType: "apikey",
    name: "Retired Qwen Web Alias",
    apiKey: "retired-qw-key",
    defaultModel: "qwen3.8-max",
  });
  await providersDb.createProviderConnection({
    provider: "qwen-cloud",
    authType: "apikey",
    name: "Qwen Cloud Control",
    apiKey: "qwen-cloud-key",
    defaultModel: "qwen3.8-max",
  });

  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("coding");

  assert.equal(
    combo.models.some((model) => model.providerId === "qwen-web"),
    false
  );
  assert.equal(
    combo.models.some((model) => model.providerId === "qw"),
    false
  );
  assert.equal(combo.autoConfig.candidatePool.includes("qwen-web"), false);
  assert.equal(combo.autoConfig.candidatePool.includes("qw"), false);
  assert.ok(combo.autoConfig.candidatePool.includes("qwen-cloud"));
});

test("createVirtualAutoCombo includes clean-room ChatGPT Web and excludes its legacy alias", async () => {
  const db = core.getDbInstance();
  db.exec(`
    DROP TRIGGER IF EXISTS provider_connections_retire_chatgpt_web_insert;
    DROP TRIGGER IF EXISTS provider_connections_retire_chatgpt_web_update;
  `);
  for (const provider of ["chatgpt-web", "cgpt-web"]) {
    const model = provider === "chatgpt-web" ? "gpt-5-5-thinking" : "gpt-5.5";
    const credential =
      provider === "chatgpt-web"
        ? JSON.stringify({
            cookies: [
              {
                name: "session",
                value: "fixture",
                domain: ".chatgpt.com",
                path: "/",
                expires: -1,
                httpOnly: true,
                secure: true,
                sameSite: "Lax",
              },
            ],
            origins: [],
          })
        : `sk-${provider}-restored-auto`;
    db.prepare(
      "INSERT INTO provider_connections " +
        "(id, provider, auth_type, name, api_key, default_model, is_active, test_status, " +
        "created_at, updated_at) VALUES (?, ?, 'apikey', ?, ?, ?, 1, 'active', " +
        "datetime('now'), datetime('now'))"
    ).run(`${provider}-restored-auto`, provider, `${provider} restored auto`, credential, model);
  }

  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("coding");

  assert.ok(combo.models.some((model) => model.providerId === "chatgpt-web"));
  assert.ok(combo.autoConfig.candidatePool.includes("chatgpt-web"));
  assert.equal(
    combo.models.some((model) => model.providerId === "cgpt-web"),
    false
  );
  assert.equal(combo.autoConfig.candidatePool.includes("cgpt-web"), false);
});

test("createVirtualAutoCombo restricts the no-auth pool to the emulated-tool-calling providers", async () => {
  // Policy: the no-auth (keyless) auto-combo pool is built from the NOAUTH_PROVIDERS
  // entries that opted into prompt-emulated tool calling (`toolCalling: "emulated"`),
  // discovered at startup by
  // open-sse/services/autoCombo/emulatedNoAuthAllowlist.ts::getEmulatedToolCallingNoAuthProviders().
  // The admitted set is cloudflare-playground, devin-cli-agentic, and duckduckgo-web.
  // The other keyless providers stay available for direct `<alias>/<model>` calls.
  // Dedicated guard: tests/unit/noauth-autocombo-allowlist.test.ts.
  // contract changed by #15979 (on top of #15839): `excludeTosAvoid` is ON by default and
  // uncataloged models now inherit the provider's curated `tos: "avoid"` verdict, so every
  // opencode model is ToS-filtered out by default. Opt out explicitly so this test keeps
  // asserting the no-auth pool membership, not the ToS filter (covered by
  // tests/unit/issue-15059-tos-avoid-auto-default.test.ts and tos-provider-alias-15059).
  await settingsDb.updateSettings({ excludeTosAvoid: false });
  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("fast");

  for (const allowed of ALLOWED_NOAUTH_PROVIDERS) {
    const models = combo.models.filter((m) => m.providerId === allowed);
    assert.ok(models.length >= 1, `${allowed} should have at least one model`);
    assert.ok(
      models.every((m) => m.connectionId === "noauth"),
      `all ${allowed} models should use noauth connection`
    );
  }

  for (const excluded of EXCLUDED_NOAUTH_PROVIDERS) {
    assert.equal(
      combo.models.some((model) => model.providerId === excluded),
      false,
      `no-auth provider "${excluded}" must be excluded from the auto-combo pool (no toolCalling: "emulated" opt-in)`
    );
  }

  assert.equal(
    combo.models.some((model) => model.providerId === "veoaifree-web"),
    false,
    "video-only no-auth providers must not be inserted into chat auto-combos"
  );
});

test("createVirtualAutoCombo keeps credential-required providers out when disconnected", async () => {
  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("fast");

  assert.equal(
    combo.models.some((model) => model.providerId === "openai"),
    false,
    "OpenAI should still require a real active connection"
  );
});

test("createVirtualAutoCombo excludes trigger-bypassed Microsoft Designer connections exactly", async () => {
  await core.ensureDbInitialized();
  const db = core.getDbInstance();
  db.exec("DROP TRIGGER IF EXISTS trg_retire_microsoft_designer_web_provider_insert");
  db.exec("DROP TRIGGER IF EXISTS trg_retire_microsoft_designer_web_provider_update");

  for (const [provider, model] of [
    ["microsoft-designer-web", "dall-e-3"],
    ["msdesigner", "dall-e-3"],
    ["microsoft-designer-web-preview", "preview-model"],
  ] as const) {
    await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name: `${provider}-trigger-bypass`,
      apiKey: `sk-${provider}-test`,
      providerSpecificData: { accessToken: `${provider}-token` },
      defaultModel: model,
      isActive: true,
    });
  }

  const combo: VirtualComboResult = await virtualFactory.createVirtualAutoCombo("coding");

  assert.equal(
    combo.models.some((model) =>
      ["microsoft-designer-web", "msdesigner"].includes(model.providerId)
    ),
    false
  );
  assert.equal(combo.autoConfig.candidatePool.includes("microsoft-designer-web"), false);
  assert.equal(combo.autoConfig.candidatePool.includes("msdesigner"), false);
  assert.equal(
    combo.models.some((model) => model.providerId === "microsoft-designer-web-preview"),
    true,
    "a merely similar provider ID must remain eligible"
  );
});

test("auto combo reuses unchanged catalog decoding and observes writes on the next build", async (t) => {
  const connection = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "OpenAI",
    apiKey: "sk-test-openai",
  });

  const db = core.getDbInstance();
  const write = db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)"
  );
  const syncedKey = `openai:${connection.id}`;
  const synced = JSON.stringify([{ id: "source-catalog", name: "Synced fixture" }]);
  const custom = JSON.stringify([{ id: "custom-catalog", name: "Custom fixture" }]);
  write.run("syncedAvailableModels", syncedKey, synced);
  write.run("customModels", "openai", custom);
  const parse = t.mock.method(JSON, "parse");
  const calls = (value: string) =>
    parse.mock.calls.filter(({ arguments: args }) => args[0] === value).length;
  const pool = async () =>
    (await virtualFactory.createVirtualAutoCombo("fast")).models
      .filter((model) => model.providerId === "openai")
      .map((model) => model.model)
      .sort();

  // The hidden-model cache expires after 5 s; a stalled runner must not split the three builds.
  const now = Date.now();
  t.mock.method(Date, "now", () => now);
  for (let i = 0; i < 3; i++) {
    assert.deepEqual(await pool(), ["openai/custom-catalog", "openai/source-catalog"]);
  }
  // Capability collection has its own vision and input-modality reads. The
  // candidate inventory decodes once; those two readers still decode per build.
  assert.equal(calls(synced), 7, "three builds should decode the synced candidate inventory once");
  // Three readers decode the custom blob: the candidate inventory (once, above), the capability
  // snapshot (once per build) and the hidden-model reader. The hidden-model reader is cached by
  // catalog version (getHiddenModelsByProvider), so three builds decode it once. Writes stay
  // visible: every hide or show write bumps that version (hidden-models-by-provider-cache.test.ts),
  // and the writes below change the synced and custom rows the next build reads.
  assert.equal(calls(custom), 5, "three builds decode the custom blob 1 + 3 + 1 times");

  const updatedSynced = JSON.stringify([{ id: "source-updated" }]);
  write.run("syncedAvailableModels", syncedKey, updatedSynced);
  assert.deepEqual(await pool(), ["openai/custom-catalog", "openai/source-updated"]);
  assert.equal(calls(updatedSynced), 3);
  db.prepare("DELETE FROM key_value WHERE namespace = ? AND key = ?").run("customModels", "openai");
  assert.deepEqual(await pool(), ["openai/source-updated"]);
});

test("a hide or show write reaches the next auto combo build while the hidden-model cache is warm", async () => {
  const connection = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "OpenAI",
    apiKey: "sk-hidden-cache",
  });
  const db = core.getDbInstance();
  const write = db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)"
  );
  write.run("customModels", "openai", JSON.stringify([{ id: "custom-catalog" }]));
  write.run(
    "syncedAvailableModels",
    `openai:${connection.id}`,
    JSON.stringify([{ id: "source-catalog" }])
  );
  const pool = async () =>
    (await virtualFactory.createVirtualAutoCombo("fast")).models
      .filter((model) => model.providerId === "openai")
      .map((model) => model.model)
      .sort();
  const both = ["openai/custom-catalog", "openai/source-catalog"];
  for (let i = 0; i < 3; i++) assert.deepEqual(await pool(), both);

  for (const [id, remaining] of [
    ["custom-catalog", ["openai/source-catalog"]],
    ["source-catalog", ["openai/custom-catalog"]],
  ] as const) {
    modelsDb.setModelIsHidden("openai", id, true);
    assert.deepEqual(await pool(), remaining, `hiding ${id} must show on the next build`);
    modelsDb.setModelIsHidden("openai", id, false);
    assert.deepEqual(await pool(), both, `showing ${id} must show on the next build`);
  }
});

test("cached auto inventory rows cannot be mutated through another reader", async () => {
  const db = core.getDbInstance();
  const write = db.prepare("INSERT INTO key_value (namespace, key, value) VALUES (?, ?, ?)");
  write.run(
    "customModels",
    "openai",
    JSON.stringify([{ id: "custom", supportedEndpoints: ["chat"] }])
  );
  write.run(
    "syncedAvailableModels",
    "openai:fixture",
    JSON.stringify([{ id: "synced", supportedEndpoints: ["chat"] }])
  );

  const inventory = modelsDb.readAutoComboModelCatalog("openai");
  assert.ok(Array.isArray(inventory.rawCustomModels));
  const custom = inventory.rawCustomModels[0] as { supportedEndpoints: string[] };
  const synced = inventory.storedByConnection.fixture[0];
  assert.equal(Object.isFrozen(custom.supportedEndpoints), true);
  assert.equal(Object.isFrozen(synced.supportedEndpoints), true);
  assert.equal(Reflect.set(synced, "name", "mutated"), false);

  const mutable = await modelsDb.getSyncedAvailableModelsByConnection("openai");
  assert.equal(Object.isFrozen(mutable.fixture[0]), false);
  mutable.fixture[0].name = "independent";
  assert.equal(
    modelsDb.readAutoComboModelCatalog("openai").storedByConnection.fixture[0].name,
    "synced"
  );
});
