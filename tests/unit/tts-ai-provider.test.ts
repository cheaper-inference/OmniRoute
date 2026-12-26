import assert from "node:assert/strict";
import test from "node:test";

import { AUDIO_SPEECH_PROVIDERS } from "@omniroute/open-sse/config/audioRegistry.ts";
import { isNoSameConnectionReplayResponse } from "@omniroute/open-sse/utils/noReplayResponse.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { validateProviderApiKey } from "@/lib/providers/validation.ts";

import { assertMediaWave } from "./_helpers/mediaProviderWave.ts";
import {
  header,
  isNeverReplayed,
  scriptUpstream,
  sentBody,
  shortenTimeouts,
  skipLongWaits,
  unanswered,
  unfinished,
  type Reply,
} from "./_helpers/scriptedUpstream.ts";
import {
  API_KEY,
  assertSafeFailures,
  audioReply,
  errorMessage,
  speak,
  voiceWave,
} from "./_helpers/voiceProviders.ts";

const CREATE_URL = "https://api.tts.ai/v1/tts/";
const RESULT_URL = "https://api.tts.ai/v1/speech/results/?uuid=job-1";
const FILE_URL = "https://api.tts.ai/static/downloads/job-1/output.mp3";
const CREATED = { uuid: "job-1", job_id: "queue-1", status: "queued", credits_used: 11 };
const WORKING = { status: "processing" };
const DONE = { status: "completed", result_url: FILE_URL };

test.after(resetDbInstance);

test("TTS.ai is a voice provider with a monthly allowance", () => {
  assertMediaWave([
    voiceWave(
      "tts-ai",
      { tts: { url: CREATE_URL, authHeader: "bearer", format: "tts-ai-tts" } },
      { amount: 10_000, unit: "characters", period: "month" }
    ),
  ]);
  assert.deepEqual(
    AUDIO_SPEECH_PROVIDERS["tts-ai"].models.map(({ id }) => id),
    ["kokoro", "piper", "vits", "melotts"]
  );
});

test("TTS.ai speech is a job whose file is the answer", async (t) => {
  skipLongWaits(t);
  const logged: string[] = [];
  t.mock.method(console, "log", (line: string) => logged.push(line));
  const calls = scriptUpstream(t, CREATED, WORKING, DONE, audioReply());

  const response = await speak({ model: "tts-ai/kokoro" });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "audio/mpeg");
  assert.equal(await response.text(), "audio");

  const bearer = `Bearer ${API_KEY}`;
  assert.deepEqual(
    calls.map((call) => [call.init.method, call.url, header(call, "Authorization")]),
    [
      ["POST", CREATE_URL, bearer],
      ["GET", RESULT_URL, bearer],
      ["GET", RESULT_URL, bearer],
      ["GET", FILE_URL, null],
    ]
  );
  assert.ok(calls.every(({ init }) => init.redirect === "error"));
  assert.deepEqual(calls.map(isNeverReplayed), [true, false, false, false]);
  assert.deepEqual(sentBody(calls[0]), {
    text: "Hello",
    model: "kokoro",
    voice: "af_bella",
    format: "mp3",
  });
  assert.ok(logged.some((line) => line.includes("created task job-1")));
});

test("TTS.ai gets the options of the speech request", async (t) => {
  skipLongWaits(t);
  const calls = scriptUpstream(t, CREATED, DONE, audioReply("application/octet-stream"));
  const response = await speak({
    model: "tts-ai/piper",
    voice: "narrator",
    response_format: "wav",
    speed: 3,
    language: "pt-BR",
    instructions: "Slowly",
  });
  assert.equal(response.headers.get("content-type"), "audio/wav");
  assert.deepEqual(sentBody(calls[0]), {
    text: "Hello",
    model: "piper",
    voice: "narrator",
    format: "wav",
    speed: 2,
    language: "pt",
    instructions: "Slowly",
  });
});

test("what TTS.ai cannot do is refused before any call", async (t) => {
  const calls = scriptUpstream(t, CREATED);
  for (const [options, expected] of [
    [{ model: "tts-ai/kokoro", response_format: "opus" }, /must be one of: mp3, wav, flac, ogg/],
    [{ model: "tts-ai/piper" }, /voice/],
  ] as [Record<string, unknown>, RegExp][]) {
    const response = await speak(options);
    assert.equal(response.status, 400);
    assert.match(await errorMessage(response), expected);
  }
  assert.equal(calls.length, 0);
});

test("a TTS.ai refusal keeps only what is safe to show", (t) =>
  assertSafeFailures(t, () => speak({ model: "tts-ai/kokoro" }), {
    status: 402,
    body: { error: { code: "insufficient_credits", message: "Not enough characters." } },
    message: "Not enough characters.",
  }));

test("TTS.ai is asked again when a status check gets no answer", async (t) => {
  skipLongWaits(t);
  const limits: number[] = [];
  t.mock.method(AbortSignal, "timeout", (ms: number) => {
    limits.push(ms);
    return new AbortController().signal;
  });
  scriptUpstream(
    t,
    CREATED,
    Response.json({ error: { message: "Too many requests" } }, { status: 429 }),
    new Response("loading", { status: 503 }),
    new TypeError("fetch failed"),
    new Response("<html>Down for maintenance</html>"),
    DONE,
    audioReply()
  );
  assert.equal((await speak({ model: "tts-ai/kokoro" })).status, 200);
  // One status check that hangs cannot use up the five minutes.
  assert.deepEqual(limits.slice(2, -1), Array(5).fill(10_000));
});

/** What fetch throws when nobody listens, so nothing was sent. */
const refusedConnection = Object.assign(new TypeError("fetch failed"), {
  cause: Object.assign(new Error("connect ECONNREFUSED"), { code: "ECONNREFUSED" }),
});

for (const [failure, isPaid, ...replies] of [
  ["the job fails", true, CREATED, { status: "failed" }],
  ["the file cannot be reached", true, CREATED, DONE, refusedConnection],
  ["the server fails", true, new Response("", { status: 500 })],
  ["nobody answers", false, refusedConnection],
  ["the rate limit is hit", false, new Response("", { status: 429 })],
] as [string, boolean, ...Reply[]][]) {
  test(`a combo ${isPaid ? "never pays TTS.ai twice" : "may ask TTS.ai again"} when ${failure}`, async (t) => {
    skipLongWaits(t);
    scriptUpstream(t, ...replies);
    const response = await speak({ model: "tts-ai/kokoro" });
    assert.ok(response.status >= 429);
    assert.equal(isNoSameConnectionReplayResponse(response), isPaid);
  });
}

const refusal = (message: string, status: number) =>
  Response.json({ error: { message } }, { status });
const fileAt = (result_url: string) => ({ status: "completed", result_url });

for (const [problem, status, message, ...replies] of [
  ["a refused status check", 403, "Not your job", refusal("Not your job", 403)],
  ["a failed job", 502, "Voice not found", { status: "failed", error: "Voice not found" }],
  ["a lost connection", 502, "tts-ai request failed", DONE, new Error(`10.0.0.9 ${API_KEY}`)],
  ["a missing address", 502, "tts-ai returned no tts.ai file", { status: "completed" }],
  ["a plain address", 502, "tts-ai returned no tts.ai file", fileAt("http://api.tts.ai/a.mp3")],
  ["another host", 502, "tts-ai returned no tts.ai file", fileAt("https://tts.ai.example.com/a")],
  ["a similar host", 502, "tts-ai returned no tts.ai file", fileAt("https://not-tts.ai/a.mp3")],
  ["a lost file", 502, "tts-ai file returned HTTP 404", DONE, new Response("", { status: 404 })],
  ["a page", 502, "tts-ai returned a non-audio response", DONE, audioReply("text/html")],
  ["an empty file", 502, "tts-ai returned no audio", DONE, new Response(null)],
] as [string, number, string, ...Reply[]][]) {
  test(`TTS.ai: ${problem} is reported with the job number`, async (t) => {
    skipLongWaits(t);
    const calls = scriptUpstream(t, CREATED, ...replies);
    const response = await speak({ model: "tts-ai/kokoro" });
    assert.deepEqual(
      [response.status, await errorMessage(response)],
      [status, `${message} [task job-1]`]
    );
    assert.equal(calls.length, replies.length + 1);
  });
}

const audio = { headers: { "Content-Type": "audio/mpeg" } };

for (const [step, ...replies] of [
  ["a request that is never answered", unanswered],
  ["an answer that never ends", unfinished('{"uuid":')],
  ["a status check that is never answered", CREATED, unanswered],
  ["a status answer that never ends", CREATED, unfinished("{")],
  ["a file that is never sent", CREATED, DONE, unanswered],
  ["a file that never ends", CREATED, DONE, unfinished("ID3", audio)],
] as [string, ...Reply[]][]) {
  test(`TTS.ai: ${step} ends at the time limit`, async (t) => {
    skipLongWaits(t);
    shortenTimeouts(t);
    const calls = scriptUpstream(t, ...replies);
    const response = await speak({ model: "tts-ai/kokoro" });
    const task = replies.length > 1 ? " [task job-1]" : "";
    assert.deepEqual(
      [response.status, await errorMessage(response)],
      [504, `tts-ai request timed out${task}`]
    );
    assert.equal(calls.length, replies.length);
  });
}

test("the wait between TTS.ai status checks ends with the time limit", async (t) => {
  shortenTimeouts(t);
  const { setTimeout: wait } = globalThis;
  t.mock.method(globalThis, "setTimeout", (done: () => void, ms: number) => wait(done, ms * 1_000));
  const calls = scriptUpstream(t, CREATED, WORKING);
  const response = await speak({ model: "tts-ai/kokoro" });
  assert.deepEqual(
    [response.status, await errorMessage(response)],
    [504, "tts-ai request timed out [task job-1]"]
  );
  assert.equal(calls.length, 1);
});

test("a TTS.ai key is checked with the voice list", async (t) => {
  const calls = scriptUpstream(
    t,
    { voices: [], total: 0 },
    new Response(null, { status: 401 }),
    new Response(null, { status: 500 })
  );
  const check = async () => {
    const { valid, error } = await validateProviderApiKey({ provider: "tts-ai", apiKey: API_KEY });
    return [valid, error];
  };
  assert.deepEqual(await check(), [true, null]);
  assert.deepEqual(await check(), [false, "Invalid API key"]);
  assert.equal((await check())[0], false);
  assert.deepEqual([calls[0].init.method, calls[0].url], ["GET", "https://api.tts.ai/v1/voices/"]);
  assert.equal(header(calls[0], "Authorization"), `Bearer ${API_KEY}`);
});
