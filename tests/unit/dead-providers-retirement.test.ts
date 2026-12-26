import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-dead-providers-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getSpeechProvider } = await import("../../open-sse/config/audioRegistry.ts");
const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { getProviderById } = await import("../../src/shared/constants/providers.ts");
const { assertRuntimeProviderAvailable, isRuntimeRetiredProviderId } =
  await import("../../src/shared/constants/providerRetirement.ts");
const { isReservedProviderPrefix } =
  await import("../../src/shared/constants/reservedProviderPrefixes.ts");
const { getCombo, getModelInfo } = await import("../../src/sse/services/model.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const speechRoute = await import("../../src/app/api/v1/audio/speech/route.ts");

const originalFetch = globalThis.fetch;

const RETIRED_IDS = [
  "clarifai",
  "lambda-ai",
  "lambda",
  "galadriel",
  "crof",
  "playht",
  "gitlawb-gmi",
  "glb-gmi",
];

function isRetirementError(error: unknown) {
  const typed = error as Error & { status?: number };
  assert.equal(typed.status, 410);
  assert.match(typed.message, /retired/i);
  return true;
}

/** Records every upstream call and answers all of them with `content`. */
function mockUpstream(content: string): string[] {
  const calls: string[] = [];
  globalThis.fetch = async (input: string | URL | Request) => {
    calls.push(String(input instanceof Request ? input.url : input));
    return Response.json({
      id: "chatcmpl-dead-providers",
      choices: [{ message: { role: "assistant", content } }],
    });
  };
  return calls;
}

function post(route: { POST: (request: Request) => Promise<Response> }, url: string, body: object) {
  return route.POST(
    new Request(`http://localhost${url}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-OmniRoute-No-Cache": "true" },
      body: JSON.stringify(body),
    })
  );
}

const postChat = (model: string) =>
  post(chatRoute, "/v1/chat/completions", {
    model,
    messages: [{ role: "user", content: "hello" }],
    stream: false,
  });

test.before(async () => {
  for (const provider of [...RETIRED_IDS, "openai"]) {
    await providersDb.createProviderConnection({
      provider,
      authType: "apikey",
      name: `${provider} connection`,
      apiKey: `sk-${provider}-fixture`,
      isActive: true,
      testStatus: "active",
    });
  }
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("retired ids and aliases fail closed with 410 and stay reserved", async () => {
  for (const id of RETIRED_IDS) {
    for (const spelling of [id, ` ${id.toUpperCase()} `, `\t${id}\n`, `\u00a0${id}\uFEFF`]) {
      const label = JSON.stringify(spelling);
      assert.equal(isRuntimeRetiredProviderId(spelling), true, label);
      assert.equal(isReservedProviderPrefix(spelling), true, label);
      assert.throws(() => assertRuntimeProviderAvailable(spelling), isRetirementError, label);
      await assert.rejects(() => getExecutor(spelling), isRetirementError, label);
    }
    assert.equal(getRegistryEntry(id), null, id);
    assert.equal(getProviderById(id), undefined, id);
    assert.equal(getSpeechProvider(id), null, id);
  }
});

test("the onboarding wizard has no text for a retired provider", () => {
  const en = JSON.parse(
    fs.readFileSync(new URL("../../src/i18n/messages/en.json", import.meta.url), "utf8")
  );
  const described = Object.keys(en.providers.onboardingProviderDescriptions);
  assert.ok(described.includes("gitlawb"));
  assert.deepEqual(
    described.filter((id) => RETIRED_IDS.includes(id)),
    []
  );
});

test("providers with a similar id stay available", async () => {
  for (const id of ["gitlawb", "glb", "freebuff", "lambda-other", "naga-ai", "naga-ac"]) {
    assert.equal(isRuntimeRetiredProviderId(id), false, id);
  }
  assert.equal(getRegistryEntry("gitlawb")?.id, "gitlawb");

  // Freebuff serves a model whose own id starts with "crof/".
  const info = await getModelInfo("freebuff/crof/kimi-k3-eco");
  assert.equal(info.provider, "freebuff");
  assert.equal(info.model, "crof/kimi-k3-eco");
});

test("a stored connection of a retired provider never serves a request", async () => {
  for (const id of RETIRED_IDS) {
    const [stored] = await providersDb.getProviderConnections({ provider: id });
    assert.equal(stored?.isActive, false, id);

    const calls = mockUpstream("must not be called");
    const response = await postChat(`${id}/some-model`);
    const body = (await response.json()) as { error?: { code?: string } };
    assert.equal(response.status, 410, id);
    assert.equal(body.error?.code, "PROVIDER_RETIRED", id);
    assert.deepEqual(calls, [], id);
  }
});

test("speech requests for playht answer 410 without an upstream call", async () => {
  const calls = mockUpstream("must not be called");
  const response = await post(speechRoute, "/v1/audio/speech", {
    model: "playht/PlayDialog",
    input: "hello",
  });
  assert.equal(response.status, 410);
  assert.deepEqual(calls, []);
});

test("a stale pin never reaches a combo that shares the model's name", async () => {
  const comboName = "glm-5.2-shared";
  await combosDb.createCombo({ name: comboName, strategy: "priority", models: ["glm/glm-5.2"] });
  try {
    // Control: an unknown client namespace still reaches the combo by its bare name.
    assert.equal((await getCombo(`my-client/${comboName}`))?.name, comboName);
    for (const id of RETIRED_IDS) {
      assert.equal(await getCombo(`${id}/${comboName}`), null, id);
      await assert.rejects(() => getModelInfo(`${id}/${comboName}`), isRetirementError, id);
    }
  } finally {
    await combosDb.deleteComboByName(comboName);
  }
});

test("a priority combo skips every retired target and uses the next one", async () => {
  const comboName = "retired-then-openai";
  await combosDb.createCombo({
    name: comboName,
    strategy: "priority",
    models: [
      ...RETIRED_IDS.map((provider) => ({ provider, model: "some-model" })),
      { provider: "openai", model: "gpt-4o" },
    ],
  });
  try {
    const calls = mockUpstream("healthy fallback");
    const response = await postChat(comboName);
    const body = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    assert.equal(response.status, 200);
    assert.equal(body.choices?.[0]?.message?.content, "healthy fallback");
    assert.equal(calls.length, 1);
    assert.equal(new URL(calls[0]).hostname, "api.openai.com");
  } finally {
    await combosDb.deleteComboByName(comboName);
  }
});
