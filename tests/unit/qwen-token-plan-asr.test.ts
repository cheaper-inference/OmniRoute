// Qwen (Alibaba) Token Plan speech recognition (qwen-audio-3.0-asr-flash): one DashScope request with
// the audio inside, answered with the whole transcript in `output.text`.
import test, { after, afterEach } from "node:test";
import assert from "node:assert/strict";

import {
  AUDIO_TRANSCRIPTION_PROVIDERS,
  parseTranscriptionModel,
} from "../../open-sse/config/audioRegistry.ts";
import { handleAudioTranscription } from "../../open-sse/handlers/audioTranscription.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const PLAN = "qwen-cloud-token-plan";
const MODEL = "qwen-audio-3.0-asr-flash";
const PATH = "/api/v1/services/aigc/multimodal-generation/generation";
const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

after(() => resetDbInstance());

type Call = { url: string; headers: Headers; body: Record<string, unknown> };

async function transcribe(
  reply: () => Response,
  {
    fields = {},
    file = new File(["abc"], "a.mp3", { type: "audio/mpeg" }),
    providerSpecificData = {},
  }: { fields?: Record<string, string>; file?: File; providerSpecificData?: object } = {}
) {
  const calls: Call[] = [];
  globalThis.fetch = (async (url: string | URL | Request, init: RequestInit = {}) => {
    calls.push({
      url: String(url),
      headers: new Headers(init.headers),
      body: JSON.parse(String(init.body)),
    });
    return reply();
  }) as typeof fetch;
  const formData = new FormData();
  formData.set("file", file);
  formData.set("model", `qct/${MODEL}`);
  for (const [name, value] of Object.entries(fields)) formData.set(name, value);
  const response = await handleAudioTranscription({
    formData,
    credentials: { apiKey: "plan-key", providerSpecificData } as never,
  });
  return { response, calls };
}

const heard = (text: unknown, duration?: number) => () =>
  Response.json({ output: { text }, usage: duration === undefined ? undefined : { duration } });

test("the plan lists its speech recognition model, also under the former names", () => {
  assert.deepEqual(
    AUDIO_TRANSCRIPTION_PROVIDERS[PLAN].models.map(({ id }) => id),
    [MODEL]
  );
  for (const name of [PLAN, "qct", "bailian-coding-plan", "bcp"]) {
    assert.deepEqual(parseTranscriptionModel(`${name}/${MODEL}`), { provider: PLAN, model: MODEL });
  }
  // A bridge picks the first usable model by itself, so the plan must come after the others.
  assert.equal(Object.keys(AUDIO_TRANSCRIPTION_PROVIDERS).at(-1), PLAN);
});

test("the audio goes inside one request with the key of the plan", async () => {
  const { response, calls } = await transcribe(heard("Hello there.", 4));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    text: "Hello there.",
    usage: { type: "duration", seconds: 4 },
  });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `https://token-plan.maas.qwencloudapi.com${PATH}`);
  assert.equal(calls[0].headers.get("authorization"), "Bearer plan-key");
  assert.deepEqual(calls[0].body, {
    model: MODEL,
    input: {
      messages: [
        {
          role: "user",
          content: [{ type: "input_audio", input_audio: { data: "data:audio/mpeg;base64,YWJj" } }],
        },
      ],
    },
    parameters: { format: "mp3" },
  });
});

test("language, prompt, file type and region reach the provider", async () => {
  const { calls } = await transcribe(heard("ok"), {
    fields: { language: "ko-KR", prompt: "OmniRoute, Qwen" },
    file: new File(["abc"], "voice", { type: "audio/webm; codecs=opus" }),
    providerSpecificData: { region: "china-beijing" },
  });
  assert.equal(calls[0].url, `https://token-plan.maas.qianwenaiapi.com${PATH}`);
  assert.deepEqual(calls[0].body.parameters, { format: "webm", language_hints: ["ko"] });
  assert.deepEqual((calls[0].body.input as { messages: unknown[] }).messages, [
    { role: "user", content: [{ type: "input_text", text: "OmniRoute, Qwen" }] },
    {
      role: "user",
      content: [{ type: "input_audio", input_audio: { data: "data:audio/webm;base64,YWJj" } }],
    },
  ]);
});

test("audio that the provider cannot take is refused before any call", async () => {
  const text = new File(["abc"], "notes.txt", { type: "text/plain" });
  const large = new File([new Uint8Array(7_600_000)], "long.wav", { type: "audio/wav" });
  for (const [options, status, message] of [
    [{ file: text }, 400, /audio must be one of: .*mp3/],
    [{ file: large }, 413, /up to 7\.5 MB/],
    [{ fields: { response_format: "srt" } }, 400, /srt subtitles/],
  ] as const) {
    const { response, calls } = await transcribe(heard("never"), options);
    assert.equal(response.status, status);
    assert.match((await response.json()).error.message, message);
    assert.equal(calls.length, 0);
  }
});

test("silence is an empty transcript, and an answer without one is a failure", async () => {
  const silence = await transcribe(heard(""));
  assert.deepEqual(await silence.response.json(), { text: "" });

  const missing = await transcribe(() => Response.json({ request_id: "r" }));
  assert.equal(missing.response.status, 502);
  assert.match((await missing.response.json()).error.message, /returned no transcript/);

  const refused = await transcribe(() =>
    Response.json({ code: "InvalidApiKey", message: "Invalid API-key provided." }, { status: 401 })
  );
  assert.equal(refused.response.status, 401);
  assert.match((await refused.response.json()).error.message, /Invalid API-key/);
});
