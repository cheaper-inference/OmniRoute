import test from "node:test";
import assert from "node:assert/strict";
import { Buffer } from "node:buffer";

const { AUDIO_TRANSCRIPTION_PROVIDERS, parseTranscriptionModel } =
  await import("../../open-sse/config/audioRegistry.ts");
const { handleAudioTranscription } = await import("../../open-sse/handlers/audioTranscription.ts");
const { hasNoRunnableEndpointAdapter } =
  await import("../../src/lib/providerModels/endpointAdapterAvailability.ts");

type Captured = { url: string; init?: RequestInit };

async function transcribe(
  reply: () => Response | Promise<Response>,
  options: { file?: File; fields?: Record<string, string>; signal?: AbortSignal } = {}
): Promise<{ response: Response; calls: Captured[] }> {
  const originalFetch = globalThis.fetch;
  const calls: Captured[] = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return reply();
  };
  try {
    const form = new FormData();
    form.set(
      "file",
      options.file ?? new File([Buffer.from("abc")], "a.mp3", { type: "audio/mpeg" })
    );
    form.set("model", "gemini/gemini-transcribe-1");
    for (const [key, value] of Object.entries(options.fields ?? {})) form.set(key, value);
    const response = await handleAudioTranscription({
      formData: form,
      credentials: { apiKey: "gemini-test-key" },
      signal: options.signal,
    });
    return { response, calls };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

const transcript = (...parts: unknown[]) => Response.json({ candidates: [{ content: { parts } }] });
const sentBody = (call: Captured) => JSON.parse(String(call.init?.body));

test("gemini-transcribe-1 is registered after the Live model and has an adapter", () => {
  assert.deepEqual(
    AUDIO_TRANSCRIPTION_PROVIDERS.gemini.models.map((model) => model.id),
    ["gemini-3.5-transcribe-live", "gemini-transcribe-1"]
  );
  assert.deepEqual(parseTranscriptionModel("gemini/gemini-transcribe-1"), {
    provider: "gemini",
    model: "gemini-transcribe-1",
  });
  assert.equal(
    hasNoRunnableEndpointAdapter("gemini", {
      id: "gemini-transcribe-1",
      supportedEndpoints: ["audio-transcriptions"],
      endpointCapabilitySource: "inferred",
    }),
    false
  );
});

test("the upload goes to generateContent once, with the key in the header only", async () => {
  const { response, calls } = await transcribe(() =>
    transcript({ text: "Привіт", audioTranscription: { text: "Привіт" } })
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { text: "Привіт" });
  assert.equal(calls.length, 1);
  assert.equal(
    calls[0].url,
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-transcribe-1:generateContent"
  );
  assert.equal(new Headers(calls[0].init?.headers).get("x-goog-api-key"), "gemini-test-key");
  assert.deepEqual(sentBody(calls[0]), {
    contents: [{ parts: [{ inlineData: { mimeType: "audio/mpeg", data: "YWJj" } }] }],
  });
});

test("the language hint is forwarded and MIME types are named the way the API expects", async () => {
  for (const [name, type, expected] of [
    ["a.m4a", "audio/mp4", "audio/m4a"],
    ["a.ogg", "audio/ogg; codecs=opus", "audio/ogg"],
  ]) {
    const { calls } = await transcribe(() => transcript({ text: "ok" }), {
      file: new File([Buffer.from("abc")], name, { type }),
      fields: { language: "uk-UA" },
    });
    const body = sentBody(calls[0]);
    assert.equal(body.contents[0].parts[0].inlineData.mimeType, expected);
    assert.deepEqual(body.generationConfig, {
      audioTranscriptionConfig: { languageCodes: ["uk-UA"] },
    });
  }
});

test("parts are joined with a space and silence is an empty transcript", async () => {
  const joined = await transcribe(() =>
    transcript({ audioTranscription: { text: "Привіт." } }, null, {}, { text: "Hello. " })
  );
  assert.deepEqual(await joined.response.json(), { text: "Привіт. Hello." });
  const silent = await transcribe(() => Response.json({ candidates: [{ finishReason: "STOP" }] }));
  assert.equal(silent.response.status, 200);
  assert.deepEqual(await silent.response.json(), { text: "" });
});

test("quota, refusal, transport and size failures keep their own status", async () => {
  const quota = await transcribe(() =>
    Response.json({ error: { message: "Quota exceeded" } }, { status: 429 })
  );
  assert.equal(quota.response.status, 429);

  const blocked = await transcribe(() =>
    Response.json({ promptFeedback: { blockReason: "SAFETY" } })
  );
  assert.equal(blocked.response.status, 422);

  const broken = await transcribe(() => Promise.reject(new Error("socket /secret/path")));
  assert.equal(broken.response.status, 502);
  assert.ok(!(await broken.response.text()).includes("/secret/path"));

  const aborted = await transcribe(() => Promise.reject(new Error("aborted")), {
    signal: AbortSignal.abort(),
  });
  assert.equal(aborted.response.status, 499);

  const large = await transcribe(() => transcript({ text: "never" }), {
    file: new File([Buffer.alloc(25 * 1024 * 1024 + 1)], "a.mp3", { type: "audio/mpeg" }),
  });
  assert.equal(large.response.status, 413);
  assert.equal(large.calls.length, 0);
});

test("a refused or cut-off candidate is an error, not silence or a full transcript", async () => {
  const finished = (finishReason: string, text?: string) => () =>
    Response.json({ candidates: [{ finishReason, content: { parts: text ? [{ text }] : [] } }] });
  assert.equal((await transcribe(finished("SAFETY"))).response.status, 422);
  assert.equal((await transcribe(finished("RECITATION", "la la"))).response.status, 422);

  const cut = await transcribe(finished("MAX_TOKENS", "partial"));
  assert.equal(cut.response.status, 502);
  assert.ok(!(await cut.response.text()).includes("partial"));
});

test("a reply without a candidate is an error, and a prompt block keeps its own status", async () => {
  for (const body of [{ candidates: [] }, {}]) {
    assert.equal((await transcribe(() => Response.json(body))).response.status, 502);
  }
  const blocked = await transcribe(() =>
    Response.json({ candidates: [], promptFeedback: { blockReason: "SAFETY" } })
  );
  assert.equal(blocked.response.status, 422);
});
