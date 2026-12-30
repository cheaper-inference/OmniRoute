// AI Code With key validation used the registry modelsUrl. That catalog is public:
// GET https://api.aicodewith.ai/v1/models answered 200 with no key and with a bad key
// on 2026-12-13, so the dashboard reported any key as valid. The documented balance
// endpoint (https://docs.aicodewith.ai/en/docs/developer-balance) needs the key and
// answered 401 to a bad one on the same day.
//
// The fetch stub mimics that live behavior:
//   GET https://api.aicodewith.ai/v1/models   -> 200 for any key
//   GET https://aicodewith.ai/api/v1/balance  -> 200 for the good key, 401 otherwise
import { describe, it } from "node:test";
import assert from "node:assert/strict";

const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");

const BALANCE_URL = "https://aicodewith.ai/api/v1/balance";
const PUBLIC_MODELS_URL = "https://api.aicodewith.ai/v1/models";
const BAD_KEY = "sk-acw-fixture-invalid";
const GOOD_KEY = "sk-acw-fixture-valid";

function requestUrl(input: string | URL | Request): string {
  if (typeof input === "string") return input;
  return input instanceof URL ? input.href : input.url;
}

function stubAicodewith() {
  const calls: string[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = requestUrl(input);
    const headers = new Headers(
      init?.headers ?? (input instanceof Request ? input.headers : undefined)
    );
    calls.push(url);
    if (url.startsWith(BALANCE_URL)) {
      if (headers.get("authorization") === `Bearer ${GOOD_KEY}`) {
        return new Response(
          JSON.stringify({ data: { available_balance: "1.0000", currency: "CNY" } }),
          {
            status: 200,
          }
        );
      }
      return new Response(
        JSON.stringify({ error: { type: "UNAUTHORIZED", message: "Invalid or expired API key" } }),
        { status: 401 }
      );
    }
    if (url.startsWith(PUBLIC_MODELS_URL)) {
      return new Response(
        JSON.stringify({ data: [{ id: "claude-sonnet-4-6", object: "model" }] }),
        {
          status: 200,
        }
      );
    }
    return new Response(JSON.stringify({ code: "invalid_api_key" }), { status: 401 });
  }) as typeof fetch;
  return {
    calls,
    restore: () => {
      globalThis.fetch = originalFetch;
    },
  };
}

describe("aicodewith key validation uses the authenticated balance endpoint", () => {
  it("keeps the public catalog for discovery and the balance endpoint for key checks", () => {
    const entry = getRegistryEntry("aicodewith");
    assert.ok(entry, "aicodewith must be registered");
    assert.equal(entry.modelsUrl, PUBLIC_MODELS_URL);
    assert.equal(entry.testKeyModelsUrl, BALANCE_URL);
  });

  it("reports a bad key as invalid although the public catalog answers 200", async () => {
    const stub = stubAicodewith();
    try {
      const result = await validateProviderApiKey({ provider: "aicodewith", apiKey: BAD_KEY });
      assert.equal(result.valid, false);
      assert.equal(result.error, "Invalid API key");
      assert.deepEqual(stub.calls, [BALANCE_URL]);
    } finally {
      stub.restore();
    }
  });

  it("accepts a good key from the balance endpoint alone", async () => {
    const stub = stubAicodewith();
    try {
      const result = await validateProviderApiKey({ provider: "aicodewith", apiKey: GOOD_KEY });
      assert.equal(result.valid, true);
      assert.equal(result.error, null);
      assert.deepEqual(stub.calls, [BALANCE_URL]);
    } finally {
      stub.restore();
    }
  });
});
