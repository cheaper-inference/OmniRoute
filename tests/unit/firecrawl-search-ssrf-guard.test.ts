/**
 * SSRF guard coverage for /v1/search's Firecrawl provider.
 *
 * `provider_options.baseUrl` (and the legacy top-level `baseUrl` field) is
 * client-controlled and was used verbatim to build the server-side fetch
 * target in `buildFirecrawlSearchRequest()`, with no SSRF validation. A
 * caller with a valid API key could redirect the search request to an
 * internal host (loopback, RFC1918, or a cloud metadata endpoint) and read
 * the response back through the normal search result shape.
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

const ENV_KEYS = [
  "OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS",
  "OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS",
  "OUTBOUND_SSRF_GUARD_ENABLED",
] as const;

function withEnv<T>(values: Partial<Record<(typeof ENV_KEYS)[number], string>>, run: () => T): T {
  const saved = new Map<(typeof ENV_KEYS)[number], string | undefined>();
  for (const key of ENV_KEYS) {
    saved.set(key, process.env[key]);
    delete process.env[key];
  }
  Object.assign(process.env, values);
  try {
    return run();
  } finally {
    for (const key of ENV_KEYS) {
      const prev = saved.get(key);
      if (prev === undefined) delete process.env[key];
      else process.env[key] = prev;
    }
  }
}

describe("buildFirecrawlSearchRequest — SSRF guard on client-controlled baseUrl", () => {
  for (const maliciousBase of MALICIOUS_BASE_URLS) {
    it(`always rejects caller-supplied top-level baseUrl pointing at ${maliciousBase}`, () => {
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

  for (const maliciousBase of [
    "http://169.254.169.254/latest/meta-data/",
    "http://[fd00:ec2::254]/",
  ]) {
    it(`rejects stored provider baseUrl pointing at cloud metadata ${maliciousBase}`, () => {
      withEnv({}, () => {
        assert.throws(() => {
          buildFirecrawlSearchRequest(config, {
            query: "test",
            searchType: "web",
            maxResults: 5,
            providerSpecificData: { baseUrl: maliciousBase },
          });
        });
      });
    });
  }

  it("rejects stored private provider baseUrl in explicit public-only mode", () => {
    withEnv({ OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "false" }, () => {
      for (const privateBase of ["http://127.0.0.1:22", "http://10.0.0.5:6379"]) {
        assert.throws(() => {
          buildFirecrawlSearchRequest(config, {
            query: "test",
            searchType: "web",
            maxResults: 5,
            providerSpecificData: { baseUrl: privateBase },
          });
        });
      }
    });
  });

  it("allows a self-hosted private Firecrawl baseUrl when the URL guard flags allow it", () => {
    for (const values of [
      { OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS: "true" },
      {
        OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS: "true",
        OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "true",
        OUTBOUND_SSRF_GUARD_ENABLED: "false",
      },
      { OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "true" },
    ] as const) {
      withEnv(values, () => {
        const { url } = buildFirecrawlSearchRequest(config, {
          query: "test",
          searchType: "web",
          maxResults: 5,
          providerSpecificData: { baseUrl: "http://firecrawl-proxy:3002" },
        });
        assert.equal(url, "http://firecrawl-proxy:3002/v2/search");
      });
    }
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
    withEnv({}, () => {
      const { url } = buildFirecrawlSearchRequest(config, {
        query: "test",
        searchType: "web",
        maxResults: 5,
        providerSpecificData: { baseUrl: "https://self-hosted.example.com" },
      });
      assert.equal(url, "https://self-hosted.example.com/v2/search");
    });
  });
});
