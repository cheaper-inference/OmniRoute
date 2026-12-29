import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import "../_helpers/offlineCatalogDiscovery.ts";

import { isDecisionsOnlyProvider } from "@omniroute/open-sse/config/decisionsProviders.ts";
import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { resolveSystemOneTarget } from "@omniroute/open-sse/config/systemOneRegistry.ts";
import { VIDEO_PROVIDERS, parseVideoModel } from "@omniroute/open-sse/config/videoRegistry.ts";
import { DefaultExecutor } from "@omniroute/open-sse/executors/default.ts";
import { getExecutor } from "@omniroute/open-sse/executors/index.ts";
import { handleVideoGeneration } from "@omniroute/open-sse/handlers/videoGeneration.ts";
import { getWizardApiKeyProviderOptions } from "@/app/(dashboard)/dashboard/providers/components/onboarding/providerOnboardingCatalog.ts";
import * as systemOne from "@/app/api/v1/systemone/route.ts";
import * as decisionCatalog from "@/app/api/v1/systemone/models/route.ts";
import { __flushCatalogBackgroundRefreshForTest } from "@/app/api/v1/models/catalog.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import {
  createProviderConnection,
  deleteProviderConnectionsByProvider,
} from "@/lib/db/providers.ts";
import { updateSettings } from "@/lib/db/settings.ts";
import { validateProviderApiKey } from "@/lib/providers/validation.ts";
import { waitForCallLogSaves } from "@/lib/usage/callLogs.ts";
import { SAFE_OUTBOUND_FETCH_PRESETS } from "@/shared/network/safeOutboundFetch.ts";
import {
  getProviderById,
  isLocalProvider,
  providerAllowsOptionalApiKey,
} from "@/shared/constants/providers.ts";

import {
  assertRegistryWave,
  assertRiskNoticeWave,
  providerContribution,
} from "./_helpers/freeProviderWave.ts";
import { assertMediaWave, type MediaWaveExpectation } from "./_helpers/mediaProviderWave.ts";
import {
  header,
  isNeverReplayed,
  scriptUpstream,
  sentBody,
  shortenTimeouts,
  recordWaits,
  unanswered,
  unfinished,
  type Reply,
} from "./_helpers/scriptedUpstream.ts";

const KEY = "unit-documented-key";
const MESSAGES = [{ role: "user", content: "Hello" }];

test.before(async () => {
  await updateSettings({ autoRoutingEnabled: false });
});

test.after(async () => {
  await __flushCatalogBackgroundRefreshForTest();
  await waitForCallLogSaves(10_000);
  resetDbInstance();
});

interface Listed {
  id: string;
  tos: "ok" | "caution" | "avoid";
  hasFree: boolean;
  freeNote?: RegExp;
  riskNotice?: "unofficial-service";
  collection?: MediaWaveExpectation["collection"];
}

const WAVE: Listed[] = [
  { id: "eu-jev", tos: "ok", hasFree: true, freeNote: /one-time €5 credit.*capacity/i },
  {
    id: "aisenseapi",
    tos: "caution",
    hasFree: true,
    freeNote: /1,000 requests a day.*60 a minute.*IP.*no service guarantee.*your own service/i,
  },
  { id: "laya", tos: "ok", hasFree: false, collection: "LOCAL_PROVIDERS" },
  {
    id: "coze-cn",
    tos: "avoid",
    hasFree: false,
    freeNote:
      /500 free calls.*once.*30 days.*personal, non-commercial use only.*prohibit automated use/i,
    riskNotice: "unofficial-service",
  },
  { id: "fastgpt-cloud", tos: "ok", hasFree: true, freeNote: /free plan.*100 AI credits/i },
  {
    id: "mojeek-search",
    tos: "caution",
    hasFree: false,
    freeNote:
      /credit.*no published amount.*card.*1 hour.*same user.*cost shows as \$0.*key runs one search/i,
    collection: "SEARCH_PROVIDERS",
  },
  { id: "iask", tos: "caution", hasFree: false, freeNote: /one person per account/i },
  {
    id: "tts-ai",
    tos: "caution",
    hasFree: true,
    freeNote: /personal, non-commercial.*Piper voices/i,
    collection: "AUDIO_ONLY_PROVIDERS",
  },
  {
    id: "akashml",
    tos: "caution",
    hasFree: false,
    freeNote: /only in the Playground.*community.*read/i,
  },
];

test("the new providers are listed with their terms, notes and provenance", () => {
  assertMediaWave(
    WAVE.map(({ id, hasFree, collection = "APIKEY_PROVIDERS" }) => ({
      id,
      alias: id,
      collection,
      endpoints: {},
      hasFree,
    }))
  );
  assertRiskNoticeWave(WAVE);
  for (const { id, freeNote } of WAVE) {
    if (freeNote) assert.match(getProviderById(id)?.freeNote ?? "", freeNote, id);
  }
});

test("the setup wizard shows the terms that limit how a service can be used", () => {
  const options = getWizardApiKeyProviderOptions();
  for (const [provider, clause] of [
    ["aisenseapi", /present it to your users as your own service/i],
    [
      "coze-cn",
      /code-lite\.trae\.cn.*30 days.*500 free calls.*non-commercial use only.*prohibit automated use/i,
    ],
    ["iask", /one person per account/i],
    ["akashml", /hosted by the community can read what you send/i],
    ["minimax-cn", /identity check.*mainland China/i],
  ] as const) {
    assert.match(options.find(({ id }) => id === provider)?.description ?? "", clause, provider);
  }
});

test("none of them adds a row to the free model catalog or changes the public free totals", () => {
  const ids = new Set([...WAVE.map(({ id }) => id), "minimax-cn"]);
  assert.deepEqual(
    FREE_MODEL_BUDGETS.filter(({ provider }) => ids.has(provider)),
    []
  );
  for (const [total, share] of Object.entries(providerContribution(ids))) {
    assert.equal(share, 0, total);
  }
});

const QUESTION = { type: "noul", instructions: "Is the order late?" };
const DECISION = {
  model: "answered-model",
  answers: { late: { type: "noul", noul: 0.9 } },
  usage: { input_tokens: 12, output_tokens: 0 },
};

async function connect(provider: string, apiKey?: string, baseUrl?: string) {
  await deleteProviderConnectionsByProvider(provider);
  await createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider} unit test`,
    apiKey,
    isActive: true,
    testStatus: "active",
    providerSpecificData: baseUrl ? { baseUrl } : undefined,
  });
}

async function decide(model: string, body: Record<string, unknown> = {}) {
  const response = await systemOne.POST(
    new Request("http://localhost/v1/systemone", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, state: "Due Monday.", questions: { late: QUESTION }, ...body }),
    })
  );
  const text = await response.text();
  return { status: response.status, text, message: JSON.parse(text).error?.message };
}

const DECISION_ROUTES = [
  {
    provider: "eu-jev",
    models: ["eu-jeff-latest", "eu-jeff-1.0.0"],
    url: "https://eu-jev.com/v1/systemone",
    keyHeader: ["Authorization", `Bearer ${KEY}`],
  },
  {
    provider: "aisenseapi",
    models: ["clef", "nimble", "tev1"],
    url: "https://aisenseapi.com/services/v1/decide",
    keyHeader: ["X-AISENSE-Key", KEY],
  },
  {
    provider: "laya",
    models: ["english", "multilingual", "typed-decisions"],
    url: "http://localhost:8000/v1/systemone",
    keyHeader: ["Authorization", `Bearer ${KEY}`],
  },
] as const;

for (const { provider, models, url, keyHeader } of DECISION_ROUTES) {
  test(`${provider} sends a decision to its own route and returns the answer untouched`, async (t) => {
    await connect(provider, KEY);
    const calls = scriptUpstream(t, DECISION);
    for (const model of models) {
      const { status, text } = await decide(`${provider}/${model}`);
      assert.equal(status, 200, text);
      assert.deepEqual(JSON.parse(text), DECISION);
      const call = calls.at(-1);
      assert.equal(call.url, url);
      assert.equal(call.init.redirect, "error");
      assert.equal(header(call, keyHeader[0]), keyHeader[1]);
      assert.equal(isNeverReplayed(call), provider === "eu-jev", "only EU-Jev bills a decision");
      assert.deepEqual(sentBody(call), {
        model,
        state: "Due Monday.",
        questions: { late: QUESTION },
      });
    }
    assert.equal(calls.length, models.length);
  });

  test(`${provider} keeps the refusal status and hides the key`, async (t) => {
    await connect(provider, KEY);
    scriptUpstream(t, Response.json({ error: `No credits for ${KEY}` }, { status: 402 }));
    const { status, message } = await decide(`${provider}/${models[0]}`);
    assert.equal(status, 402);
    assert.match(message, /^No credits for /);
    assert.doesNotMatch(message, new RegExp(KEY));
  });

  test(`${provider} gives up on a decision that never finishes`, async (t) => {
    await connect(provider, KEY);
    shortenTimeouts(t);
    scriptUpstream(t, unanswered, unfinished('{"model":'));
    for (let i = 0; i < 2; i++) {
      const { status, message } = await decide(`${provider}/${models[0]}`);
      assert.deepEqual([status, message], [504, "System One request timed out"]);
    }
  });

  test(`${provider} serves decisions only`, async () => {
    assert.ok(isDecisionsOnlyProvider(provider));
    await assert.rejects(getExecutor(provider), { status: 400, message: /\/v1\/systemone/ });
  });
}

test("the decision models are listed once their provider is connected", async () => {
  for (const { provider } of DECISION_ROUTES) await connect(provider);
  const response = await decisionCatalog.GET(new Request("http://localhost/v1/systemone/models"));
  assert.equal(response.status, 200);
  const { data } = (await response.json()) as { data: { id: string; api_format?: string }[] };
  const listed = new Map(data.map((model) => [model.id, model.api_format]));
  for (const { provider, models } of DECISION_ROUTES) {
    for (const model of models)
      assert.equal(listed.get(`${provider}/${model}`), "systemone", model);
  }
});

test("AI SENSE answers without a connection and Laya without a key", async (t) => {
  await deleteProviderConnectionsByProvider("aisenseapi");
  await connect("laya");
  const calls = scriptUpstream(t, DECISION);
  for (const model of ["aisenseapi/clef", "laya/multilingual"]) {
    assert.equal((await decide(model)).status, 200, model);
    assert.equal(header(calls.at(-1), "Authorization"), null);
    assert.equal(header(calls.at(-1), "X-AISENSE-Key"), null);
  }
  for (const id of ["aisenseapi", "laya"]) assert.ok(providerAllowsOptionalApiKey(id), id);

  for (const provider of ["eu-jev", "laya"]) {
    await deleteProviderConnectionsByProvider(provider);
    const { status, message } = await decide(
      `${provider}/${provider === "laya" ? "english" : "eu-jeff-latest"}`
    );
    assert.deepEqual([status, message], [400, `No active credentials for provider: ${provider}`]);
  }
  assert.equal(calls.length, 2);
});

test("Laya's reason for a refusal reaches the caller", async (t) => {
  await connect("laya", KEY);
  const detail = `The state is over the limit of 50000 characters (${KEY})`;
  scriptUpstream(t, Response.json({ detail }, { status: 413 }));
  const { status, message } = await decide("laya/english");
  assert.equal(status, 413);
  assert.match(message, /^The state is over the limit of 50000 characters/);
  assert.doesNotMatch(message, new RegExp(KEY));
});

test("Laya uses the server address of its connection", async (t) => {
  assert.ok(isLocalProvider("laya"));
  const calls = scriptUpstream(t, DECISION);
  await connect("laya", undefined, "http://192.168.0.20:9000/v1/");
  assert.equal((await decide("laya/convaiinnovations/laya-large")).status, 200);
  assert.equal(calls[0].url, "http://192.168.0.20:9000/v1/systemone");
  assert.equal(sentBody(calls[0]).model, "convaiinnovations/laya-large");

  await connect("laya", undefined, "http://169.254.169.254/");
  assert.equal((await decide("laya/english")).status, 400);
  assert.equal(calls.length, 1);
});

test("model ids outside a decisions provider's list are refused", async (t) => {
  const calls = scriptUpstream(t, DECISION);
  for (const model of ["eu-jev/jev-latest", "aisenseapi/rules", "laya/../models", "laya/"]) {
    assert.equal(resolveSystemOneTarget(model), null, model);
    assert.equal((await decide(model)).status, 400, model);
  }
  assert.equal(calls.length, 0);
});

const repeated = <T>(count: number, value: T) =>
  Object.fromEntries(Array.from({ length: count }, (_, index) => [`item${index}`, value]));
const choice = (criteria: Record<string, string>) => ({
  pick: { type: "choice", instructions: "Pick one", criteria },
});

test("AI SENSE requests over its limits are refused before any call", async (t) => {
  const calls = scriptUpstream(t, DECISION);
  for (const [limit, model, body] of [
    ["8,192 bytes", "clef", { state: "s".repeat(8_192) }],
    ["3,072 bytes", "tev1", { state: "s".repeat(3_072) }],
    ["4 questions", "clef", { questions: repeated(5, QUESTION) }],
    ["8 options", "nimble", { questions: choice(repeated(9, "x")) }],
    [
      "1,024 bytes",
      "clef",
      { questions: { late: { ...QUESTION, instructions: "é".repeat(513) } } },
    ],
    ["512 bytes", "clef", { questions: choice({ yes: "é".repeat(257), no: "x" }) }],
  ] as const) {
    const { status, message } = await decide(`aisenseapi/${model}`, body);
    assert.equal(status, 400, limit);
    assert.match(message, new RegExp(`AI SENSE.*${limit}`));
  }
  assert.equal(calls.length, 0);

  const largest = {
    state: "s".repeat(3_072),
    questions: {
      ...repeated(3, { ...QUESTION, instructions: "i".repeat(1_024) }),
      ...choice({ ...repeated(7, "x"), last: "c".repeat(512) }),
    },
  };
  assert.equal((await decide("aisenseapi/clef", largest)).status, 200);
});

test("a decisions key check never sends a decision", async (t) => {
  // Laya's /health answers 200 to anyone and adds the details only for the right key.
  const calls = scriptUpstream(
    t,
    { status: "ok", loaded: ["english"], device: "cpu" },
    { status: "ok" },
    new Response(null, { status: 503 })
  );
  for (const provider of ["eu-jev", "aisenseapi"]) {
    const result = await validateProviderApiKey({ provider, apiKey: KEY });
    assert.deepEqual([result.valid, result.unsupported], [false, true], provider);
  }
  assert.equal(calls.length, 0);

  const providerSpecificData = { baseUrl: "http://192.168.0.20:9000/v1" };
  assert.equal((await validateProviderApiKey({ provider: "laya" })).valid, true);
  const refused = await validateProviderApiKey({
    provider: "laya",
    apiKey: KEY,
    providerSpecificData,
  });
  assert.equal(refused.error, "Invalid API key");
  const busy = await validateProviderApiKey({ provider: "laya" });
  assert.equal(busy.error, "Validation failed: 503");
  assert.deepEqual(
    calls.map((call) => [call.init.method, call.url, header(call, "Authorization")]),
    [
      ["GET", "http://localhost:8000/health", null],
      ["GET", "http://192.168.0.20:9000/health", `Bearer ${KEY}`],
      ["GET", "http://localhost:8000/health", null],
    ]
  );
});

test("a Laya key check whose answer never ends stops at the time limit", async (t) => {
  const preset = SAFE_OUTBOUND_FETCH_PRESETS.validationRead;
  const { timeoutMs } = preset;
  t.after(() => void (preset.timeoutMs = timeoutMs));
  preset.timeoutMs = 50;
  scriptUpstream(t, unfinished('{"status":'));
  const { valid, error } = await validateProviderApiKey({ provider: "laya" });
  assert.equal(valid, false);
  assert.match(error, /timed out/);
});

async function chat(provider: string, model: string) {
  const { response } = await new DefaultExecutor(provider).execute({
    model,
    body: { model, messages: MESSAGES, stream: false },
    stream: false,
    credentials: { apiKey: KEY },
  });
  return response;
}

test("FastGPT has one model id, because the app picks the model", async (t) => {
  const url = "https://cloud.fastgpt.io/api/v2/chat/completions";
  const { baseUrl, modelsUrl, models, passthroughModels } = REGISTRY["fastgpt-cloud"];
  assert.deepEqual([baseUrl, modelsUrl, passthroughModels], [url, undefined, undefined]);
  assert.deepEqual(
    models.map(({ id }) => id),
    ["fastgpt-app"]
  );

  const calls = scriptUpstream(t, { choices: [] });
  assert.equal((await chat("fastgpt-cloud", "fastgpt-app")).status, 200);
  assert.equal(calls[0].url, url);
  assert.equal(header(calls[0], "Authorization"), `Bearer ${KEY}`);
  assert.deepEqual(sentBody(calls[0]).messages, MESSAGES);

  const check = await validateProviderApiKey({ provider: "fastgpt-cloud", apiKey: KEY });
  assert.deepEqual([check.valid, check.unsupported], [false, true]);
  assert.equal(calls.length, 1);
});

test("AkashML is a chat provider whose models need its prefix", async (t) => {
  const chatUrl = "https://api.akashml.com/v1/chat/completions";
  const modelsUrl = "https://api.akashml.com/v1/models";
  assertRegistryWave([
    {
      id: "akashml",
      alias: "akashml",
      chatUrl,
      modelsUrl,
      executor: "default",
      aggregator: false,
      endpoint: chatUrl,
    },
  ]);
  const { models, passthroughModels } = REGISTRY.akashml;
  assert.equal(passthroughModels, true);
  assert.deepEqual(
    models.map(({ id }) => id),
    [
      "zai-org/GLM-5.3",
      "moonshotai/Kimi-K3.1-Pro",
      "openai/gpt-oss-120b",
      "openai/gpt-oss-20b",
      "meta-llama/Llama-3.3-70B-Instruct",
      "Qwen/Qwen3.6-35B-A3B",
      "Qwen/Qwen3.8-27B",
      "Qwen/Qwen4-35B-A3B",
      "Amazon-FMR/Ergo",
    ]
  );
  assert.ok(models.every(({ requiresProviderPrefix }) => requiresProviderPrefix));

  const calls = scriptUpstream(t, { data: [] }, new Response(null, { status: 401 }), {
    choices: [],
  });
  assert.equal((await validateProviderApiKey({ provider: "akashml", apiKey: KEY })).valid, true);
  const refused = await validateProviderApiKey({ provider: "akashml", apiKey: KEY });
  assert.equal(refused.error, "Invalid API key");
  assert.equal((await chat("akashml", "zai-org/GLM-5.3")).status, 200);
  assert.deepEqual(
    calls.map((call) => [call.init.method, call.url, header(call, "Authorization")]),
    [
      ["GET", modelsUrl, `Bearer ${KEY}`],
      ["GET", modelsUrl, `Bearer ${KEY}`],
      ["POST", chatUrl, `Bearer ${KEY}`],
    ]
  );
  assert.equal(sentBody(calls[2]).model, "zai-org/GLM-5.3");
});

const MINIMAX_CN = "https://api.minimax.cn/v1";
const CREATED = { task_id: "task-1", base_resp: { status_code: 0, status_msg: "success" } };
const DONE = { task_id: "task-1", status: "Success", file_id: "9", base_resp: { status_code: 0 } };

interface VideoResult {
  success: boolean;
  status?: number;
  error?: string;
  data?: { data: unknown };
}

async function makeVideo(t: TestContext, body: Record<string, unknown>, ...replies: Reply[]) {
  const waits = recordWaits(t);
  const calls = scriptUpstream(t, ...replies);
  const logged: string[] = [];
  const log = (_scope: string, message: string) => logged.push(message);
  const result = (await handleVideoGeneration({
    body: { model: "minimax-cn/T2V-01", prompt: "a boat", ...body },
    credentials: { apiKey: KEY },
    log: { info: log, error: log },
  })) as VideoResult;
  t.mock.restoreAll();
  return { result, calls, logged, waits };
}

test("MiniMax China makes videos on its own host", async (t) => {
  const entry = VIDEO_PROVIDERS["minimax-cn"];
  assert.deepEqual(
    entry.models.map(({ id }) => id),
    ["MiniMax-Hailuo-2.3", "MiniMax-Hailuo-02", "T2V-01-Director", "T2V-01"]
  );
  const card = getProviderById("minimax-cn");
  assert.deepEqual(card?.serviceKinds, ["llm", "video"]);
  assert.match(card?.freeNote ?? "", /identity check.*mainland China/i);
  assert.equal(parseVideoModel("MiniMax-Hailuo-02").provider, "minimax");

  const { result, calls } = await makeVideo(
    t,
    { duration: 6, resolution: "1080P" },
    CREATED,
    { ...DONE, status: "Queueing" },
    DONE,
    { file: { download_url: "https://cdn.example.com/a.mp4" }, base_resp: { status_code: 0 } }
  );
  assert.equal(result.success, true, JSON.stringify(result));
  assert.deepEqual(result.data.data, [{ url: "https://cdn.example.com/a.mp4", format: "mp4" }]);
  const poll = ["GET", `${MINIMAX_CN}/query/video_generation?task_id=task-1`];
  assert.deepEqual(
    calls.map(({ url, init }) => [init.method, url]),
    [
      ["POST", `${MINIMAX_CN}/video_generation`],
      poll,
      poll,
      ["GET", `${MINIMAX_CN}/files/retrieve?file_id=9`],
    ]
  );
  for (const call of calls) {
    assert.equal(header(call, "Authorization"), `Bearer ${KEY}`);
    assert.equal(call.init.redirect, "error");
  }
  assert.deepEqual(calls.map(isNeverReplayed), [true, false, false, false]);
  assert.deepEqual(sentBody(calls[0]), {
    model: "T2V-01",
    prompt: "a boat",
    duration: 6,
    resolution: "1080P",
  });
});

test("MiniMax China error codes become the matching HTTP status", async (t) => {
  for (const [code, status] of [
    [1002, 429],
    [1004, 401],
    [1008, 402],
    [1026, 400],
    [1027, 400],
    [2013, 400],
    [2049, 401],
  ]) {
    const refusal = { base_resp: { status_code: code, status_msg: "refused" } };
    const { result, calls } = await makeVideo(t, {}, refusal);
    assert.equal(result.status, status, String(code));
    assert.equal(calls.length, 1);
  }
});

test("MiniMax China names the task in the log and in every later failure", async (t) => {
  const failed = await makeVideo(t, {}, CREATED, { ...DONE, status: "Fail" });
  assert.deepEqual(
    [failed.result.status, failed.result.error],
    [502, "MiniMax video failed [task task-1]"]
  );
  assert.ok(failed.logged.includes("minimax-cn/T2V-01 | created task task-1"));

  const refused = await makeVideo(t, {}, CREATED, {
    ...DONE,
    status: "Fail",
    base_resp: { status_code: 1027, status_msg: "sensitive content" },
  });
  assert.deepEqual(
    [refused.result.status, refused.result.error],
    [400, "MiniMax video failed (code 1027): sensitive content [task task-1]"]
  );
});

const PROCESSING = { ...DONE, status: "Processing" };

test("MiniMax China: only a wait that ends at the time limit is followed by one more check", async (t) => {
  /** An answer that arrives after the time limit. */
  const late = async () => {
    const afterLimit = Date.now() + 60_000;
    t.mock.method(Date, "now", () => afterLimit);
    return Response.json(PROCESSING);
  };
  for (const [body, expectedWaits, check] of [
    [{ timeout_ms: 300 }, [300], PROCESSING],
    [{ timeout_ms: 1_100, poll_interval_ms: 1_000 }, [1_000, 101], PROCESSING],
    [{ timeout_ms: 60_000 }, [5_000], late],
  ] as [Record<string, number>, number[], Reply][]) {
    const { result, calls, waits } = await makeVideo(t, body, CREATED, check);
    assert.deepEqual(waits, expectedWaits);
    assert.equal(calls.length, 1 + waits.length, "one check after each wait");
    assert.deepEqual(
      [result.status, result.error],
      [504, "MiniMax video timed out (status: processing) [task task-1]"]
    );
  }
});

for (const [when, body, ...checks] of [
  ["before the first check", { timeout_ms: 300 }, DONE],
  ["between two checks", { timeout_ms: 1_100, poll_interval_ms: 1_000 }, PROCESSING, DONE],
] as [string, Record<string, number>, ...Reply[]][]) {
  test(`MiniMax China: a video is still delivered if its time runs out ${when}`, async (t) => {
    const limits: number[] = [];
    t.mock.method(AbortSignal, "timeout", (ms: number) => {
      limits.push(ms);
      return new AbortController().signal;
    });
    const file = { download_url: "https://cdn.example.com/a.mp4" };
    const found = { file, base_resp: { status_code: 0 } };
    const { result, calls } = await makeVideo(t, body, CREATED, ...checks, found);
    assert.equal(result.success, true, JSON.stringify(result));
    assert.equal(calls.length, checks.length + 2);
    assert.deepEqual(limits, [body.timeout_ms, ...checks.map(() => 10_000), 30_000]);
  });
}

for (const [step, ...replies] of [
  ["a create request that is never answered", unanswered],
  ["a create answer that never ends", unfinished('{"task_id":')],
  ["a status check that is never answered", CREATED, unanswered],
  ["a status answer that never ends", CREATED, unfinished("{")],
  ["a file lookup that never ends", CREATED, DONE, unfinished("{")],
] as [string, ...Reply[]][]) {
  test(`MiniMax China: ${step} ends at the time limit`, async (t) => {
    shortenTimeouts(t);
    const { result, calls } = await makeVideo(t, {}, ...replies);
    const task = replies.length > 1 ? " [task task-1]" : "";
    assert.deepEqual(
      [result.status, result.error],
      [504, `MiniMax video request timed out${task}`]
    );
    assert.equal(calls.length, replies.length);
  });
}
