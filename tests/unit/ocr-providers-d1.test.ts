import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import {
  summarizeMediaFreeQuotas,
  type MediaFreeQuota,
  type MediaFreeQuotaUnit,
} from "@omniroute/open-sse/config/mediaFreeQuota.ts";

import {
  getOcrProvider,
  getOcrTransformation,
  OCR_PROVIDERS,
} from "@omniroute/open-sse/config/ocrRegistry.ts";
import { handleOcr } from "@omniroute/open-sse/handlers/ocr.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { validateProviderApiKey } from "@/lib/providers/validation.ts";
import { APIKEY_PROVIDERS } from "@/shared/constants/providers.ts";

import { assertMediaWave, type MediaWaveExpectation } from "./_helpers/mediaProviderWave.ts";

test("summarizeMediaFreeQuotas sums only monthly ungated quotas", () => {
  const monthly = {
    kind: "ocr",
    amount: 10,
    unit: "requests",
    period: "month",
    checkedAt: "2026-12-07",
  } satisfies MediaFreeQuota;
  const summary = summarizeMediaFreeQuotas([
    {
      id: "monthly",
      hasFree: true,
      freeQuotas: [monthly, { ...monthly, kind: "embedding", amount: 20 }],
    },
    {
      id: "once",
      hasFree: true,
      freeQuotas: [{ ...monthly, amount: 50, period: "once" }],
    },
    {
      id: "uncapped",
      hasFree: true,
      freeQuotas: [{ ...monthly, amount: 0, period: "uncapped" }],
    },
    {
      id: "gated",
      hasFree: true,
      freeQuotas: [{ ...monthly, gates: ["card"] }],
    },
    { id: "paid", hasFree: false, freeQuotas: [monthly] },
    { id: "unspecified", freeQuotas: [monthly] },
    { id: "no-quota", hasFree: true, freeQuotas: [] },
  ]);

  assert.deepEqual(summary, {
    providers: 4,
    unit: "native",
    quota: { requests: 30 },
    byKind: {
      ocr: { providers: 4, quota: { requests: 10 } },
      embedding: { providers: 1, quota: { requests: 20 } },
      rerank: { providers: 0, quota: {} },
      image: { providers: 0, quota: {} },
      video: { providers: 0, quota: {} },
    },
  });
});

test.after(() => resetDbInstance());

const D1: MediaWaveExpectation[] = [];

function expectOcrProvider(
  id: string,
  url: string,
  authHeader: string,
  quota: NonNullable<MediaWaveExpectation["quota"]>,
  inputs: string[],
  models: string[]
) {
  const item: MediaWaveExpectation = {
    id,
    alias: id,
    collection: "APIKEY_PROVIDERS",
    endpoints: { ocr: { url, authHeader } },
    hasFree: true,
    quota,
  };
  D1.push(item);
  test(`${id} registers its OCR endpoint, models and free quota`, () => {
    assertMediaWave([item]);
    assert.deepEqual(getOcrTransformation(id).documentInputs, inputs);
    assert.deepEqual(
      getOcrProvider(id)?.models.map(({ id }) => id),
      models
    );
  });
}

const documentData = "data:application/pdf;base64,JVBERi0=";
const documentUrl = "https://example.com/document.pdf";
const fixtureKey = "fixture-value";

function runOcr(model: string, fetchImpl: typeof fetch, document: unknown = documentData) {
  return handleOcr({
    body: { model, document },
    credentials: { apiKey: fixtureKey },
    fetchImpl,
    sleepImpl: async () => {},
  });
}

async function expectUpload(body: unknown, field = "file") {
  assert.ok(body instanceof FormData);
  const file = body.get(field);
  assert.ok(file instanceof File);
  assert.equal(file.name, "document.pdf");
  assert.equal(file.type, "application/pdf");
  assert.equal(await file.text(), "%PDF-");
  return body;
}

function expectUnsupportedValidation(t: TestContext, provider: string) {
  const fetch = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Validation must not submit billable OCR work");
  });
  return validateProviderApiKey({ provider, apiKey: fixtureKey }).then((result) => {
    assert.equal(result.valid, false);
    assert.equal(result.unsupported, true);
    assert.equal(fetch.mock.callCount(), 0);
  });
}

const ocrSpaceUrl = "https://api.ocr.space/parse/image";
expectOcrProvider(
  "ocr-space",
  ocrSpaceUrl,
  "apikey",
  { amount: 25000, unit: "requests", period: "month" },
  ["url", "data-url"],
  ["1", "2", "3"]
);

test("OCR.space parses a URL or an inline file with the requested engine", async () => {
  for (const [document, inline] of [
    [{ document_url: documentUrl }, false],
    [{ image_url: documentData }, true],
  ] as const) {
    const response = await runOcr(
      "ocr-space/2",
      async (url, init) => {
        assert.equal(url, ocrSpaceUrl);
        assert.equal(init?.method, "POST");
        assert.equal(new Headers(init?.headers).get("apikey"), fixtureKey);
        assert.ok(init?.body instanceof FormData);
        assert.equal(init.body.get("OCREngine"), "2");
        if (inline) {
          await expectUpload(init.body);
          assert.equal(init.body.has("url"), false);
        } else {
          assert.equal(init.body.get("url"), documentUrl);
          assert.equal(init.body.has("file"), false);
        }
        return Response.json({
          OCRExitCode: 1,
          ParsedResults: [{ ParsedText: "first" }, { ParsedText: "second" }],
        });
      },
      document
    );
    assert.equal(response.status, 200);
    const { pages } = await response.json();
    assert.deepEqual(pages, [
      { index: 0, markdown: "first" },
      { index: 1, markdown: "second" },
    ]);
  }
});

test("OCR.space hides upstream errors returned in a successful HTTP response", async () => {
  const response = await runOcr("ocr-space/1", async () =>
    Response.json({
      OCRExitCode: "4",
      IsErroredOnProcessing: true,
      ErrorMessage: ["private upstream detail"],
    })
  );
  assert.equal(response.status, 500);
  assert.doesNotMatch(await response.text(), /private upstream detail/);
});

test("OCR.space reports unsupported key validation without spending quota", (t) =>
  expectUnsupportedValidation(t, "ocr-space"));

async function expectReadOnlyValidation(
  t: TestContext,
  provider: string,
  url: string,
  header: string,
  value: string
) {
  let status = 200;
  const fetch = t.mock.method(globalThis, "fetch", async (target: string, init: RequestInit) => {
    assert.equal(String(target), url);
    assert.equal(init.method, "GET");
    assert.equal(new Headers(init.headers).get(header), value);
    assert.equal(init.body, undefined);
    return Response.json({}, { status });
  });

  const accepted = await validateProviderApiKey({ provider, apiKey: fixtureKey });
  assert.equal(accepted.valid, true);
  status = 401;
  const rejected = await validateProviderApiKey({ provider, apiKey: fixtureKey });
  assert.equal(rejected.valid, false);
  assert.equal(rejected.error, "Invalid API key");
  assert.equal(fetch.mock.callCount(), 2);
}

const llamaJobs = "https://api.cloud.llamaindex.ai/api/v2/parse";
expectOcrProvider(
  "llamaparse",
  `${llamaJobs}/upload`,
  "bearer",
  { amount: 10000, unit: "credits", period: "month" },
  ["data-url"],
  ["fast", "cost_effective", "agentic", "agentic_plus"]
);

test("LlamaParse uploads a file, polls the job and retrieves Markdown by page", async () => {
  const calls: string[] = [];
  const response = await runOcr("llamaparse/agentic", async (url, init) => {
    calls.push(String(url));
    assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${fixtureKey}`);
    if (calls.length === 1) {
      assert.equal(init?.method, "POST");
      const form = await expectUpload(init?.body);
      assert.deepEqual(JSON.parse(String(form.get("configuration"))), {
        tier: "agentic",
        version: "latest",
      });
      return Response.json({ id: "pjb-fixture", status: "PENDING" });
    }
    assert.equal(init?.method, "GET");
    if (calls.length === 2) return Response.json({ job: { status: "RUNNING" } });
    if (calls.length === 3) return Response.json({ job: { status: "COMPLETED" } });
    return Response.json({
      job: { status: "COMPLETED", tier: "agentic" },
      markdown: { pages: [{ page_number: 1, markdown: "# Page", success: true }] },
    });
  });
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [
    `${llamaJobs}/upload`,
    `${llamaJobs}/pjb-fixture`,
    `${llamaJobs}/pjb-fixture`,
    `${llamaJobs}/pjb-fixture?expand=markdown`,
  ]);
  const { pages } = await response.json();
  assert.deepEqual(pages, [{ index: 0, markdown: "# Page" }]);
});

test("LlamaParse stops at a failed job without exposing the job error", async () => {
  const response = await runOcr("llamaparse/fast", async (_url, init) =>
    init?.method === "POST"
      ? Response.json({ id: "pjb-fixture" })
      : Response.json({ job: { status: "FAILED", error_message: "private upstream detail" } })
  );
  assert.equal(response.status, 502);
  assert.doesNotMatch(await response.text(), /private upstream detail/);
});

test("LlamaParse validates the key by listing parse jobs", (t) =>
  expectReadOnlyValidation(t, "llamaparse", llamaJobs, "authorization", `Bearer ${fixtureKey}`));

const datalabUrl = "https://www.datalab.to/api/v1/convert";
expectOcrProvider(
  "datalab",
  datalabUrl,
  "X-API-Key",
  { amount: 5, unit: "usd", period: "once" },
  ["data-url"],
  ["lite", "fast", "balanced", "accurate"]
);

test("Datalab submits Markdown conversion and uses the returned status URL", async () => {
  const calls: string[] = [];
  const response = await runOcr("datalab/lite", async (url, init) => {
    calls.push(String(url));
    assert.equal(new Headers(init?.headers).get("x-api-key"), fixtureKey);
    if (calls.length === 1) {
      assert.equal(init?.method, "POST");
      const form = await expectUpload(init?.body);
      assert.equal(form.get("mode"), "lite");
      assert.equal(form.get("output_format"), "markdown");
      return Response.json({ success: true, request_check_url: `${datalabUrl}/fixture` });
    }
    assert.equal(init?.method, "GET");
    return calls.length === 2
      ? Response.json({ status: "processing" })
      : Response.json({ status: "complete", success: true, markdown: "# Document", page_count: 2 });
  });
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [datalabUrl, `${datalabUrl}/fixture`, `${datalabUrl}/fixture`]);
  const { pages, usage_info } = await response.json();
  assert.deepEqual(pages, [{ index: 0, markdown: "# Document" }]);
  assert.deepEqual(usage_info, { pages_processed: 2 });
});

test("Datalab hides failures reported by a completed job", async () => {
  const response = await runOcr("datalab/accurate", async (_url, init) =>
    init?.method === "POST"
      ? Response.json({ request_check_url: `${datalabUrl}/fixture` })
      : Response.json({ status: "complete", success: false, error: "private upstream detail" })
  );
  assert.equal(response.status, 502);
  assert.doesNotMatch(await response.text(), /private upstream detail/);
});

test("Datalab returns 502 for a completed job with only a result URL", async () => {
  const pollUrl = `${datalabUrl}/fixture`;
  const calls: Array<[string | undefined, string]> = [];
  const response = await runOcr("datalab/lite", async (url, init) => {
    calls.push([init?.method, String(url)]);
    return init?.method === "POST"
      ? Response.json({ success: true, request_check_url: pollUrl })
      : Response.json({
          status: "complete",
          success: true,
          result_url: "https://storage.example.test/result.json",
        });
  });
  assert.equal(response.status, 502);
  assert.deepEqual(calls, [
    ["POST", datalabUrl],
    ["GET", pollUrl],
  ]);
});

for (const [description, markdown] of [
  ["empty", ""],
  ["whitespace-only", " \n\t "],
]) {
  test(`Datalab returns 502 for a completed job with ${description} Markdown`, async () => {
    const response = await runOcr("datalab/lite", async (_url, init) =>
      init?.method === "POST"
        ? Response.json({ request_check_url: `${datalabUrl}/fixture` })
        : Response.json({ status: "complete", success: true, markdown })
    );
    assert.equal(response.status, 502);
  });

  test(`Datalab rejects ${description} Markdown when parsing a result`, () => {
    assert.throws(
      () => getOcrTransformation("datalab").parseResponse({ markdown }),
      /Datalab did not return Markdown/
    );
  });
}

test("Datalab validates the key with the authenticated health endpoint", (t) =>
  expectReadOnlyValidation(
    t,
    "datalab",
    "https://www.datalab.to/api/v1/user_health",
    "x-api-key",
    fixtureKey
  ));

const unstructuredUrl = "https://transform.unstructured.io/api/v2/parse";
expectOcrProvider(
  "unstructured",
  unstructuredUrl,
  "unstructured-api-key",
  { amount: 150, unit: "usd", period: "once" },
  ["data-url"],
  ["balanced", "best"]
);

test("Unstructured reads both synchronous Markdown and same-origin jobs in the same transformation", async () => {
  const sync = { markdown: "# Document", metadata: { page_count: 3 }, profile: "best" };
  const jobPath = "/api/v2/jobs/fixture";
  const jobUrl = new URL(jobPath, unstructuredUrl).href;
  for (const location of [null, jobPath, jobUrl]) {
    const calls: string[] = [];
    const response = await runOcr("unstructured/best", async (url, init) => {
      calls.push(String(url));
      assert.equal(new Headers(init?.headers).get("unstructured-api-key"), fixtureKey);
      if (calls.length === 1) {
        assert.equal(init?.method, "POST");
        const form = await expectUpload(init?.body, "input");
        assert.equal(form.get("profile"), "best");
        assert.equal(form.get("output"), "markdown");
        return location
          ? new Response(null, { status: 202, headers: { Location: location } })
          : Response.json({ status: "completed", ...sync });
      }
      assert.equal(init?.method, "GET");
      return calls.length === 2
        ? Response.json({ status: "processing" })
        : Response.json({ status: "completed_with_warnings", result: sync });
    });
    assert.equal(response.status, 200);
    assert.deepEqual(calls, location ? [unstructuredUrl, jobUrl, jobUrl] : [unstructuredUrl]);
    const { pages, usage_info } = await response.json();
    assert.deepEqual(pages, [{ index: 0, markdown: "# Document" }]);
    assert.deepEqual(usage_info, { pages_processed: 3 });
  }
});

test("Unstructured hides a failed job's details", async () => {
  const response = await runOcr("unstructured/balanced", async (_url, init) =>
    init?.method === "POST"
      ? new Response(null, { status: 202, headers: { Location: "/api/v2/jobs/fixture" } })
      : Response.json({ status: "failed", error: { message: "private upstream detail" } })
  );
  assert.equal(response.status, 502);
  assert.doesNotMatch(await response.text(), /private upstream detail/);
});

test("Unstructured validates the key by listing at most one job", (t) =>
  expectReadOnlyValidation(
    t,
    "unstructured",
    "https://transform.unstructured.io/api/v2/jobs?limit=1",
    "unstructured-api-key",
    fixtureKey
  ));

const nutrientUrl = "https://api.nutrient.io/extraction/parse";
expectOcrProvider(
  "nutrient",
  nutrientUrl,
  "bearer",
  { amount: 5, unit: "usd", period: "month" },
  ["data-url"],
  ["text", "structure", "understand", "agentic", "auto"]
);

test("Nutrient sends the selected extraction mode and returns output Markdown", async () => {
  const response = await runOcr("nutrient/auto", async (url, init) => {
    assert.equal(url, nutrientUrl);
    assert.equal(init?.method, "POST");
    assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${fixtureKey}`);
    const form = await expectUpload(init?.body);
    assert.deepEqual(JSON.parse(String(form.get("instructions"))), {
      mode: "auto",
      output: { format: "markdown" },
    });
    return Response.json({ output: { markdown: "# Extracted" } });
  });
  assert.equal(response.status, 200);
  const { pages } = await response.json();
  assert.deepEqual(pages, [{ index: 0, markdown: "# Extracted" }]);
});

test("Nutrient hides upstream details when no Markdown result is returned", async () => {
  const response = await runOcr("nutrient/structure", async () =>
    Response.json({ error: { message: "private upstream detail" } })
  );
  assert.equal(response.status, 500);
  assert.doesNotMatch(await response.text(), /private upstream detail/);
});

test("Nutrient reports unsupported key validation without spending quota", (t) =>
  expectUnsupportedValidation(t, "nutrient"));

test("D1 adds three monthly OCR quotas in their own units", () => {
  assertMediaWave(D1);
  const ids = new Set(D1.map(({ id }) => id));
  const entries = Object.values(APIKEY_PROVIDERS);
  const before = summarizeMediaFreeQuotas(entries.filter(({ id }) => !ids.has(id)));
  const after = summarizeMediaFreeQuotas(entries);
  const changedUnits = (previous: typeof before.quota, current: typeof after.quota) =>
    Object.fromEntries(
      Object.entries(current)
        .map(([unit, amount]) => [unit, amount - (previous[unit as MediaFreeQuotaUnit] ?? 0)])
        .filter(([, difference]) => difference !== 0)
    );
  const expected = { requests: 25000, credits: 10000, usd: 5 };
  assert.equal(after.unit, "native");
  assert.equal(after.providers - before.providers, 5);
  assert.equal(after.byKind.ocr.providers - before.byKind.ocr.providers, 5);
  assert.deepEqual(changedUnits(before.quota, after.quota), expected);
  assert.deepEqual(changedUnits(before.byKind.ocr.quota, after.byKind.ocr.quota), expected);
});

test("D1 OCR providers are listed after existing providers in both catalogs", () => {
  const waveIds = D1.map(({ id }) => id);
  assert.deepEqual(new Set(Object.keys(APIKEY_PROVIDERS).slice(-waveIds.length)), new Set(waveIds));
  assert.deepEqual(Object.keys(OCR_PROVIDERS).slice(0, 3), [
    "mistral",
    "azure-document-intelligence",
    "vertex-deepseek-ocr",
  ]);
});
