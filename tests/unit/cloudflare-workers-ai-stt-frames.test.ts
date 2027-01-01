import assert from "node:assert/strict";
import test from "node:test";

import {
  cloudflareNova3ToVerboseJson,
  readCloudflareEnvelopeError,
  readCloudflareTranscript,
} from "../../open-sse/handlers/cloudflareWorkersAiTranscription.ts";

test("Cloudflare distinguishes a missing error code from a successful envelope", () => {
  for (const errors of [undefined, [], "failed", [{ code: "42" }], [{ code: Infinity }]]) {
    assert.deepEqual(readCloudflareEnvelopeError({ success: false, errors }), { code: null });
  }
  const errors = [null, { code: 0, message: "first" }, { code: 42 }];
  assert.deepEqual(readCloudflareEnvelopeError({ success: false, errors }), { code: 0 });
  assert.equal(readCloudflareEnvelopeError({ success: true, errors }), undefined);
  assert.equal(readCloudflareEnvelopeError(null), undefined);
});

test("plain and verbose transcripts agree when the first alternative is unusable", () => {
  for (const data of [
    null,
    { results: { channels: [null] } },
    { results: { channels: [{ alternatives: [{ transcript: 42 }, { transcript: "other" }] }] } },
  ]) {
    assert.equal(readCloudflareTranscript(data), "");
    assert.deepEqual(cloudflareNova3ToVerboseJson(data, ""), {
      task: "transcribe",
      text: "",
      words: [],
      segments: [],
      duration: 0,
    });
  }
});

test("unwrapped Nova results retain zero usage and prefer the requested language", () => {
  const alternative = { transcript: "Bonjour", detected_language: "fr" };
  const data = { results: { channels: [{ alternatives: [alternative] }] }, usage: { neurons: 0 } };
  assert.equal(readCloudflareTranscript(data), "Bonjour");
  const automatic = cloudflareNova3ToVerboseJson(data, "");
  assert.equal(automatic.language, "fr");
  assert.deepEqual(automatic.usage, { neurons: 0 });
  assert.equal(cloudflareNova3ToVerboseJson(data, "fr-CA").language, "fr-CA");
});

test("a missing first label does not introduce a leading space in a speaker run", () => {
  const words = [
    { word: null, start: 0, end: NaN, speaker: 0 },
    { word: "hello", punctuated_word: "Hello!", start: 0.1, end: 1, speaker: 0 },
    { word: "yes", punctuated_word: "", start: 1, end: 2, speaker: Infinity },
  ];
  const result = cloudflareNova3ToVerboseJson(
    { results: { channels: [{ alternatives: [{ words }] }] } },
    ""
  );
  assert.deepEqual(result.words[0], { word: "", start: 0, end: 0, speaker: 0 });
  assert.deepEqual(result.segments, [
    { id: 0, start: 0, end: 1, text: "Hello!", speaker: 0 },
    { id: 1, start: 1, end: 2, text: "yes" },
  ]);
  assert.equal(result.num_speakers, 1);
  assert.equal(result.duration, 2);
});
