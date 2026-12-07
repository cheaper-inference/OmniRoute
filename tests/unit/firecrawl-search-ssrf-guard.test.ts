/**
 * SSRF guard coverage for /v1/search's Firecrawl provider.
 *
 * Stored provider URLs require an explicit opt-in for private destinations.
 * The legacy direct baseUrl argument is restricted to public URLs.
 *
 * Run with:
 *   node --import tsx/esm --test tests/unit/firecrawl-search-ssrf-guard.test.ts
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { buildFirecrawlSearchRequest } from "../../open-sse/handlers/search/firecrawlSearch.ts";
import type { SearchProviderConfig } from "../../open-sse/config/searchRegistry.ts";

const config: SearchProviderConfig = {
  id: "firecrawl",
  name: "Firecrawl",
  baseUrl: "https://api.firecrawl.dev/v2/search",
  method: "POST",
  authType: "apikey",
  authHeader: "Authorization",
  costPerQuery: 0,
} as SearchProviderConfig;

const MALICIOUS_BASE_URLS = [
  "http://127.0.0.1:22",
  "http://169.254.169.254/latest/meta-data/", // AWS IMDS
  "http://10.0.0.5:6379",
  "http://localhost:20128/api/admin",
];

describe("buildFirecrawlSearchRequest — SSRF guard on configured and direct URLs", () => {
  for (const maliciousBase of MALICIOUS_BASE_URLS) {
    it(`rejects a stored baseUrl pointing at ${maliciousBase}`, () => {
      assert.throws(() => {
        buildFirecrawlSearchRequest(config, {
          query: "test",
          searchType: "web",
          maxResults: 5,
          providerSpecificData: { baseUrl: maliciousBase },
        });
      });
    });

    it(`rejects top-level baseUrl pointing at ${maliciousBase}`, () => {
      assert.throws(() => {
        buildFirecrawlSearchRequest(config, {
          query: "test",
          searchType: "web",
          maxResults: 5,
          baseUrl: maliciousBase,
        });
      });
    });
  }

  it("keeps the metadata block and direct URL guard with the private opt-in", (t) => {
    const previousOptIn = process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
    process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "true";
    t.after(() => {
      if (previousOptIn === undefined) delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
      else process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = previousOptIn;
    });

    const params = { query: "test", searchType: "web", maxResults: 5 };
    assert.throws(
      () =>
        buildFirecrawlSearchRequest(config, {
          ...params,
          providerSpecificData: { baseUrl: "http://metadata.google.internal" },
        }),
      { code: "OUTBOUND_URL_GUARD_BLOCKED" }
    );
    assert.throws(
      () => buildFirecrawlSearchRequest(config, { ...params, baseUrl: "http://localhost:3002" }),
      { code: "OUTBOUND_URL_GUARD_BLOCKED" }
    );
  });

  it("still allows the default public Firecrawl base URL", () => {
    const { url } = buildFirecrawlSearchRequest(config, {
      query: "test",
      searchType: "web",
      maxResults: 5,
    });
    assert.equal(url, config.baseUrl);
  });

  it("still allows an explicit public https baseUrl override", () => {
    const { url } = buildFirecrawlSearchRequest(config, {
      query: "test",
      searchType: "web",
      maxResults: 5,
      providerSpecificData: { baseUrl: "https://self-hosted.example.com" },
    });
    assert.equal(url, "https://self-hosted.example.com/v2/search");
  });
});
