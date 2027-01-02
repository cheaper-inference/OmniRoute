/**
 * A custom provider created before a built-in provider took the same name keeps its prefix in chat
 * while the built-in has no active connection (#17278). The model lists and the settings screens
 * asked only whether the name is reserved, so the same provider vanished from them. Each test puts
 * that provider beside one with an ordinary prefix and expects the same answer for both.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { mock } from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kept-prefix-"));
process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.EXPOSE_CC_DISCOVERY_ALIASES;

const core = await import("../../src/lib/db/core.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const { createProviderNode, getProviderNodeById } =
  await import("../../src/lib/db/providers/nodes.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const models = await import("../../src/lib/db/models.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { updatePricing, getPricingForModel } = await import("../../src/lib/db/settings/pricing.ts");
const { setCcAliasProviderSetting } = await import("../../src/lib/db/ccDiscoveryAliases.ts");
const { setModelCapabilityOverride, listModelCapabilityOverrides } =
  await import("../../src/lib/db/modelCapabilityOverrides.ts");
const { setModelContextOverride, listModelContextOverrides } =
  await import("../../src/lib/db/modelContextOverrides.ts");
const { resolveProviderAlias } = await import("../../open-sse/services/providerAlias.ts");
const { cancelPendingPostSyncReconcile } =
  await import("../../src/lib/db/models/syncedAvailableModelPersistence.ts");
const { importManagedModels } = await import("../../src/lib/providerModels/managedModelImport.ts");
const { getProviderPrefixIndex } = await import("../../src/lib/providerNodePrefixes.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");
const v1betaRoute = await import("../../src/app/api/v1beta/models/route.ts");
const vscodeRoute = await import("../../src/app/api/v1/vscode/[token]/models/route.ts");
const vscodeRawRoute = await import("../../src/app/api/v1/vscode/raw/[token]/models/route.ts");
const overridesRoute = await import("../../src/app/api/model-capability-overrides/route.ts");
const pricingModelsRoute = await import("../../src/app/api/pricing/models/route.ts");
const combosRoute = await import("../../src/app/api/combos/route.ts");
const nodeRoute = await import("../../src/app/api/provider-nodes/[id]/route.ts");
const { loadCodeModeModels } = await import("../../src/lib/cliTools/codexCodeModeModels.ts");
const { hasUsableCredentialsForModel } =
  await import("../../src/lib/guardrails/visionBridgeCredentials.ts");
const { getFallbackModels } = await import("../../src/lib/guardrails/visionBridgeRouter.ts");
const { listTranscriptionModels, selectAudioBridgeModel } =
  await import("../../src/lib/guardrails/audioBridgeHelpers.ts");
const { readCatalogChatModels } = await import("../../src/lib/cliTools/codexModelCatalog.ts");
const { getCodexCatalogPath, listOmniRouteChatModels, writeCodexModelCatalog } =
  await import("../../src/lib/cliTools/codexModelCatalogWriter.ts");
const { codexDesktopCatalogResponse, getCodexDesktopTemplatePath } =
  await import("../../src/lib/cliTools/codexDesktopCatalog.ts");
const { getCliConfigPaths } = await import("../../src/shared/services/cliRuntime.ts");
const { resolveCcDiscoveryAliasStrip } = await import("../../src/lib/ccDiscoveryAliasResolve.ts");

/** `telnyx` is a built-in provider with its own static models; `wb` is a built-in's alias. */
const KEPT = {
  prefix: "telnyx",
  id: "openai-compatible-chat-02669115-2545-4896-b003-cb4dac09d441",
};
const ALIAS = { prefix: "wb", id: "openai-compatible-chat-3f2a9c1e-52c1-4f0a-8a55-0d7a4b6f1c02" };
const PLAIN = { prefix: "mygw", id: "openai-compatible-chat-97e3ec34-3375-4447-8ece-b58607f2b6ed" };
/** A built-in provider without models of its own. */
const COZE = {
  prefix: "coze-cn",
  id: "openai-compatible-chat-7d2b1c60-8f3e-4a52-9c1d-6e0f4b8a2d13",
};
/** Two built-ins with vision models: the first is written by its alias, the second also transcribes. */
const VISION_ALIAS = {
  prefix: "lr",
  id: "openai-compatible-chat-b1d5e7a2-0c94-4f6e-8a37-5e2c9d1f4b60",
};
const AUDIO = { prefix: "nan", id: "openai-compatible-chat-c86f2d31-9a57-4be0-b4f1-1d7e3a5c8b92" };
/** A built-in that needs no account, so its models are listed next to the custom provider's. */
const KEYLESS = {
  prefix: "veoaifree-web",
  id: "openai-compatible-chat-5b0e8c47-61da-4c3b-9f12-a7d3e6b9c054",
};
/** Built-ins that a key in the environment can turn on without an account. The last has an alias. */
const LIVE = {
  prefix: "openrouter",
  id: "openai-compatible-chat-e41b6d07-3c85-4b9a-8d2f-6a0c7e5b9f13",
};
const ENV_KEY = {
  prefix: "cerebras",
  id: "openai-compatible-chat-1f7c9a52-b06e-4d38-a1c4-9e3b5d7f2a60",
};
const ENV_KEY_ALIAS = {
  prefix: "atlascloud",
  id: "openai-compatible-chat-8c2d4e71-5f93-4a0b-b6d8-3e7a1c9f0b24",
};
type Node = typeof KEPT;
const SHARED = [KEPT, COZE];
type Row = Record<string, unknown> & { id: string };

const SYNCED = [{ id: "own-synced", name: "Own Synced", inputTokenLimit: 54321 }];

async function seedNode(node: Node, synced: unknown[] = SYNCED): Promise<string> {
  await createProviderNode({
    id: node.id,
    type: "openai-compatible",
    name: "Own gateway",
    prefix: node.prefix,
    apiType: "chat",
    baseUrl: "https://gateway.invalid/v1",
  });
  const connection = await createProviderConnection({
    provider: node.id,
    name: "own account",
    authType: "apikey",
    apiKey: "synthetic-own-key",
    isActive: true,
    testStatus: "active",
  });
  await models.replaceSyncedAvailableModelsForConnection(
    node.id,
    String(connection.id),
    synced as Parameters<typeof models.replaceSyncedAvailableModelsForConnection>[2]
  );
  await models.addCustomModel(node.id, "own-manual", "Own Manual");
  // The sync write copies the window to an override 5 s later, in the middle of a slow test.
  cancelPendingPostSyncReconcile();
  return String(connection.id);
}

const connectBuiltin = (provider: string) =>
  createProviderConnection({
    provider,
    name: "built-in account",
    authType: "apikey",
    apiKey: "synthetic-builtin-key",
    isActive: true,
    testStatus: "active",
  });

async function v1Rows(): Promise<Row[]> {
  const response = await getUnifiedModelsResponse(new Request("http://localhost/v1/models"));
  assert.equal(response.status, 200);
  return ((await response.json()) as { data: Row[] }).data;
}

/** Rows of one node with its prefix replaced, so two nodes can be compared field by field. */
const neutral = (rows: Row[], { prefix }: Node) =>
  rows
    .filter((row) => row.id.startsWith(`${prefix}/`))
    .map((row) => JSON.parse(JSON.stringify(row).replaceAll(`"${prefix}/`, '"PREFIX/')))
    .map((row) => ({ ...row, owned_by: row.owned_by === prefix ? "PREFIX" : row.owned_by }))
    .map(({ created: _created, ...row }) => row)
    .sort((left, right) => left.id.localeCompare(right.id));

async function v1betaNames({ prefix }: Node): Promise<string[]> {
  const response = await v1betaRoute.GET(new Request("http://localhost/v1beta/models"));
  const body = (await response.json()) as { models: Array<{ name: string }> };
  return body.models
    .map((model) => model.name)
    .filter((name) => name.startsWith(`models/${prefix}/`))
    .map((name) => name.slice(`models/${prefix}/`.length))
    .sort();
}

const OVERRIDES_URL = "http://localhost/api/model-capability-overrides";

const patchOverride = (target: string) =>
  overridesRoute.PATCH(
    new Request(OVERRIDES_URL, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ target, key: "vision", value: true }),
    })
  );

const deleteOverride = (target: string, key: string) =>
  overridesRoute.DELETE(
    new Request(`${OVERRIDES_URL}?${new URLSearchParams({ target, key })}`, { method: "DELETE" })
  );

/** Where a value written with the prefix was stored while the name alone decided the owner. */
const builtinOf = ({ prefix }: Node) => resolveProviderAlias(prefix) ?? prefix;

const saveNode = (node: Node, prefix: string, name: string) =>
  nodeRoute.PUT(
    new Request(`http://localhost/api/provider-nodes/${node.id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name,
        prefix,
        apiType: "chat",
        baseUrl: "https://gateway.invalid/v1",
      }),
    }),
    { params: Promise.resolve({ id: node.id }) }
  );

// Nothing here may reach the network. Installed after the imports, which patch the global fetch.
globalThis.fetch = (async () => {
  throw new Error("no network in this test");
}) as typeof fetch;

/** Empties what a test seeds; rebuilding the database for each test costs seconds per test. */
test.beforeEach(() => {
  const db = core.getDbInstance();
  for (const table of [
    "provider_nodes",
    "provider_connections",
    "combos",
    "key_value",
    "model_capability_overrides",
    "model_context_overrides",
  ]) {
    db.prepare(`DELETE FROM ${table}`).run();
  }
  invalidateDbCache();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

for (const node of [KEPT, ALIAS, COZE]) {
  test(`/v1/models lists a "${node.prefix}" custom provider like any other`, async () => {
    await seedNode(node);
    await seedNode(PLAIN);
    const rows = await v1Rows();
    assert.deepEqual(
      neutral(rows, node).map((row) => [row.id, row.context_length]),
      [
        ["PREFIX/own-manual", 128000],
        ["PREFIX/own-synced", 54321],
      ]
    );
    assert.deepEqual(neutral(rows, node), neutral(rows, PLAIN));
  });
}

for (const node of SHARED) {
  test(`/v1/models keeps the context length of models imported with the button (${node.prefix})`, async () => {
    for (const imported of [node, PLAIN]) {
      const connectionId = await seedNode(imported, []);
      await importManagedModels({
        providerId: imported.id,
        connectionId,
        mode: "sync",
        fetchedModels: SYNCED,
      });
    }
    cancelPendingPostSyncReconcile();
    const rows = await v1Rows();
    const lengthOf = ({ prefix }: Node) =>
      rows.find((row) => row.id === `${prefix}/own-synced`)?.context_length;
    assert.equal(lengthOf(PLAIN), 54321);
    assert.equal(lengthOf(node), 54321);
  });
}

for (const node of SHARED) {
  test(`/v1beta/models lists the custom provider's models (${node.prefix})`, async () => {
    await seedNode(node);
    await seedNode(PLAIN);
    assert.deepEqual(await v1betaNames(PLAIN), ["own-manual", "own-synced"]);
    assert.deepEqual(await v1betaNames(node), ["own-manual", "own-synced"]);
  });
}

for (const node of SHARED) {
  test(`Model Overrides lists a saved override under the prefix (${node.prefix})`, async () => {
    await seedNode(node);
    assert.ok(setModelCapabilityOverride(`${node.id}/own-synced`, "vision", true));
    const response = await overridesRoute.GET(new Request(OVERRIDES_URL));
    const { overrides } = (await response.json()) as { overrides: Array<{ target: string }> };
    assert.deepEqual(
      overrides.map((override) => override.target),
      [`${node.prefix}/own-synced`]
    );
  });
}

for (const node of SHARED) {
  test(`Model Overrides stores a new override on the custom provider (${node.prefix})`, async () => {
    await seedNode(node);
    assert.equal((await patchOverride(`${node.prefix}/own-synced`)).status, 200);
    assert.deepEqual(
      listModelCapabilityOverrides().map((override) => override.target),
      [`${node.id}/own-synced`]
    );
  });
}

for (const node of [KEPT, ALIAS]) {
  test(`Model Overrides removes and replaces a value saved before (${node.prefix})`, async () => {
    await seedNode(node);
    const target = `${node.prefix}/own-synced`;
    const builtin = builtinOf(node);
    const saveOld = () => {
      assert.ok(setModelCapabilityOverride(`${builtin}/own-synced`, "vision", false));
      assert.ok(setModelContextOverride(builtin, "own-synced", 200000));
    };
    const stored = () =>
      [
        ...listModelCapabilityOverrides().map((row) => [row.provider, row.key, row.value]),
        ...listModelContextOverrides().map((row) => [row.provider, "context", row.realContext]),
      ].sort();

    saveOld();
    assert.equal((await patchOverride(target)).status, 200);
    assert.deepEqual(
      stored(),
      [
        [builtin, "context", 200000],
        [node.id, "vision", true],
      ].sort()
    );

    saveOld();
    for (const key of ["vision", "context_length"]) {
      assert.equal((await deleteOverride(target, key)).status, 200);
    }
    assert.deepEqual(stored(), []);
  });
}

for (const node of [KEPT, ALIAS]) {
  test(`/v1/models keeps a value saved before, until the custom provider has its own (${node.prefix})`, async () => {
    await seedNode(node);
    const windowOf = async (model: string) =>
      (await v1Rows()).find((row) => row.id === `${node.prefix}/${model}`)?.context_length;
    for (const model of ["own-manual", "own-synced"]) {
      assert.ok(setModelContextOverride(builtinOf(node), model, 200000));
      assert.ok(setModelContextOverride(node.id, model, 54321, "auto:discovery"));
      assert.equal(await windowOf(model), 200000, `${model}: saved by a person`);
      assert.ok(setModelContextOverride(node.id, model, 64000));
      assert.equal(await windowOf(model), 64000, `${model}: saved for the custom provider`);
    }
  });
}

test("/v1/models does not give the custom provider a window discovered for the built-in", async () => {
  await seedNode(KEPT);
  assert.ok(setModelContextOverride("telnyx", "own-manual", 200000, "auto:discovery"));
  const rows = neutral(await v1Rows(), KEPT);
  assert.equal(rows.find((row) => row.id === "PREFIX/own-manual")?.context_length, 128000);
});

for (const node of [KEPT, ALIAS]) {
  test(`Codex Code Mode keeps a value saved before (${node.prefix})`, async () => {
    await seedNode(node);
    const isOn = async () => (await loadCodeModeModels())(`${node.prefix}/own-synced`, false);
    assert.ok(setModelCapabilityOverride(`${builtinOf(node)}/own-synced`, "code_mode", true));
    assert.equal(await isOn(), true);
    assert.ok(setModelCapabilityOverride(`${node.id}/own-synced`, "code_mode", false));
    assert.equal(await isOn(), false);
  });
}

test("pricing/models shows the prices saved for the custom provider, not the built-in's table", async () => {
  // Cost reads the table under the provider's own id first, so the screen has to edit that one.
  const groq = { ...KEPT, prefix: "groq" };
  await seedNode(groq);
  await updatePricing({ [groq.id]: { "own-synced": { input: 3, output: 5 } } });
  assert.equal((await getPricingForModel(groq.id, "own-synced"))?.input, 3);
  const catalog = (await (await pricingModelsRoute.GET()).json()) as Record<
    string,
    { displayPrefix?: string; pricingKey?: string; models: Row[] }
  >;
  const entry = catalog[groq.id];
  assert.deepEqual([entry.displayPrefix, entry.pricingKey], ["groq", undefined]);
  assert.deepEqual(entry.models.map((model) => model.id).sort(), ["own-manual", "own-synced"]);
});

for (const node of [ALIAS, COZE]) {
  test(`pricing/models keeps one adjustable entry with the prefix (${node.prefix})`, async () => {
    await seedNode(node);
    await updatePricing({ [node.prefix]: { "own-synced": { input: 3, output: 5 } } });
    const catalog = (await (await pricingModelsRoute.GET()).json()) as Record<
      string,
      {
        displayPrefix?: string;
        modelOverrideEligible?: boolean;
        pricingKey?: string;
        models: Row[];
      }
    >;
    const entry = catalog[node.id];
    assert.equal(entry.displayPrefix, node.prefix);
    assert.equal(entry.modelOverrideEligible, true);
    assert.equal(entry.pricingKey, node.prefix);
    assert.deepEqual(entry.models.map((model) => model.id).sort(), ["own-manual", "own-synced"]);
  });
}

for (const node of SHARED) {
  test(`Codex Code Mode follows the override of the custom provider (${node.prefix})`, async () => {
    await seedNode(node);
    assert.ok(setModelCapabilityOverride(`${node.id}/own-synced`, "code_mode", true));
    assert.equal((await loadCodeModeModels())(`${node.prefix}/own-synced`, false), true);
  });
}

/** Codex's own catalog: a plain model, one with the tools only Codex serves, and Astra. */
const codexEntry = (slug: string, extra: object = {}) => ({
  slug,
  priority: 1,
  visibility: "list",
  supported_in_api: true,
  supported_reasoning_levels: [],
  experimental_supported_tools: [],
  ...extra,
});
const CODEX_ONLY = {
  tool_mode: "code_mode_only",
  multi_agent_version: "v2",
  use_responses_lite: true,
  experimental_supported_tools: ["clock"],
};
const CODEX_BUNDLED = {
  models: [
    codexEntry("gpt-5.5"),
    codexEntry("gpt-5.6-sol", CODEX_ONLY),
    codexEntry("gpt-6.3-astra", CODEX_ONLY),
  ],
};
type CodexEntry = Record<string, unknown> & { slug: string };

/** Both Codex lists: the file the dashboard writes for the CLI and the answer to Codex Desktop. */
async function codexLists(selectedModels: string[]): Promise<[string, CodexEntry[]][]> {
  const home = mock.method(os, "homedir", () => TEST_DATA_DIR);
  try {
    const codexDir = path.dirname(getCliConfigPaths("codex").config);
    assert.ok(codexDir.startsWith(TEST_DATA_DIR), "the test never writes outside its own folder");
    fs.mkdirSync(codexDir, { recursive: true });
    fs.writeFileSync(getCodexDesktopTemplatePath(codexDir), JSON.stringify(CODEX_BUNDLED));
    const request = new Request("http://localhost/v1/models");
    await writeCodexModelCatalog({
      codexDir,
      selectedModels,
      listModels: () => listOmniRouteChatModels(request),
      loadBundled: async () => CODEX_BUNDLED as never,
    });
    const desktop = await codexDesktopCatalogResponse(await getUnifiedModelsResponse(request));
    assert.equal(desktop.status, 200);
    return [
      ["cli", JSON.parse(fs.readFileSync(getCodexCatalogPath(codexDir), "utf8")).models],
      ["desktop", ((await desktop.json()) as { models: CodexEntry[] }).models],
    ];
  } finally {
    home.mock.restore();
  }
}

const CODEX_NAMED = ["own-synced", "gpt-5.6-sol", "gpt-6.3-astra"].map((id) => ({ id, name: id }));

for (const prefix of ["cx", "codex"]) {
  test(`Codex gives a "${prefix}" custom provider the profile of any other`, async () => {
    const own = { ...KEPT, prefix };
    for (const node of [own, PLAIN]) {
      await seedNode(node, CODEX_NAMED);
      assert.ok(setModelCapabilityOverride(`${node.id}/own-synced`, "code_mode", true));
    }
    const entriesOf = (entries: CodexEntry[], node: Node) =>
      entries
        .filter((entry) => entry.slug.startsWith(`${node.prefix}/`))
        .map(({ priority: _priority, ...entry }) => entry)
        .map((entry) => JSON.parse(JSON.stringify(entry).replaceAll(`${node.prefix}/`, "PREFIX/")))
        .sort((left, right) => left.slug.localeCompare(right.slug));
    for (const [list, entries] of await codexLists([`${prefix}/gpt-5.6-sol`])) {
      assert.deepEqual(entriesOf(entries, own), entriesOf(entries, PLAIN), list);
      assert.deepEqual(
        entriesOf(entries, own).map((entry) => [
          entry.slug,
          entry.tool_mode,
          entry.use_responses_lite,
        ]),
        [
          ["PREFIX/gpt-5.6-sol", null, false],
          ["PREFIX/own-manual", null, false],
          ["PREFIX/own-synced", "code_mode_only", false],
        ],
        list
      );
    }
  });
}

test('Codex keeps its own profile for "cx" while it has an active connection', async () => {
  await seedNode({ ...KEPT, prefix: "cx" }, CODEX_NAMED);
  await connectBuiltin("codex");
  for (const [list, entries] of await codexLists(["cx/gpt-5.6-sol"])) {
    const entry = entries.find(({ slug }) => slug === "cx/gpt-5.6-sol");
    assert.ok(entry, list);
    for (const [field, value] of Object.entries(CODEX_ONLY)) {
      assert.deepEqual(entry[field], value, `${list}: ${field}`);
    }
  }
});

test("a built-in's media model does not take the prices saved for the custom provider", async () => {
  const mediaRows = async () =>
    Object.fromEntries(
      (await v1Rows())
        .filter((row) => row.type === "video" && row.id.startsWith("veoaifree-web/"))
        .map(({ created: _created, ...row }) => [row.id, row])
    );
  const before = await mediaRows();
  await seedNode(KEYLESS, [{ id: "own-video", name: "Own Video", supportedEndpoints: ["videos"] }]);
  const saved = { input: 8, output: 9 };
  await updatePricing({ [KEYLESS.id]: { "own-video": saved, seedance: saved } });
  const { "veoaifree-web/own-video": own, ...builtin } = await mediaRows();
  assert.deepEqual(builtin, before);
  assert.ok(before["veoaifree-web/seedance"]);
  const { input, output } = own.pricing as typeof saved;
  assert.deepEqual({ input, output }, saved);
});

test("the services view checks a built-in's media model against its own accounts", async () => {
  const connectionId = await seedNode(KEYLESS, [
    { id: "own-video", name: "Own Video", supportedEndpoints: ["videos"] },
    { id: "own-excluded", name: "Own Excluded", supportedEndpoints: ["videos"] },
  ]);
  await updateProviderConnection(connectionId, {
    providerSpecificData: { excludedModels: ["own-excluded", "seedance"] },
  });
  const response = await getUnifiedModelsResponse(
    new Request("http://localhost/v1/models"),
    {},
    { ignoreExposeCombosOnly: true, providerServices: true }
  );
  const { data } = (await response.json()) as { data: Row[] };
  const videos = data
    .filter((row) => row.type === "video" && row.id.startsWith("veoaifree-web/"))
    .map((row) => row.id)
    .sort();
  assert.deepEqual(videos, [
    "veoaifree-web/own-video",
    "veoaifree-web/seedance",
    "veoaifree-web/veo",
  ]);
});

const PAINT = { id: "acme/paint", architecture: { output_modalities: ["image"] } };
const mediaSources = [
  { node: LIVE, model: "acme/paint", id: "openrouter/acme/paint", key: "OPENROUTER_API_KEY" },
  { node: ENV_KEY, model: "by-hand", id: "cerebras/by-hand", key: "CEREBRAS_API_KEY" },
  { node: ENV_KEY_ALIAS, model: "by-hand", id: "atlascloud/by-hand", key: "ATLASCLOUD_API_KEY" },
  { node: KEYLESS, model: "by-hand", id: "veo-free/by-hand" },
];

/** Runs `check` while the built-in lists `model`, from its live catalog or added on its own page. */
async function withBuiltinMedia(
  { node, model, key }: (typeof mediaSources)[number],
  check: () => Promise<void>
) {
  const live = mock.method(globalThis, "fetch", async () => Response.json({ data: [PAINT] }));
  if (key) Object.assign(process.env, { OMNIROUTE_PROVIDER_ENV_KEYS: "true", [key]: "synthetic" });
  try {
    if (node !== LIVE) {
      await models.addCustomModel(node.prefix, model, model, "manual", "images-generations", [
        "images",
      ]);
    }
    await updatePricing({ [node.prefix]: { [model]: { input: 1, output: 2 } } });
    await check();
  } finally {
    live.mock.restore();
    delete process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
    if (key) delete process.env[key];
  }
}

const servicesResponse = () =>
  getUnifiedModelsResponse(
    new Request("http://localhost/v1/models"),
    {},
    { ignoreExposeCombosOnly: true, providerServices: true }
  );

for (const source of mediaSources) {
  test(`a custom provider does not take over ${source.id} of the built-in`, async () => {
    await withBuiltinMedia(source, async () => {
      const seen = async () => {
        const services = (await (await servicesResponse()).json()) as { data: Row[] };
        return {
          pricing: (await v1Rows()).find((row) => row.id === source.id)?.pricing,
          inServices: services.data.some((row) => row.id === source.id),
        };
      };
      const before = await seen();
      assert.equal((before.pricing as { input: number }).input, 1);
      assert.ok(before.inServices);
      const connectionId = await seedNode(source.node);
      await updateProviderConnection(connectionId, {
        providerSpecificData: { excludedModels: [source.model] },
      });
      assert.deepEqual(await seen(), before);
    });
  });
}

test("no answer shows the mark of a built-in's row", async () => {
  await withBuiltinMedia(mediaSources[1], async () => {
    await seedNode(ENV_KEY);
    const request = (path: string) => new Request(`http://localhost${path}`);
    const token = { params: Promise.resolve({ token: "synthetic" }) };
    const answers = {
      models: await getUnifiedModelsResponse(request("/v1/models")),
      services: await servicesResponse(),
      gemini: await v1betaRoute.GET(request("/v1beta/models")),
      vscode: await vscodeRoute.GET(request("/api/v1/vscode/synthetic/models"), token),
      vscodeRaw: await vscodeRawRoute.GET(request("/api/v1/vscode/raw/synthetic/models"), token),
      codex: Response.json(await codexLists(["cerebras/own-synced"])),
    };
    for (const [name, response] of Object.entries(answers)) {
      const text = await response.text();
      assert.ok(text.includes("own-synced"), `${name} lists the models`);
      assert.doesNotMatch(text, /builtin_?row/i, name);
    }
  });
});

test("a long Codex list keeps the custom provider ahead of the built-in rows", () => {
  const row = (id: string) => ({ id, type: "chat", owned_by: id.split("/")[0] });
  const builtIn = Array.from({ length: 300 }, (_, index) => row(`openai/model-${index}`));
  const data = [...builtIn, row("telnyx/own-synced")];
  assert.equal(
    readCatalogChatModels({ data }, true, new Set(["telnyx"]))[0].id,
    "telnyx/own-synced"
  );
  assert.equal(readCatalogChatModels({ data }, true)[0].id, "openai/model-0");
});

test("the image and audio bridges never offer a built-in's models on the custom provider's account", async () => {
  // One test for all: the bridges cache the prefix index for a minute.
  const nodes = [KEPT, ALIAS, COZE, VISION_ALIAS, AUDIO];
  for (const node of [...nodes, PLAIN]) await seedNode(node);
  const sharesName = (model: string) => nodes.some(({ prefix }) => model.startsWith(`${prefix}/`));

  assert.ok(listTranscriptionModels().some(sharesName), "a built-in in this test transcribes");
  const candidates = await getFallbackModels("", { maxFallbackAttempts: 10_000 });
  assert.deepEqual(
    {
      image: [...new Set(candidates.filter(sharesName).map((model) => model.split("/")[0]))],
      audio: await selectAudioBridgeModel("auto"),
    },
    { image: [], audio: null }
  );

  // The bridges see only the name, so a custom provider's own model is not found under it either.
  for (const { prefix } of nodes) {
    assert.equal(await hasUsableCredentialsForModel(`${prefix}/own-synced`), false, prefix);
  }
  assert.equal(await hasUsableCredentialsForModel("mygw/own-synced"), true);
});

test("/api/combos and /v1/models count a seat written with the prefix", async () => {
  await createProviderConnection({
    provider: "glm",
    authType: "apikey",
    name: "glm account",
    apiKey: "synthetic-glm-key",
    isActive: true,
    testStatus: "active",
  });
  for (const { prefix, id } of [PLAIN, KEPT, ALIAS, COZE]) {
    await seedNode({ prefix, id });
    // The smaller window is the custom provider's: without its seat the combo reports GLM's.
    const models = [`${prefix}/gpt-4o-mini`, "glm/glm-5.2"];
    await createCombo({ name: `seat-${prefix}`, strategy: "priority", models });
  }
  const listed = (await (
    await combosRoute.GET(new Request("http://localhost/api/combos"))
  ).json()) as { combos: Array<{ name: string; computed_context_length?: number }> };
  const rows = await v1Rows();
  const windows = (prefix: string) => ({
    screen: listed.combos.find((combo) => combo.name === `seat-${prefix}`)?.computed_context_length,
    list: rows.find((row) => row.id === `seat-${prefix}`)?.context_length,
  });
  const expected = windows("mygw");
  assert.ok(expected.screen && expected.screen < 1000000, "the plain prefix bounds the window");
  assert.equal(expected.list, expected.screen);
  const shown = [KEPT, ALIAS, COZE].map(({ prefix }) => ({ prefix, ...windows(prefix) }));
  assert.deepEqual(
    shown,
    shown.map(({ prefix }) => ({ prefix, ...expected }))
  );
});

for (const node of SHARED) {
  test(`the Claude Code alias follows the switch saved on the provider page (${node.prefix})`, async () => {
    await seedNode(node);
    setCcAliasProviderSetting(node.id, "on");
    const resolved = await resolveCcDiscoveryAliasStrip(`claude/${node.prefix}/own-synced`);
    assert.deepEqual([resolved.model, resolved.stripped], [`${node.prefix}/own-synced`, true]);
  });
}

for (const node of SHARED) {
  test(`saving the custom provider without changing its prefix is accepted (${node.prefix})`, async () => {
    await seedNode(node);
    assert.equal((await saveNode(node, node.prefix, "Renamed gateway")).status, 200);
    const saved = await getProviderNodeById(node.id);
    assert.deepEqual([saved?.name, saved?.prefix], ["Renamed gateway", node.prefix]);
  });
}

test('"cx" belongs to the custom provider while Codex has no active connection', async () => {
  const cx = { ...KEPT, prefix: "cx" };
  await seedNode(cx);
  assert.deepEqual(
    neutral(await v1Rows(), cx).map((row) => row.id),
    ["PREFIX/own-manual", "PREFIX/own-synced"]
  );
  const index = await getProviderPrefixIndex();
  assert.equal(index.prefixToNode.get("cx"), cx.id);
  assert.equal((await patchOverride("cx/own-synced")).status, 200);
  assert.deepEqual(
    listModelCapabilityOverrides().map((override) => override.target),
    [`${cx.id}/own-synced`]
  );
});

test("a custom provider still cannot move to a built-in name", async () => {
  await seedNode(KEPT);
  await seedNode(PLAIN);
  assert.equal((await saveNode(PLAIN, "telnyx", "Taken")).status, 400);
  assert.equal((await saveNode(KEPT, "wb", "Moved")).status, 400);
  assert.equal((await getProviderNodeById(PLAIN.id))?.prefix, "mygw");
});

test("an active built-in connection takes the name back everywhere", async () => {
  await seedNode(KEPT);
  const builtin = await connectBuiltin("telnyx");
  const taken = async () => {
    const index = await getProviderPrefixIndex();
    return [index.entries.get("telnyx")?.status, index.prefixToNode.has("telnyx")];
  };
  assert.deepEqual(await taken(), ["reserved", false]);
  assert.deepEqual(await v1betaNames(KEPT).then((ids) => ids.includes("own-synced")), false);
  assert.equal((await patchOverride("telnyx/own-synced")).status, 200);
  assert.deepEqual(
    listModelCapabilityOverrides().map((override) => override.target),
    ["telnyx/own-synced"]
  );
  assert.equal((await saveNode(KEPT, "telnyx", "Renamed gateway")).status, 400);

  await updateProviderConnection(String(builtin.id), { isActive: false });
  assert.deepEqual(await taken(), ["unique", true]);
});

test("a retired name is never given back to a custom provider", async () => {
  const retired = { ...KEPT, prefix: "felo-web" };
  await seedNode(retired);
  const index = await getProviderPrefixIndex();
  assert.equal(index.entries.get("felo-web")?.status, "reserved");
  assert.equal(index.eligibleNodeIds.has(KEPT.id), false);
  assert.equal((await saveNode(retired, "felo-web", "Renamed gateway")).status, 400);
});

test("the check costs one count per shared name and none per model", async () => {
  const countsPerBuild = async () => {
    const db = core.getDbInstance() as unknown as { prepare: (sql: string) => unknown };
    const prepare = mock.method(db, "prepare");
    invalidateDbCache();
    const rows = await v1Rows();
    const counts = prepare.mock.calls.filter((call) =>
      /count\(\*\)[\s\S]*from provider_connections/i.test(String(call.arguments[0]))
    ).length;
    prepare.mock.restore();
    return { rows, counts };
  };
  await seedNode(PLAIN);
  const without = await countsPerBuild();

  const many = Array.from({ length: 200 }, (_, index) => ({ id: `own-${index}`, name: "Own" }));
  await seedNode(KEPT, many);
  const withShared = await countsPerBuild();
  assert.equal(neutral(withShared.rows, KEPT).length, 201);
  assert.equal(withShared.counts - without.counts, 1);
});
