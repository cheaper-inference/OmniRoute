// Poll loops take their timing from the request body, so the server bounds it, and every
// poll loop stops when the client aborts. Each case drives a real dispatcher with a stubbed
// provider that always answers "pending".
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-poll-clamp-full-"));

const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
const { handleMusicGeneration } = await import("../../open-sse/handlers/musicGeneration.ts");
const dbCore = await import("../../src/lib/db/core.ts");

// Release the DB singleton so the runner can exit.
test.after(() => {
  dbCore.resetDbInstance();
});

const originalFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test("clampPollBody floors the interval, caps the timeout and leaves everything else alone", async () => {
  const { clampPollBody } = await import("../../open-sse/utils/pollOptions.ts");
  assert.deepEqual(
    clampPollBody({ poll_interval_ms: 1, timeout_ms: 1e12, poll_timeout_ms: 1e12 }),
    {
      poll_interval_ms: 500,
      timeout_ms: 600000,
      poll_timeout_ms: 600000,
    }
  );
  // The interval ceiling stays with pollBounds.ts (30 s, 2 min for video); this only floors it.
  assert.equal(clampPollBody({ poll_interval_ms: 90_000 }).poll_interval_ms, 90_000);
  assert.equal(clampPollBody({ timeout_ms: 1e12 }, 1800000).timeout_ms, 1800000);
  // A short timeout only shortens the caller's own wait: kept as sent.
  assert.equal(clampPollBody({ timeout_ms: 5 }).timeout_ms, 5);
  // In-range values, junk and unrelated fields are not touched.
  const body = { poll_interval_ms: 2000, timeout_ms: 90000, prompt: "p", n: 2 };
  assert.deepEqual(clampPollBody(body), body);
  for (const junk of [0, -4, "abc", {}, null, NaN]) {
    assert.deepEqual(clampPollBody({ poll_interval_ms: junk, timeout_ms: junk }), {
      poll_interval_ms: junk,
      timeout_ms: junk,
    });
  }
  assert.equal(clampPollBody({ poll_interval_ms: "1" }).poll_interval_ms, 500);
  // The caller's object is not modified.
  const original = { poll_interval_ms: 1 };
  clampPollBody(original);
  assert.equal(original.poll_interval_ms, 1);
});

test("clampPollBody leaves a poll value that is neither a number nor a string as sent", async () => {
  const { clampPollBody } = await import("../../open-sse/utils/pollOptions.ts");
  // Number() on this object throws a TypeError.
  const hostile = { toString: null, valueOf: null };
  const body = { poll_interval_ms: hostile, timeout_ms: hostile, poll_timeout_ms: hostile };
  assert.equal(clampPollBody(body), body);
  // Number([1]) and Number(true) are 1: neither is a poll interval.
  for (const notMs of [[1], true]) {
    assert.deepEqual(clampPollBody({ poll_interval_ms: notMs }), { poll_interval_ms: notMs });
  }
});

type Site = {
  name: string;
  run: (body: Record<string, unknown>, signal: AbortSignal) => Promise<unknown>;
  created: unknown;
  pending: unknown;
};

const image = (model: string) => (body: Record<string, unknown>, signal: AbortSignal) =>
  handleImageGeneration({
    body: { model, prompt: "p", ...body },
    credentials: { apiKey: "k" },
    log: null,
    signal,
  });
const video = (model: string) => (body: Record<string, unknown>, signal: AbortSignal) =>
  handleVideoGeneration({
    body: { model, prompt: "p", ...body },
    credentials: { apiKey: "k" },
    log: null,
    signal,
  });
const music = (model: string) => (body: Record<string, unknown>, signal: AbortSignal) =>
  handleMusicGeneration({
    body: { model, prompt: "p", ...body },
    credentials: { apiKey: "k" },
    log: null,
    signal,
  });

const kieCreated = { code: 200, data: { taskId: "t1" } };
const kiePending = { code: 200, data: { state: "waiting" } };

const sites: Site[] = [
  {
    name: "black-forest-labs image",
    run: image("black-forest-labs/flux-kontext-pro"),
    created: { id: "t1", polling_url: "https://api.bfl.ai/poll/t1" },
    pending: { status: "Pending" },
  },
  {
    name: "magnific image",
    run: image("magnific/realism"),
    created: { data: { task_id: "t1", status: "CREATED" } },
    pending: { data: { task_id: "t1", status: "IN_PROGRESS" } },
  },
  {
    name: "nanobanana image",
    run: image("nanobanana/nanobanana-flash"),
    created: { code: 200, data: { taskId: "t1" } },
    pending: { code: 200, data: { successFlag: 0 } },
  },
  {
    name: "kie image",
    run: image("kie/google-imagen/nano-banana-pro"),
    created: kieCreated,
    pending: kiePending,
  },
  { name: "kie music", run: music("kie/suno-v4.0"), created: kieCreated, pending: kiePending },
  { name: "kie video", run: video("kie/veo/veo-3-1"), created: kieCreated, pending: kiePending },
  {
    name: "minimax video",
    run: video("minimax/MiniMax-Hailuo-02"),
    created: { task_id: "t1", base_resp: { status_code: 0 } },
    pending: { task_id: "t1", status: "Processing", base_resp: { status_code: 0 } },
  },
];

// Every poll answers "pending". A runaway loop is ended by a network error so a failing run
// cannot spin for the whole caller timeout.
function stubProvider(site: Site, counter: { polls: number }) {
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    if (init.method === "POST") return Response.json(site.created);
    counter.polls += 1;
    if (counter.polls > 600) throw new Error("runaway poll loop");
    return Response.json(site.pending);
  }) as typeof fetch;
}

const settle = (pending: Promise<unknown>, ms: number) =>
  Promise.race([
    pending.catch((err) => ({ threw: String(err) })),
    new Promise((resolve) => setTimeout(() => resolve("still polling"), ms)),
  ]);

for (const site of sites) {
  test(`${site.name}: polling does not go faster than the interval floor`, async () => {
    const counter = { polls: 0 };
    stubProvider(site, counter);
    const controller = new AbortController();
    const pending = site.run({ poll_interval_ms: 1, timeout_ms: 3_600_000 }, controller.signal);
    await new Promise((resolve) => setTimeout(resolve, 400));
    const polls = counter.polls;
    controller.abort();
    await settle(pending, 6000);
    assert.ok(polls <= 2, `${polls} polls in 400 ms for poll_interval_ms: 1`);
  });

  test(`${site.name}: polling stops when the client aborts`, async () => {
    const counter = { polls: 0 };
    stubProvider(site, counter);
    const controller = new AbortController();
    const pending = site.run({ poll_interval_ms: 600, timeout_ms: 3_600_000 }, controller.signal);
    await new Promise((resolve) => setTimeout(resolve, 300));
    controller.abort();
    const atAbort = counter.polls;
    const result = await settle(pending, 1500);
    assert.notEqual(result, "still polling", "the poll loop kept running after the client aborted");
    assert.equal((result as { status?: number }).status, 499, JSON.stringify(result));
    assert.equal(counter.polls, atAbort, "no polls after the abort");
  });
}

// The client leaves while a KIE status read is in flight: the aborted fetch has no status, and
// it must still end as the same 499 as an abort between polls, not as a 502.
for (const site of sites.filter((entry) => entry.name.startsWith("kie "))) {
  test(`${site.name}: an abort during a status read answers 499`, async () => {
    let polls = 0;
    globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
      if (init.method === "POST") return Response.json(site.created);
      polls += 1;
      return new Promise<Response>((_resolve, reject) => {
        const fail = () =>
          reject(Object.assign(new Error("This operation was aborted"), { name: "AbortError" }));
        if (init.signal?.aborted) fail();
        init.signal?.addEventListener("abort", fail, { once: true });
      });
    }) as typeof fetch;
    const controller = new AbortController();
    const pending = site.run({ poll_interval_ms: 600, timeout_ms: 3_600_000 }, controller.signal);
    const deadline = Date.now() + 2000;
    while (polls === 0 && Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
    assert.equal(polls, 1, "the status read started");
    controller.abort();
    const result = await settle(pending, 1500);
    assert.equal((result as { status?: number }).status, 499, JSON.stringify(result));
  });
}

test("renderhour speech: polling does not go faster than the interval floor", async () => {
  const { handleAudioSpeech } = await import("../../open-sse/handlers/audioSpeech.ts");
  let polls = 0;
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    if (init.method === "POST") {
      return Response.json({ id: "job-1", status: "queued", outputs: [] }, { status: 201 });
    }
    polls += 1;
    return Response.json({ id: "job-1", status: "running", outputs: [] });
  }) as typeof fetch;
  const pending = handleAudioSpeech({
    body: {
      model: "renderhour/eleven-v4",
      input: "hello",
      poll_interval_ms: 1,
      timeout_ms: 1500,
    },
    credentials: { accessToken: "rhat_x" },
  });
  await new Promise((resolve) => setTimeout(resolve, 400));
  const atCheck = polls;
  await pending;
  assert.ok(atCheck <= 2, `${atCheck} polls in 400 ms for poll_interval_ms: 1`);
});

test("stability creative upscale: polling stops when the client aborts and the timeout is capped", async () => {
  const { handleImageUpscale } = await import("../../open-sse/handlers/imageUpscale.ts");
  const png =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";
  let polls = 0;
  const fetchImpl = (async (url: unknown, init: RequestInit = {}) => {
    if (String(url).includes("/upscale/creative")) return Response.json({ id: "job-1" });
    polls += 1;
    if (polls > 50) throw new Error("runaway poll loop");
    if (init.signal?.aborted) throw new Error("aborted");
    return new Response(null, { status: 202 });
  }) as unknown as typeof fetch;
  const controller = new AbortController();
  const pending = handleImageUpscale({
    body: { model: "stability-ai/creative", image: png, prompt: "a cat", timeout_ms: 3_600_000 },
    credentials: { apiKey: "sk-test" },
    fetchImpl,
    signal: controller.signal,
  });
  await new Promise((resolve) => setTimeout(resolve, 500));
  controller.abort();
  const atAbort = polls;
  const result = await settle(pending, 1500);
  assert.notEqual(result, "still polling", "the poll loop kept running after the client aborted");
  assert.equal((result as { status?: number }).status, 499, JSON.stringify(result));
  assert.equal(polls, atAbort, "no polls after the abort");
});

test("renderhour image: an abort ends the wait at once, not after the poll interval", async () => {
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    if (init.signal?.aborted) throw new Error("aborted");
    if (init.method === "POST") {
      return Response.json({ id: "job-1", status: "queued", outputs: [] }, { status: 201 });
    }
    return Response.json({ id: "job-1", status: "running", outputs: [] });
  }) as typeof fetch;
  const controller = new AbortController();
  const pending = image("renderhour/nano-banana-pro")(
    { poll_interval_ms: 30_000, timeout_ms: 3_600_000 },
    controller.signal
  );
  await new Promise((resolve) => setTimeout(resolve, 300));
  controller.abort();
  const result = await settle(pending, 1500);
  assert.notEqual(result, "still polling", "the request stayed open for a whole poll interval");
});

test("control: a task that finishes on the first poll still succeeds", async () => {
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) =>
    init.method === "POST"
      ? Response.json(kieCreated)
      : Response.json({
          code: 200,
          data: {
            state: "success",
            resultJson: JSON.stringify({ resultUrls: ["https://cdn.example.com/a.mp3"] }),
          },
        })) as typeof fetch;
  const result = (await music("kie/suno-v4.0")(
    { poll_interval_ms: 600 },
    new AbortController().signal
  )) as {
    success: boolean;
    error?: string;
  };
  assert.equal(result.success, true, result.error);
});
