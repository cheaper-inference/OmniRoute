import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-preferred-search-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "preferred-search-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const locks = await import("../../open-sse/services/accountFallback.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { admitsAutoCandidate, autoSearchCandidates, getSearchProvider, SEARCH_PROVIDERS } =
  await import("../../open-sse/config/searchRegistry.ts");
const { handleSearch } = await import("../../open-sse/handlers/search.ts");
const { executeWebSearch } = await import("../../src/lib/search/executeWebSearch.ts");
const searchRoute = await import("../../src/app/api/v1/search/route.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const costRules = await import("../../src/domain/costRules.ts");
const batchWriter = await import("../../src/lib/spend/batchWriter.ts");

const order = ["keenable-search", "ollama-search"];
const originalFetch = globalThis.fetch;
const hit = { title: "Official docs", url: "https://example.com/docs", snippet: "Documentation" };
let sequence = 0;

async function seed(provider: string, extra: Record<string, unknown> = {}) {
  return providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: provider,
    apiKey: "test-key",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
    ...extra,
  });
}

async function seedDefaults() {
  await settingsDb.updateSettings({ searchProviderOrder: order });
  const borrowed = await seed("ollama-cloud");
  await seed("searxng-search", {
    authType: "none",
    apiKey: null,
    providerSpecificData: { baseUrl: "https://search.example.com" },
  });
  return borrowed;
}

async function runEntry(entry: "tool" | "route", label: string) {
  const query = label + " " + ++sequence;
  if (entry === "tool") return (await executeWebSearch({ query, max_results: 2 })).data;
  const response = await searchRoute.POST(
    new Request("http://localhost/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, max_results: 2 }),
    })
  );
  assert.equal(response.status, 200);
  return response.json();
}

test.beforeEach(async () => {
  globalThis.fetch = originalFetch;
  await closeCallLogSaves(500);
  batchWriter.resetSpendBatchWriterForTests();
  core.resetDbInstance();
  locks.clearAllModelLockouts();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir, { recursive: true });
});
test.after(async () => {
  globalThis.fetch = originalFetch;
  await closeCallLogSaves(500);
  batchWriter.resetSpendBatchWriterForTests();
  core.resetDbInstance();
  locks.clearAllModelLockouts();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("operator order admits Keenable while the default candidate list stays unchanged", () => {
  assert.deepEqual(
    autoSearchCandidates("web", order)
      .slice(0, order.length)
      .map((p) => p.id),
    order
  );
  assert.ok(!autoSearchCandidates("web").some((p) => p.id === "keenable-search"));
});

for (const entry of ["tool", "route"] as const) {
  test(entry + " uses keyless Keenable first through the existing search gateway", async () => {
    await seedDefaults();
    const hosts: string[] = [];
    globalThis.fetch = async (url, init) => {
      const u = new URL(String(url));
      hosts.push(u.hostname);
      if (u.hostname !== "api.keenable.ai") return Response.json({ results: [hit] });
      assert.equal(u.pathname, "/v1/search/public");
      assert.equal(init?.method, "POST");
      assert.equal(new Headers(init?.headers).get("X-Keenable-Title"), "OmniRoute");
      assert.equal(new Headers(init?.headers).get("X-API-Key"), null);
      return Response.json({ results: [hit] });
    };
    const data = await runEntry(entry, "primary");
    assert.equal(data.provider, "keenable-search");
    assert.deepEqual(hosts, ["api.keenable.ai"]);
    assert.equal(data.results[0].url, hit.url);
  });

  test(entry + " reaches cost-based SearXNG after both preferred providers fail", async () => {
    await seedDefaults();
    const hosts: string[] = [];
    globalThis.fetch = async (url) => {
      const u = new URL(String(url));
      hosts.push(u.hostname);
      if (u.hostname === "api.keenable.ai")
        return Response.json({ error: "unavailable" }, { status: 503 });
      if (u.hostname === "ollama.com")
        return Response.json({ error: "rate limit" }, { status: 429 });
      return Response.json({ results: [hit] });
    };
    const data = await runEntry(entry, "three-provider failover");
    assert.equal(data.provider, "searxng-search");
    assert.deepEqual(hosts, ["api.keenable.ai", "ollama.com", "search.example.com"]);
  });

  test(entry + " skips blocked providers throughout the preferred chain", async () => {
    await seedDefaults();
    await settingsDb.updateSettings({ blockedProviders: ["ollama-search"] });
    const hosts: string[] = [];
    globalThis.fetch = async (url) => {
      const u = new URL(String(url));
      hosts.push(u.hostname);
      if (u.hostname === "api.keenable.ai") return Response.json({ results: [] });
      return Response.json({ results: [hit] });
    };
    const data = await runEntry(entry, "blocked fallback");
    assert.equal(data.provider, "searxng-search");
    assert.deepEqual(hosts, ["api.keenable.ai", "search.example.com"]);
  });
}

for (const entry of ["tool", "route"] as const) {
  test(entry + " keeps an empty 200 when no provider order is configured", async () => {
    await seed("ollama-cloud");
    await seed("searxng-search", {
      authType: "none",
      apiKey: null,
      providerSpecificData: { baseUrl: "https://search.example.com" },
    });
    globalThis.fetch = async () => Response.json({ results: [] });
    const data = await runEntry(entry, "no provider preference");
    assert.deepEqual(data.results, []);
  });
}

test("all empty providers in an opted-in chain return an empty success", async () => {
  await seedDefaults();
  const hosts: string[] = [];
  globalThis.fetch = async (url) => {
    hosts.push(new URL(String(url)).hostname);
    return Response.json({ results: [] });
  };
  const data = await runEntry("tool", "empty preferred chain");
  assert.deepEqual(data.results, []);
  assert.deepEqual(hosts, ["api.keenable.ai", "ollama.com", "search.example.com"]);
});

test("an empty alternate does not replace the primary provider's failure", async () => {
  const hosts: string[] = [];
  globalThis.fetch = async (url) => {
    const host = new URL(String(url)).hostname;
    hosts.push(host);
    return host === "ollama.com"
      ? Response.json({ error: "unavailable" }, { status: 503 })
      : Response.json({ results: [] });
  };
  const result = await handleSearch({
    query: "preserve primary failure",
    provider: "ollama-search",
    maxResults: 2,
    searchType: "web",
    credentials: { apiKey: "test-key" },
    preferredAlternates: [{ provider: "tavily-search", credentials: { apiKey: "test-key" } }],
  });
  assert.equal(result.success, false);
  assert.equal(result.status, 503);
  assert.deepEqual(hosts, ["ollama.com", "api.tavily.com"]);
});

test("one request timeout prevents dispatching the next preferred provider", async () => {
  const hosts: string[] = [];
  globalThis.fetch = async (url, init) => {
    hosts.push(new URL(String(url)).hostname);
    await new Promise<void>((_, reject) => {
      const abort = () => reject(new DOMException("Test request aborted", "AbortError"));
      if (init?.signal?.aborted) abort();
      else init?.signal?.addEventListener("abort", abort, { once: true });
    });
    throw new Error("test timeout was not enforced");
  };
  const result = await handleSearch({
    query: "time budget",
    provider: "ollama-search",
    maxResults: 2,
    searchType: "web",
    credentials: { apiKey: "test-key" },
    preferredAlternates: [{ provider: "tavily-search", credentials: { apiKey: "test-key" } }],
    timeoutMs: 1000,
  });
  assert.equal(result.success, false);
  assert.deepEqual(hosts, ["ollama.com"]);
});
test("preferred routing preserves key connection scope for every fallback", async () => {
  await seedDefaults();
  const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
  const own = await seed("ollama-cloud", { name: "allowed ollama", apiKey: "allowed-search-key" });
  const key = await createApiKey("scoped-search-test", "test-machine", [], {
    allowedConnections: [String(own.id)],
  });
  const hosts: string[] = [];
  globalThis.fetch = async (url, init) => {
    hosts.push(new URL(String(url)).hostname);
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer allowed-search-key");
    return Response.json({ error: "unavailable" }, { status: 503 });
  };
  const response = await searchRoute.POST(
    new Request("http://localhost/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key.key },
      body: JSON.stringify({ query: "scope " + ++sequence }),
    })
  );
  assert.equal(response.status, 503);
  assert.deepEqual(hosts, ["ollama.com"]);
});

test("search preference settings preserve explicit order without installing a default", async () => {
  const { updateSettingsSchema } = await import("../../src/shared/validation/settingsSchemas.ts");
  assert.deepEqual(
    updateSettingsSchema.parse({ searchProviderOrder: order }).searchProviderOrder,
    order
  );
  assert.deepEqual(updateSettingsSchema.parse({ searchProviderOrder: [] }).searchProviderOrder, []);
  assert.equal("searchProviderOrder" in updateSettingsSchema.parse({}), false);
});

test("search preference settings reject malformed or excessive orders", async () => {
  const { updateSettingsSchema } = await import("../../src/shared/validation/settingsSchemas.ts");
  for (const searchProviderOrder of [
    "keenable-search",
    [1],
    [""],
    ["x".repeat(61)],
    Array(101).fill("keenable-search"),
  ]) {
    assert.equal(updateSettingsSchema.safeParse({ searchProviderOrder }).success, false);
  }
});

test("search preference settings retain the existing validated timeout overrides", async () => {
  const { updateSettingsSchema } = await import("../../src/shared/validation/settingsSchemas.ts");
  const settings = {
    searchTimeoutMs: 25000,
    searchProviderTimeoutsMs: {
      "keenable-search": 8000,
      "ollama-search": 8000,
      "searxng-search": 8000,
    },
  };
  assert.deepEqual(updateSettingsSchema.parse(settings), settings);
  assert.equal(updateSettingsSchema.safeParse({ searchTimeoutMs: 120001 }).success, false);
  assert.equal(
    updateSettingsSchema.safeParse({ searchProviderTimeoutsMs: { "keenable-search": 0 } }).success,
    false
  );
});

test("the order admits a listed provider without an address, never one that fails its check", () => {
  const admits = (id: string, credentials: unknown, listed: string[]) =>
    admitsAutoCandidate(getSearchProvider(id)!, credentials, listed);
  assert.equal(admits("keenable-search", {}, ["keenable-search"]), true);
  assert.equal(admits("keenable-search", {}, []), false);
  const listed = ["searxng-search"];
  const at = (baseUrl: string) => ({ providerSpecificData: { baseUrl } });
  assert.equal(admits("searxng-search", at("https://search.example.com"), listed), true);
  assert.equal(admits("searxng-search", at("http://localhost:8888/search"), listed), false);
  assert.equal(admits("searxng-search", at("not a url"), listed), false);
});

for (const entry of ["tool", "route"] as const) {
  test(entry + " skips a listed SearXNG that has no accepted address", async () => {
    await seed("ollama-cloud");
    await seed("searxng-search", {
      authType: "none",
      apiKey: null,
      providerSpecificData: { baseUrl: "not a url" },
    });
    await settingsDb.updateSettings({ searchProviderOrder: ["searxng-search", "ollama-search"] });
    const hosts: string[] = [];
    globalThis.fetch = async (url) => {
      hosts.push(new URL(String(url)).hostname);
      return Response.json({ results: [hit] });
    };
    const data = await runEntry(entry, "listed without an accepted address");
    assert.equal(data.provider, "ollama-search");
    assert.deepEqual(hosts, ["ollama.com"]);
  });
}

test("a refused base URL fails its own attempt and keeps the rest of the chain", async () => {
  const refused = {
    provider: "searxng-search",
    credentials: { providerSpecificData: { baseUrl: "not a url" } },
  };
  const tavily = { provider: "tavily-search", credentials: { apiKey: "test-key" } };
  const hosts: string[] = [];
  let answers = true;
  globalThis.fetch = async (url) => {
    const host = new URL(String(url)).hostname;
    hosts.push(host);
    return Response.json({ results: answers && host === "api.tavily.com" ? [hit] : [] });
  };
  const search = { query: "refused base URL", maxResults: 2, searchType: "web" };
  const second = await handleSearch({
    ...search,
    provider: "ollama-search",
    credentials: { apiKey: "test-key" },
    preferredAlternates: [refused, tavily],
  });
  assert.equal(second.data?.provider, "tavily-search");
  assert.deepEqual(hosts, ["ollama.com", "api.tavily.com"]);

  // Nobody answers: the first outcome stands, here the refusal itself.
  answers = false;
  const first = await handleSearch({ ...search, ...refused, preferredAlternates: [tavily] });
  assert.equal(first.success, false);
  assert.equal(first.status, 400);
  assert.deepEqual(hosts, ["ollama.com", "api.tavily.com", "api.tavily.com"]);
});

for (const entry of ["tool", "route"] as const) {
  for (const braveAnswers of [true, false]) {
    const outcome = braveAnswers ? "one that answers" : "another empty one";
    test(`${entry} charges a paid empty search once when ${outcome} follows it`, async () => {
      await seed("tavily-search");
      await seed("brave-search");
      await settingsDb.updateSettings({ searchProviderOrder: ["tavily-search", "brave-search"] });
      const key = await createApiKey("search spend", "test-machine");
      const hosts: string[] = [];
      globalThis.fetch = async (url) => {
        const host = new URL(String(url)).hostname;
        hosts.push(host);
        if (host === "api.tavily.com") return Response.json({ results: [] });
        return Response.json({ web: { results: braveAnswers ? [hit] : [] } });
      };
      const query = "search spend " + ++sequence;
      if (entry === "tool") {
        await executeWebSearch({ query, max_results: 2, apiKeyId: key.id });
      } else {
        const response = await searchRoute.POST(
          new Request("http://localhost/v1/search", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: "Bearer " + key.key },
            body: JSON.stringify({ query, max_results: 2 }),
          })
        );
        assert.equal(response.status, 200);
      }
      assert.deepEqual(hosts, ["api.tavily.com", "api.search.brave.com"]);
      const expected =
        SEARCH_PROVIDERS["tavily-search"].costPerQuery +
        SEARCH_PROVIDERS["brave-search"].costPerQuery;
      const spent = costRules.getCostSummary(key.id).totalCostToday;
      assert.ok(Math.abs(spent - expected) < 1e-9, `spent ${spent}, expected ${expected}`);
    });
  }
}

test("hosted search applies the timeout settings only together with a provider order", async () => {
  await seed("ollama-cloud");
  await settingsDb.updateSettings({ searchProviderTimeoutsMs: { "ollama-search": 50 } });
  globalThis.fetch = (_url, init) =>
    new Promise((resolve, reject) => {
      const answer = setTimeout(() => resolve(Response.json({ results: [hit] })), 300);
      init?.signal?.addEventListener("abort", () => {
        clearTimeout(answer);
        reject(new DOMException("Test request aborted", "AbortError"));
      });
    });
  const data = await runEntry("tool", "no order, slow answer");
  assert.equal(data.provider, "ollama-search");

  await settingsDb.updateSettings({ searchProviderOrder: ["ollama-search"] });
  await assert.rejects(
    runEntry("tool", "order, slow answer"),
    (err: { statusCode?: number }) => err.statusCode === 504
  );
});
