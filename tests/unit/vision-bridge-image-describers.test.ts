/**
 * Which model describes an image when nobody chose one.
 *
 * The registry lists each provider's flagship first, and the automatic pick took the first entry:
 * an install with only an Anthropic connection described its images with Claude Fable 5.2, about
 * eighty times the price of Claude Haiku 5.5 for the same caption.
 */
import test, { mock, type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-image-describers-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "image-describers-secret";
for (const name of [
  "OPENAI_API_KEY",
  "ANTHROPIC_API_KEY",
  "VISION_BRIDGE_API_KEY",
  "OPENAI_API_URL",
  "ANTHROPIC_API_URL",
  "VISION_BRIDGE_BASE_URL",
]) {
  delete process.env[name];
}

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { VisionBridgeGuardrail } = await import("../../src/lib/guardrails/visionBridge.ts");
const { VideoBridgeGuardrail } = await import("../../src/lib/guardrails/videoBridge.ts");
const { callVisionModel } = await import("../../src/lib/guardrails/visionBridgeHelpers.ts");
const { clearSelectionCache, getBestVisionModel, getFallbackModels, recordLatency } =
  await import("../../src/lib/guardrails/visionBridgeRouter.ts");
const { PREFERRED_IMAGE_DESCRIBERS } =
  await import("../../src/lib/guardrails/visionBridgeDescribers.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");
const { getPricingForModel } = await import("../../src/shared/constants/pricing.ts");
const { PROVIDER_MODELS } = await import("../../open-sse/config/providerModels.ts");
const { NOAUTH_PROVIDERS, resolveProviderId } =
  await import("../../src/shared/constants/providers.ts");
const { isNoAuthProviderKey } = await import("../../src/shared/utils/noAuthProviders.ts");
const { lockModel } = await import("../../open-sse/services/accountFallback.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { setExcluded } = await import("../../src/lib/db/autoCandidateOverrides.ts");
const { planAutoRouteImages } = await import("../../src/sse/handlers/chat/autoRouteImages.ts");

const LUNA = "openai/gpt-6-luna";
const OTHER_LUNA = "openai/gpt-5.6-luna";
const HAIKU = "anthropic/claude-haiku-5-5";
const OTHER_HAIKU = "anthropic/claude-haiku-4-5-20251001";
const FLAGSHIP = "anthropic/claude-fable-5-2";
const FIVE_MINUTES = 300_000;
const TEXT_MODEL = "groq/llama-3.3-70b-versatile";
const IMAGE = "data:image/png;base64,iVBORw0KGgo=";

// Each pick looks up every registered model in the database, which takes seconds. These tests need
// only four providers and the ones that work without an account.
const NEEDED = ["openai", "anthropic", "claude", "gemini", "groq"];
const registry = { ...PROVIDER_MODELS };
for (const alias of Object.keys(PROVIDER_MODELS)) {
  const needed = NEEDED.includes(alias) || isNoAuthProviderKey(alias, resolveProviderId(alias));
  if (!needed) delete PROVIDER_MODELS[alias];
}

/** Router deps for an install where only these providers have a usable connection. */
const connected = (...providers: string[]) => ({
  hasUsableCredentials: async (model: string) => providers.includes(model.split("/")[0]),
  getActiveSyncedCatalog: async () => ({ authoritative: false, models: [] }),
});

async function seedConnections(...providers: string[]) {
  for (const provider of providers) {
    await providersDb.createProviderConnection({
      provider,
      name: `${provider}-image-describers`,
      ...(provider === "claude"
        ? { authType: "oauth", email: "claude@example.test", accessToken: "stub-claude" }
        : { authType: "apikey", apiKey: `stub-${provider}` }),
      isActive: true,
      testStatus: "active",
      providerSpecificData: {},
    });
  }
}

/** Describes one image and returns the models called, in order. `true` in `failing` means a 500. */
async function describeWith(
  model: string,
  failing: (model: string) => boolean | Response = () => false
) {
  const called: string[] = [];
  const fetchImpl = (async (_url: string | URL | Request, init?: RequestInit) => {
    const { model: asked } = JSON.parse(String(init?.body)) as { model: string };
    called.push(asked);
    const failure = failing(asked);
    if (failure) {
      return failure === true ? new Response("upstream error", { status: 500 }) : failure;
    }
    return Response.json({ choices: [{ message: { content: "a green square" } }] });
  }) as typeof fetch;
  const description = await callVisionModel(IMAGE, {
    model,
    prompt: "Describe this image",
    timeoutMs: 5000,
    maxImages: 1,
    fetchImpl,
  }).catch(() => null);
  return { called, description };
}

// The router remembers recent failures for the life of the process, so each test starts after the
// failures of the one before it have expired.
mock.timers.enable({ apis: ["Date"], now: Date.now() });

test.beforeEach(async () => {
  mock.timers.tick(FIVE_MINUTES + 1);
  clearSelectionCache();
  const connections = await providersDb.getProviderConnections({});
  await providersDb.deleteProviderConnections(connections.map(({ id }) => String(id)));
});

test.after(() => {
  Object.assign(PROVIDER_MODELS, registry);
  mock.timers.reset();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("every preferred describer is registered, reads images and is listed cheapest first", () => {
  assert.deepEqual([...PREFERRED_IMAGE_DESCRIBERS.keys()].sort(), ["anthropic", "openai"]);
  for (const [provider, models] of PREFERRED_IMAGE_DESCRIBERS) {
    const prices = models.map((id) => {
      const name = `${provider}/${id}`;
      assert.ok(
        PROVIDER_MODELS[provider].some((model) => model.id === id),
        `${name} left the registry: replace it in PREFERRED_IMAGE_DESCRIBERS`
      );
      assert.equal(
        getResolvedModelCapabilities(name).supportsVision,
        true,
        `${name} no longer reads images: replace it in PREFERRED_IMAGE_DESCRIBERS`
      );
      const price = getPricingForModel(provider, id) as { input?: number } | null;
      assert.ok(price?.input, `${name} has no price`);
      return price.input;
    });
    assert.deepEqual(
      prices,
      [...prices].sort((a, b) => a - b),
      `${provider} is not listed cheapest first`
    );
  }
});

test("with only Anthropic connected, Haiku describes the image", async () => {
  await seedConnections("anthropic");
  // The default bridge model is an OpenAI one, so the pick falls to the automatic choice.
  const { called, description } = await describeWith(LUNA);
  assert.deepEqual(called, [HAIKU]);
  assert.equal(description, "a green square");
});

test("a Claude model that reasons by default is asked to describe without reasoning", async () => {
  // Reasoning counts toward the 300 tokens of the answer. Haiku 5.5 could use all of them and
  // return no text, and the bridge then paid Haiku 4.5, ten times the price, for a second call.
  const bodyFor = async (model: string) => {
    let body: Record<string, unknown> = {};
    const fetchImpl = (async (url: string | URL | Request, init?: RequestInit) => {
      body = JSON.parse(String(init?.body));
      return String(url).endsWith("/v1/messages")
        ? Response.json({ content: [{ type: "text", text: "a green square" }] })
        : Response.json({ choices: [{ message: { content: "a green square" } }] });
    }) as typeof fetch;
    await callVisionModel(IMAGE, {
      model,
      prompt: "Describe this image",
      timeoutMs: 5000,
      maxImages: 1,
      fetchImpl,
    });
    return { thinking: body.thinking, effort: body.reasoning_effort };
  };
  // Haiku 4.5 does not reason unless asked, and Opus 5.5 refuses to have its reasoning turned off.
  const untouched = [OTHER_HAIKU, "anthropic/claude-opus-5-5"];

  await seedConnections("anthropic");
  assert.deepEqual(await bodyFor(HAIKU), { thinking: undefined, effort: "none" });
  for (const model of untouched) {
    assert.deepEqual(await bodyFor(model), { thinking: undefined, effort: undefined }, model);
  }

  process.env.ANTHROPIC_API_KEY = "stub-env-anthropic";
  try {
    assert.deepEqual(await bodyFor(HAIKU), { thinking: { type: "disabled" }, effort: undefined });
    for (const model of untouched) {
      assert.deepEqual(await bodyFor(model), { thinking: undefined, effort: undefined }, model);
    }
  } finally {
    delete process.env.ANTHROPIC_API_KEY;
  }
});

test("after gpt-6-luna fails, the other cheap OpenAI model is tried and it stops there", async () => {
  await seedConnections("openai", "gemini");
  const { called, description } = await describeWith(LUNA, () => true);
  assert.deepEqual(called, [LUNA, OTHER_LUNA]);
  assert.equal(description, null);
});

test("with both providers connected, the one that failed is tried again before the other", async () => {
  assert.deepEqual(
    await getFallbackModels(LUNA, { purpose: "describe" }, connected("openai", "anthropic")),
    [OTHER_LUNA, HAIKU]
  );
});

test("a model chosen by hand falls back to its own provider before the other", async () => {
  assert.deepEqual(
    await getFallbackModels(FLAGSHIP, { purpose: "describe" }, connected("openai", "anthropic")),
    [HAIKU, OTHER_HAIKU]
  );
});

test("after two failures in a row, another connected provider describes the image", async () => {
  await seedConnections("openai", "gemini");
  const openaiIsDown = (model: string) => model.startsWith("openai/");
  // How much the provider answered before it went down makes no difference.
  for (const answeredBefore of [0, 20]) {
    mock.timers.tick(FIVE_MINUTES + 1);
    for (let image = 0; image < answeredBefore; image++) await describeWith(LUNA);
    for (let image = 0; image < 2; image++) {
      assert.deepEqual((await describeWith(LUNA, openaiIsDown)).called, [LUNA, OTHER_LUNA]);
    }
    const next = await describeWith(LUNA, openaiIsDown);
    assert.equal(next.called[0], LUNA);
    assert.match(next.called[1], /^gemini\//);
    assert.equal(next.description, "a green square");
  }
});

/**
 * Describes images one after the other with a restricted API key, while `failing` answers every
 * call with a 500. Returns the models called for each image.
 */
async function describeWithKey(
  permissions: Parameters<typeof apiKeysDb.updateApiKeyPermissions>[1],
  failing: string,
  images: number
): Promise<string[][]> {
  const key = await apiKeysDb.createApiKey("image-describers", "machine-image-describers");
  await apiKeysDb.updateApiKeyPermissions(key.id, permissions);
  apiKeysDb.clearApiKeyCaches();
  const apiKeyInfo = (await apiKeysDb.getApiKeyMetadata(key.key)) as unknown as Record<
    string,
    unknown
  >;
  let called: string[] = [];
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => ({
        visionBridgeEnabled: true,
        modalityBridgeVisionMode: "describe",
        modalityBridgeCacheEnabled: false,
      }),
      callVisionModel: (image, config) =>
        callVisionModel(image, {
          ...config,
          fetchImpl: (async (_url, init) => {
            const { model } = JSON.parse(String(init?.body)) as { model: string };
            called.push(model);
            if (model.startsWith(`${failing}/`)) return new Response("down", { status: 500 });
            return Response.json({ choices: [{ message: { content: "a green square" } }] });
          }) as typeof fetch,
        }),
    },
  });
  const content = [{ type: "image_url", image_url: { url: IMAGE } }];
  const calls: string[][] = [];
  for (let image = 0; image < images; image++) {
    called = [];
    clearSelectionCache(); // a pick is otherwise reused for a minute
    await guardrail.preCall(
      { model: TEXT_MODEL, messages: [{ role: "user", content }] },
      { model: TEXT_MODEL, apiKeyInfo }
    );
    calls.push(called);
  }
  return calls;
}

test("a restricted API key keeps the image on its own models while they fail", async () => {
  await seedConnections("groq", "openai", "gemini");
  const describedBy = async (allowedModels: string[]) => {
    mock.timers.tick(FIVE_MINUTES + 1);
    return [...new Set((await describeWithKey({ allowedModels }, "openai", 4)).flat())];
  };
  assert.deepEqual(await describedBy([TEXT_MODEL, LUNA, OTHER_LUNA]), [LUNA, OTHER_LUNA]);
  const withGemini = await describedBy([TEXT_MODEL, LUNA, "gemini/*"]);
  assert.equal(withGemini[0], LUNA);
  assert.match(withGemini[1], /^gemini\//, "the same images do reach a provider the key allows");
});

test("a provider that needs no account never gets the image of a connected provider that fails", async () => {
  // Without a stored connection, providers such as OpenCode or Auggie count as usable.
  await seedConnections("openai");
  for (let image = 0; image < 3; image++) {
    assert.deepEqual((await describeWith(LUNA, () => true)).called, [LUNA, OTHER_LUNA]);
  }
});

test("nor when the account has no access to the cheap models", async () => {
  // A 404 from the provider locks the model on that connection for two minutes.
  await seedConnections("openai");
  const [{ id }] = await providersDb.getProviderConnections({ provider: "openai" });
  for (const model of [LUNA, OTHER_LUNA]) {
    lockModel("openai", String(id), model.slice("openai/".length), "not_found", 120_000);
  }
  assert.deepEqual(await describeWith(LUNA), { called: [], description: null });
});

test("a provider that needs no account counts once the operator connects it", async () => {
  await seedConnections("openai", "minimax-code");
  const openaiIsDown = (model: string) => model.startsWith("openai/");
  for (let image = 0; image < 2; image++) {
    assert.equal((await describeWith(LUNA, openaiIsDown)).description, null);
  }
  const next = await describeWith(LUNA, openaiIsDown);
  assert.deepEqual(next.called.slice(0, 2), [LUNA, OTHER_LUNA]);
  assert.match(String(next.called[2]), /^mmcode\//);
  assert.equal(next.description, "a green square");
});

test("an account whose model list has none of the cheap ones keeps its other models", async () => {
  const deps = {
    ...connected("anthropic"),
    getActiveSyncedCatalog: async (provider: string) => ({
      authoritative: provider === "anthropic",
      models: [{ id: "claude-sonnet-5-6" }],
    }),
  };
  assert.equal(
    await getBestVisionModel({ purpose: "describe" }, deps),
    "anthropic/claude-sonnet-5-6"
  );
});

test("an OpenAI key in the environment still falls back to the connected provider", async () => {
  const [next] = await getFallbackModels(LUNA, { purpose: "describe" }, connected("gemini"));
  assert.match(next, /^gemini\//);
});

test("a model chosen by hand is used, and only its failure moves on to the cheap ones", async () => {
  await seedConnections("anthropic");
  assert.deepEqual((await describeWith(FLAGSHIP)).called, [FLAGSHIP]);
  const { called, description } = await describeWith(FLAGSHIP, (model) => model === FLAGSHIP);
  assert.deepEqual(called, [FLAGSHIP, HAIKU]);
  assert.equal(description, "a green square");
});

test("a failing describer steps back for five minutes and is never dropped", async () => {
  const pick = (deps = connected("anthropic", "gemini")) => {
    clearSelectionCache(); // a pick is otherwise reused for a minute
    return getBestVisionModel({ purpose: "describe" }, deps);
  };
  assert.equal(await pick(), HAIKU);
  recordLatency(HAIKU, 100, false);
  assert.equal(await pick(), HAIKU, "one failure does not move the images to a dearer model");
  recordLatency(HAIKU, 100, false);
  assert.equal(await pick(), OTHER_HAIKU);
  for (let call = 0; call < 2; call++) recordLatency(OTHER_HAIKU, 100, false);
  assert.match(String(await pick()), /^gemini\//);
  assert.equal(await pick(connected("anthropic")), HAIKU);
  mock.timers.tick(FIVE_MINUTES + 1);
  assert.equal(await pick(), HAIKU);
});

for (const [refusal, status, message, next] of [
  ["a broken image", 400, "Could not process image", /haiku-5-5$/],
  ["an image over the limit", 400, "image exceeds 5 MB maximum", /haiku-5-5$/],
  ["a request over the limit", 413, "Request exceeds the maximum size", /haiku-5-5$/],
  ["an account without credit", 400, "Your credit balance is too low", /^gemini\//],
  ["a server that takes no images", 400, "This model does not support image input.", /^gemini\//],
] as const) {
  const effect = next.test(HAIKU) ? "does not move" : "moves";
  test(`${refusal}, refused twice, ${effect} the next images to another provider`, async () => {
    await seedConnections("anthropic", "gemini");
    const refuse = () => Response.json({ error: { message } }, { status });
    for (let image = 0; image < 2; image++) {
      assert.deepEqual((await describeWith(LUNA, refuse)).called, [HAIKU, OTHER_HAIKU]);
    }
    clearSelectionCache();
    assert.match((await describeWith(LUNA)).called[0], next);
  });
}

test("a request that the client cancels does not count against the model", async () => {
  await seedConnections("anthropic", "gemini");
  for (let image = 0; image < 2; image++) {
    const client = new AbortController();
    const fetchImpl = (async () => {
      client.abort();
      throw new DOMException("The operation was aborted", "AbortError");
    }) as typeof fetch;
    const call = callVisionModel(IMAGE, {
      model: LUNA,
      prompt: "Describe this image",
      timeoutMs: 5000,
      maxImages: 1,
      signal: client.signal,
      fetchImpl,
    });
    await assert.rejects(call, /aborted/);
  }
  clearSelectionCache();
  assert.deepEqual((await describeWith(LUNA)).called, [HAIKU]);
});

test("an account that fails moves only the images of the keys limited to it", async () => {
  await seedConnections("groq", "anthropic", "gemini");
  const connections = await providersDb.getProviderConnections({});
  const allowedConnections = connections.map(({ id }) => String(id));

  const [first, second, third] = await describeWithKey({ allowedConnections }, "anthropic", 3);
  assert.deepEqual([first, second], Array(2).fill([HAIKU, OTHER_HAIKU]));
  assert.match(third[0], /^gemini\//, "the key itself moves on, as before");

  clearSelectionCache();
  assert.deepEqual((await describeWith(LUNA)).called, [HAIKU]);
});

test("the successes of a key limited to some accounts do not hide the failures of the others", async () => {
  await seedConnections("groq", "anthropic", "gemini");
  const connections = await providersDb.getProviderConnections({});
  const allowedConnections = connections.map(({ id }) => String(id));
  await describeWith(LUNA, () => true);
  assert.deepEqual(await describeWithKey({ allowedConnections }, "nobody", 1), [[HAIKU]]);
  clearSelectionCache();
  await describeWith(LUNA, () => true);
  clearSelectionCache();
  assert.match((await describeWith(LUNA)).called[0], /^gemini\//);
});

test("the failures of a key limited only by model count for everyone", async () => {
  await seedConnections("groq", "anthropic", "gemini");
  await describeWithKey({ allowedModels: [TEXT_MODEL, "anthropic/*"] }, "anthropic", 2);
  clearSelectionCache();
  assert.match((await describeWith(LUNA)).called[0], /^gemini\//);
});

test("an account that fails leaves the others the model they had in an unlisted provider", async () => {
  await seedConnections("groq", "gemini");
  const connections = await providersDb.getProviderConnections({});
  const allowedConnections = connections.map(({ id }) => String(id));
  const [[model]] = await describeWithKey({ allowedConnections }, "gemini", 2);
  clearSelectionCache();
  assert.deepEqual((await describeWith(LUNA)).called, [model]);
});

test("a call tied to one account does not count against the model", async () => {
  await seedConnections("anthropic", "gemini");
  for (let image = 0; image < 2; image++) {
    const call = callVisionModel(IMAGE, {
      model: HAIKU,
      prompt: "Describe this image",
      timeoutMs: 5000,
      maxImages: 1,
      describers: [HAIKU, OTHER_HAIKU].map((model) => ({ model, connectionId: "one-account" })),
      fetchImpl: (async () => new Response("down", { status: 500 })) as typeof fetch,
    });
    await assert.rejects(call, /500/);
  }
  clearSelectionCache();
  assert.deepEqual((await describeWith(LUNA)).called, [HAIKU]);
});

test("the cheapest describer comes back however fast the others answered meanwhile", async () => {
  for (const standIn of [OTHER_HAIKU, "gemini/gemini-3.8-flash"]) {
    for (let call = 0; call < 2; call++) recordLatency(HAIKU, 900, false);
    for (let minute = 0; minute < 6; minute++) {
      recordLatency(standIn, 100, true);
      mock.timers.tick(60_000);
    }
    clearSelectionCache();
    assert.equal(
      await getBestVisionModel({ purpose: "describe" }, connected("anthropic", "gemini")),
      HAIKU,
      standIn
    );
  }
});

type AutoRouteQuery = NonNullable<Parameters<typeof planAutoRouteImages>[1]>;

async function describersOf(route: string, query: AutoRouteQuery = {}): Promise<string[]> {
  const plan = await planAutoRouteImages(route, { alwaysDescribe: true, ...query });
  return plan.reader === "bridge" ? plan.describers.map(({ model }) => model) : [plan.reader];
}

/** Providers that need no account join the `auto` routes on their own. */
async function blockKeylessProviders(t: TestContext) {
  const { blockedProviders = [] } = await settingsDb.getSettings();
  t.after(() => settingsDb.updateSettings({ blockedProviders }));
  await settingsDb.updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) });
}

for (const { route, providers, query = {}, first, why } of [
  { route: "auto/qwen", providers: ["anthropic"], first: [HAIKU, OTHER_HAIKU], why: "listed" },
  {
    route: "auto/qwen",
    providers: ["anthropic", "gemini"],
    first: [HAIKU, OTHER_HAIKU, "gemini/gemini-4-argon"],
    why: "the third try goes to another provider",
  },
  { route: "auto/cheap", providers: ["anthropic"], first: [HAIKU, OTHER_HAIKU], why: "listed" },
  {
    route: "auto/cheap",
    providers: ["anthropic", "gemini"],
    first: ["gemini/gemini-3.8-flash"],
    why: "a cheap route starts with the free models",
  },
  {
    route: "auto/coding:thrifty",
    providers: ["anthropic", "claude"],
    first: ["claude/claude-fable-5-2"],
    why: "the plan is already paid",
  },
  {
    route: "auto/qwen",
    providers: ["anthropic"],
    query: { preferredModel: FLAGSHIP },
    first: [FLAGSHIP, HAIKU],
    why: "chosen in the settings",
  },
  {
    route: "auto/qwen",
    providers: ["anthropic"],
    query: { mayUseModel: async (model: string) => !model.includes("haiku") },
    first: [FLAGSHIP],
    why: "the key may not use the listed ones",
  },
  {
    route: "auto/qwen",
    providers: ["claude"],
    first: ["claude/claude-fable-5-2"],
    why: "a subscription is not in the list",
  },
]) {
  const who = `${first[0]} describes the images of ${route} with ${providers.join(" and ")}`;
  test(`${who}: ${why}`, async (t) => {
    await blockKeylessProviders(t);
    await seedConnections("groq", ...providers);
    const describers = await describersOf(route, query);
    assert.deepEqual(describers.slice(0, first.length), first);
  });
}

test("an auto route tries the first model of each list before the second ones", async (t) => {
  await blockKeylessProviders(t);
  await seedConnections("groq", "openai", "anthropic");
  assert.deepEqual((await describersOf("auto/qwen")).slice(0, 2).sort(), [HAIKU, LUNA]);
});

test("a provider with a paid account next to its plan does not count as already paid", async (t) => {
  await blockKeylessProviders(t);
  await seedConnections("groq", "anthropic", "claude");
  const apiKey = "stub-claude-key";
  await providersDb.createProviderConnection({
    provider: "claude",
    authType: "apikey",
    name: "claude-paid",
    apiKey,
  });
  assert.equal((await describersOf("auto/coding:cheap"))[0], HAIKU);
});

test("an auto route never describes with an account the key keeps out of it", async (t) => {
  await blockKeylessProviders(t);
  await seedConnections("groq", "anthropic", "gemini");
  const key = await apiKeysDb.createApiKey("image-describers", "machine-image-describers");
  const [{ id }] = await providersDb.getProviderConnections({ provider: "anthropic" });
  await setExcluded(key.id, "auto/qwen", String(id), true);
  for (const model of await describersOf("auto/qwen", { key: { id: key.id } })) {
    assert.match(model, /^gemini\//);
  }
});

test("an API key keeps the describers it may use", async () => {
  await seedConnections("groq", "anthropic");
  const describedBy = async (allowedModels: string[]) => {
    const key = await apiKeysDb.createApiKey("image-describers", "machine-image-describers");
    await apiKeysDb.updateApiKeyPermissions(key.id, { allowedModels });
    apiKeysDb.clearApiKeyCaches();
    clearSelectionCache();
    const apiKeyInfo = (await apiKeysDb.getApiKeyMetadata(key.key)) as unknown as Record<
      string,
      unknown
    >;
    const called: string[] = [];
    const guardrail = new VisionBridgeGuardrail({
      deps: {
        getSettings: async () => ({
          visionBridgeEnabled: true,
          modalityBridgeVisionMode: "describe",
          modalityBridgeCacheEnabled: false,
        }),
        callVisionModel: async (_image, config) => {
          called.push(config.model);
          return "a green square";
        },
      },
    });
    const content = [{ type: "image_url", image_url: { url: IMAGE } }];
    await guardrail.preCall(
      { model: TEXT_MODEL, messages: [{ role: "user", content }] },
      { model: TEXT_MODEL, apiKeyInfo }
    );
    return called;
  };
  assert.deepEqual(await describedBy([TEXT_MODEL, FLAGSHIP, HAIKU]), [HAIKU]);
  // None of the cheap ones is allowed: the key's owner chose the flagship.
  assert.deepEqual(await describedBy([TEXT_MODEL, FLAGSHIP]), [FLAGSHIP]);
});

test("video frames are described by the same models", async () => {
  await seedConnections("anthropic");
  const called: string[] = [];
  const bridge = new VideoBridgeGuardrail({
    deps: {
      getSettings: async () => ({
        modalityBridgeVideoEnabled: true,
        modalityBridgeCacheEnabled: false,
      }),
      getCapabilities: () => ({ supportsVideo: false }),
      extractFrames: async () => ({
        durationSeconds: 1,
        frames: [{ timestampSeconds: 0.5, dataUri: "data:image/jpeg;base64,FRAME" }],
      }),
      callVisionModel: async (_image, config) => {
        called.push(config.model);
        return "a green square";
      },
    },
  });
  const content = [{ type: "input_video", video_url: "data:video/mp4;base64,QUJD" }];
  await bridge.preCall({ model: TEXT_MODEL, messages: [{ role: "user", content }] }, {});
  assert.deepEqual(called, [HAIKU]);
});

test("rerouting a whole request still picks from every vision model", async () => {
  // The rerouted model answers the user, so it is not a caption: the pick stays as it was, and a
  // caption chosen a moment earlier does not reach it through the selection cache.
  const deps = connected("anthropic");
  assert.equal(await getBestVisionModel({ purpose: "describe" }, deps), HAIKU);
  assert.equal(await getBestVisionModel({}, deps), FLAGSHIP);
  assert.equal(await getBestVisionModel({ purpose: "describe" }, deps), HAIKU);
});
