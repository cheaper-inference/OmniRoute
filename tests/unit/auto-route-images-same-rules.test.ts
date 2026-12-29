/**
 * An image request to an `auto` route follows the account and cost settings its text requests
 * follow. The call that describes an image goes through this server's own listener, so the tests
 * run one.
 */
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { createComboRoutingHarness, providerFromUrl } from "../integration/_comboRoutingHarness.ts";

const h = await createComboRoutingHarness("auto-route-images");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { setExcluded } = await import("../../src/lib/db/autoCandidateOverrides.ts");
const { clearSelectionCache } = await import("../../src/lib/guardrails/visionBridgeRouter.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { setTaskRoutingConfig } = await import("../../open-sse/services/taskAwareRouter.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const responsesRoute = await import("../../src/app/api/v1/responses/route.ts");

/** A family route: with a Groq account, its only Qwen model reads text only. */
const TEXT_ROUTE = "auto/qwen";
const PIXEL =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
const IMAGE = { type: "image_url", image_url: { url: `data:image/png;base64,${PIXEL}` } };
const HOSTS: Record<string, string> = {
  "host:api.groq.com": "groq",
  "host:api.blackbox.ai": "blackbox",
  "host:house.test": "house",
  "host:ai-gateway.vercel.sh": "vercel-ai-gateway",
};
const PORT_BEFORE = process.env.OMNIROUTE_PORT;

type Handler = (request: Request, context?: unknown) => Promise<Response>;
type Call = { provider: string; account: string; seesImage: boolean; body: string };
type Accounts = Record<string, { id: string; name: string }>;

let calls: Call[] = [];
let accounts: Accounts = {};

const listener = http.createServer(async (incoming, outgoing) => {
  const chunks: Buffer[] = [];
  for await (const chunk of incoming) chunks.push(chunk as Buffer);
  const request = new Request(`http://localhost${incoming.url}`, {
    method: "POST",
    headers: incoming.headers as Record<string, string>,
    body: Buffer.concat(chunks),
  });
  const response = await (chatRoute.POST as Handler)(request);
  outgoing.writeHead(response.status, { "content-type": "application/json" });
  outgoing.end(await response.text());
});

/** Records each request that carries content, and answers it unless `fails` picks the call. */
function recordCalls(
  fails: (call: Call) => boolean,
  { failStatus = 500, onFail }: Pick<Ask, "failStatus" | "onFail"> = {}
) {
  calls = [];
  globalThis.fetch = async (url: unknown, init: RequestInit = {}) => {
    if (!init.body) return h.failure(404);
    const host = providerFromUrl(String(url));
    const provider = HOSTS[host] ?? host;
    const body = String(init.body ?? "");
    const sent = `${String(url)} ${JSON.stringify(h.toPlainHeaders(init.headers))}`;
    const account = Object.values(accounts).find(({ name }) => sent.includes(`sk-${name}`));
    const call = { provider, account: account?.name ?? "", seesImage: body.includes(PIXEL), body };
    calls.push(call);
    if (fails(call)) {
      await onFail?.();
      return h.failure(failStatus);
    }
    if (provider === "gemini") return h.buildGeminiResponse("a red square");
    if (provider === "claude") return h.buildClaudeResponse("a red square");
    return h.buildOpenAIResponse("the answer");
  };
}

/** Connects one account per name; `gemini-2` is a second account of Gemini. */
async function connect(...names: string[]) {
  accounts = {};
  for (const name of names) {
    const provider = name.replace(/-\d$/, "");
    const { id } = await h.seedConnection(provider, { name, apiKey: `sk-${name}-` });
    accounts[name] = { id: String(id), name };
  }
}

/** Adds a model that reads images to the catalog of a provider. */
const addVisionModel = (provider: string, model: string) =>
  modelsDb.addCustomModel(
    provider,
    model,
    model,
    "manual",
    "chat-completions",
    ["chat"],
    undefined,
    {},
    true
  );

type Ask = {
  route?: string;
  content?: unknown;
  key?: string;
  headers?: Record<string, string>;
  fails?: (call: Call) => boolean;
  failStatus?: number;
  /** Runs before the failure is answered. */
  onFail?: () => Promise<unknown>;
};

const WITH_IMAGE = [{ type: "text", text: "what is this?" }, IMAGE];

async function ask({
  route = TEXT_ROUTE,
  content = WITH_IMAGE,
  key,
  headers,
  fails = () => false,
  ...failure
}: Ask = {}) {
  recordCalls(fails, failure);
  const body = { model: route, messages: [{ role: "user", content }] };
  const url = "http://localhost/api/v1/chat/completions";
  const response = await (chatRoute.POST as Handler)(
    h.buildRequest({ url, body, authKey: key, headers })
  );
  const text = await response.text();
  return { status: response.status, text, providers: calls.map(({ provider }) => provider) };
}

/** A key that keeps some accounts out of a route. */
async function keyWithout(route: string, ...names: string[]): Promise<string> {
  const key = await h.seedApiKey({});
  for (const name of names) await setExcluded(key.id, route, accounts[name].id, true);
  return key.key;
}

const settings = (extra: Record<string, unknown>) =>
  h.settingsDb.updateSettings({
    // Keyless providers join these routes on their own.
    blockedProviders: Object.keys(NOAUTH_PROVIDERS),
    modalityBridgeCacheEnabled: false,
    excludeTosAvoid: false,
    ...extra,
  });

/** The settings and exclusions that keep the vision account out of a route, by who they leave. */
const RULES: Array<{
  rule: string;
  account?: string;
  apply: (route: string, account: string) => Promise<string | undefined>;
}> = [
  { rule: "the key excludes the account", apply: (route, account) => keyWithout(route, account) },
  {
    rule: "paid models are hidden",
    apply: async () => void (await settings({ hidePaidModels: true })),
  },
  {
    rule: "the model is on the denylist",
    apply: async () => void (await settings({ modelVisibilityDenylist: ["openai/*"] })),
  },
  {
    rule: "the model is not on the allowlist",
    apply: async () => void (await settings({ modelVisibilityAllowlist: ["groq/*", "gemini/*"] })),
  },
  {
    rule: "the provider is marked ToS: avoid",
    account: "blackbox",
    apply: async () => void (await settings({ excludeTosAvoid: true })),
  },
];

test.before(async () => {
  await new Promise<void>((resolve) => listener.listen(0, resolve));
  process.env.OMNIROUTE_PORT = String((listener.address() as AddressInfo).port);
});

test.beforeEach(async () => {
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.resetStorage();
  clearSelectionCache();
  clearAllModelLockouts();
  setTaskRoutingConfig({ enabled: false });
  await settings({});
});

test.after(async () => {
  await new Promise((resolve) => listener.close(resolve));
  if (PORT_BEFORE === undefined) delete process.env.OMNIROUTE_PORT;
  else process.env.OMNIROUTE_PORT = PORT_BEFORE;
  await h.cleanup();
});

test("a route whose models read only text answers with the image described", async () => {
  await connect("groq", "gemini");

  const answer = await ask();

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.providers, ["gemini", "groq"]);
  assert.deepEqual(
    calls.map(({ seesImage }) => seesImage),
    [true, false]
  );
  assert.match(calls[1].body, /\[Image 1\]: a red square/);
});

test("a route with a model that reads images keeps the image and calls nobody else", async () => {
  await connect("groq", "gemini");

  const answer = await ask({ route: "auto" });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.providers, ["gemini"]);
  assert.equal(calls[0].seesImage, true);
});

/** For Claude Code, plain `auto` tries Claude Sonnet first. */
const FROM_CLAUDE_CODE: Ask = {
  route: "auto",
  headers: { "user-agent": "claude-cli/2.1.0 (external, cli)" },
};

test("the image Claude Code sends to auto goes to Sonnet, then to another model that reads it", async () => {
  await connect("groq", "claude", "gemini");

  const answer = await ask({
    ...FROM_CLAUDE_CODE,
    fails: ({ provider }) => provider === "claude",
  });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual([...new Set(answer.providers)], ["claude", "gemini"]);
  assert.match(calls[0].body, /sonnet/);
  assert.ok(calls.every(({ seesImage }) => seesImage));
});

test("the image Claude Code sends to auto skips a Sonnet not known to read images", async () => {
  await connect("vercel-ai-gateway");
  const goesToSonnet = ({ body }: Call) => /sonnet/.test(body);
  const text = await ask({ ...FROM_CLAUDE_CODE, content: "hi" });
  assert.equal(text.status, 200, text.text);
  assert.ok(goesToSonnet(calls[0]));

  const image = await ask({
    ...FROM_CLAUDE_CODE,
    fails: (call) => !goesToSonnet(call),
    failStatus: 429,
  });

  assert.deepEqual(calls.filter(goesToSonnet), []);
  // The client learns that the models that read images are busy, and can try again.
  assert.equal(image.status, 429, image.text);
});

test("the image Claude Code sends to auto does not reach an account the key excludes", async () => {
  await connect("groq", "claude", "gemini");
  const key = await keyWithout("auto", "claude");

  const answer = await ask({ ...FROM_CLAUDE_CODE, key });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.providers, ["gemini"]);
  assert.equal(calls[0].seesImage, true);
});

for (const { rule, account = "openai", apply } of RULES) {
  test(`the image is described by an account the route may use: ${rule}`, async () => {
    await connect("groq", account, "gemini");
    const key = await apply(TEXT_ROUTE, account);

    const answer = await ask({ key });

    assert.equal(answer.status, 200, answer.text);
    assert.deepEqual(answer.providers, ["gemini", "groq"]);
  });

  for (const route of [TEXT_ROUTE, "auto"]) {
    test(`no other account takes the image: ${rule}, ${route}`, async () => {
      await connect("groq", account);
      const key = await apply(route, account);

      const text = await ask({ route, key, content: "hi" });
      assert.equal(text.status, 200, text.text);
      assert.deepEqual(text.providers, ["groq"]);

      // Nobody may describe it, so it goes on as it came.
      const image = await ask({ route, key });
      assert.deepEqual(image.providers, ["groq"], image.text);
    });
  }

  test(`an empty route refuses the image as it refuses the text: ${rule}`, async () => {
    await connect(account);
    const key = await apply("auto", account);

    const text = await ask({ route: "auto", key, content: "hi" });
    const image = await ask({ route: "auto", key });

    assert.equal(text.status, 503, text.text);
    assert.equal(image.status, 503, image.text);
    assert.deepEqual(image.providers, []);
  });
}

test("a free route does not describe its images with a paid model", async () => {
  await connect("groq", "openai");

  const answer = await ask({ route: "auto/coding:free" });

  assert.ok(!answer.providers.includes("openai"), answer.text);
});

test("the description comes from the account of a provider the key left in", async () => {
  await connect("groq", "gemini-1", "gemini-2");
  const key = await keyWithout(TEXT_ROUTE, "gemini-1");

  const answer = await ask({ key });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(
    calls.map(({ account }) => account),
    ["gemini-2", "groq"]
  );
});

test("another account describes the image when the first one fails", async () => {
  await connect("groq", "gemini-1", "gemini-2");
  let first = "";

  const answer = await ask({
    fails: ({ provider, account }) => {
      if (provider !== "gemini") return false;
      first ||= account;
      return account === first;
    },
  });

  assert.equal(answer.status, 200, answer.text);
  const describers = calls.filter(({ provider }) => provider === "gemini");
  assert.deepEqual(new Set(describers.map(({ account }) => account)).size, 2);
  assert.match(calls.at(-1)?.body ?? "", /a red square/);
});

for (const [limit, apply] of [
  ["the key excludes the account", () => keyWithout(TEXT_ROUTE, "nvidia")],
  ["the model is on the denylist", () => settings({ modelVisibilityDenylist: ["nvidia/*"] })],
] as const) {
  test(`a describer out of credit does not pass the image to another account: ${limit}`, async () => {
    await connect("groq", "gemini", "nvidia");
    const key = await apply();

    const answer = await ask({
      key: typeof key === "string" ? key : undefined,
      fails: ({ provider }) => provider === "gemini",
      failStatus: 402,
    });

    assert.deepEqual(new Set(answer.providers), new Set(["gemini", "groq"]), answer.text);
  });
}

test("a describer that pauses does not pass the image to an account the key excludes", async () => {
  await connect("groq", "gemini-1", "gemini-2");
  const key = await keyWithout(TEXT_ROUTE, "gemini-1");
  const rateLimitedUntil = new Date(Date.now() + 600_000).toISOString();
  const paused = { rateLimitedUntil, testStatus: "unavailable" };

  await ask({
    key,
    content: [...WITH_IMAGE, IMAGE, IMAGE],
    fails: ({ account }) => account === "gemini-2",
    onFail: () => providersDb.updateProviderConnection(accounts["gemini-2"].id, paused),
  });

  assert.deepEqual(new Set(calls.map(({ account }) => account)), new Set(["gemini-2", "groq"]));
});

test("routing by task does not choose another describer", async () => {
  await connect("groq", "openai", "gemini");
  const key = await keyWithout(TEXT_ROUTE, "openai");
  await settings({ modelVisibilityDenylist: ["groq/meta-llama/*"] });
  setTaskRoutingConfig({ enabled: true });

  const answer = await ask({ key });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.providers, ["gemini", "groq"]);
});

test("a combo mapped to the describer's model does not take the image", async () => {
  await connect("groq", "openai", "gemini");
  const key = await keyWithout(TEXT_ROUTE, "openai");
  const combo = await h.combosDb.createCombo({
    name: "mapped",
    strategy: "priority",
    models: ["openai/gpt-4o"],
  });
  await h.modelComboMappingsDb.createModelComboMapping({ pattern: "gemini/*", comboId: combo.id });

  const answer = await ask({ key });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.providers, ["gemini", "groq"]);
});

test("an account a client pins still gives way to another one when it pauses", async () => {
  await connect("gemini-1", "gemini-2");
  const rateLimitedUntil = new Date(Date.now() + 600_000).toISOString();
  const { id } = accounts["gemini-1"];
  await providersDb.updateProviderConnection(id, { rateLimitedUntil, testStatus: "unavailable" });

  const answer = await ask({
    route: "gemini/gemini-2.5-flash",
    headers: { "x-omniroute-connection": id },
  });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(
    calls.map(({ account }) => account),
    ["gemini-2"]
  );
});

test("the models a key may use bound who describes its images", async () => {
  await connect("groq", "openai", "gemini");
  const key = await h.seedApiKey({ allowedModels: ["auto/*", "groq/*", "gemini/*"] });

  const answer = await ask({ key: key.key });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.providers, ["gemini", "groq"]);
});

test("the accounts a key may use bound who describes its images", async () => {
  await connect("groq", "openai", "gemini-1", "gemini-2");
  const allowedConnections = [accounts.groq.id, accounts["gemini-2"].id];
  const key = await h.seedApiKey({ allowedConnections });

  const answer = await ask({ key: key.key });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(
    calls.map(({ account }) => account),
    ["gemini-2", "groq"]
  );
});

test("the vision model in the settings describes first, when the route may use it", async () => {
  await connect("groq", "openai", "gemini");
  const modalityBridgeVisionModel = "gemini/gemini-2.5-flash";
  await settings({ modalityBridgeVisionModel });
  assert.deepEqual((await ask()).providers, ["gemini", "groq"]);

  await settings({ modalityBridgeVisionModel, modelVisibilityDenylist: ["gemini/*"] });
  assert.ok(!(await ask()).providers.includes("gemini"));
});

test("a model of a provider the operator added describes the image", async () => {
  const id = "openai-compatible-chat-house";
  const node = { prefix: "house", apiType: "chat", baseUrl: "http://house.test/v1" };
  await providersDb.createProviderNode({ ...node, id, type: "openai-compatible", name: "House" });
  await addVisionModel(id, "house-eyes");
  await connect("groq");
  await h.seedConnection(id, { name: "house", apiKey: "sk-house", providerSpecificData: node });

  const answer = await ask();

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.providers, ["house", "groq"]);
});

test("an alias of the route follows the same rules", async () => {
  await connect("groq", "openai", "gemini");
  await settings({ modelAliases: { "my-qwen": TEXT_ROUTE } });
  const key = await keyWithout(TEXT_ROUTE, "openai");

  const answer = await ask({ route: "my-qwen", key });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.providers, ["gemini", "groq"]);
});

test("images past the limit are named in the text, not sent to a text model", async () => {
  await connect("groq", "gemini");
  await settings({ modalityBridgeVisionMaxImages: 1 });

  const answer = await ask({ content: [...WITH_IMAGE, IMAGE] });

  assert.equal(answer.status, 200, answer.text);
  assert.equal(calls.at(-1)?.seesImage, false);
  assert.match(calls.at(-1)?.body ?? "", /\[Image 2\]: \(unavailable/);
});

test("reroute mode sends the image to a vision account the route may use", async () => {
  await connect("groq", "openai", "gemini");
  await settings({
    modalityBridgeVisionMode: "reroute",
    modelVisibilityDenylist: ["openai/*"],
  });

  const answer = await ask();

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.providers, ["gemini"]);
  assert.equal(calls[0].seesImage, true);
});

const KEY_LIMITS: Array<{ limit: string; makeKey: () => Promise<string> }> = [
  { limit: "an excluded account", makeKey: () => keyWithout(TEXT_ROUTE, "openai", "gemini-1") },
  {
    limit: "its accounts",
    makeKey: async () => {
      const allowedConnections = [accounts.groq.id, accounts["gemini-2"].id];
      return (await h.seedApiKey({ allowedConnections })).key;
    },
  },
  {
    limit: "its models",
    makeKey: async () => (await h.seedApiKey({ allowedModels: ["groq/*", "gemini/*"] })).key,
  },
  {
    limit: "this route only",
    makeKey: async () => (await h.seedApiKey({ allowedCombos: [TEXT_ROUTE] })).key,
  },
];

for (const { limit, makeKey } of KEY_LIMITS) {
  test(`reroute mode sends the image within what the key may use: ${limit}`, async () => {
    await connect("groq", "openai", "gemini-1", "gemini-2");
    await settings({ modalityBridgeVisionMode: "reroute", modelVisibilityDenylist: ["openai/*"] });
    const key = await makeKey();

    const answer = await ask({ key });

    assert.equal(answer.status, 200, answer.text);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].seesImage, true);
    if (limit === "an excluded account" || limit === "its accounts") {
      assert.equal(calls[0].account, "gemini-2");
    } else {
      assert.equal(calls[0].provider, "gemini");
    }
  });
}

test("reroute mode refuses the image when the key keeps every vision account out", async () => {
  await connect("groq", "openai");
  await settings({ modalityBridgeVisionMode: "reroute" });
  const key = await keyWithout(TEXT_ROUTE, "openai");

  const answer = await ask({ key });

  assert.equal(answer.status, 400, answer.text);
  assert.deepEqual(answer.providers, []);
});

test("an image a tool returned reaches a vision account the route may use", async () => {
  await connect("groq", "openai", "gemini");
  await settings({ modelVisibilityDenylist: ["openai/*"] });
  recordCalls(() => false);
  const input = [
    { role: "user", content: [{ type: "input_text", text: "open the file" }] },
    { type: "function_call", call_id: "call_1", name: "view_image", arguments: "{}" },
    {
      type: "function_call_output",
      call_id: "call_1",
      output: [{ type: "input_image", image_url: `data:image/png;base64,${PIXEL}` }],
    },
  ];
  const response = await (responsesRoute.POST as Handler)(
    h.buildRequest({
      url: "http://localhost/api/v1/responses",
      body: { model: TEXT_ROUTE, input, stream: false },
    })
  );

  assert.equal(response.status, 200, await response.text());
  assert.deepEqual(
    calls.map(({ provider }) => provider),
    ["gemini"]
  );
});
