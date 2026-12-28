/**
 * The audio and the video of a request to an `auto` route follow the account and cost settings its
 * text requests follow. The call that describes a frame goes through this server's own listener, so
 * the tests run one.
 */
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { createComboRoutingHarness, providerFromUrl } from "../integration/_comboRoutingHarness.ts";

const h = await createComboRoutingHarness("auto-route-audio-video");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getApiKeyMetadata } = await import("../../src/lib/db/apiKeys.ts");
const { setExcluded } = await import("../../src/lib/db/autoCandidateOverrides.ts");
const { clearSelectionCache } = await import("../../src/lib/guardrails/visionBridgeRouter.ts");
const { VideoBridgeGuardrail } = await import("../../src/lib/guardrails/videoBridge.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const transcriptionRoute = await import("../../src/app/api/v1/audio/transcriptions/route.ts");

/** A family route: with a Groq account, its only Qwen model reads text only. */
const ROUTE = "auto/qwen";
const WAV = Buffer.from("RIFF0000WAVEfmt ").toString("base64");
const FRAME = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2Q==";
const HOSTS: Record<string, string> = {
  "host:api.groq.com": "groq",
  "host:api.blackbox.ai": "blackbox",
  "host:127.0.0.1": "house",
};
const PORT_BEFORE = process.env.OMNIROUTE_PORT;

type Handler = (request: Request, context?: unknown) => Promise<Response>;
type Call = { kind: "transcription" | "chat"; provider: string; account: string; body: string };
type Fails = (call: Call) => boolean;

let calls: Call[] = [];
/** The requests the bridge sent to this server's transcription endpoint. */
let transcriptionRequests = 0;
let accounts: Record<string, { id: string; name: string }> = {};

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
function recordCalls(fails: Fails) {
  calls = [];
  transcriptionRequests = 0;
  globalThis.fetch = async (url: unknown, init: RequestInit = {}) => {
    const target = String(url);
    if (!init.body) return h.failure(404);
    const headers = h.toPlainHeaders(init.headers) as Record<string, string>;
    if (target.startsWith("http://localhost") && target.endsWith("/v1/audio/transcriptions")) {
      transcriptionRequests++;
      const request = new Request(target, { method: "POST", headers, body: init.body });
      return (transcriptionRoute.POST as Handler)(request);
    }
    const host = providerFromUrl(target);
    const sent = `${target} ${JSON.stringify(headers)}`;
    const call: Call = {
      kind: target.includes("transcription") ? "transcription" : "chat",
      provider: HOSTS[host] ?? host,
      account:
        Object.values(accounts).find(({ name }) => sent.includes(`sk-${name}-`))?.name ??
        (HOSTS[host] === "house" ? "house" : ""), // a server of the operator gets no key
      body: typeof init.body === "string" ? init.body : "",
    };
    calls.push(call);
    if (fails(call)) return h.failure(500);
    if (call.kind === "transcription") return Response.json({ text: "good morning" });
    if (call.provider === "gemini") return h.buildGeminiResponse("a blue screen");
    return h.buildOpenAIResponse("a blue screen");
  };
}

/** Connects one account per name; `groq-2` is a second account of Groq. */
async function connect(...names: string[]) {
  accounts = {};
  for (const name of names) {
    const provider = name.replace(/-\d$/, "");
    const { id } = await h.seedConnection(provider, { name, apiKey: `sk-${name}-` });
    accounts[name] = { id: String(id), name };
  }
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
    modalityBridgeAudioEnabled: true,
    modalityBridgeCacheEnabled: false,
    modalityBridgeVideoAudioTranscriptionEnabled: true,
    modalityBridgeVideoEnabled: true,
    excludeTosAvoid: false,
    ...extra,
  });

type Ask = { route?: string; key?: string; fails?: Fails };

/** Sends an audio clip through the chat endpoint. `bridge` is what the answer says of the bridges. */
async function sendAudio({ route = ROUTE, key, fails = () => false }: Ask = {}) {
  recordCalls(fails);
  const content = [
    { type: "text", text: "what do they say?" },
    { type: "input_audio", input_audio: { data: WAV, format: "wav" } },
  ];
  const body = { model: route, messages: [{ role: "user", content }] };
  const url = "http://localhost/api/v1/chat/completions";
  const response = await (chatRoute.POST as Handler)(h.buildRequest({ url, body, authKey: key }));
  const bridge = response.headers.get("x-omniroute-modality-bridge");
  return { status: response.status, text: await response.text(), bridge };
}

/** Sends a video to the bridge. FFmpeg is not here: its two outputs are given. */
async function sendVideo({ route = ROUTE, key, fails = () => false }: Ask = {}) {
  recordCalls(fails);
  const guardrail = new VideoBridgeGuardrail({
    deps: {
      extractAudio: async () => ({
        audio: { channels: 1, dataUri: `data:audio/wav;base64,${WAV}`, sampleRateHz: 16_000 },
        durationSeconds: 2,
      }),
      extractFrames: async () => ({
        durationSeconds: 2,
        frames: [{ dataUri: FRAME, timestampSeconds: 1 }],
      }),
    },
  });
  const video = {
    type: "input_video",
    video_url: `data:video/mp4;base64,${Buffer.from("a video").toString("base64")}`,
    audioTranscription: true,
  };
  const payload = { model: route, messages: [{ role: "user", content: [video] }] };
  const apiKeyInfo = key ? await getApiKeyMetadata(key) : null;
  return guardrail.preCall(payload, { model: route, apiKeyInfo });
}

/** The accounts that took the calls of a kind, without repetition. */
const accountsOf = (kind: Call["kind"]) => [
  ...new Set(calls.filter((call) => call.kind === kind).map(({ account }) => account)),
];

/** The media, each with the call that reads it, and who does and its model once OpenAI is out. */
const MEDIA = [
  {
    medium: "audio",
    kind: "transcription",
    send: sendAudio,
    next: "groq",
    model: "groq/whisper-large-v3",
  },
  {
    medium: "soundtrack",
    kind: "transcription",
    send: sendVideo,
    next: "groq",
    model: "groq/whisper-large-v3",
  },
  {
    medium: "frames",
    kind: "chat",
    send: sendVideo,
    next: "gemini",
    model: "gemini/gemini-4-argon",
  },
] as const;

/** The settings and exclusions that keep one account out of a route. */
const RULES: Array<{ rule: string; apply: (account: string) => Promise<string | undefined> }> = [
  { rule: "the key excludes the account", apply: (account) => keyWithout(ROUTE, account) },
  {
    rule: "the model is on the denylist",
    apply: async (account) => void (await settings({ modelVisibilityDenylist: [`${account}/*`] })),
  },
  {
    rule: "the model is not on the allowlist",
    apply: async () => void (await settings({ modelVisibilityAllowlist: ["groq/*", "gemini/*"] })),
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
  await settings({});
});

test.after(async () => {
  await new Promise((resolve) => listener.close(resolve));
  if (PORT_BEFORE === undefined) delete process.env.OMNIROUTE_PORT;
  else process.env.OMNIROUTE_PORT = PORT_BEFORE;
  await h.cleanup();
});

test("a route that reads only text answers with the audio transcribed", async () => {
  await connect("groq", "openai");

  const answer = await sendAudio();

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(accountsOf("transcription"), ["openai"]);
  assert.match(calls.at(-1)?.body ?? "", /\[Audio 1\]: good morning/);
});

for (const { medium, kind, send, next, model } of MEDIA) {
  for (const { rule, apply } of RULES) {
    test(`${medium}: an account the route may use reads it: ${rule}`, async () => {
      await connect("groq", "openai", "gemini");
      const key = await apply("openai");

      await send({ key });

      const readers = accountsOf(kind).filter((account) => kind !== "chat" || account !== "groq");
      assert.deepEqual(readers, [next]);
    });
  }

  test(`${medium}: nobody reads it when the settings leave only paid models`, async () => {
    await connect("groq", "openai");
    await settings({ hidePaidModels: true });

    await send();

    assert.ok(!calls.some(({ account }) => account === "openai"));
    assert.deepEqual(accountsOf("transcription"), []);
  });

  test(`${medium}: a free route does not pay for it, even when the free model fails`, async () => {
    await connect("groq", "openai");

    const fails: Fails = (call) => call.kind === kind && call.account === "groq";
    await send({ route: "auto/coding:free", fails });

    assert.ok(!calls.some(({ account }) => account === "openai"));
  });

  test(`${medium}: an alias of the route follows the same rules`, async () => {
    await connect("groq", "openai", "gemini");
    await settings({ modelAliases: { "my-qwen": ROUTE } });
    const key = await keyWithout(ROUTE, "openai");

    await send({ route: "my-qwen", key });

    assert.ok(!calls.some(({ account }) => account === "openai"));
    assert.ok(calls.some((call) => call.kind === kind && call.account === next));
  });

  test(`${medium}: an alias under the prefix of a client follows the same rules`, async () => {
    await connect("groq", "openai", "gemini");
    await settings({ stripModelPrefix: true, modelAliases: { "my-qwen": ROUTE } });
    const key = await keyWithout(ROUTE, "openai");

    await send({ route: "team/my-qwen", key });

    assert.ok(!calls.some(({ account }) => account === "openai"));
    assert.ok(calls.some((call) => call.kind === kind && call.account === next));
  });

  test(`${medium}: a combo with the name of who reads it does not change who does`, async () => {
    await connect("groq", "openai", "gemini");
    const key = await keyWithout(ROUTE, "openai");
    const target = kind === "chat" ? "openai/gpt-4o-mini" : "openai/whisper-1";
    await combosDb.createCombo({ name: model, strategy: "priority", models: [target] });

    await send({ key });

    const readers = accountsOf(kind).filter((account) => kind !== "chat" || account !== "groq");
    assert.deepEqual(readers, [next]);
  });
}

test("frames: a provider marked ToS: avoid does not read them", async () => {
  await connect("groq", "blackbox");
  await settings({ excludeTosAvoid: true });

  await sendVideo();

  assert.ok(!calls.some(({ provider }) => provider === "blackbox"));
});

test("a route with a cost tier starts with who transcribes at no extra cost", async () => {
  await connect("openai", "groq");

  for (const route of ["auto/thrifty", "auto/cheap"]) {
    await sendAudio({ route });
    assert.deepEqual(accountsOf("transcription"), ["groq"], route);
  }
});

test("the audio goes to the account of a provider the key left in", async () => {
  await connect("groq", "openai-1", "openai-2");

  for (const [excluded, left] of [
    ["openai-1", "openai-2"],
    ["openai-2", "openai-1"],
  ]) {
    await sendAudio({ key: await keyWithout(ROUTE, excluded) });
    assert.deepEqual(accountsOf("transcription"), [left]);
  }
});

test("another provider transcribes the audio when the first one fails", async () => {
  // Mistral has more transcription models than there are attempts.
  await connect("groq", "mistral");

  const answer = await sendAudio({ fails: ({ account }) => account === "mistral" });

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(accountsOf("transcription"), ["mistral", "groq"]);
  assert.match(calls.at(-1)?.body ?? "", /\[Audio 1\]: good morning/);
});

test("a transcriber that fails does not pass the audio to an account the key excludes", async () => {
  await connect("groq", "openai-1", "openai-2");
  const key = await keyWithout(ROUTE, "openai-1", "groq");

  await sendAudio({ key, fails: ({ kind }) => kind === "transcription" });

  assert.deepEqual(accountsOf("transcription"), ["openai-2"]);
});

test("the accounts and the models a key may use bound who transcribes its audio", async () => {
  await connect("groq", "openai");
  const byAccount = await h.seedApiKey({ allowedConnections: [accounts.groq.id] });
  const byModel = await h.seedApiKey({ allowedModels: ["auto/*", "groq/*"] });

  for (const { key } of [byAccount, byModel]) {
    const answer = await sendAudio({ key });
    assert.equal(answer.status, 200, answer.text);
    assert.deepEqual(accountsOf("transcription"), ["groq"]);
    // The model the key may not use was not even tried.
    assert.equal(transcriptionRequests, 1);
  }
});

test("only the transcription model in the settings is used, when the route may use it", async () => {
  await connect("groq", "openai");
  const modalityBridgeAudioModel = "groq/whisper-large-v3-turbo";
  await settings({ modalityBridgeAudioModel });
  await sendAudio();
  assert.deepEqual(accountsOf("transcription"), ["groq"]);

  await settings({ modalityBridgeAudioModel, modelVisibilityDenylist: ["groq/whisper*"] });
  await sendAudio();
  assert.deepEqual(accountsOf("transcription"), []);
});

test("the operator's own server transcribes when the settings name it", async () => {
  await connect("groq", "openai");
  const node = {
    prefix: "house",
    apiType: "audio-transcriptions",
    baseUrl: "http://127.0.0.1:9/v1",
  };
  const id = "openai-compatible-audio-transcriptions-house";
  await providersDb.createProviderNode({ ...node, id, type: "openai-compatible", name: "House" });
  const { id: account } = await h.seedConnection(id, { name: "house", apiKey: "sk-house-" });
  accounts.house = { id: String(account), name: "house" };
  await settings({ modalityBridgeAudioModel: "house/whisper-1" });

  const answer = await sendAudio();
  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(accountsOf("transcription"), ["house"]);

  await sendAudio({ key: await keyWithout(ROUTE, "house") });
  assert.deepEqual(accountsOf("transcription"), []);
});

test("a transcription model the operator hid is not used", async () => {
  await connect("groq", "openai");
  await settings({ modalityBridgeAudioModel: "openai/whisper-1" });
  await sendAudio();
  assert.deepEqual(accountsOf("transcription"), ["openai"]);

  modelsDb.mergeModelCompatOverride("openai", "whisper-1", { isHidden: true });
  await sendAudio();
  assert.deepEqual(accountsOf("transcription"), []);
});

test("a transcription model hidden from the chat still transcribes", async () => {
  await connect("groq", "openai");
  await settings({ modalityBridgeAudioModel: "openai/whisper-1" });
  modelsDb.setModelIsHidden("openai", "whisper-1", true, "chat");
  await sendAudio();
  assert.deepEqual(accountsOf("transcription"), ["openai"]);

  modelsDb.setModelIsHidden("openai", "whisper-1", true, "audio-transcriptions");
  await sendAudio();
  assert.deepEqual(accountsOf("transcription"), []);
});

test("the accounts with transcription switched off do not take the attempts", async () => {
  await connect("groq", "openai-1", "openai-2", "openai-3", "openai-4");
  for (const name of ["openai-1", "openai-2", "openai-3"]) {
    const mediaServiceChange = { kind: "stt", enabled: false } as const;
    await providersDb.updateProviderConnection(accounts[name].id, {}, { mediaServiceChange });
  }

  await sendAudio({ key: await keyWithout(ROUTE, "groq") });

  assert.deepEqual(accountsOf("transcription"), ["openai-4"]);
});

test("a transcription model named without a provider is used at any provider that has it", async () => {
  await connect("groq", "openai", "nanogpt");
  await settings({ modalityBridgeAudioModel: "whisper-1" });

  await sendAudio();
  assert.deepEqual(accountsOf("transcription"), ["openai"]);

  await sendAudio({ key: await keyWithout(ROUTE, "openai") });
  assert.deepEqual(accountsOf("transcription"), ["nanogpt"]);
});

test("a transcript from the cache names the model that wrote it", async () => {
  await connect("groq", "openai");
  await settings({ modalityBridgeCacheEnabled: true });

  const first = await sendAudio({ fails: ({ account }) => account === "openai" });
  assert.match(first.bridge ?? "", /model=groq\/whisper-large-v3;/);

  const second = await sendAudio();
  assert.deepEqual(accountsOf("transcription"), []);
  assert.equal(second.bridge, first.bridge);
});

test("an alias of the route still transcribes while auto routing is switched off", async () => {
  await connect("groq", "openai");
  await settings({ autoRoutingEnabled: false, modelAliases: { "my-qwen": ROUTE } });

  const byAlias = await sendAudio({ route: "my-qwen" });
  assert.equal(byAlias.status, 200, byAlias.text);
  assert.deepEqual(accountsOf("transcription"), ["openai"]);

  // The route itself is refused, so nobody is paid to transcribe for it.
  const byName = await sendAudio();
  assert.equal(byName.status, 400, byName.text);
  assert.deepEqual(calls, []);
});

test("a transcription request stays on the account it names, within what its key may use", async () => {
  await connect("openai-1", "openai-2");
  const { key } = await h.seedApiKey({ allowedConnections: [accounts["openai-2"].id] });
  const transcribe = (account: string, authorization?: string) => {
    const form = new FormData();
    form.set("model", "openai/whisper-1");
    form.set("file", new Blob([Buffer.from(WAV, "base64")], { type: "audio/wav" }), "a.wav");
    const headers = {
      "x-omniroute-connection": accounts[account].id,
      ...(authorization ? { authorization } : {}),
    };
    recordCalls(() => false);
    const url = "http://localhost/api/v1/audio/transcriptions";
    const request = new Request(url, { method: "POST", headers, body: form });
    return (transcriptionRoute.POST as Handler)(request);
  };

  for (const account of ["openai-1", "openai-2"]) {
    assert.equal((await transcribe(account)).status, 200);
    assert.deepEqual(accountsOf("transcription"), [account]);
  }

  assert.equal((await transcribe("openai-2", `Bearer ${key}`)).status, 200);
  const outside = await transcribe("openai-1", `Bearer ${key}`);
  assert.ok(outside.status >= 400, String(outside.status));
  assert.deepEqual(calls, []);
});

test("frames: the account of a provider the key left in reads them", async () => {
  await connect("groq", "gemini-1", "gemini-2");

  for (const [excluded, left] of [
    ["gemini-1", "gemini-2"],
    ["gemini-2", "gemini-1"],
  ]) {
    await sendVideo({ key: await keyWithout(ROUTE, excluded) });
    assert.deepEqual(accountsOf("chat"), [left]);
  }
});

test("a transcription model that an account excludes is not sent to it", async () => {
  await connect("groq", "openai");
  await providersDb.updateProviderConnection(accounts.openai.id, {
    providerSpecificData: { excludedModels: ["whisper-*", "gpt-*"] },
  });

  await sendAudio();

  assert.deepEqual(accountsOf("transcription"), ["groq"]);
});
