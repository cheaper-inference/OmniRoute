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

import {
  searchBaseUrlGuard,
  validateSearchRedirectUrl,
} from "../../open-sse/handlers/search/baseUrl.ts";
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

const requestParams = { query: "test", searchType: "web", maxResults: 5 };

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

  it("allows only loopback among private hosts with the local opt-in alone", (t) => {
    t.mock.property(process, "env", {
      ...process.env,
      FIRECRAWL_BASE_URL: "",
      OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "true",
      OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS: "",
      OUTBOUND_SSRF_GUARD_ENABLED: "",
    });
    for (const baseUrl of ["http://127.0.0.1:3002", "http://localhost:3002", "http://[::1]:3002"]) {
      const request = buildFirecrawlSearchRequest(config, {
        ...requestParams,
        baseUrl: "  ",
        providerSpecificData: { baseUrl },
      });
      assert.equal(request.url, baseUrl + "/v2/search");
    }
    for (const baseUrl of [
      "http://10.0.0.5:3002",
      "http://172.16.0.5:3002",
      "http://192.168.1.50:3002",
      "http://[fc00::5]:3002",
      "http://169.254.169.254",
    ]) {
      assert.throws(
        () =>
          buildFirecrawlSearchRequest(config, {
            ...requestParams,
            providerSpecificData: { baseUrl },
          }),
        { code: "OUTBOUND_URL_GUARD_BLOCKED" },
        baseUrl
      );
    }
  });

  it("only widens the guard when the selected URL is operator-configured", (t) => {
    t.mock.property(process, "env", {
      ...process.env,
      FIRECRAWL_BASE_URL: "  ",
      OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS: "true",
    });
    const providerSpecificData = { baseUrl: "http://10.0.0.5:3002" };
    const callerParams = {
      ...requestParams,
      baseUrl: "https://search.example",
      providerSpecificData,
    };

    assert.equal(searchBaseUrlGuard(config, {}), "public-only");
    assert.equal(
      searchBaseUrlGuard(config, { providerSpecificData: { baseUrl: "  " } }),
      "public-only"
    );
    assert.equal(searchBaseUrlGuard(config, callerParams), "public-only");
    assert.equal(
      buildFirecrawlSearchRequest(config, callerParams).url,
      "https://search.example/v2/search"
    );
    assert.equal(searchBaseUrlGuard(config, { providerSpecificData }), "block-metadata");

    process.env.FIRECRAWL_BASE_URL = " http://localhost:4000/ ";
    assert.equal(searchBaseUrlGuard(config, callerParams), "block-metadata");
    assert.equal(
      buildFirecrawlSearchRequest(config, callerParams).url,
      "http://localhost:4000/v2/search"
    );
  });

  it("keeps FIRECRAWL_BASE_URL on loopback or LAN working without an opt-in", (t) => {
    t.mock.property(process, "env", {
      ...process.env,
      FIRECRAWL_BASE_URL: "",
      OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS: "",
      OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS: "",
      OUTBOUND_SSRF_GUARD_ENABLED: "",
    });
    for (const baseUrl of [
      "http://127.0.0.1:3002",
      "http://localhost:3002",
      "http://10.0.0.5:3002",
      "http://192.168.1.50:3002",
    ]) {
      process.env.FIRECRAWL_BASE_URL = baseUrl;
      assert.equal(searchBaseUrlGuard(config, {}), "block-metadata", baseUrl);
      assert.equal(buildFirecrawlSearchRequest(config, requestParams).url, baseUrl + "/v2/search");
    }

    process.env.FIRECRAWL_BASE_URL = "http://169.254.169.254";
    assert.throws(() => buildFirecrawlSearchRequest(config, requestParams), {
      code: "OUTBOUND_URL_GUARD_BLOCKED",
    });

    // An explicit local opt-out still makes the env URL public-only.
    process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS = "false";
    process.env.FIRECRAWL_BASE_URL = "http://192.168.1.50:3002";
    assert.equal(searchBaseUrlGuard(config, {}), "public-only");
    assert.throws(() => buildFirecrawlSearchRequest(config, requestParams), {
      code: "OUTBOUND_URL_GUARD_BLOCKED",
    });
  });

  it("keeps the redirect validator export and its metadata-blocking default", () => {
    const loopback = new URL("http://localhost:3002");
    assert.equal(validateSearchRedirectUrl(loopback), loopback);
    assert.throws(() => validateSearchRedirectUrl(loopback, "public-only"), {
      code: "OUTBOUND_URL_GUARD_BLOCKED",
    });
    assert.throws(() => validateSearchRedirectUrl(new URL("http://169.254.169.254")), {
      code: "OUTBOUND_URL_GUARD_BLOCKED",
    });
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
