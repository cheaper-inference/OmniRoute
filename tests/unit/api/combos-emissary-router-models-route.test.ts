/**
 * POST /api/combos/emissary/router-models: management auth, strict validation, and Emissary's
 * router models with a suggested mapping. `globalThis.fetch` is replaced before the first call.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, before, beforeEach, test } from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-emissary-models-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "emissary-router-models-secret";

// An IP address, so that no host name is looked up.
const EMISSARY = "http://127.0.0.1:45679";
const KEY = "em-secret-key";
const OPENAI_KEY = "sk-other-provider";
const UPSTREAM_TEXT = `upstream text for ${KEY} at ${EMISSARY}/v1`;

const core = await import("../../../src/lib/db/core.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../../src/lib/db/settings.ts");
const { POST } = await import("../../../src/app/api/combos/emissary/router-models/route.ts");
const { comboModelStepInputSchema, emissaryRouterModelsSchema } =
  await import("../../../src/shared/validation/schemas/combo.ts");
const { suggestMapping } = await import("../../../src/lib/emissary/suggestMapping.ts");
// Importing this replaces `globalThis.fetch`, so it has to come before the stub.
await import("../../../open-sse/utils/proxyFetch.ts");

const originalFetch = globalThis.fetch;
const calls: { url: string; authorization: string | null }[] = [];
let respond: () => Response | Promise<Response>;
globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  calls.push({
    url: input instanceof Request ? input.url : String(input),
    authorization: new Headers(init?.headers).get("authorization"),
  });
  return respond();
}) as typeof fetch;

const ENV_KEYS = [
  "INITIAL_PASSWORD",
  "OMNIROUTE_EMISSARY_API_KEY",
  "OMNIROUTE_EMISSARY_BASE_URL",
] as const;
const savedEnv = new Map(ENV_KEYS.map((name) => [name, process.env[name]]));

const ids: Record<string, string> = {};

async function connect(name: string, provider: string, apiKey: string, off = false) {
  const row = await createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey,
    providerSpecificData: off ? { disableStreamOptions: true } : {},
  });
  ids[name] = String(row.id);
}

before(async () => {
  await connect("emissary", "emissary", KEY);
  await connect("openai", "openai", OPENAI_KEY, true);
  await connect("mistral-off", "mistral", "mistral-key-1", true);
  await connect("mistral-on", "mistral", "mistral-key-2");
  await updateSettings({ requireLogin: false });
});

beforeEach(() => {
  calls.length = 0;
  respond = () => Response.json(PAYLOAD);
  for (const name of ENV_KEYS) delete process.env[name];
  process.env.OMNIROUTE_EMISSARY_BASE_URL = EMISSARY;
});

after(() => {
  globalThis.fetch = originalFetch;
  for (const [name, value] of savedEnv) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const HAIKU = "anthropic/claude-haiku-5-5";
const HAIKU_OPENROUTER = "openrouter/anthropic/claude-haiku-5.5";
const KIRO = "kiro/claude-opus-5.5";
const GPT = "openai/gpt-5.2";

const PAYLOAD = {
  default: "router-1",
  echoed: KEY,
  router_models: [
    {
      id: "router-1",
      display_name: "Router One",
      status: "active",
      stage: "beta",
      echoed: KEY,
      recommended: { confidence: 0.7, presets: [] },
      models: [
        {
          name: "claude-haiku-5.5",
          providers: { anthropic: "claude-haiku-5-5", openrouter: "anthropic/claude-haiku-5.5" },
          efforts: ["low", "high"],
          input_per_mtok: 1,
        },
        { name: "claude-opus-5.5", providers: {}, efforts: [], input_per_mtok: 5 },
        { name: "gpt-5.2", providers: { openai: "gpt-5.2" }, efforts: [], input_per_mtok: null },
      ],
    },
    {
      id: "router-2",
      models: [{ name: "claude-haiku-5.5", providers: {}, input_per_mtok: 1 }],
    },
  ],
};

function post(body: unknown, rawBody?: string): Promise<Response> {
  return POST(
    new Request("http://localhost/api/combos/emissary/router-models", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: rawBody ?? JSON.stringify(body),
    })
  );
}

const steps = (...models: string[]) => models.map((model) => ({ model }));

test("401 without credentials, before anything is read or sent", async () => {
  process.env.INITIAL_PASSWORD = "emissary-router-models-password";
  await updateSettings({ requireLogin: true });
  try {
    const response = await post({ connectionId: ids.emissary, steps: [] });
    assert.equal(response.status, 401);
    assert.equal(calls.length, 0);
  } finally {
    await updateSettings({ requireLogin: false });
  }
});

test("400 for bad JSON, unknown fields and out-of-range steps", async () => {
  assert.equal((await post(null, "{not json")).status, 400);
  const valid = { connectionId: ids.emissary, steps: steps(HAIKU) };
  for (const body of [
    { ...valid, apiKey: "typed-in-key" },
    { ...valid, baseUrl: "https://elsewhere.example.test" },
    { ...valid, steps: [{ model: HAIKU, weight: 1 }] },
    { ...valid, steps: [{ model: "" }] },
    { ...valid, steps: [{ model: HAIKU, allowedConnectionIds: [""] }] },
    { ...valid, steps: [{ model: HAIKU, allowedConnectionIds: Array(251).fill("c1") }] },
    { ...valid, steps: steps(...Array(501).fill(HAIKU)) },
    { connectionId: ids.emissary },
  ]) {
    const response = await post(body);
    assert.equal(response.status, 400);
    assert.doesNotMatch(await response.text(), /typed-in-key|elsewhere/);
  }
  assert.equal(calls.length, 0);
});

test("400 without a key, and no other provider's key is used", async () => {
  for (const connectionId of [undefined, "no-such-connection", ids.openai]) {
    // A named connection never falls back to the environment.
    if (connectionId) process.env.OMNIROUTE_EMISSARY_API_KEY = "env-key";
    const response = await post({ connectionId, steps: [] });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error.message, "Add an Emissary key first");
  }
  assert.equal(calls.length, 0);
});

test("400 for an Emissary connection that can't be used right now", async () => {
  const lastError = `stored error text for ${KEY}`;
  const states = {
    inactive: { isActive: false },
    "cooling down": { rateLimitedUntil: new Date(Date.now() + 3_600_000).toISOString() },
    expired: { testStatus: "expired" },
  };
  process.env.OMNIROUTE_EMISSARY_API_KEY = "env-key";
  for (const [name, state] of Object.entries(states)) {
    await connect(name, "emissary", `${KEY}-${name}`); // a saved key again would reuse its row
    await updateProviderConnection(ids[name], { ...state, lastError });
    const response = await post({ connectionId: ids[name], steps: [] });
    const text = await response.text();
    assert.equal(response.status, 400, name);
    assert.equal(
      JSON.parse(text).error.message,
      "This Emissary connection can't be used right now. Check it under Providers."
    );
    assert.doesNotMatch(text, /em-secret-key|stored error/, name);
  }
  assert.equal(calls.length, 0);
});

test("a step takes the same fields and values as a combo's own step", () => {
  const values = {
    providerId: ["openai", null, ""],
    connectionId: ["c1", null, ""],
    allowedConnectionIds: [Array(250).fill("c1"), Array(251).fill("c1"), [], null],
  };
  for (const [field, candidates] of Object.entries(values)) {
    for (const value of candidates) {
      const step = { model: HAIKU, [field]: value };
      assert.equal(
        emissaryRouterModelsSchema.safeParse({ steps: [step] }).success,
        comboModelStepInputSchema.safeParse(step).success,
        `${field}: ${JSON.stringify(value)?.slice(0, 20)}`
      );
    }
  }
});

test("a step stored without a pin can be sent as it is", async () => {
  const response = await post({
    connectionId: ids.emissary,
    steps: [{ model: GPT, providerId: "openai", connectionId: null }],
  });
  assert.equal(response.status, 200);
  assert.deepEqual(Object.keys((await response.json()).usageProblems), [GPT]);
});

test("200: the router models, the mapping, unpriced labels and usage problems", async () => {
  const response = await post({
    connectionId: ids.emissary,
    steps: [
      ...steps(HAIKU, HAIKU_OPENROUTER, KIRO, "mistral/unrelated"),
      { model: GPT, connectionId: ids.openai },
      { model: "claude-sonnet-5-5", providerId: "anthropic" },
    ],
  });
  const text = await response.text();
  assert.equal(response.status, 200, text);
  assert.doesNotMatch(text, new RegExp(`${KEY}|${OPENAI_KEY}`));
  assert.deepEqual(calls, [
    { url: `${EMISSARY}/v1/router-models`, authorization: `Bearer ${KEY}` },
  ]);

  const { default: defaultModel, routerModels, ...rest } = JSON.parse(text);
  assert.equal(defaultModel, "router-1");
  assert.deepEqual(
    routerModels.map((model: { id: string; displayName: string; stage: string }) => [
      model.id,
      model.displayName,
      model.stage,
    ]),
    [
      ["router-1", "Router One", "beta"],
      ["router-2", "router-2", ""],
    ]
  );
  assert.deepEqual(rest, {
    // Models that can't report usage aren't suggested: the save would refuse them.
    suggestedMapping: {
      "router-1": { "claude-haiku-5.5": [HAIKU, HAIKU_OPENROUTER] },
      "router-2": { "claude-haiku-5.5": [HAIKU, HAIKU_OPENROUTER] },
    },
    unpricedLabels: { "router-1": ["gpt-5.2"], "router-2": [] },
    usageProblems: {
      [KIRO]: "this provider doesn't reliably return token counts; map a different model.",
      [GPT]: "usage is turned off on this connection; set disableStreamOptions to false.",
    },
  });
});

test("usage problems are listed under every spelling of a model", async () => {
  const response = await post({
    connectionId: ids.emissary,
    steps: steps("kr/claude-opus-5.5", KIRO),
  });
  const { usageProblems } = await response.json();
  assert.deepEqual(Object.keys(usageProblems), ["kr/claude-opus-5.5", KIRO]);
});

test("a step limited to some accounts is judged by those, as the save does", async () => {
  const model = "mistral/mistral-large-latest";
  const problems = async (allowedConnectionIds?: string[]) => {
    const response = await post({
      connectionId: ids.emissary,
      steps: [{ model, allowedConnectionIds }],
    });
    return (await response.json()).usageProblems;
  };
  assert.deepEqual(await problems([ids["mistral-off"]]), {
    [model]: "usage is turned off on this connection; set disableStreamOptions to false.",
  });
  assert.deepEqual(await problems([ids["mistral-off"], ids["mistral-on"]]), {});
  assert.deepEqual(await problems(), {});
});

test("the key comes from the environment when no connection is named", async () => {
  process.env.OMNIROUTE_EMISSARY_API_KEY = "env-key";
  assert.equal((await post({ steps: [] })).status, 200);
  assert.deepEqual(calls, [
    { url: `${EMISSARY}/v1/router-models`, authorization: "Bearer env-key" },
  ]);
});

/** Runs `action` and returns everything it wrote to the console and stdout. */
async function captureOutput(action: () => Promise<void>): Promise<string> {
  const output: string[] = [];
  const targets = [
    [process.stdout, "write"],
    [process.stderr, "write"],
    [console, "log"],
    [console, "warn"],
    [console, "error"],
  ] as unknown as [Record<string, unknown>, string][];
  const originals = targets.map(([owner, name]) => owner[name]);
  for (const [owner, name] of targets) {
    owner[name] = (...args: unknown[]) => {
      output.push(args.map(String).join(" "));
      return true;
    };
  }
  try {
    await action();
  } finally {
    targets.forEach(([owner, name], i) => (owner[name] = originals[i]));
  }
  return output.join("\n");
}

test("502 with a fixed message when Emissary refuses the key or can't be reached", async () => {
  const fail = (error: unknown) => () => Promise.reject(error);
  const cases: [string, () => Response | Promise<Response>][] = [
    ["Emissary refused this key", () => new Response(UPSTREAM_TEXT, { status: 401 })],
    ["Emissary refused this key", () => new Response(UPSTREAM_TEXT, { status: 403 })],
    ["Emissary is unreachable", () => new Response(UPSTREAM_TEXT, { status: 503 })],
    ["Emissary is unreachable", () => new Response(UPSTREAM_TEXT, { status: 200 })],
    ["Emissary is unreachable", fail(new Error(UPSTREAM_TEXT))],
    ["Emissary is unreachable", fail(new DOMException(UPSTREAM_TEXT, "AbortError"))],
  ];
  for (const [message, reply] of cases) {
    respond = reply;
    let text = "";
    const output = await captureOutput(async () => {
      const response = await post({ connectionId: ids.emissary, steps: steps(HAIKU) });
      assert.equal(response.status, 502);
      text = await response.text();
    });
    assert.equal(JSON.parse(text).error.message, message);
    assert.doesNotMatch(text + output, /em-secret-key|127\.0\.0\.1|upstream text/);
  }
});

test("502 when Emissary hasn't answered after 10 seconds", async (t) => {
  let called = () => {};
  const reached = new Promise<void>((resolve) => (called = resolve));
  respond = () => {
    called();
    return new Promise<Response>(() => {});
  };
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let settled = false;
  const pending = post({ connectionId: ids.emissary, steps: [] }).finally(() => (settled = true));
  await reached;
  t.mock.timers.tick(9_999);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(settled, false);
  t.mock.timers.tick(1);
  const response = await pending;
  assert.equal(response.status, 502);
  assert.equal((await response.json()).error.message, "Emissary is unreachable");
});

test("502, not a missing key, when the configured base URL can't be used", async () => {
  process.env.OMNIROUTE_EMISSARY_BASE_URL = "not a url";
  const response = await post({ connectionId: ids.emissary, steps: [] });
  assert.equal(response.status, 502);
  assert.equal((await response.json()).error.message, "Emissary is unreachable");
  assert.equal(calls.length, 0);
});

const label = (name: string, providers: Record<string, string> = {}) => ({
  label: name,
  providers,
  efforts: [],
  inputPerMtok: 1,
});

test("suggestMapping: a model goes to the first label it matches, once", () => {
  const models = [
    label("fast", { a: "vendor/Model.One", b: "model-two" }),
    label("model-one"),
    label("model-three"),
  ];
  assert.deepEqual(
    suggestMapping(models, ["openai/model-one", "x/y/MODEL.TWO", "openai/model.three", "openai/z"]),
    { fast: ["openai/model-one", "x/y/MODEL.TWO"], "model-three": ["openai/model.three"] }
  );
  assert.deepEqual(suggestMapping(models, []), {});
});

test("suggestMapping: two steps of one model are suggested once", () => {
  assert.deepEqual(
    suggestMapping([label("gpt-5.5")], ["cx/gpt-5.5", "codex/gpt-5.5", "cx/gpt-5.5"]),
    { "gpt-5.5": ["cx/gpt-5.5"] }
  );
});
