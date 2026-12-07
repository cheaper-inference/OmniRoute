import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import {
  summarizeMediaFreeQuotas,
  type MediaFreeQuota,
} from "@omniroute/open-sse/config/mediaFreeQuota.ts";

import { getOcrProvider, getOcrTransformation } from "@omniroute/open-sse/config/ocrRegistry.ts";
import { handleOcr } from "@omniroute/open-sse/handlers/ocr.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { validateProviderApiKey } from "@/lib/providers/validation.ts";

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
