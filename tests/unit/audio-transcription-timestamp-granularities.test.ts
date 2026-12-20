import test from "node:test";
import assert from "node:assert/strict";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { handleAudioTranscription } from "../../open-sse/handlers/audioTranscription.ts";

test.after(() => resetDbInstance());

const cases: {
  name: string;
  format?: string;
  fields: [string, string][];
  expected: string[];
}[] = [
  {
    name: "forwards both repeated bracketed values",
    format: "verbose_json",
    fields: [
      ["timestamp_granularities[]", "word"],
      ["timestamp_granularities[]", "segment"],
    ],
    expected: ["word", "segment"],
  },
  {
    name: "forwards repeated unbracketed values under the canonical field name",
    format: "verbose_json",
    fields: [
      ["timestamp_granularities", "segment"],
      ["timestamp_granularities", "word"],
    ],
    expected: ["segment", "word"],
  },
  {
    name: "normalizes comma-separated values and deduplicates across both spellings",
    format: "verbose_json",
    fields: [
      ["timestamp_granularities[]", " WORD, invalid, "],
      ["timestamp_granularities", "segment, word, Segment"],
    ],
    expected: ["word", "segment"],
  },
  {
    name: "omits granularities if all values are unsupported",
    format: "verbose_json",
    fields: [["timestamp_granularities[]", "invalid"]],
    expected: [],
  },
  {
    name: "omits the field when no granularity was requested",
    format: "verbose_json",
    fields: [],
    expected: [],
  },
  {
    name: "omits granularities for explicit json",
    format: "json",
    fields: [["timestamp_granularities[]", "word"]],
    expected: [],
  },
  {
    name: "omits granularities when the response format is unspecified",
    fields: [["timestamp_granularities[]", "word"]],
    expected: [],
  },
];

for (const { name, format, fields, expected } of cases) {
  test(`OpenAI-compatible transcription ${name}`, async (t) => {
    const audioBytes = new Uint8Array([0, 1, 2, 255]);
    const formData = new FormData();
    formData.set("file", new File([audioBytes], "clip.wav", { type: "audio/wav" }));
    formData.set("model", "groq/whisper-large-v3");
    formData.set("language", "pt");
    formData.set("prompt", "meeting");
    formData.set("temperature", "0.1");
    if (format !== undefined) formData.set("response_format", format);
    for (const [key, value] of fields) formData.append(key, value);

    const requests: Request[] = [];
    t.mock.method(globalThis, "fetch", async (url: string, options: RequestInit) => {
      requests.push(new Request(url, options));
      return Response.json({ text: "hello" });
    });

    const response = await handleAudioTranscription({ formData, credentials: { apiKey: "test" } });

    assert.equal(response.status, 200);
    assert.equal(requests.length, 1);
    const multipart = await requests[0].formData();
    assert.deepEqual(multipart.getAll("model"), ["whisper-large-v3"]);
    assert.deepEqual(multipart.getAll("language"), ["pt"]);
    assert.deepEqual(multipart.getAll("prompt"), ["meeting"]);
    assert.deepEqual(multipart.getAll("temperature"), ["0.1"]);
    assert.deepEqual(multipart.getAll("response_format"), format ? [format] : []);

    const file = multipart.get("file");
    assert.ok(file instanceof File);
    assert.equal(file.name, "clip.wav");
    assert.equal(file.type, "audio/wav");
    assert.deepEqual(new Uint8Array(await file.arrayBuffer()), audioBytes);

    assert.deepEqual(multipart.getAll("timestamp_granularities[]"), expected);
    assert.equal(multipart.has("timestamp_granularities"), false);
  });
}
