import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import { AUDIO_SPEECH_PROVIDERS } from "../../open-sse/config/audioRegistry.ts";
import { log } from "../../open-sse/utils/logger.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { AUDIO_ONLY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { SAFE_OUTBOUND_FETCH_PRESETS } from "../../src/shared/network/safeOutboundFetch.ts";
import { assertRiskNoticeWave } from "./_helpers/freeProviderWave.ts";
import { assertMediaWave } from "./_helpers/mediaProviderWave.ts";
import {
  API_KEY,
  assertSafeFailures,
  audioReply,
  errorMessage,
  mockUpstream,
  speak,
  testSpeechProviders,
  transcribe,
  voiceWave,
} from "./_helpers/voiceProviders.ts";

test.after(() => resetDbInstance());

const bearer = { authorization: `Bearer ${API_KEY}` };
const speechifyReply = (audio_format = "mp3") =>
  Response.json({ audio_data: btoa("audio"), audio_format });

testSpeechProviders([
  {
    model: "speechify/simba-3.0",
    url: "https://api.speechify.ai/v1/audio/speech",
    headers: bearer,
    plain: { input: "Hello", voice_id: "harper_32", model: "simba-3.0", audio_format: "mp3" },
    options: { voice: "geffen_32", language: "fr-FR", response_format: "WAV", speed: 1.5 },
    body: {
      input: "Hello",
      voice_id: "geffen_32",
      model: "simba-3.0",
      audio_format: "wav",
      language: "fr-FR",
    },
    limit: 2_000,
    reply: speechifyReply,
    error: {
      status: 400,
      body: { error: { code: "validation_failed", message: "Unknown voice" }, request_id: "r1" },
      message: "Unknown voice",
    },
  },
  {
    model: "lemonfox/lemonfox-tts",
    url: "https://api.lemonfox.ai/v1/audio/speech",
    headers: bearer,
    plain: { input: "Hello", voice: "heart", response_format: "mp3" },
    options: { voice: "emma", language: "en-GB", response_format: "opus", speed: 9 },
    body: { input: "Hello", voice: "emma", language: "en-gb", response_format: "opus", speed: 4 },
    error: { status: 429, body: { message: "Too many requests" }, message: "Too many requests" },
  },
  {
    model: "unreal-speech/unreal-speech-v8",
    url: "https://api.v8.unrealspeech.com/stream",
    headers: bearer,
    plain: { Text: "Hello", VoiceId: "Sierra", Codec: "libmp3lame" },
    options: { voice: "Autumn", response_format: "mulaw", speed: 1.1 },
    body: { Text: "Hello", VoiceId: "Autumn", Speed: 0.1, Codec: "pcm_mulaw" },
    limit: 1_000,
    error: { status: 429, body: { message: "Too many requests" }, message: "Too many requests" },
  },
  {
    model: "rime/coda",
    url: "https://coda.api.rime.ai/",
    headers: { ...bearer, accept: "audio/mpeg" },
    plain: { text: "Hello", speaker: "astra" },
    options: { voice: "luna", language: "pt-BR", speed: 2 },
    body: { text: "Hello", speaker: "luna", lang: "pt", timeScaleFactor: 0.5 },
    limit: 1_000,
    error: {
      status: 400,
      body: { error: { kind: "invalid_input", message: "Unknown speaker", requestId: "r1" } },
      message: "Unknown speaker",
    },
  },
  {
    model: "typecast/ssfm-v31",
    url: "https://api.typecast.ai/v1/text-to-speech",
    headers: { "x-api-key": API_KEY },
    plain: {
      voice_id: "tc_60e5426de8b95f1d3000d7b5",
      text: "Hello",
      model: "ssfm-v31",
      output: { audio_format: "mp3" },
    },
    options: { voice: "tc_other", language: "KOR", response_format: "wav", speed: 0.1 },
    body: {
      voice_id: "tc_other",
      text: "Hello",
      model: "ssfm-v31",
      language: "kor",
      output: { audio_format: "wav", audio_tempo: 0.5 },
    },
    limit: 2_000,
    error: {
      status: 404,
      body: { message: "Voice not found", error_code: "VOICE_NOT_FOUND" },
      message: "Voice not found",
    },
  },
]);

test("every format a provider lists is one its adapter can ask for", async (t) => {
  for (const id of ["speechify", "lemonfox", "unreal-speech", "rime", "typecast"]) {
    const { models, supportedFormats = [] } = AUDIO_SPEECH_PROVIDERS[id];
    for (const response_format of supportedFormats) {
      mockUpstream(t, id === "speechify" ? speechifyReply(response_format) : audioReply());
      const res = await speak({ model: `${id}/${models[0].id}`, response_format });
      assert.equal(res.status, 200, `${id} ${response_format}`);
    }
  }
});

test("Speechify names the format it answered with", async (t) => {
  mockUpstream(t, speechifyReply("ogg"), Response.json({ audio_format: "mp3" }));
  const res = await speak({ model: "speechify/simba-3.5", response_format: "mp3" });
  assert.equal(res.headers.get("content-type"), "audio/ogg");

  const empty = await speak({ model: "speechify/simba-3.5" });
  assert.equal(empty.status, 502);
});

test("Speechify takes a longer text when it is SSML", async (t) => {
  mockUpstream(t, speechifyReply());
  const input = `<speak>${"a".repeat(5_000)}</speak>`;
  assert.equal((await speak({ model: "speechify/simba-3.0", input })).status, 200);
  const long = await speak({ model: "speechify/simba-3.0", input: input.padEnd(20_001) });
  assert.equal(long.status, 400);
});

test("Unreal Speech holds the speed between -1 and 1", async (t) => {
  const calls = mockUpstream(t, audioReply(), audioReply());
  for (const speed of [4, 0.25]) await speak({ model: "unreal-speech/unreal-speech-v8", speed });
  assert.deepEqual(
    calls.map(({ body }) => (body as { Speed: number }).Speed),
    [1, -0.75]
  );
});

test("Rime picks the model by host and the audio by Accept", async (t) => {
  const calls = mockUpstream(t, audioReply("audio/wav"), audioReply("audio/ogg"));
  const res = await speak({ model: "rime/mist-v3", response_format: "wav" });
  assert.equal(res.headers.get("content-type"), "audio/wav");
  await speak({ model: "rime/coda", response_format: "opus" });
  assert.deepEqual(
    calls.map(({ url, headers, body }) => [url, headers.accept, body]),
    [
      ["https://mist.api.rime.ai/", "audio/wav", { text: "Hello", speaker: "cove" }],
      ["https://coda.api.rime.ai/", "audio/ogg;codecs=opus", { text: "Hello", speaker: "astra" }],
    ]
  );

  const unknown = await speak({ model: "rime/other" });
  assert.equal(unknown.status, 400);
  assert.match(await errorMessage(unknown), /coda, mist-v3/);
  assert.equal(calls.length, 2);
});

test("Typecast detects the language unless it gets a three-letter code", async (t) => {
  const calls = mockUpstream(t, audioReply());
  await speak({ model: "typecast/ssfm-v30", language: "en-US" });
  assert.equal(Object.hasOwn(calls[0].body as object, "language"), false);
});

for (const [kind, send, ids] of [
  ["speech", speak, ["speechify", "lemonfox"]],
  ["transcription", transcribe, ["speechflow", "lemonfox"]],
] as const) {
  test(`a ${kind} model without a provider gets the list of providers`, async () => {
    const res = await send({ model: "nobody/voice" });
    assert.equal(res.status, 400);
    const [, list] = (await errorMessage(res)).split("Available: ");
    for (const id of ids) assert.ok(list.split(", ").includes(id), `${id} is not in ${list}`);
  });
}

test("a document in a successful answer is not taken for audio", async (t) => {
  mockUpstream(t, Response.json({ status: `queued ${API_KEY}` }));
  const res = await speak({ model: "lemonfox/lemonfox-tts" });
  assert.equal(res.status, 502);
  assert.doesNotMatch(await res.text(), /queued|voice-unit/);
});

const speechflowKey = "voice-unit-id:voice-unit-secret";
const speechflow = (fields: Record<string, string> = {}, apiKey = speechflowKey) =>
  transcribe({ model: "speechflow/speechflow-asr", ...fields }, { apiKey });
const speechflowReply = (code: number, fields = {}) => Response.json({ code, ...fields });

test("SpeechFlow creates a task, waits for it and returns its plain text", async (t) => {
  const waits: number[] = [];
  t.mock.method(globalThis, "setTimeout", (callback: () => void, ms: number) => {
    waits.push(ms);
    callback();
  });
  const calls = mockUpstream(
    t,
    speechflowReply(10000, { taskId: "task 1" }),
    speechflowReply(11001),
    speechflowReply(11000, { result: "olá mundo" })
  );
  const res = await speechflow({ language: "pt-BR" });
  assert.deepEqual(await res.json(), { text: "olá mundo" });
  assert.deepEqual(waits, [2_000, 2_000]);

  const query = "https://api.speechflow.io/asr/file/v1/query?taskId=task+1&resultType=4";
  assert.deepEqual(
    calls.map(({ headers, ...call }) => call),
    [
      {
        url: "https://api.speechflow.io/asr/file/v1/create?lang=pt",
        method: "POST",
        redirect: "error",
        noReplay: true,
        body: { lang: "pt", file: "clip.wav" },
      },
      ...Array(2).fill({
        url: query,
        method: "GET",
        redirect: "error",
        noReplay: false,
        body: undefined,
      }),
    ]
  );
  for (const { headers } of calls) {
    assert.equal(headers.keyid, "voice-unit-id");
    assert.equal(headers.keysecret, "voice-unit-secret");
    assert.equal(headers.authorization, undefined);
  }
});

test("SpeechFlow knows the language it needs, English by default", async (t) => {
  const created = () => speechflowReply(10001);
  const calls = mockUpstream(t, created(), created(), created());
  for (const language of ["", "zh-TW", "zh-CN"]) await speechflow({ language });
  assert.deepEqual(
    calls.map(({ url }) => new URL(url).searchParams.get("lang")),
    ["en", "zht", "zh"]
  );
  const unknown = await speechflow({ language: "sv" });
  assert.equal(unknown.status, 400);
  assert.match(await errorMessage(unknown), /\ben, fr, de\b/);
  assert.equal(calls.length, 3);
});

test("SpeechFlow needs both halves of its key", async (t) => {
  const calls = mockUpstream(t);
  const res = await speechflow({}, "voice-unit-id");
  assert.equal(res.status, 401);
  assert.match(await errorMessage(res), /keyId:keySecret/);
  assert.equal(calls.length, 0);
});

test("SpeechFlow failures come from the code in the body", async (t) => {
  t.mock.method(globalThis, "setTimeout", (callback: () => void) => callback());
  for (const [code, status] of [
    [1000, 401],
    [1001, 400],
    [10001, 502],
  ]) {
    mockUpstream(t, speechflowReply(code, { msg: "Refused by the service" }));
    const res = await speechflow();
    assert.equal(res.status, status, String(code));
    assert.match(await errorMessage(res), /Refused by the service/);
  }
});

test("a SpeechFlow failure after the create names the task, which is already billed", async (t) => {
  t.mock.method(globalThis, "setTimeout", (callback: () => void) => callback());
  const info = t.mock.method(log, "info", () => undefined);
  for (const [reply, status, message] of [
    [speechflowReply(11402, { msg: "Bad format" }), 400, "SpeechFlow error 11402: Bad format"],
    [speechflowReply(9, { msg: "Down\n    at /srv/app.py" }), 502, "SpeechFlow error 9: Down"],
  ] as const) {
    mockUpstream(t, speechflowReply(10000, { taskId: "t1" }), reply);
    const res = await speechflow();
    assert.equal(res.status, status);
    assert.equal(await errorMessage(res), `${message} [task t1]`);
  }
  assert.deepEqual(
    info.mock.calls.map(({ arguments: line }) => line),
    Array(2).fill(["AUDIO", "speechflow created task t1"])
  );
});

test("SpeechFlow asks again when a question about the task gets no answer", async (t) => {
  t.mock.method(globalThis, "setTimeout", (callback: () => void) => callback());
  const limits: number[] = [];
  t.mock.method(AbortSignal, "timeout", (ms: number) => {
    limits.push(ms);
    return new AbortController().signal;
  });
  mockUpstream(
    t,
    speechflowReply(10000, { taskId: "t1" }),
    new TypeError("fetch failed"),
    new Response("<html>Down for maintenance</html>"),
    new Response("busy", { status: 503 }),
    speechflowReply(11000, { result: "olá" })
  );
  assert.deepEqual(await (await speechflow()).json(), { text: "olá" });
  // One question that hangs cannot use up the two minutes.
  assert.deepEqual(limits.slice(1), Array(4).fill(10_000));
});

test("SpeechFlow stops asking once the caller has left", async (t) => {
  t.mock.method(globalThis, "setTimeout", (callback: () => void) => callback());
  const caller = new AbortController();
  const methods: string[] = [];
  t.mock.method(globalThis, "fetch", async (_url: string, { method, signal }: RequestInit) => {
    methods.push(method);
    if (method === "POST") return speechflowReply(10000, { taskId: "t1" });
    caller.abort();
    throw signal.reason;
  });
  const { signal } = caller;
  await transcribe({ model: "speechflow/speechflow-asr" }, { apiKey: speechflowKey, signal });
  assert.deepEqual(methods, ["POST", "GET"]);
});

test("SpeechFlow stops waiting after two minutes", async (t) => {
  let now = 0;
  t.mock.method(Date, "now", () => now);
  t.mock.method(globalThis, "setTimeout", (callback: () => void) => {
    now += 60_000;
    callback();
  });
  const calls = mockUpstream(
    t,
    speechflowReply(10000, { taskId: "t1" }),
    speechflowReply(11001),
    new Response("busy", { status: 503 })
  );
  const res = await speechflow();
  assert.equal(res.status, 504);
  assert.match(await errorMessage(res), /timed out after 120s \[task t1\]$/);
  assert.equal(calls.length, 3);
});

test("SpeechFlow failures keep only what is safe to show", (t) =>
  assertSafeFailures(t, () => speechflow(), {
    status: 429,
    body: { message: "Too many requests" },
    message: "Too many requests",
  }));

const lemonfox = (fields: Record<string, string> = {}) =>
  transcribe({ model: "lemonfox/whisper-large-v3", ...fields });

test("Lemonfox transcription names the language in English and sends no model", async (t) => {
  const reply = () => Response.json({ text: "hi" });
  const calls = mockUpstream(t, reply(), reply(), reply());
  const res = await lemonfox({ language: "pt-BR", prompt: "Names: Ana", temperature: "0" });
  assert.deepEqual(await res.json(), { text: "hi" });
  await lemonfox({ language: "Portuguese" });
  await lemonfox();
  assert.deepEqual(
    calls.map(({ body }) => body),
    [
      { file: "clip.wav", language: "portuguese", prompt: "Names: Ana" },
      { file: "clip.wav", language: "portuguese" },
      { file: "clip.wav" },
    ]
  );
  const [{ url, method, redirect, headers }] = calls;
  assert.deepEqual(
    [url, method, redirect, headers.authorization],
    ["https://api.lemonfox.ai/v1/audio/transcriptions", "POST", "error", `Bearer ${API_KEY}`]
  );
});

test("Lemonfox transcription returns the format asked for as it is", async (t) => {
  const subtitles = "1\n00:00:00,000 --> 00:00:01,000\nhi\n";
  const calls = mockUpstream(
    t,
    new Response(subtitles, { headers: { "content-type": "text/plain" } })
  );
  const fields = { response_format: "srt", "timestamp_granularities[]": "word" };
  const res = await lemonfox(fields);
  assert.equal(await res.text(), subtitles);
  assert.equal(res.headers.get("content-type"), "text/plain");
  assert.deepEqual(calls[0].body, { file: "clip.wav", ...fields });
});

test("Lemonfox transcription failures keep only what is safe to show", (t) =>
  assertSafeFailures(t, () => lemonfox(), {
    status: 429,
    body: { message: "Too many requests" },
    message: "Too many requests",
  }));

test("a key is checked with a read that spends nothing", async (t) => {
  const reads = {
    speechify: ["https://api.speechify.ai/v1/voices?limit=1", bearer],
    typecast: ["https://api.typecast.ai/v3/voices?model=ssfm-v31", { "x-api-key": API_KEY }],
  } as const;
  for (const [provider, [url, headers]] of Object.entries(reads)) {
    const calls = mockUpstream(
      t,
      Response.json({ voices: [] }),
      new Response(null, { status: 401 }),
      new Response(null, { status: 404 })
    );
    const check = () => validateProviderApiKey({ provider, apiKey: API_KEY });
    assert.equal((await check()).valid, true, provider);
    assert.equal((await check()).error, "Invalid API key");
    assert.equal((await check()).valid, false);
    assert.equal(calls[0].url, url);
    assert.equal(calls[0].method, "GET");
    const [[name, value]] = Object.entries(headers);
    assert.equal(calls[0].headers[name], value);
  }
});

test("a SpeechFlow key is checked by asking for a task that does not exist", async (t) => {
  const calls = mockUpstream(t, speechflowReply(11401), speechflowReply(1000));
  const check = (apiKey = speechflowKey) =>
    validateProviderApiKey({ provider: "speechflow", apiKey });
  assert.equal((await check()).valid, true);
  assert.equal((await check()).error, "Invalid API key");
  assert.equal(new URL(calls[0].url).pathname, "/asr/file/v1/query");
  assert.equal(calls[0].headers.keyid, "voice-unit-id");

  const halfKey = await check("voice-unit-id");
  assert.equal(halfKey.valid, false);
  assert.match(String(halfKey.error), /keyId:keySecret/);
  assert.equal(calls.length, 2);
});

for (const [body, status] of [
  ["<html>Down for maintenance</html>", 503],
  ["null", 200],
] as const) {
  test(`a SpeechFlow key check answered with ${body} shows only the HTTP status`, async (t) => {
    mockUpstream(t, new Response(body, { status }));
    const { valid, error } = await validateProviderApiKey({
      provider: "speechflow",
      apiKey: speechflowKey,
    });
    assert.deepEqual([valid, error], [false, `Validation failed: ${status}`]);
  });
}

/** Cuts the time limit of a key check, so a test can outlast it. */
function shortenKeyCheck(t: TestContext) {
  const preset = SAFE_OUTBOUND_FETCH_PRESETS.validationRead;
  const { timeoutMs } = preset;
  const keepAlive = setTimeout(() => {}, 5_000);
  t.after(() => {
    preset.timeoutMs = timeoutMs;
    delete preset.dnsLookup;
    clearTimeout(keepAlive);
  });
  preset.timeoutMs = 50;
  // A real host lookup could outlast this short deadline.
  preset.dnsLookup = async () => [{ address: "93.184.216.34", family: 4 }];
}

test("a SpeechFlow key check tries again after an attempt that got no answer", async (t) => {
  shortenKeyCheck(t);
  const answers = [
    (signal: AbortSignal) =>
      new Promise<Response>((_resolve, reject) =>
        signal.addEventListener("abort", () => reject(signal.reason))
      ),
    async () => speechflowReply(11401),
  ];
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_url: string, { signal }: RequestInit) => {
      signal.throwIfAborted();
      return answers.shift()(signal);
    }
  );
  const { valid, error } = await validateProviderApiKey({
    provider: "speechflow",
    apiKey: speechflowKey,
  });
  assert.deepEqual([valid, error], [true, null]);
  assert.equal(fetchMock.mock.callCount(), 2);
});

test("a SpeechFlow key check gives up on a body that never ends", async (t) => {
  shortenKeyCheck(t);
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_url: string, { signal }: RequestInit) =>
      new Response(
        new ReadableStream({
          start: (body) => signal.addEventListener("abort", () => body.error(signal.reason)),
        })
      )
  );
  const { valid, error } = await validateProviderApiKey({
    provider: "speechflow",
    apiKey: speechflowKey,
  });
  const url = "https://api.speechflow.io/asr/file/v1/query?taskId=key-check&resultType=4";
  assert.deepEqual([valid, error], [false, `Request to ${url} timed out after 50ms`]);
  // The headers arrived, so it was the body that ran out of time.
  assert.equal(fetchMock.mock.callCount(), 1);
});

test("a key without a free read route is reported as not checked", async (t) => {
  const calls = mockUpstream(t);
  for (const provider of ["lemonfox", "unreal-speech", "rime"]) {
    const { valid, unsupported } = await validateProviderApiKey({ provider, apiKey: API_KEY });
    assert.deepEqual({ valid, unsupported }, { valid: false, unsupported: true }, provider);
  }
  assert.equal(calls.length, 0);
});

test("Unreal Speech warns that its terms restrict this kind of use", () => {
  assertRiskNoticeWave([{ id: "unreal-speech", tos: "caution", riskNotice: "unofficial-service" }]);
});

test("the first six voice providers are registered with their free quotas", () => {
  assertMediaWave([
    voiceWave(
      "speechify",
      {
        tts: {
          url: "https://api.speechify.ai/v1/audio/speech",
          authHeader: "bearer",
          format: "speechify-tts",
        },
      },
      { amount: 500_000, unit: "characters", period: "month" }
    ),
    voiceWave(
      "speechflow",
      {
        stt: {
          url: "https://api.speechflow.io/asr/file/v1/create",
          authHeader: "speechflow",
          format: "speechflow-stt",
        },
      },
      { amount: 30, unit: "minutes", period: "month" }
    ),
    voiceWave("lemonfox", {
      tts: {
        url: "https://api.lemonfox.ai/v1/audio/speech",
        authHeader: "bearer",
        format: "lemonfox-tts",
      },
      stt: {
        url: "https://api.lemonfox.ai/v1/audio/transcriptions",
        authHeader: "bearer",
        format: "lemonfox-stt",
      },
    }),
    voiceWave(
      "unreal-speech",
      {
        tts: {
          url: "https://api.v8.unrealspeech.com/stream",
          authHeader: "bearer",
          format: "unreal-speech-tts",
        },
      },
      { amount: 250_000, unit: "characters", period: "month" }
    ),
    voiceWave(
      "rime",
      { tts: { url: "https://coda.api.rime.ai/", authHeader: "bearer", format: "rime-tts" } },
      { amount: 50, unit: "usd", period: "month" }
    ),
    voiceWave(
      "typecast",
      {
        tts: {
          url: "https://api.typecast.ai/v1/text-to-speech",
          authHeader: "x-api-key",
          format: "typecast-tts",
        },
      },
      { amount: 15_000, unit: "credits", period: "month" }
    ),
  ]);
  assert.equal(Object.hasOwn(AUDIO_ONLY_PROVIDERS.lemonfox, "freeQuota"), false);
});
