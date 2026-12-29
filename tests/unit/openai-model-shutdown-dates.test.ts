import test from "node:test";
import assert from "node:assert/strict";

import {
  MODEL_LIFECYCLE_RECORDS,
  getModelLifecycleDecision,
  isModelSelectable,
} from "../../open-sse/services/modelLifecycle.ts";

// https://developers.openai.com/api/docs/deprecations as read on 2026-12-24. Left out: ids that
// another suite already covers, ids gone by October 2025 that OmniRoute never listed, and the
// "-completions" and "ft-" spellings of the same models, which no request can name.
const OPENAI_SHUTDOWNS: Record<string, string[]> = {
  "2026-05-07": ["gpt-4o-realtime-preview-2024-12-17", "gpt-4o-realtime-preview-2025-06-03"],
  "2026-09-24": [
    "sora-2",
    "sora-2-2025-10-06",
    "sora-2-2025-12-08",
    "sora-2-pro",
    "sora-2-pro-2025-10-06",
  ],
  "2026-09-28": ["babbage-002", "davinci-002", "gpt-3.5-turbo-1106", "gpt-3.5-turbo-instruct"],
  "2026-10-01": ["gpt-5.4-cyber"],
  "2026-10-23": [
    "gpt-3.5-turbo",
    "gpt-4",
    "gpt-4-0613",
    "gpt-4-1106-preview",
    "gpt-4-turbo",
    "gpt-4-turbo-2024-04-09",
    "gpt-4.1-nano",
    "gpt-4.1-nano-2025-04-14",
    "gpt-4o-2024-05-13",
    "gpt-image-1",
    "o1",
    "o1-2024-12-17",
    "o1-pro",
    "o1-pro-2025-03-19",
    "o3-mini",
    "o3-mini-2025-01-31",
    "o4-mini",
    "o4-mini-2025-04-16",
  ],
  "2026-12-01": [
    "chatgpt-image-latest",
    "gpt-image-1-mini",
    "gpt-image-1.5",
    "gpt-image-1.5-2025-12-16",
  ],
  "2026-12-11": [
    "gpt-5",
    "gpt-5-2025-08-07",
    "gpt-5-mini",
    "gpt-5-mini-2025-08-07",
    "gpt-5-nano",
    "gpt-5-nano-2025-08-07",
    "gpt-5-pro",
    "gpt-5-pro-2025-10-06",
    "o3",
    "o3-2025-04-16",
    "o3-pro",
    "o3-pro-2025-06-10",
  ],
  "2027-01-06": [
    "gpt-4o-mini-tts",
    "gpt-4o-mini-tts-2025-03-20",
    "gpt-4o-mini-tts-2025-12-15",
    "tts-1",
    "tts-1-hd",
  ],
  "2027-01-14": [
    "gpt-4.1",
    "gpt-4.1-2025-04-14",
    "gpt-4.1-mini",
    "gpt-4.1-mini-2025-04-14",
    "gpt-4o",
    "gpt-4o-2024-08-06",
    "gpt-4o-2024-11-20",
    "gpt-4o-mini",
    "gpt-4o-mini-2024-07-18",
  ],
  "2027-01-20": [
    "gpt-4o-audio",
    "gpt-4o-mini-audio",
    "gpt-4o-mini-realtime",
    "gpt-4o-mini-transcribe-2025-03-20",
    "gpt-4o-realtime",
    "gpt-audio",
    "gpt-audio-2025-08-28",
    "gpt-audio-mini",
    "gpt-audio-mini-2025-12-15",
    "gpt-realtime",
    "gpt-realtime-2025-08-28",
    "gpt-realtime-mini",
    "gpt-realtime-mini-2025-12-15",
  ],
  "2027-02-01": ["gpt-5.5-cyber-preview"],
  "2027-02-10": ["gpt-image-2", "gpt-image-2-2026-04-21"],
  "2027-02-26": [
    "gpt-4o-mini-transcribe",
    "gpt-4o-mini-transcribe-2025-12-15",
    "gpt-4o-transcribe",
    "gpt-4o-transcribe-diarize",
    "whisper-1",
  ],
  "2027-04-01": [
    "gpt-5.1",
    "gpt-5.1-2025-11-13",
    "gpt-5.3-codex",
    "gpt-5.4-nano",
    "gpt-5.4-nano-2026-03-17",
  ],
  "2027-06-01": ["gpt-live-1", "gpt-realtime-2"],
};

const ROWS = Object.entries(OPENAI_SHUTDOWNS).flatMap(([day, ids]) =>
  ids.map((id) => ({ day, id }))
);
const DAY_MS = 24 * 60 * 60 * 1000;
const AFTER_EVERY_SHUTDOWN = "2027-06-02";

test("an OpenAI model answers with a warning until its shutdown date and is refused from it on", () => {
  const wrong = ROWS.flatMap(({ day, id }) => {
    const before = getModelLifecycleDecision("openai", id, Date.parse(day) - DAY_MS).action;
    const from = getModelLifecycleDecision("openai", id, day).action;
    return before === "warn" && from === "reject" ? [] : [`${day} ${id}: ${before}, ${from}`];
  });

  assert.deepEqual(wrong, []);
});

test("OpenAI's dates do not reach the same id on another provider or on another server", () => {
  const others = [
    "azure-openai",
    "azure-ai",
    "chatgpt-web",
    "codex",
    "github",
    "opencode-zen",
    "openrouter",
  ];
  const refused = ROWS.flatMap(({ id }) => [
    ...others
      .filter((p) => getModelLifecycleDecision(p, id, AFTER_EVERY_SHUTDOWN).action !== "allow")
      .map((p) => `${p}/${id}`),
    ...["http://127.0.0.1:8000/v1", "https://llm.example.com/v1"]
      .filter(
        (url) =>
          getModelLifecycleDecision("openai", id, AFTER_EVERY_SHUTDOWN, url).action !== "allow"
      )
      .map((url) => `openai/${id} at ${url}`),
  ]);

  assert.deepEqual(refused, []);
});

test("a row suggests a Realtime API model only for another Realtime API model", () => {
  const wrong = MODEL_LIFECYCLE_RECORDS.filter(
    ({ kind, replacement }) =>
      kind !== "realtime" && /^gpt-(live|realtime)-/.test(replacement?.model ?? "")
  ).map(({ model, replacement }) => `${model} -> ${replacement?.model}`);

  assert.deepEqual(wrong, []);
});

test("the model a row suggests still answers on the day the row takes effect", () => {
  const gone = MODEL_LIFECYCLE_RECORDS.filter(
    ({ replacement, shutdownAt }) =>
      replacement &&
      !isModelSelectable(replacement.provider, replacement.model, {
        asOf: shutdownAt,
        includeDeprecated: true,
      })
  ).map(({ model, replacement }) => `${model} -> ${replacement?.model}`);

  assert.deepEqual(gone, []);
});
