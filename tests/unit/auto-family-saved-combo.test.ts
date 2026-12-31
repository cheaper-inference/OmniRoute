import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const originalDataDir = process.env.DATA_DIR;
const originalApiKeySecret = process.env.API_KEY_SECRET;
const dataDir = mkdtempSync(join(tmpdir(), "omniroute-family-saved-combo-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET ||= "auto-family-saved-combo-test-secret";

const { getDbInstance, resetDbInstance } = await import("@/lib/db/core");
const { createCombo, deleteCombo } = await import("@/lib/db/combos");
const { createApiKey, updateApiKeyPermissions } = await import("@/lib/db/apiKeys");
const { getModelsByProviderId } = await import("@omniroute/open-sse/config/providerModels");
const { NOAUTH_PROVIDERS } = await import("@/shared/constants/providers");
const { updateSettings } = await import("@/lib/db/settings");
const { createProviderConnection } = await import("@/lib/db/providers");
const { setModelAlias } = await import("@/lib/db/models");
const { getCombo } = await import("@/sse/services/model");
const { getAdvertisedAutoIds } = await import("@/app/api/v1/models/autoCatalogIds");
const { GET: getAutoCatalog } = await import("@/app/api/combos/auto/route");
const { resolveAutoRouteMedia } = await import("@/lib/guardrails/modalityBridge/autoRouteMedia");
const { VisionBridgeGuardrail } = await import("@/lib/guardrails/visionBridge");
const { POST } = await import("@/app/api/v1/chat/completions/route");

/** What the saved combos call, and what the automatic routes of the GPT family call. */
const SAVED_MODEL = "gpt-4.1-nano";
const SOL_MODEL = "gpt-6-sol";
const CHEAP_MODEL = "gpt-4o-mini";

async function saveCombo(t: test.TestContext, name: string, extra: Record<string, unknown> = {}) {
  const combo = await createCombo({
    name,
    strategy: "priority",
    models: [`openai/${SAVED_MODEL}`],
    ...extra,
  });
  const id = String(combo.id);
  t.after(() => deleteCombo(id));
  return id;
}

test.before(async () => {
  await updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) });
  const served = [SAVED_MODEL, SOL_MODEL, CHEAP_MODEL];
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "Family routes",
    apiKey: "sk-test-family",
    isActive: true,
    testStatus: "active",
    defaultModel: CHEAP_MODEL,
    providerSpecificData: {
      excludedModels: getModelsByProviderId("openai")
        .map((model) => model.id)
        .filter((id) => !served.includes(id)),
    },
  });
});

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalApiKeySecret === undefined) delete process.env.API_KEY_SECRET;
  else process.env.API_KEY_SECRET = originalApiKeySecret;
});

let conversations = 0;

/**
 * Sends one chat, in a conversation of its own, and returns its status, its body and the models the
 * provider was asked for.
 */
async function chat(t: test.TestContext, model: string, apiKey?: string) {
  const sentModels: string[] = [];
  const upstream = t.mock.method(
    globalThis,
    "fetch",
    async (input: RequestInfo | URL, init?: RequestInit) => {
      assert.equal(new URL(String(input)).hostname, "api.openai.com");
      sentModels.push(JSON.parse(String(init?.body)).model);
      if (String(input).endsWith("/responses")) {
        const content = [{ type: "output_text", text: "OK", annotations: [] }];
        return Response.json({
          id: "resp_family",
          object: "response",
          status: "completed",
          output: [{ id: "msg_1", type: "message", role: "assistant", content }],
        });
      }
      return Response.json({
        id: "chatcmpl-family",
        choices: [{ message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      });
    }
  );
  const response = await POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: `Reply with OK, ${++conversations}.` }],
        stream: false,
      }),
    })
  );
  const body = await response.text();
  upstream.mock.restore();
  return { status: response.status, body, sentModels };
}

async function createKey(name: string, permissions: Record<string, unknown>) {
  const { key, id } = await createApiKey(name, "auto-family-saved-combo");
  await updateApiKeyPermissions(id, permissions);
  return key;
}

test("a family name without a saved combo is an automatic route", async (t) => {
  assert.deepEqual((await chat(t, "auto/gpt-sol")).sentModels, [SOL_MODEL]);
  const tiered = await chat(t, "auto/gpt:cheap");
  assert.equal(tiered.status, 200, tiered.body);
  assert.equal(tiered.sentModels.length, 1);
});

test("a saved combo keeps answering for a family name", async (t) => {
  for (const name of ["auto/gpt-sol", "auto/gpt:free", "auto/glm:cheap"]) {
    const id = await saveCombo(t, name);
    for (const model of [name, name.toUpperCase()]) {
      const answer = await chat(t, model);
      assert.equal(answer.status, 200, `${model}: ${answer.body}`);
      assert.deepEqual(answer.sentModels, [SAVED_MODEL], model);
    }
    assert.equal((await getCombo(name))?.id, id);
    await deleteCombo(id);
  }
});

test("a combo saved as auto/best-<name> keeps answering for the short name", async (t) => {
  const id = await saveCombo(t, "auto/best-gpt-sol");
  assert.deepEqual((await chat(t, "auto/gpt-sol")).sentModels, [SAVED_MODEL]);
  await deleteCombo(id);
  assert.deepEqual((await chat(t, "auto/gpt-sol")).sentModels, [SOL_MODEL]);
});

test("a family that was already an automatic route stays one", async (t) => {
  const id = await saveCombo(t, "auto/claude-haiku");
  const answer = await chat(t, "auto/claude-haiku");
  assert.equal(answer.status, 503, answer.body);
  assert.deepEqual(answer.sentModels, []);
  await deleteCombo(id);
});

test("a saved combo that is switched off is refused, not replaced", async (t) => {
  for (const name of ["auto/gpt-sol", "auto/gpt:cheap"]) {
    const id = await saveCombo(t, name, { isActive: false });
    const answer = await chat(t, name);
    assert.equal(answer.status, 400, answer.body);
    assert.match(answer.body, /Routing combo is inactive/);
    assert.deepEqual(answer.sentModels, []);
    await deleteCombo(id);
  }
});

test("a listed saved combo answers with its own models", async (t) => {
  for (const name of ["auto/gpt-sol", "auto/gpt:free"]) {
    const id = await saveCombo(t, name);
    const key = await createKey(`Only ${name}`, {
      allowedCombos: [name],
      modelAccessMode: "restricted",
      allowedModels: [],
      allowAutoCombos: false,
    });
    const answer = await chat(t, name, key);
    assert.equal(answer.status, 200, answer.body);
    assert.deepEqual(answer.sentModels, [SAVED_MODEL]);

    for (const other of ["auto/gpt", "auto/gpt:cheap", `openai/${SOL_MODEL}`]) {
      const refused = await chat(t, other, key);
      assert.ok(refused.status >= 400, `${other}: ${refused.body}`);
      assert.deepEqual(refused.sentModels, [], other);
    }
    await deleteCombo(id);
  }
});

test("a name that is not listed is refused with and without the saved combo", async (t) => {
  const key = await createKey("Other combo", { allowedCombos: ["some-other-combo"] });
  for (const name of ["auto/gpt-sol", "auto/gpt:cheap"]) {
    const id = await saveCombo(t, name);
    const saved = await chat(t, name, key);
    await deleteCombo(id);
    const automatic = await chat(t, name, key);
    for (const answer of [saved, automatic]) {
      assert.equal(answer.status, 403, answer.body);
      assert.deepEqual(answer.sentModels, []);
    }
  }
});

test("a listed name without a saved combo keeps the model rules of the automatic route", async (t) => {
  const permissions = { allowedCombos: ["auto/gpt-sol"], modelAccessMode: "restricted" };
  const other = await createKey("Another model", {
    ...permissions,
    allowedModels: [`openai/${SAVED_MODEL}`],
  });
  const refused = await chat(t, "auto/gpt-sol", other);
  assert.ok(refused.status >= 400, refused.body);
  assert.deepEqual(refused.sentModels, []);

  const same = await createKey("Sol model", {
    ...permissions,
    allowedModels: [`openai/${SOL_MODEL}`],
  });
  assert.deepEqual((await chat(t, "auto/gpt-sol", same)).sentModels, [SOL_MODEL]);
});

test("a listed name without a saved combo or a listed model is refused", async (t) => {
  const key = await createKey("No model", {
    allowedCombos: ["auto/gpt-sol"],
    modelAccessMode: "restricted",
    allowedModels: [],
  });
  const refused = await chat(t, "auto/gpt-sol", key);
  assert.equal(refused.status, 503, refused.body);
  assert.match(refused.body, /ALL_TARGETS_SKIPPED/);
  assert.deepEqual(refused.sentModels, []);
});

test("the automatic route stays off when automatic routes are off", async (t) => {
  const key = await createKey("No automatic routes", { allowAutoCombos: false });
  const id = await saveCombo(t, "auto/gpt-sol");
  assert.deepEqual((await chat(t, "auto/gpt-sol", key)).sentModels, [SAVED_MODEL]);
  await deleteCombo(id);
  const automatic = await chat(t, "auto/gpt-sol", key);
  assert.equal(automatic.status, 403, automatic.body);
  assert.deepEqual(automatic.sentModels, []);
});

test("a listed short name does not cover the combo saved as auto/best-<name>", async (t) => {
  const id = await saveCombo(t, "auto/best-gpt-sol");
  const shortName = await createKey("Short name", { allowedCombos: ["auto/gpt-sol"] });
  const refused = await chat(t, "auto/gpt-sol", shortName);
  assert.equal(refused.status, 403, refused.body);
  assert.match(refused.body, /auto\/best-gpt-sol/);
  assert.deepEqual(refused.sentModels, []);

  const fullName = await createKey("Full name", { allowedCombos: ["auto/best-gpt-sol"] });
  assert.deepEqual((await chat(t, "auto/gpt-sol", fullName)).sentModels, [SAVED_MODEL]);
  await deleteCombo(id);
});

test("an alias of a name with a saved combo is still refused", async (t) => {
  await setModelAlias("family-alias", "auto/gpt-sol");
  assert.deepEqual((await chat(t, "family-alias")).sentModels, [SOL_MODEL]);
  const id = await saveCombo(t, "auto/gpt-sol");
  const refused = await chat(t, "family-alias");
  assert.equal(refused.status, 400, refused.body);
  assert.deepEqual(refused.sentModels, []);
  await deleteCombo(id);
});

test("media of a name with a saved combo follows the combo", async (t) => {
  const context = { apiKeyInfo: null };
  assert.notEqual(await resolveAutoRouteMedia("auto/gpt-sol", context, null), null);
  const id = await saveCombo(t, "auto/gpt-sol");
  assert.equal(await resolveAutoRouteMedia("auto/gpt-sol", context, null), null);
  await deleteCombo(id);
});

/** Makes the search for a saved combo of this name fail. */
function breakLookup(t: test.TestContext, name: string) {
  const db = getDbInstance();
  const prepare = db.prepare.bind(db);
  t.mock.method(db, "prepare", (sql: string) => {
    const statement = prepare(sql);
    if (!sql.includes("FROM combos WHERE name = ?")) return statement;
    const get = (asked: string) => {
      if (asked === name) throw new Error("database is locked");
      return statement.get(asked);
    };
    return { get };
  });
}

test("audio keeps to the free models of a route when the saved combo cannot be read", async (t) => {
  await setModelAlias("free-alias", "auto/gpt:free");
  breakLookup(t, "auto/gpt:free");
  for (const name of ["auto/gpt:free", "free-alias"]) {
    const media = await resolveAutoRouteMedia(name, { apiKeyInfo: null }, null);
    // The only account is billed per token. Without the route, the bridge would choose it.
    assert.deepEqual(await media?.findTranscribers("auto"), [], name);
  }
});

test("images keep to a route when the saved combo cannot be read", async (t) => {
  await setModelAlias("free-alias", "auto/gpt:free");
  breakLookup(t, "auto/gpt:free");
  for (const model of ["auto/gpt:free", "free-alias"]) {
    const routes: string[] = [];
    const bridge = new VisionBridgeGuardrail({
      deps: {
        planAutoRouteImages: async (route) => {
          routes.push(route);
          return { reader: "route" };
        },
      },
    });
    const content = [
      { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0KGgo=" } },
    ];
    await bridge.preCall({ model, messages: [{ role: "user", content }] }, { model });
    assert.deepEqual(routes, ["auto/gpt:free"], model);
  }
});

/** The family cards of the auto combo catalog in the dashboard. */
async function listFamilyCards() {
  const response = await getAutoCatalog(new Request("http://localhost/api/combos/auto"));
  assert.equal(response.status, 200);
  const { combos } = (await response.json()) as { combos: { id: string; kind: string }[] };
  return combos.filter(({ kind }) => kind === "family").map(({ id }) => id);
}

for (const saved of ["Auto/GPT-Sol", "auto/best-gpt-sol"]) {
  test(`the dashboard has no auto/gpt-sol card when the saved combo ${saved} answers`, async (t) => {
    const before = await listFamilyCards();
    assert.ok(before.includes("auto/gpt-sol"), "the account serves a Sol model");

    await saveCombo(t, saved);
    const after = await listFamilyCards();
    assert.deepEqual(
      before.filter((id) => !after.includes(id)),
      ["auto/gpt-sol"]
    );
  });
}

test("the dashboard keeps the auto/gpt card, which answers in place of a saved combo", async (t) => {
  await saveCombo(t, "auto/gpt");
  await saveCombo(t, "auto/gpt:cheap");
  assert.ok((await listFamilyCards()).includes("auto/gpt"));
});

test("the model list leaves a family name to the saved combo", () => {
  const models = [`openai/${SAVED_MODEL}`];
  const ids = getAdvertisedAutoIds([
    { name: "Auto/GPT-Sol", models },
    { name: "auto/best-gemini-neon", models },
    { name: "auto/gpt-astra", models: [] },
    { name: "auto/gpt", models },
  ]);
  assert.equal(ids.includes("auto/gpt-sol"), false);
  assert.equal(ids.includes("auto/gemini-neon"), false);
  assert.equal(ids.includes("auto/gpt-astra"), true);
  assert.equal(ids.includes("auto/gpt"), true);
  assert.deepEqual(
    getAdvertisedAutoIds([]).filter((id) => !ids.includes(id)),
    ["auto/gemini-neon", "auto/gpt-sol"]
  );
});
