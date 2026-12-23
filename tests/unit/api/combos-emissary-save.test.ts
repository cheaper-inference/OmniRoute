/**
 * Saving an `emissary` combo (POST and PUT /api/combos): the checks that need the combo or the
 * database. No network call.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-emissary-save-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "emissary-save-secret";
delete process.env.INITIAL_PASSWORD;

const core = await import("../../../src/lib/db/core.ts");
const combosDb = await import("../../../src/lib/db/combos.ts");
const { createProviderConnection, createProviderNode } =
  await import("../../../src/lib/db/providers.ts");
const collection = await import("../../../src/app/api/combos/route.ts");
const item = await import("../../../src/app/api/combos/[id]/route.ts");
const { checkEmissaryCombo } = await import("../../../src/lib/emissary/saveCheck.ts");

type Json = Record<string, unknown>;

const OPUS = "anthropic/claude-opus-5-5"; // no connection is saved for anthropic
const GPT = "openai/gpt-5.2"; // sent as Chat Completions; usage is off on both connections
const MISTRAL = "mistral/mistral-large-latest"; // usage is off on one of two connections
const KIRO = "kiro/claude-opus-5.5";
const NO_COUNTS = "this provider doesn't reliably return token counts; map a different model.";
const USAGE_OFF = "usage is turned off on this connection; set disableStreamOptions to false.";
const MODELS = "config.emissary.models";
const CONNECTION = "config.emissary.connectionId";

const ids: Record<string, string> = {};

async function connect(name: string, provider: string, providerSpecificData: Json = {}) {
  const row = await createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: `key-${name}`,
    providerSpecificData,
  });
  ids[name] = String(row.id);
}

before(async () => {
  const off = { disableStreamOptions: true };
  await connect("openai-1", "openai", off);
  await connect("openai-2", "openai", off);
  await connect("mistral-off", "mistral", off);
  await connect("mistral-on", "mistral");
  await connect("emissary", "emissary");
  await combosDb.createCombo({ name: "nested", strategy: "priority", models: ["openai/gpt-6"] });
});

after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** An `emissary` block that maps each argument to its own label: m0, m1, … */
function block(targets: (string | string[])[], over: Json = {}): Json {
  return {
    routerModel: "router-1",
    default: "m0",
    models: targets.map((entry, i) => ({ label: `m${i}`, targets: [entry].flat() })),
    ...over,
  };
}

/** The part of a combo body that carries an `emissary` setup. */
function emissary(models: unknown[], targets: (string | string[])[], over: Json = {}): Json {
  const config = { routerStrategy: "emissary", emissary: block(targets, over) };
  return { strategy: "auto", models, config };
}

let comboCount = 0;
const nextName = () => `emissary-combo-${++comboCount}`;

function post(body: Json) {
  return collection.POST(
    new Request("http://localhost/api/combos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: nextName(), ...body }),
    })
  ) as Promise<Response>;
}

function put(id: string, body: Json) {
  return item.PUT(
    new Request(`http://localhost/api/combos/${id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    }),
    { params: Promise.resolve({ id }) }
  ) as Promise<Response>;
}

/** Stores a combo without the route's checks, as import or MCP would. */
async function stored(body: Json = { strategy: "priority", models: [OPUS] }) {
  return String((await combosDb.createCombo({ name: nextName(), ...body })).id);
}

async function assertRefused(response: Response, firstField: string, firstMessage: string) {
  const text = await response.text();
  assert.equal(response.status, 400, text);
  const { error } = JSON.parse(text);
  assert.equal(error.code, "COMBO_002");
  assert.deepEqual(error.details, { firstField, firstMessage });
}

/** The same setup sent as a new combo and as an update of an existing one. */
async function assertBothRefuse(body: Json, firstField: string, firstMessage: string) {
  const before = await combosDb.getCombosCount();
  await assertRefused(await post(body), firstField, firstMessage);
  assert.equal(await combosDb.getCombosCount(), before, "nothing was created");

  const id = await stored();
  await assertRefused(await put(id, body), firstField, firstMessage);
  assert.equal((await combosDb.getComboById(id))?.strategy, "priority", "nothing was updated");
}

async function assertBothAccept(body: Json) {
  const created = await post(body);
  assert.equal(created.status, 201, await created.text());
  const updated = await put(await stored(), body);
  assert.equal(updated.status, 200, await updated.text());
}

test("a target that isn't in the combo is refused", async () => {
  await assertBothRefuse(
    emissary([OPUS], [OPUS, "openai/gpt-6"]),
    MODELS,
    "openai/gpt-6 is not one of this combo's models"
  );
});

test("a target that is only behind a combo-ref is refused", async () => {
  await assertBothRefuse(
    emissary([OPUS, { kind: "combo-ref", comboName: "nested" }], [OPUS, "openai/gpt-6"]),
    MODELS,
    "openai/gpt-6 is not one of this combo's models"
  );
});

test("a provider without token counts is refused", async () => {
  await assertBothRefuse(emissary([OPUS, KIRO], [OPUS, KIRO]), MODELS, `${KIRO}: ${NO_COUNTS}`);
});

test("the step's provider counts, not the one its model string names", async () => {
  const step = { kind: "model", model: "anthropic/claude-opus-5.5", providerId: "kiro" };
  await assertBothRefuse(
    emissary([step], ["anthropic/claude-opus-5.5"]),
    MODELS,
    `anthropic/claude-opus-5.5: ${NO_COUNTS}`
  );
});

test("usage turned off on every connection is refused", async () => {
  await assertBothRefuse(emissary([OPUS, GPT], [OPUS, GPT]), MODELS, `${GPT}: ${USAGE_OFF}`);
});

test("usage turned off on every connection a step is limited to is refused", async () => {
  const pinned = { kind: "model", model: MISTRAL, connectionId: ids["mistral-off"] };
  const scoped = { kind: "model", model: MISTRAL, allowedConnectionIds: [ids["mistral-off"]] };
  for (const step of [pinned, scoped]) {
    await assertBothRefuse(emissary([step], [MISTRAL]), MODELS, `${MISTRAL}: ${USAGE_OFF}`);
  }
});

test("a connectionId that isn't a saved Emissary connection is refused", async () => {
  for (const connectionId of ["no-such-connection", ids["openai-1"]]) {
    await assertBothRefuse(
      emissary([OPUS], [OPUS], { connectionId }),
      CONNECTION,
      "must be a saved Emissary connection"
    );
  }
});

test("one model under two labels through an alias is refused", async () => {
  await assertBothRefuse(
    emissary(["codex/gpt-5.5"], ["cx/gpt-5.5", "codex/gpt-5.5"]),
    MODELS,
    'codex/gpt-5.5 is already mapped to "m0"'
  );
});

test("an alias of a step's provider is the same target", async () => {
  await assertBothAccept(emissary(["codex/gpt-5.5"], ["cx/gpt-5.5"]));
  await assertBothAccept(emissary(["codex/gpt-5.5"], [["cx/gpt-5.5", "codex/gpt-5.5"]]));
});

test("allowed: a working connection, or none yet, and an unmapped model without counts", async () => {
  const connectionId = ids.emissary;
  await assertBothAccept(emissary([OPUS, MISTRAL, KIRO], [OPUS, MISTRAL], { connectionId }));
});

test("allowed: another strategy with a leftover emissary block", async () => {
  const leftover = emissary([OPUS], ["openai/gpt-6"], { connectionId: "no-such-connection" });
  await assertBothAccept({ ...leftover, strategy: "priority" });
  const { config } = leftover as { config: Json };
  await assertBothAccept({ ...leftover, config: { ...config, routerStrategy: "rules" } });

  // Switching such a combo to `auto` runs the checks on what would be stored.
  const id = await stored({ ...leftover, strategy: "priority" });
  await assertRefused(
    await put(id, { strategy: "auto" }),
    MODELS,
    "openai/gpt-6 is not one of this combo's models"
  );
});

test("router settings kept under config.auto are checked too", async () => {
  const { config, ...rest } = emissary([OPUS], ["openai/gpt-6"]);
  await assertBothRefuse(
    { ...rest, config: { auto: config } },
    MODELS,
    "openai/gpt-6 is not one of this combo's models"
  );
});

test("an update is checked as the combo it would leave behind", async () => {
  const id = await stored(emissary([OPUS, MISTRAL], [OPUS, MISTRAL]));

  const renamed = await put(id, { name: nextName() });
  assert.equal(renamed.status, 200, await renamed.text());

  const missing = `${MISTRAL} is not one of this combo's models`;
  await assertRefused(await put(id, { models: [OPUS] }), MODELS, missing);

  const { config } = emissary([], [OPUS, "openai/gpt-6"]);
  await assertRefused(
    await put(id, { config }),
    MODELS,
    "openai/gpt-6 is not one of this combo's models"
  );

  const kept = (await combosDb.getComboById(id)) as { models: unknown[] };
  assert.equal(kept.models.length, 2);
  const both = await put(id, emissary([OPUS], [OPUS]));
  assert.equal(both.status, 200, await both.text());
});

test("an invalid combo can still be switched off or renamed, but not saved with its plan", async () => {
  const body = emissary([OPUS], ["openai/gpt-6"]) as { models: unknown[]; config: Json };
  const id = await stored(body);
  for (const update of [
    { isActive: false },
    { name: nextName() },
    { description: "d", isHidden: true },
    { compressionOverride: "lite" },
  ]) {
    const response = await put(id, update);
    assert.equal(response.status, 200, await response.text());
  }
  assert.equal((await combosDb.getComboById(id))?.isActive, false);

  const { models, config } = body;
  const chat = { models, strategy: "auto", config };
  for (const update of [{ models }, { config }, { strategy: "auto" }, { routes: { chat } }]) {
    await assertRefused(
      await put(id, update),
      MODELS,
      "openai/gpt-6 is not one of this combo's models"
    );
  }
});

test("usage turned off on a custom node's connection is refused", async () => {
  const node = await createProviderNode({
    id: "openai-compatible-chat-22222222-2222-4222-8222-222222222222",
    type: "openai-compatible",
    name: "Acme",
    prefix: "acme",
    apiType: "chat",
    baseUrl: "https://acme.example.test/v1",
  });
  await connect("acme", String(node.id), { disableStreamOptions: true });
  await assertBothRefuse(
    emissary(["acme/my-model"], ["acme/my-model"]),
    MODELS,
    `acme/my-model: ${USAGE_OFF}`
  );
});

test("a combo left with only a capability route keeps its old emissary config", async () => {
  const embeddings = { models: ["openai/text-embedding-3-small"], strategy: "priority" };
  const { config } = emissary([], [OPUS]);
  const unreadable = { routerStrategy: "emissary" };
  for (const kept of [config, unreadable]) {
    await assertBothAccept({
      strategy: "auto",
      models: [],
      config: kept,
      routes: { embeddings },
    });
  }
});

test("the emissary router strategy without its block is refused", async () => {
  const field = "config.emissary";
  const message = "is missing or invalid; the emissary router strategy needs it";
  const plan = { strategy: "auto", models: [OPUS] };
  const config = { routerStrategy: "emissary" };
  await assertBothRefuse({ ...plan, config }, field, message);
  await assertBothRefuse({ ...plan, config: { auto: config } }, field, message);

  const id = await stored({ ...plan, config: { routerStrategy: "rules" } });
  await assertRefused(await put(id, { config }), field, message);

  // A block stored before that can't be read, and an update that doesn't send it.
  const unreadable = emissary([OPUS], [OPUS], { default: "not-a-label" });
  await assertRefused(await put(await stored(unreadable), { models: [OPUS] }), field, message);

  await assertBothAccept({ ...plan, strategy: "priority", config });
});

test("a block that fails the schema is refused before the save check", async () => {
  const bad = emissary([OPUS], [OPUS], { default: "not-a-label" });
  const { config, ...rest } = bad;
  for (const body of [bad, { ...rest, config: { auto: config } }]) {
    const prefix = body === bad ? "config" : "config.auto";
    const created = await post(body);
    assert.equal(created.status, 400);
    assert.equal((await created.json()).error.details[0].field, `${prefix}.emissary.default`);

    const updated = await put(await stored(), body);
    assert.equal(updated.status, 400);
    const { details } = (await updated.json()).error;
    assert.equal(details.firstField, `${prefix}.emissary.default`);
  }
});

test("the lookups can be injected", async () => {
  const combo = { name: "c", ...emissary([OPUS], [OPUS], { connectionId: "c1" }), models: [OPUS] };
  const lookups = (provider: string | null, disableStreamOptions: boolean) => ({
    getConnections: async () => [
      { id: "a1", provider: "openai", providerSpecificData: { disableStreamOptions } },
    ],
    getConnectionProvider: async (id: string) => (id === "c1" ? provider : null),
  });
  assert.equal(await checkEmissaryCombo(combo, lookups("emissary", false)), null);
  assert.deepEqual(await checkEmissaryCombo(combo, lookups(null, false)), {
    field: CONNECTION,
    message: "must be a saved Emissary connection",
  });

  const gpt = { name: "c", ...emissary([GPT], [GPT]), models: [GPT] };
  assert.equal(await checkEmissaryCombo(gpt, lookups(null, false)), null);
  assert.deepEqual(await checkEmissaryCombo(gpt, lookups(null, true)), {
    field: MODELS,
    message: `${GPT}: ${USAGE_OFF}`,
  });
});
