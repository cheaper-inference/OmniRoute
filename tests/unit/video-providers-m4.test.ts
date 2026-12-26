import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import { VIDEO_PROVIDERS, parseVideoModel } from "@omniroute/open-sse/config/videoRegistry.ts";
import { handleVideoGeneration } from "@omniroute/open-sse/handlers/videoGeneration.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "@omniroute/open-sse/utils/proxyFetchTransportSupport.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { validateProviderApiKey } from "@/lib/providers/validation.ts";
import { waitForCallLogSaves } from "@/lib/usage/callLogs.ts";
import { VIDEO_PROVIDER_IDS, getProviderById } from "@/shared/constants/providers.ts";

import { assertRiskNoticeWave } from "./_helpers/freeProviderWave.ts";
import { assertMediaWave } from "./_helpers/mediaProviderWave.ts";

const apiKey = "fixture-value";
const stackDetail = "Upstream failed\n    at run (/srv/app/index.js:10:5)";
const VIDU = "https://api.vidu.com/ent/v2";
const VAROSITY = "https://varosity.ai/api/v1";

test.after(async () => {
  await waitForCallLogSaves(10_000);
  resetDbInstance();
});

type Answer = Response | Record<string, unknown> | ((init: RequestInit) => Promise<Response>);
interface Outcome {
  success: boolean;
  status?: number;
  error?: string;
  data?: { data: unknown };
}

const { setTimeout: realSetTimeout } = globalThis;

/** Calls `end` once the request's own signal aborts. The test gives up after 2 s. */
function hang({ signal }: RequestInit, end: (reason: unknown) => void) {
  const giveUp = realSetTimeout(() => end(new Error("still open after 2 s")), 2_000);
  signal?.addEventListener("abort", () => {
    clearTimeout(giveUp);
    end(signal.reason);
  });
}

/** A request the provider never answers. */
const unanswered = (init: RequestInit) =>
  new Promise<Response>((_resolve, reject) => hang(init, reject));

/** A 200 whose headers arrive and whose body never ends. */
const unfinished = async (init: RequestInit) =>
  new Response(
    new ReadableStream({
      start: (controller) => hang(init, (reason) => controller.error(reason)),
    })
  );

/** Runs one generation against scripted answers. A wait of a second or more ends at once. */
async function generate(
  t: TestContext,
  body: Record<string, unknown>,
  answers: Answer[],
  signal?: AbortSignal
) {
  const calls: { url: string; init: RequestInit }[] = [];
  const logged: string[] = [];
  const waits: number[] = [];
  const fetchMock = t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    calls.push({ url: String(url), init });
    const answer = answers.length > 1 ? answers.shift() : answers[0];
    if (typeof answer === "function") return answer(init);
    return answer instanceof Response ? answer.clone() : Response.json(answer);
  });
  const timerMock = t.mock.method(globalThis, "setTimeout", (callback: () => void, ms = 0) => {
    waits.push(ms);
    if (ms < 1_000) return realSetTimeout(callback, ms);
    callback();
    return 0;
  });
  try {
    const result = await handleVideoGeneration({
      body: { prompt: "a boat", ...body },
      credentials: { apiKey },
      log: { info: (...line: string[]) => logged.push(line.join(" ")) },
      signal,
    });
    return { result: result as Outcome, calls, logged, waits };
  } finally {
    timerMock.mock.restore();
    fetchMock.mock.restore();
  }
}

const sentBody = ({ init }: { init: RequestInit }) => JSON.parse(String(init.body));

function assertOwnHostCalls(
  calls: { url: string; init: RequestInit }[],
  expected: [method: string, url: string][],
  authorization: string
) {
  assert.deepEqual(
    calls.map(({ url, init }) => [init.method, url]),
    expected
  );
  for (const { init } of calls) {
    assert.equal(new Headers(init.headers).get("Authorization"), authorization);
    assert.equal(init.redirect, "error");
    // The create may already be billed when a connection drops, so only it is never sent again.
    const { [PROXY_FETCH_NO_REPLAY]: noReplay = false } = init as FetchWithDispatcherOptions;
    assert.equal(noReplay, init.method === "POST");
  }
}

test("M4 registers its video endpoints, models and terms", () => {
  assertMediaWave([
    {
      id: "vidu",
      alias: "vidu",
      collection: "APIKEY_PROVIDERS",
      endpoints: { video: { url: VIDU, authHeader: "token", format: "vidu-video" } },
      hasFree: false,
    },
    {
      id: "varosity",
      alias: "varosity",
      collection: "APIKEY_PROVIDERS",
      endpoints: { video: { url: VAROSITY, authHeader: "bearer", format: "varosity-video" } },
      hasFree: true,
      quota: [{ kind: "video", amount: 1.5, unit: "usd", period: "once" }],
    },
  ]);
  assert.deepEqual(
    VIDEO_PROVIDERS.vidu.models.map(({ id }) => id),
    ["viduq3-pro", "viduq3-turbo", "viduq3-pro-fast", "viduq4-preview"]
  );
  for (const id of ["vidu", "varosity"]) assert.ok(VIDEO_PROVIDER_IDS.has(id), id);
  // Both list veo-3.1; the unprefixed id keeps the provider it had.
  assert.equal(parseVideoModel("veo-3.1").provider, "renderhour");
  assert.match(
    getProviderById("varosity")?.freeNote ?? "",
    /one per company email domain.*gives access to other companies' video models, and we found no public agreement/
  );
  assertRiskNoticeWave([
    { id: "vidu", tos: "caution" },
    { id: "varosity", tos: "caution", riskNotice: "unofficial-service" },
  ]);
});

test("Vidu turns text into a video on its own host", async (t) => {
  const { result, calls, logged } = await generate(
    t,
    { model: "vidu/viduq3-turbo", duration: 5, resolution: "720p", aspect_ratio: "9:16", seed: 7 },
    [
      { task_id: "task-1", state: "created" },
      { id: "task-1", state: "processing", creations: [] },
      { id: "task-1", state: "success", creations: [{ url: "https://cdn.example.com/a.mp4" }] },
    ]
  );
  const poll: [string, string] = ["GET", `${VIDU}/tasks/task-1/creations`];
  assertOwnHostCalls(calls, [["POST", `${VIDU}/text2video`], poll, poll], `Token ${apiKey}`);
  assert.deepEqual(sentBody(calls[0]), {
    model: "viduq3-turbo",
    prompt: "a boat",
    duration: 5,
    resolution: "720p",
    aspect_ratio: "9:16",
    seed: 7,
  });
  assert.equal(result.success, true, result.error);
  assert.deepEqual(result.data.data, [{ url: "https://cdn.example.com/a.mp4", format: "mp4" }]);
  assert.ok(logged.at(-1)?.endsWith("created task task-1"), logged.join("\n"));
});

test("Vidu sends an image to its image route, which has no aspect ratio", async (t) => {
  const { calls } = await generate(
    t,
    { model: "vidu/viduq3-pro-fast", image: "data:image/png;base64,QQ==", aspect_ratio: "16:9" },
    [
      { task_id: "task-2", state: "created" },
      { state: "success", creations: [{ url: "https://cdn.example.com/b.mp4" }] },
    ]
  );
  assert.equal(calls[0].url, `${VIDU}/img2video`);
  assert.deepEqual(sentBody(calls[0]), {
    model: "viduq3-pro-fast",
    prompt: "a boat",
    images: ["data:image/png;base64,QQ=="],
  });
});

test("Vidu refuses requests outside the documented limits before any call", async (t) => {
  for (const body of [
    { model: "vidu/viduq3-pro-fast" },
    { model: "vidu/viduq3-pro", duration: 17 },
    { model: "vidu/viduq4-preview", duration: 2 },
    { model: "vidu/viduq3-pro", resolution: "4K" },
    { model: "vidu/viduq3-pro", aspect_ratio: "21:9" },
    { model: "vidu/unknown" },
  ]) {
    const { result, calls } = await generate(t, body, [{}]);
    assert.equal(result.status, 400, JSON.stringify(body));
    assert.match(result.error, /Vidu/);
    assert.equal(calls.length, 0);
  }
});

test("Vidu reports a failed task by its code and never returns the refused body", async (t) => {
  const model = "vidu/viduq3-pro";
  const failed = await generate(t, { model }, [
    { task_id: "task-3", state: "created" },
    { state: "failed", err_code: "TaskPromptPolicyViolation", creations: [] },
  ]);
  assert.equal(failed.result.status, 502);
  assert.match(failed.result.error, /TaskPromptPolicyViolation.* \[task task-3\]$/);

  const refused = await generate(t, { model }, [new Response(`trace ${apiKey}`, { status: 403 })]);
  assert.equal(refused.result.status, 403);
  assert.equal(refused.result.error, "Vidu video create failed (HTTP 403)");
});

test("polling backs off on 503 and stops at the time limit", async (t) => {
  const model = "vidu/viduq3-pro";
  const retried = await generate(t, { model }, [
    { task_id: "task-4", state: "created" },
    new Response("busy", { status: 503 }),
    { state: "success", creations: [{ url: "https://cdn.example.com/c.mp4" }] },
  ]);
  assert.equal(retried.result.success, true, retried.result.error);
  assert.equal(retried.calls.length, 3);

  const late = await generate(t, { model, timeout_ms: 5 }, [
    { task_id: "task-5", state: "queueing" },
  ]);
  assert.equal(late.result.status, 504);
});

test("a create request that is never answered ends at the time limit", async (t) => {
  const { result, calls } = await generate(t, { model: "vidu/viduq3-pro", timeout_ms: 300 }, [
    unanswered,
  ]);
  assert.deepEqual([result.status, result.error], [504, "Vidu video request timed out"]);
  assert.equal(calls.length, 1);
});

test("a create answer whose body never ends stops at the time limit", async (t) => {
  const { result, calls } = await generate(t, { model: "vidu/viduq3-pro", timeout_ms: 300 }, [
    unfinished,
  ]);
  assert.deepEqual([result.status, result.error], [504, "Vidu video request timed out"]);
  assert.equal(calls.length, 1);
});

test("a status check that is never answered ends at the time limit", async (t) => {
  const { result, calls } = await generate(
    t,
    { model: "varosity/ltx-video", timeout_ms: 1_000, poll_interval_ms: 10 },
    [{ ok: true, jobId: "job-4", status: "queued" }, unanswered]
  );
  assert.deepEqual(
    [result.status, result.error],
    [504, "Varosity video request timed out [task job-4]"]
  );
  assert.equal(calls.length, 2);
});

test("a cancel during a status check returns the cancelled result", async (t) => {
  const client = new AbortController();
  const { result, calls } = await generate(
    t,
    { model: "vidu/viduq3-pro" },
    [
      { task_id: "task-6", state: "created" },
      (init) => {
        const open = unanswered(init);
        client.abort();
        return open;
      },
    ],
    client.signal
  );
  assert.deepEqual([result.status, result.error], [499, "Request aborted [task task-6]"]);
  assert.equal(calls.length, 2);
  // A create request can already be billed, so a cancel never reaches it.
  assert.ok(!calls[0].init.signal?.aborted);
});

test("a wait between checks ends at the time limit, with no check after it", async (t) => {
  const { result, calls, waits } = await generate(
    t,
    { model: "vidu/viduq3-pro", timeout_ms: 100, poll_interval_ms: 900 },
    [{ task_id: "task-7", state: "created" }]
  );
  assert.deepEqual([result.status, result.error], [504, "Vidu video timed out [task task-7]"]);
  assert.equal(calls.length, 1);
  assert.ok(waits[0] <= 100, `waited ${waits[0]} ms`);
});

test("a failure after the create names the task, which may already be billed", async (t) => {
  const run = (...answers: Answer[]) =>
    generate(t, { model: "vidu/viduq3-pro" }, [
      { task_id: "task-8", state: "created" },
      ...answers,
    ]);
  const dropped = () => Promise.reject(new TypeError("fetch failed"));
  for (const [answer, status, error] of [
    [new Response("gone", { status: 404 }), 404, "Vidu video poll failed (HTTP 404)"],
    [{ state: "success", creations: [] }, 502, "Vidu finished without a video URL"],
    [dropped, 502, "Vidu video error: TypeError: fetch failed"],
  ] satisfies [Answer, number, string][]) {
    const { result, logged } = await run(answer);
    assert.deepEqual([result.status, result.error], [status, `${error} [task task-8]`]);
    assert.ok(logged.at(-1)?.endsWith("created task task-8"), logged.join("\n"));
  }
});

test("a task id is shown without upstream internals", async (t) => {
  const { result, logged } = await generate(t, { model: "vidu/viduq3-pro" }, [
    { task_id: stackDetail, state: "created" },
    { state: "success", creations: [] },
  ]);
  assert.equal(result.error, "Vidu finished without a video URL [task Upstream failed]");
  assert.ok(!logged.join("\n").includes("/srv/app"));
});

test("Varosity maps the request, polls its job and returns the output URL", async (t) => {
  const { result, calls } = await generate(
    t,
    {
      model: "varosity/veo-3.1-lite",
      duration: 4,
      aspect_ratio: "9:16",
      image_url: "https://example.com/first.png",
    },
    [
      { ok: true, jobId: "job-1", status: "queued", outputUrl: null },
      { ok: true, jobId: "job-1", status: "succeeded", outputUrl: "https://cdn.example.com/d.mp4" },
    ]
  );
  assertOwnHostCalls(
    calls,
    [
      ["POST", `${VAROSITY}/video/generate`],
      ["GET", `${VAROSITY}/jobs/job-1`],
    ],
    `Bearer ${apiKey}`
  );
  assert.deepEqual(sentBody(calls[0]), {
    modelId: "veo-3.1-lite",
    prompt: "a boat",
    durationSec: 4,
    aspectRatio: "9:16",
    referenceImageUrl: "https://example.com/first.png",
  });
  assert.deepEqual(result.data.data, [{ url: "https://cdn.example.com/d.mp4", format: "mp4" }]);
});

test("Varosity returns a video that is ready when the job is created", async (t) => {
  const { result, calls } = await generate(t, { model: "varosity/ltx-video" }, [
    { ok: true, jobId: "job-2", status: "succeeded", outputUrl: "https://cdn.example.com/e.mp4" },
  ]);
  assert.equal(result.success, true, result.error);
  assert.equal(calls.length, 1);
});

test("Varosity stops with 402 when a job waits for credits", async (t) => {
  const { result, calls } = await generate(t, { model: "varosity/kling-3.0" }, [
    { ok: true, jobId: "job-3", status: "queued" },
    { ok: true, jobId: "job-3", status: "rendering", code: "insufficient_credits" },
  ]);
  assert.equal(result.status, 402);
  assert.match(result.error, /credits/i);
  assert.equal(calls.length, 2);
});

test("Varosity hides upstream internals and refuses inline images", async (t) => {
  const model = "varosity/veo-3.1";
  const { result } = await generate(t, { model }, [
    Response.json({ ok: false, error: stackDetail, code: "rate_limited" }, { status: 429 }),
  ]);
  assert.equal(result.status, 429);
  assert.equal(result.error, "Varosity video create failed (HTTP 429): Upstream failed");

  const inline = await generate(t, { model, image: "data:image/png;base64,QQ==" }, [{}]);
  assert.equal(inline.result.status, 400);
  assert.equal(inline.calls.length, 0);
});

for (const [provider, url, authorization] of [
  ["vidu", `${VIDU}/credits`, `Token ${apiKey}`],
  ["varosity", `${VAROSITY}/models?kind=video`, `Bearer ${apiKey}`],
]) {
  test(`${provider} validates the key with a read that spends no credit`, async (t) => {
    let status = 200;
    const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({}, { status }));
    assert.equal((await validateProviderApiKey({ provider, apiKey })).valid, true);
    status = 401;
    assert.equal((await validateProviderApiKey({ provider, apiKey })).error, "Invalid API key");
    assert.equal(fetchMock.mock.callCount(), 2);
    for (const { arguments: args } of fetchMock.mock.calls) {
      const [calledUrl, init] = args as unknown as [string, RequestInit];
      assert.equal(String(calledUrl), url);
      assert.equal(init.method, "GET");
      assert.equal(new Headers(init.headers).get("Authorization"), authorization);
    }
  });
}
