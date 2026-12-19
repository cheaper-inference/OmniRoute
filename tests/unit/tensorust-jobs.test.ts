import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-public-jobs-"));
const { handleSearch } = await import("../../open-sse/handlers/search.ts");
const { autoSearchCandidates, selectProvider, SEARCH_PROVIDERS } =
  await import("../../open-sse/config/searchRegistry.ts");

const request = {
  query: "data analyst",
  provider: "tensorust-jobs",
  searchType: "web",
  maxResults: 5,
  providerOptions: { location: "Berlin" },
  credentials: { apiKey: "unused-test-credential" },
};
const job = {
  jobId: "123456",
  url: "https://example.org",
  title: "Analyst",
  companyName: "Example",
  location: "Berlin",
  salary: "",
  postedDate: "2026-11-13",
};
const sample = {
  source: "public",
  paid: false,
  jobs: [job, job],
  warnings: [],
  asOf: "2026-11-14T00:00:00.000Z",
};

test("job search requires explicit selection and is never a fallback", () => {
  const config = SEARCH_PROVIDERS[request.provider];
  assert.equal(config.authType, "none");
  assert.equal(config.explicitOnly, true);
  assert.ok(!config.fallbackOnly);
  assert.equal(config.fixedBaseUrl, true);
  assert.equal(selectProvider(config.id, "web")?.id, config.id);
  assert.equal(selectProvider(config.id, "news"), null);
  assert.ok(!autoSearchCandidates("web").some((p) => p.id === config.id));
});

test("one keyless lookup supplies canonical public job evidence", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(String(url), "https://tools.tensorust.com/api/linkedin-jobs?channel=omniroute");
    assert.equal(init.method, "POST");
    assert.equal(new Headers(init.headers).get("authorization"), null);
    assert.ok(!JSON.stringify(init.headers).includes(request.credentials.apiKey));
    assert.deepEqual(JSON.parse(String(init.body)), {
      source: "public",
      paid: false,
      queries: [{ keywords: request.query, location: "Berlin" }],
    });
    return Response.json(sample);
  });
  const result = await handleSearch(request);
  assert.equal(result.success, true);
  assert.equal(fetch.mock.callCount(), 1);
  assert.equal(result.data?.usage.search_cost_usd, 0);
  assert.equal(result.data?.results.length, 1);
  const first = result.data?.results[0];
  assert.equal(first?.url, "https://www.linkedin.com/jobs/view/123456/");
  assert.equal(first?.published_at, job.postedDate);
  assert.equal(first?.snippet, "Example · Berlin");
  assert.equal(first?.citation.provider, request.provider);
});

test("missing or invalid job fields and unsupported paging fail locally", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json(sample));
  for (const override of [
    { providerOptions: {} },
    { providerOptions: { location: "  " } },
    { query: "x".repeat(101) },
    { offset: 1 },
    { domainFilter: ["example.org"] },
  ]) {
    const result = await handleSearch({ ...request, ...override });
    assert.equal(result.status, 400);
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("denied, empty, or malformed samples are not successful searches", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json(sample));
  for (const override of [
    { warnings: ["denied"] },
    { jobs: [] },
    { jobs: [{ ...job, jobId: "../bad" }] },
    { paid: true },
  ]) {
    fetch.mock.mockImplementation(async () => Response.json({ ...sample, ...override }));
    const result = await handleSearch(request);
    assert.equal(result.success, false);
    assert.equal(result.status, 502);
  }
});
