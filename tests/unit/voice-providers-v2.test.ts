import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import test from "node:test";

import { AUDIO_SPEECH_PROVIDERS } from "../../open-sse/config/audioRegistry.ts";
import { pcmToWav } from "../../open-sse/executors/vertexMedia.ts";
import { sumMonthlyAudioQuota } from "../../scripts/release/lib/free-catalog-facts.mjs";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { AUDIO_ONLY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import type { AudioFreeQuota } from "../../src/shared/constants/providers/audio.ts";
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
const googleKey = { "x-goog-api-key": API_KEY };
const googleReply = (audio = "audio") => Response.json({ audioContent: btoa(audio) });
const quotaExceeded = {
  status: 429,
  body: { error: { code: 429, message: "Quota exceeded", status: "RESOURCE_EXHAUSTED" } },
  message: "Quota exceeded",
};

testSpeechProviders([
  {
    model: "camb-ai/mars-x-instruct",
    url: "https://client.camb.ai/apis/tts-stream",
    headers: { "x-api-key": API_KEY },
    plain: {
      text: "Hello",
      language: "en-us",
      voice_id: 147320,
      speech_model: "mars-x-instruct",
      output_configuration: { format: "mp3" },
    },
    options: { voice: "20305", language: "pt-BR", instructions: "Whisper", response_format: "aac" },
    body: {
      text: "Hello",
      language: "pt-br",
      voice_id: 20305,
      speech_model: "mars-x-instruct",
      user_instructions: "Whisper",
      output_configuration: { format: "adts" },
    },
    limit: 3_000,
    error: {
      status: 422,
      body: { detail: [{ loc: ["body", "voice_id"], msg: "Unknown voice", type: "value_error" }] },
      message: "Upstream error (422)",
    },
  },
  {
    model: "smallest-ai/lightning_v3.1_pro",
    url: "https://api.smallest.ai/waves/v1/tts",
    headers: bearer,
    plain: {
      text: "Hello",
      voice_id: "meher",
      model: "lightning_v3.1_pro",
      output_format: "mp3",
    },
    options: { voice: "kelsey", language: "es-MX", response_format: "ulaw", speed: 3 },
    body: {
      text: "Hello",
      voice_id: "kelsey",
      model: "lightning_v3.1_pro",
      language: "es",
      speed: 2,
      output_format: "ulaw",
    },
    limit: 8_000,
    error: { status: 400, body: { error: "Unknown voice" }, message: "Unknown voice" },
  },
  {
    model: "google-cloud-tts/cloud-text-to-speech",
    url: "https://texttospeech.googleapis.com/v1/text:synthesize",
    headers: googleKey,
    plain: {
      input: { text: "Hello" },
      voice: { languageCode: "en-US", name: "en-US-Wavenet-D" },
      audioConfig: { audioEncoding: "MP3" },
    },
    options: { voice: "pt-BR-Neural2-A", response_format: "opus", speed: 4 },
    body: {
      input: { text: "Hello" },
      voice: { languageCode: "pt-BR", name: "pt-BR-Neural2-A" },
      audioConfig: { audioEncoding: "OGG_OPUS", speakingRate: 2 },
    },
    limit: 5_000,
    reply: googleReply,
    error: quotaExceeded,
  },
]);

test("every format a provider lists is one its adapter can ask for", async (t) => {
  for (const id of ["camb-ai", "smallest-ai", "google-cloud-tts"]) {
    const { models, supportedFormats = [] } = AUDIO_SPEECH_PROVIDERS[id];
    for (const response_format of supportedFormats) {
      mockUpstream(t, id === "google-cloud-tts" ? googleReply() : audioReply());
      const res = await speak({ model: `${id}/${models[0].id}`, response_format });
      assert.equal(res.status, 200, `${id} ${response_format}`);
    }
  }
});

test("CAMB.AI refuses a voice that is not a number before any call", async (t) => {
  const calls = mockUpstream(t, audioReply());
  const model = "camb-ai/mars-8.1-flash";
  const named = await speak({ model, voice: "alloy" });
  assert.equal(named.status, 400);
  assert.match(await errorMessage(named), /numeric voice id/);
  assert.equal((await speak({ model, input: "Hi" })).status, 400);
  assert.equal(calls.length, 0);

  assert.equal((await speak({ model, voice: 20305 })).status, 200);
  assert.equal((calls[0].body as { voice_id: number }).voice_id, 20305);
});

test("CAMB.AI sends instructions only to the model that takes them", async (t) => {
  const calls = mockUpstream(t, audioReply());
  await speak({ model: "camb-ai/mars-8.1-pro", instructions: "Whisper" });
  assert.equal(Object.hasOwn(calls[0].body as object, "user_instructions"), false);
  const short = await speak({ model: "camb-ai/mars-x-instruct", instructions: "Hm" });
  assert.equal(short.status, 400);
  assert.match(await errorMessage(short), /instructions must have 3 to 1000 characters/);
  assert.equal(calls.length, 1);
});

const googleSpeech = (fields = {}, apiKey?: string) =>
  speak({ model: "google-cloud-tts/cloud-text-to-speech", ...fields }, apiKey);

test("Google Cloud speech counts bytes and picks a voice for a bare language", async (t) => {
  const calls = mockUpstream(t, googleReply());
  assert.equal((await googleSpeech({ input: "é".repeat(2_501) })).status, 400);
  await googleSpeech({ language: "pt-BR" });
  assert.deepEqual((calls[0].body as { voice: unknown }).voice, { languageCode: "pt-BR" });
});

test("Google Cloud speech takes the WAV header off PCM audio", async (t) => {
  const wav = pcmToWav(Buffer.from("audio!"), 24_000);
  const calls = mockUpstream(t, googleReply(wav.toString("latin1")));
  const res = await googleSpeech({ response_format: "pcm" });
  assert.equal(await res.text(), "audio!");
  assert.equal(res.headers.get("content-type"), "audio/pcm");
  assert.deepEqual((calls[0].body as { audioConfig: unknown }).audioConfig, {
    audioEncoding: "LINEAR16",
  });
});

const googleTranscription = (
  fields: Record<string, string> = {},
  options?: Parameters<typeof transcribe>[1]
) => transcribe({ model: "google-cloud-speech/cloud-speech-to-text-v1", ...fields }, options);

test("a Google service account key is exchanged for a token, never sent", async (t) => {
  const { privateKey } = generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
  });
  const account = (client_email: string) =>
    JSON.stringify({ type: "service_account", client_email, private_key: privateKey });

  const calls = mockUpstream(
    t,
    Response.json({ access_token: "short-lived", expires_in: 3600 }),
    googleReply(),
    Response.json({}),
    Response.json({ error: "invalid_grant" }, { status: 400 })
  );
  const apiKey = account("voice@example.iam.gserviceaccount.com");
  assert.equal((await googleSpeech({}, apiKey)).status, 200);
  assert.equal((await googleTranscription({}, { apiKey })).status, 200);
  assert.deepEqual(
    calls.map(({ url, headers }) => [new URL(url).hostname, headers.authorization]),
    [
      ["oauth2.googleapis.com", undefined],
      ["texttospeech.googleapis.com", "Bearer short-lived"],
      ["speech.googleapis.com", "Bearer short-lived"],
    ]
  );
  assert.equal(calls[1].headers["x-goog-api-key"], undefined);

  const refused = await googleSpeech({}, account("other@example.iam.gserviceaccount.com"));
  assert.equal(refused.status, 401);
  assert.match(await errorMessage(refused), /service account/);
  assert.equal(calls.length, 4);
});

test("Google Cloud transcription completes the language, joins the results and says what it billed", async (t) => {
  const calls = mockUpstream(
    t,
    Response.json({
      results: [
        { alternatives: [{ transcript: "olá" }] },
        { alternatives: [{ transcript: " mundo" }] },
      ],
      totalBilledTime: "15s",
    }),
    Response.json({})
  );
  const res = await googleTranscription({ language: "pt" });
  assert.deepEqual(await res.json(), {
    text: "olá mundo",
    usage: { type: "duration", seconds: 15 },
  });
  const silence = await googleTranscription();
  assert.deepEqual(await silence.json(), { text: "" });

  const sent = (languageCode: string) => ({
    url: "https://speech.googleapis.com/v1/speech:recognize",
    method: "POST",
    redirect: "error",
    noReplay: true,
    headers: { "content-type": "application/json", ...googleKey },
    body: {
      config: { languageCode, enableAutomaticPunctuation: true },
      audio: { content: btoa("audio") },
    },
  });
  assert.deepEqual(calls, [sent("pt-BR"), sent("en-US")]);
});

test("Google Cloud transcription describes the audio, or refuses it", async (t) => {
  const uploads = [
    ["voice.ogg", "audio/ogg", "OGG_OPUS", 48_000],
    ["blob", "audio/webm;codecs=opus", "WEBM_OPUS", 48_000],
    ["call.amr", "", "AMR", 8_000],
    ["call.awb", "", "AMR_WB", 16_000],
    ["song.flac", "audio/x-flac", undefined, undefined],
  ] as const;
  const calls = mockUpstream(t, ...uploads.map(() => Response.json({})));
  for (const [name, type] of uploads) await googleTranscription({}, { name, type });
  const configs = calls.map(
    ({ body }) => (body as { config: { encoding?: string; sampleRateHertz?: number } }).config
  );
  assert.deepEqual(
    configs.map(({ encoding, sampleRateHertz }) => [encoding, sampleRateHertz]),
    uploads.map(([, , encoding, rate]) => [encoding, rate])
  );

  const mp3 = await googleTranscription({}, { name: "clip.mp3", type: "audio/mpeg" });
  assert.equal(mp3.status, 400);
  assert.match(await errorMessage(mp3), /wav, flac, ogg/);
  assert.equal(calls.length, uploads.length);
});

test("Google Cloud transcription failures keep only what is safe to show", (t) =>
  assertSafeFailures(t, () => googleTranscription(), quotaExceeded));

const voicegain = (fields: Record<string, string> = {}) =>
  transcribe({ model: "voicegain/VoiceGain-omega", ...fields });

test("Voicegain transcribes in one request and reads the first alternative", async (t) => {
  const calls = mockUpstream(
    t,
    Response.json({ result: { status: "MATCH", alternatives: [{ utterance: "olá mundo" }] } }),
    Response.json({ result: { status: "NOINPUT" } }),
    Response.json({ result: { status: "ERROR" } })
  );
  assert.deepEqual(await (await voicegain({ language: "pt-BR" })).json(), { text: "olá mundo" });
  assert.deepEqual(await (await voicegain()).json(), { text: "" });
  assert.equal((await voicegain()).status, 502);

  const sent = (asr: object) => ({
    url: "https://api.voicegain.ai/v1/asr/transcribe",
    method: "POST",
    redirect: "error",
    noReplay: true,
    headers: { "content-type": "application/json", ...bearer },
    body: {
      audio: { source: { inline: { data: btoa("audio") } } },
      settings: { asr: { ...asr, acousticModelNonRealTime: "VoiceGain-omega" } },
    },
  });
  assert.deepEqual(calls.slice(0, 2), [sent({ languages: ["pt"] }), sent({})]);
});

test("Voicegain failures keep only what is safe to show", (t) =>
  assertSafeFailures(t, () => voicegain(), {
    status: 400,
    body: { detail: "Audio is longer than 60 seconds", reason: "Bad Request" },
    message: "Audio is longer than 60 seconds",
  }));

test("subtitles are refused before any call by the services that cannot make them", async (t) => {
  const calls = mockUpstream(t);
  for (const model of [
    "speechflow/speechflow-asr",
    "voicegain/VoiceGain-omega",
    "google-cloud-speech/cloud-speech-to-text-v1",
  ]) {
    for (const response_format of ["srt", "vtt"]) {
      const res = await transcribe({ model, response_format }, { apiKey: "voice-unit-id:secret" });
      assert.equal(res.status, 400, `${model} ${response_format}`);
      assert.match(await errorMessage(res), new RegExp(`\\b${response_format}\\b`));
    }
  }
  assert.equal(calls.length, 0);
});

test("a key is checked by listing voices, or reported as not checked", async (t) => {
  const reads = {
    "camb-ai": ["https://client.camb.ai/apis/list-voices", "x-api-key", API_KEY],
    "smallest-ai": [
      "https://api.smallest.ai/waves/v1/lightning-v3.1-pro/get_voices",
      "authorization",
      bearer.authorization,
    ],
    "google-cloud-tts": [
      "https://texttospeech.googleapis.com/v1/voices",
      "x-goog-api-key",
      API_KEY,
    ],
  };
  for (const [provider, [url, header, value]] of Object.entries(reads)) {
    const calls = mockUpstream(t, Response.json({}), new Response(null, { status: 401 }));
    const check = () => validateProviderApiKey({ provider, apiKey: API_KEY });
    assert.equal((await check()).valid, true, provider);
    assert.equal((await check()).error, "Invalid API key");
    assert.deepEqual([calls[0].url, calls[0].headers[header]], [url, value]);
  }

  const calls = mockUpstream(t);
  for (const provider of ["voicegain", "google-cloud-speech"]) {
    const { valid, unsupported } = await validateProviderApiKey({ provider, apiKey: API_KEY });
    assert.deepEqual({ valid, unsupported }, { valid: false, unsupported: true }, provider);
  }
  assert.equal(calls.length, 0);
});

test("Smallest AI warns that its terms restrict this kind of use", () => {
  assertRiskNoticeWave([{ id: "smallest-ai", tos: "caution", riskNotice: "unofficial-service" }]);
});

test("the last five voice providers are registered with their free quotas", () => {
  assertMediaWave([
    voiceWave(
      "camb-ai",
      {
        tts: {
          url: "https://client.camb.ai/apis/tts-stream",
          authHeader: "x-api-key",
          format: "camb-ai-tts",
        },
      },
      { amount: 20_000, unit: "credits", period: "once" }
    ),
    voiceWave(
      "smallest-ai",
      {
        tts: {
          url: "https://api.smallest.ai/waves/v1/tts",
          authHeader: "bearer",
          format: "smallest-ai-tts",
        },
      },
      { amount: 1, unit: "usd", period: "once" }
    ),
    voiceWave(
      "voicegain",
      {
        stt: {
          url: "https://api.voicegain.ai/v1/asr/transcribe",
          authHeader: "bearer",
          format: "voicegain-stt",
        },
      },
      { amount: 50, unit: "usd", period: "once" }
    ),
    voiceWave(
      "google-cloud-tts",
      {
        tts: {
          url: "https://texttospeech.googleapis.com/v1/text:synthesize",
          authHeader: "x-goog-api-key",
          format: "google-cloud-tts",
        },
      },
      { amount: 1_000_000, unit: "characters", period: "month", gates: ["card"] }
    ),
    voiceWave(
      "google-cloud-speech",
      {
        stt: {
          url: "https://speech.googleapis.com/v1/speech:recognize",
          authHeader: "x-goog-api-key",
          format: "google-cloud-stt",
        },
      },
      { amount: 60, unit: "minutes", period: "month", gates: ["card"] }
    ),
  ]);
});

test("the monthly voice total leaves out quotas that ask for a card", () => {
  const providers: { id: string; hasFree?: boolean; freeQuota?: AudioFreeQuota }[] =
    Object.values(AUDIO_ONLY_PROVIDERS);
  const quotas = providers.flatMap(({ hasFree, freeQuota }) =>
    hasFree && freeQuota ? [freeQuota] : []
  );
  assert.deepEqual(sumMonthlyAudioQuota(quotas), {
    characters: 500_000 + 250_000 + 10_000,
    credits: 10_000 + 20_000 + 15_000,
    minutes: 30,
    usd: 50,
  });
});
