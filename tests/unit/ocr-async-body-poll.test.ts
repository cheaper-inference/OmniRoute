import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import {
  MISTRAL_PASSTHROUGH,
  OCR_PROVIDERS,
  type OcrTransformation,
} from "../../open-sse/config/ocrRegistry.ts";
import * as ocr from "../../open-sse/handlers/ocr.ts";

const PROVIDER = "test-ocr-body-job";
const SUBMIT_URL = "https://ocr.example/submit";
const POLL_URL = "https://ocr.example/jobs/j1";
const RESULT_URL = "https://ocr.example/jobs/j1/result";
const OTHER_ORIGIN_URL = "https://other.example/jobs/j1";
const URL_DOCUMENT = { document_url: "https://x/a.pdf" };

function stringField(body: unknown, field: string): string | null {
  if (typeof body !== "object" || body === null) return null;
  const value = (body as Record<string, unknown>)[field];
  return typeof value === "string" ? value : null;
}

const bodyJobTransformation = {
  ...MISTRAL_PASSTHROUGH,
  pollUrlFromBody(body: unknown, requestUrl: string) {
    const id = stringField(body, "id");
    return id ? new URL(`/jobs/${id}`, requestUrl).href : null;
  },
  pollState(body: unknown): "succeeded" | "failed" | "running" {
    const phase = stringField(body, "phase");
    if (phase === "done") return "succeeded";
    if (phase === "rejected") return "failed";
    return "running";
  },
  resultUrl(body: unknown, pollUrl: string) {
    const download = stringField(body, "download");
    return download ? new URL(download, pollUrl).href : null;
  },
} satisfies OcrTransformation;

async function runJob(
  t: TestContext,
  responses: Response[],
  {
    document = URL_DOCUMENT,
    transformation = {},
  }: { document?: unknown; transformation?: Partial<OcrTransformation> } = {}
) {
  OCR_PROVIDERS[PROVIDER] = {
    id: PROVIDER,
    baseUrl: SUBMIT_URL,
    authType: "apikey",
    authHeader: "bearer",
    models: [],
    transformation: { ...bodyJobTransformation, ...transformation },
  };
  t.after(() => {
    delete OCR_PROVIDERS[PROVIDER];
  });

  const calls: Array<{ url: string; init: RequestInit }> = [];
  const delays: number[] = [];
  const response = await ocr.handleOcr({
    body: { model: `${PROVIDER}/test-model`, document },
    credentials: { apiKey: "test-key" },
    fetchImpl: async (url: string, init: RequestInit) => {
      const next = responses[calls.length];
      calls.push({ url, init });
      assert.ok(next, "Unexpected upstream request");
      return next;
    },
    sleepImpl: async (ms: number) => {
      delays.push(ms);
    },
  });
  return { response, calls, delays };
}

function submittedJob(): Response {
  return Response.json({ id: "j1" }, { status: 202 });
}

test("body job ids are polled at the same origin", async (t) => {
  const result = { pages: [{ index: 0, markdown: "# OCR text" }], model: "test-model" };
  const { response, calls } = await runJob(t, [
    submittedJob(),
    Response.json({ phase: "queued" }),
    Response.json({ phase: "done", download: "j1/result" }),
    Response.json(result),
  ]);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), result);
  assert.deepEqual(
    calls.map(({ url, init }) => [url, init.method]),
    [
      [SUBMIT_URL, "POST"],
      [POLL_URL, "GET"],
      [POLL_URL, "GET"],
      [RESULT_URL, "GET"],
    ]
  );
  for (const { init } of calls.slice(1)) {
    assert.equal(init.redirect, "manual");
    assert.equal(new Headers(init.headers).get("Authorization"), "Bearer test-key");
  }
});

test("a poll or result URL on another origin is refused with 502", async (t) => {
  await t.test("poll URL", async (t) => {
    const { response, calls } = await runJob(t, [submittedJob()], {
      transformation: { pollUrlFromBody: () => OTHER_ORIGIN_URL },
    });
    assert.equal(response.status, 502);
    assert.deepEqual(
      calls.map(({ url }) => url),
      [SUBMIT_URL]
    );
  });

  await t.test("result URL", async (t) => {
    const { response, calls } = await runJob(t, [
      submittedJob(),
      Response.json({ phase: "done", download: OTHER_ORIGIN_URL }),
    ]);
    assert.equal(response.status, 502);
    assert.deepEqual(
      calls.map(({ url }) => url),
      [SUBMIT_URL, POLL_URL]
    );
  });
});

test("redirects from a poll or result URL are refused with 502", async (t) => {
  for (const target of ["poll", "result"]) {
    await t.test(target, async (t) => {
      const responses = [submittedJob()];
      const expectedUrls = [SUBMIT_URL, POLL_URL];
      if (target === "result") {
        responses.push(Response.json({ phase: "done", download: RESULT_URL }));
        expectedUrls.push(RESULT_URL);
      }
      responses.push(Response.redirect(OTHER_ORIGIN_URL));
      const { response, calls } = await runJob(t, responses);
      assert.equal(response.status, 502);
      assert.match((await response.json()).error.message, /redirect/);
      assert.deepEqual(
        calls.map(({ url }) => url),
        expectedUrls
      );
      assert.equal(calls.at(-1)?.init.redirect, "manual");
    });
  }
});

test("providers without URL input refuse a plain document URL", async (t) => {
  const { response, calls } = await runJob(t, [submittedJob()], {
    document: URL_DOCUMENT,
    transformation: { documentInputs: ["data-url"] },
  });
  assert.equal(response.status, 400);
  assert.equal(calls.length, 0);
});

test("data URLs are recognised in any of the three input shapes", () => {
  const image = "data:image/png;base64,AA";
  assert.equal(
    ocr.ocrDocumentInputKind({ document_url: "data:application/pdf;base64,AA" }),
    "data-url"
  );
  assert.equal(ocr.ocrDocumentInputKind({ image_url: image }), "data-url");
  assert.equal(ocr.ocrDocumentInputKind(image), "data-url");
  assert.equal(ocr.ocrDocumentInputKind(URL_DOCUMENT), "url");
  assert.equal(ocr.ocrDocumentInputKind({}), null);
});

test("the poll ceiling follows the transformation", async (t) => {
  for (const { label, transformation, attempts, interval } of [
    {
      label: "custom",
      transformation: { pollMaxAttempts: 3, pollIntervalMs: 5 },
      attempts: 3,
      interval: 5,
    },
    { label: "default", transformation: {}, attempts: 30, interval: 1000 },
  ]) {
    await t.test(label, async (t) => {
      const polls = Array.from({ length: attempts }, () => Response.json({ phase: "queued" }));
      const { response, calls, delays } = await runJob(t, [submittedJob(), ...polls], {
        transformation,
      });
      assert.equal(response.status, 504);
      assert.equal((await response.json()).error.message, "OCR analysis timed out");
      assert.deepEqual(
        calls.slice(1).map(({ url }) => url),
        Array(attempts).fill(POLL_URL)
      );
      assert.deepEqual(delays, Array(attempts).fill(interval));
    });
  }
});

test("a failed job returns a sanitized 502", async (t) => {
  const fixtureCredential = "sk-live-SECRET";
  const { response, calls } = await runJob(t, [
    submittedJob(),
    Response.json({ phase: "rejected", error: fixtureCredential }),
  ]);
  assert.equal(response.status, 502);
  assert.equal(calls.length, 2);
  const body = await response.text();
  assert.equal(body.includes(fixtureCredential), false);
  assert.equal(JSON.parse(body).error.message, "OCR analysis failed");
});
