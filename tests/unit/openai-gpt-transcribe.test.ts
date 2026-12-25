import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const directory = fs.mkdtempSync(path.join(os.tmpdir(), "openai-gpt-transcribe-"));
process.env.DATA_DIR = directory;
const core = await import("../../src/lib/db/core.ts");
const { AUDIO_TRANSCRIPTION_PROVIDERS, audioModelAliasCandidates, findAlternateAudioProvider } =
  await import("../../open-sse/config/audioRegistry.ts");
const { handleAudioTranscription } = await import("../../open-sse/handlers/audioTranscription.ts");
const { priceMediaRequest } = await import("../../src/lib/usage/mediaRequestAccounting.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(directory, { recursive: true, force: true });
});

async function sentForm(
  t: test.TestContext,
  model: string,
  fields: [string, string][]
): Promise<FormData> {
  const formData = new FormData();
  formData.set("file", new File([new Uint8Array([0, 1, 2])], "clip.wav", { type: "audio/wav" }));
  formData.set("model", model);
  for (const [key, value] of fields) formData.append(key, value);

  const requests: Request[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, options: RequestInit) => {
    requests.push(new Request(url, options));
    return Response.json({ text: "hello" });
  });
  const response = await handleAudioTranscription({ formData, credentials: { apiKey: "test" } });
  assert.equal(response.status, 200);
  assert.equal(requests.length, 1);
  return requests[0].formData();
}

test("OpenAI offers gpt-transcribe next to whisper-1", () => {
  assert.deepEqual(
    AUDIO_TRANSCRIPTION_PROVIDERS.openai.models.map((model) => model.id),
    ["whisper-1", "gpt-transcribe"]
  );
});

test("gpt-transcribe goes through OpenRouter when only OpenRouter is connected", () => {
  const alternate = findAlternateAudioProvider(
    AUDIO_TRANSCRIPTION_PROVIDERS,
    "openai",
    audioModelAliasCandidates("openai/gpt-transcribe", "openai", "gpt-transcribe")
  );
  assert.equal(alternate?.provider, "openrouter");
  assert.equal(alternate?.model, "openai/gpt-transcribe");
});

test("a single language reaches gpt-transcribe as its languages list", async (t) => {
  const form = await sentForm(t, "openai/gpt-transcribe", [["language", "pt"]]);
  assert.deepEqual(form.getAll("model"), ["gpt-transcribe"]);
  assert.deepEqual(form.getAll("languages[]"), ["pt"]);
  assert.equal(form.has("language"), false);
});

test("gpt-transcribe receives every language and keyword the client sent", async (t) => {
  const form = await sentForm(t, "openai/gpt-transcribe", [
    ["language", "pt"],
    ["languages[]", "en"],
    ["languages[]", "fr"],
    ["keywords[]", "OmniRoute"],
    ["keywords", "billing"],
    ["prompt", "support call"],
  ]);
  assert.deepEqual(form.getAll("languages[]"), ["en", "fr"]);
  assert.equal(form.has("language"), false);
  assert.deepEqual(form.getAll("keywords[]"), ["OmniRoute", "billing"]);
  assert.deepEqual(form.getAll("prompt"), ["support call"]);
});

test("gpt-transcribe gets no language field when the client names none", async (t) => {
  const form = await sentForm(t, "openai/gpt-transcribe", [["language", " "]]);
  assert.equal(form.has("language"), false);
  assert.equal(form.has("languages[]"), false);
  assert.equal(form.has("keywords[]"), false);
});

for (const model of ["openai/whisper-1", "cheaperinference/gpt-transcribe"]) {
  test(`${model} keeps the single language field`, async (t) => {
    const form = await sentForm(t, model, [
      ["language", "pt"],
      ["languages[]", "en"],
    ]);
    assert.deepEqual(form.getAll("language"), ["pt"]);
    assert.equal(form.has("languages[]"), false);
  });
}

test("a transcription that reports its duration costs US$ 0.0045 a minute", async () => {
  const bill = await priceMediaRequest({
    provider: "openai",
    model: "gpt-transcribe",
    unit: "second",
    quantity: 60,
    usage: { type: "duration", seconds: 60 },
  });
  assert.equal(bill.unitPriceUsd, 0.000075);
  assert.ok(Math.abs((bill.costUsd ?? NaN) - 0.0045) < 1e-12);
});

test("a transcription that reports only tokens stays unpriced instead of free", async () => {
  const bill = await priceMediaRequest({
    provider: "openai",
    model: "gpt-transcribe",
    unit: "second",
    quantity: null,
    usage: { type: "tokens", input_tokens: 14, output_tokens: 45 },
  });
  assert.equal(bill.costUsd, null);
});
