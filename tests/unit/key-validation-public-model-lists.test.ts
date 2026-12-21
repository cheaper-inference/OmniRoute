// Gonka Broker and JieKou key validation used the registry modelsUrl. Both catalogs are public:
// on 2026-12-14, GET https://proxy.gonkabroker.com/v1/models and
// GET https://api.jiekou.ai/openai/v1/models answered 200 with no key and with a bad Bearer key,
// so the dashboard reported any key as valid. Each provider documents an authenticated GET that
// takes the same Bearer key as chat, and both answered 401 to a bad key on the same day:
//   Gonka Broker: GET https://proxy.gonkabroker.com/test-auth
//     (https://docs.gonkabroker.com/reference/limits-and-quotas/, "returns key status and
//     current rate limit")
//   JieKou: GET https://api.jiekou.ai/openapi/v1/billing/bill/list?cycleType=Day&productCategory=llm
//     (https://docs.jiekou.ai/en/docs/models/reference-get-bill-pay-as-you-model, "Query Bills")
//
// The fetch stub mimics that live behavior: the public catalog answers 200 for any key, and the
// authenticated endpoint answers 200 for the good key and 401 otherwise.
import { describe, it } from "node:test";
import assert from "node:assert/strict";

const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");

const BAD_KEY = "sk-public-list-fixture-invalid";
const GOOD_KEY = "sk-public-list-fixture-valid";

const CASES = [
  {
    provider: "gonka-broker",
    publicModelsUrl: "https://proxy.gonkabroker.com/v1/models",
    keyCheckUrl: "https://proxy.gonkabroker.com/test-auth",
    goodBody: { status: "active", settings: { maxRpm: 60 } },
    badBody: { error: "Invalid API Key or Access Disabled" },
  },
  {
    provider: "jiekou",
    publicModelsUrl: "https://api.jiekou.ai/openai/v1/models",
    keyCheckUrl:
      "https://api.jiekou.ai/openapi/v1/billing/bill/list?cycleType=Day&productCategory=llm",
    goodBody: { bills: [] },
    badBody: { code: 401, reason: "UNAUTHORIZED", message: "key not found", metadata: {} },
  },
];

function requestUrl(input: string | URL | Request): string {
  if (typeof input === "string") return input;
  return input instanceof URL ? input.href : input.url;
}

function stubProvider(testCase: (typeof CASES)[number]) {
  const calls: string[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = requestUrl(input);
    const headers = new Headers(
      init?.headers ?? (input instanceof Request ? input.headers : undefined)
    );
    calls.push(url);
    if (url === testCase.keyCheckUrl) {
      if (headers.get("authorization") === `Bearer ${GOOD_KEY}`) {
        return new Response(JSON.stringify(testCase.goodBody), { status: 200 });
      }
      return new Response(JSON.stringify(testCase.badBody), { status: 401 });
    }
    if (url === testCase.publicModelsUrl) {
      return new Response(JSON.stringify({ data: [{ id: "public-model", object: "model" }] }), {
        status: 200,
      });
    }
    return new Response(JSON.stringify({ error: "unexpected url" }), { status: 404 });
  }) as typeof fetch;
  return {
    calls,
    restore: () => {
      globalThis.fetch = originalFetch;
    },
  };
}

for (const testCase of CASES) {
  describe(`${testCase.provider} key validation uses its authenticated endpoint`, () => {
    it("keeps the public catalog for discovery and the authenticated endpoint for key checks", () => {
      const entry = getRegistryEntry(testCase.provider);
      assert.ok(entry, `${testCase.provider} must be registered`);
      assert.equal(entry.modelsUrl, testCase.publicModelsUrl);
      assert.equal(entry.testKeyModelsUrl, testCase.keyCheckUrl);
    });

    it("reports a bad key as invalid although the public catalog answers 200", async () => {
      const stub = stubProvider(testCase);
      try {
        const result = await validateProviderApiKey({
          provider: testCase.provider,
          apiKey: BAD_KEY,
        });
        assert.equal(result.valid, false);
        assert.equal(result.error, "Invalid API key");
        assert.deepEqual(stub.calls, [testCase.keyCheckUrl]);
      } finally {
        stub.restore();
      }
    });

    it("accepts a good key from the authenticated endpoint alone", async () => {
      const stub = stubProvider(testCase);
      try {
        const result = await validateProviderApiKey({
          provider: testCase.provider,
          apiKey: GOOD_KEY,
        });
        assert.equal(result.valid, true);
        assert.equal(result.error, null);
        assert.deepEqual(stub.calls, [testCase.keyCheckUrl]);
      } finally {
        stub.restore();
      }
    });
  });
}
