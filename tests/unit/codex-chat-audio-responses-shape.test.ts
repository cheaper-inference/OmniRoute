import assert from "node:assert/strict";
import test from "node:test";

const { CodexExecutor } = await import("../../open-sse/executors/codex.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { containsMediaKind } = await import("../../open-sse/utils/mediaParts.ts");

const MODEL = "gpt-6.3-astra";
const CTX = { requestEndpointPath: "/responses", providerSpecificData: {} };
const TEXT = { type: "text", text: "transcribe" };
const chatAudio = (input_audio: unknown) => ({ type: "input_audio", input_audio });
const chatAudioUrl = (url: string) => ({ type: "audio_url", audio_url: { url } });
const CHAT_WAV = chatAudio({ data: "UklGRg==", format: "wav" });
// The part a native Responses client sends to Codex.
const RESPONSES_WAV = { type: "input_audio", audio_url: "data:audio/wav;base64,UklGRg==" };

type Input = Array<{ content: unknown[] }>;

function translateChat(part: unknown, provider = "codex"): Record<string, unknown> {
  return translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    MODEL,
    { messages: [{ role: "user", content: [TEXT, part] }] },
    true,
    null,
    provider
  ) as Record<string, unknown>;
}

const translatedPart = (part: unknown, provider?: string) =>
  (translateChat(part, provider).input as Input)[0].content[1];

function wirePart(body: Record<string, unknown>): unknown {
  const wire = new CodexExecutor().transformRequest(MODEL, body, true, CTX) as unknown as {
    input: Input;
  };
  return wire.input[0].content[1];
}

const nativeWirePart = (part: unknown) =>
  wirePart({
    model: MODEL,
    input: [
      {
        type: "message",
        role: "user",
        content: [{ type: "input_text", text: "transcribe" }, part],
      },
    ],
    _nativeCodexPassthrough: true,
  });

test("the same recording reaches Codex as the same part from Chat and from Responses", () => {
  const native = nativeWirePart(RESPONSES_WAV);
  assert.deepEqual(native, RESPONSES_WAV);
  assert.deepEqual(wirePart(translateChat(CHAT_WAV)), native);
  assert.deepEqual(wirePart(translateChat(chatAudioUrl(RESPONSES_WAV.audio_url))), native);
});

test("a remote audio_url is not converted and still counts as audio", () => {
  const audio_url = "https://example.test/a.wav";
  const part = chatAudioUrl(audio_url);
  assert.deepEqual(wirePart(translateChat(part)), part);
  assert.equal(containsMediaKind([{ content: [translatedPart(part)] }], "audio"), true);
  // A native Responses client's remote audio is forwarded as sent, not fetched.
  const native = { type: "input_audio", audio_url };
  assert.deepEqual(nativeWirePart(native), native);
});

test("an audio_url part without a URL stays as the client sent it", () => {
  for (const audio_url of [undefined, null, {}, { url: "" }, { url: 7 }, ""]) {
    const part = { type: "audio_url", audio_url };
    assert.deepEqual(translatedPart(part), part);
  }
});

test("the Chat format picks the audio media type, and a missing format means wav", () => {
  const url = (format?: unknown) => translatedPart(chatAudio({ data: "AAAA", format }));
  const expected = (mime: string) => ({
    type: "input_audio",
    audio_url: `data:${mime};base64,AAAA`,
  });
  assert.deepEqual(url("mp3"), expected("audio/mpeg"));
  assert.deepEqual(url("m4a"), expected("audio/mp4"));
  assert.deepEqual(url(" OGG "), expected("audio/ogg"));
  assert.deepEqual(url(), expected("audio/wav"));
  assert.deepEqual(url(""), expected("audio/wav"));
});

test("data that is already a data URI is not wrapped again", () => {
  const data = "data:audio/webm;codecs=opus;base64,AAAA";
  assert.deepEqual(translatedPart(chatAudio({ data, format: "wav" })), {
    type: "input_audio",
    audio_url: data,
  });
});

test("an audio part without usable audio stays as the client sent it", () => {
  for (const audio of [
    undefined,
    {},
    { format: "wav" },
    { data: "", format: "wav" },
    { data: 7, format: "wav" },
    { data: "AAAA", format: "wav;x=1," },
  ]) {
    const part = chatAudio(audio);
    assert.deepEqual(translatedPart(part), part);
  }
});

test("other Responses providers keep both Chat audio parts", () => {
  for (const part of [CHAT_WAV, chatAudioUrl("data:audio/wav;base64,AAAA")]) {
    assert.deepEqual(translatedPart(part, "openai"), part);
  }
});

test("the converted part still counts as audio for the app-server refusal", () => {
  assert.equal(containsMediaKind([{ content: [translatedPart(CHAT_WAV)] }], "audio"), true);
});
