import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { inspect } from "node:util";

import {
  SEARCH_PROVIDERS,
  autoSearchCandidates,
} from "@omniroute/open-sse/config/searchRegistry.ts";
import { POST } from "@/app/api/v1/search/route.ts";
import { DATA_DIR, getDbInstance, resetDbInstance } from "@/lib/db/core.ts";
import {
  createProviderConnection,
  deleteProviderConnectionsByProvider,
} from "@/lib/db/providers.ts";
import {
  SEARCH_VALIDATOR_CONFIGS,
  validateSearchProvider,
} from "@/lib/providers/validation/searchProviders.ts";
import { executeWebSearch } from "@/lib/search/executeWebSearch.ts";
import { waitForCallLogSaves } from "@/lib/usage/callLogs.ts";
import { SAFE_OUTBOUND_FETCH_PRESETS } from "@/shared/network/safeOutboundFetch.ts";

import { assertMediaWave } from "./_helpers/mediaProviderWave.ts";
import {
  header,
  scriptUpstream,
  unanswered,
  unfinished,
  type Reply,
} from "./_helpers/scriptedUpstream.ts";

const ID = "mojeek-search";
const KEY = "unit-mojeek-key-5d1f";
const REQUEST_URL = `https://api.mojeek.com/search?q=a&fmt=json&api_key=${KEY}`;

test.after(async () => {
  await waitForCallLogSaves(10_000);
  resetDbInstance();
});

async function connect() {
  await deleteProviderConnectionsByProvider(ID);
  await createProviderConnection({
    provider: ID,
    authType: "apikey",
    name: "Mojeek unit test",
    apiKey: KEY,
    isActive: true,
    testStatus: "active",
  });
}

async function search(t: TestContext, body: Record<string, unknown> = {}) {
  await connect();
  const response = await POST(
    new Request("http://localhost/api/v1/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: t.name, provider: ID, ...body }),
    })
  );
  const text = await response.text();
  return { status: response.status, text, data: JSON.parse(text) };
}

const answer = (results: unknown[] = []) => ({ response: { status: "OK", head: {}, results } });
const page = (index: number) => ({
  url: `https://example.com/${index}`,
  title: `Page ${index}`,
  desc: `About ${index}`,
  score: 1.2,
});

test("Mojeek is a paid search provider that runs only when it is asked for", () => {
  assertMediaWave([
    {
      id: ID,
      alias: ID,
      collection: "SEARCH_PROVIDERS",
      endpoints: { webSearch: { url: "https://api.mojeek.com/search", authHeader: "api_key" } },
      hasFree: false,
      quota: { amount: 0, unit: "queries", period: "month" },
      keyless: false,
    },
  ]);
  assert.ok(!autoSearchCandidates("web").some(({ id }) => id === ID));
});

test("a Mojeek search sends the key in the query and maps the results", async (t) => {
  const calls = scriptUpstream(
    t,
    answer([page(1), { ...page(2), url: "javascript:alert(1)" }, page(3), { ...page(4), desc: "" }])
  );
  const { status, data } = await search(t, {
    max_results: 50,
    offset: 20,
    country: "br",
    language: "pt-BR",
    filters: { exclude_domains: ["ads.example.com"] },
  });

  assert.equal(status, 200, JSON.stringify(data));
  assert.deepEqual(
    data.results.map(({ title, url, snippet }) => [title, url, snippet]),
    [
      ["Page 1", "https://example.com/1", "About 1"],
      ["Page 3", "https://example.com/3", "About 3"],
      ["Page 4", "https://example.com/4", ""],
    ]
  );
  const url = new URL(calls[0].url);
  assert.equal(url.origin + url.pathname, "https://api.mojeek.com/search");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    q: t.name,
    fmt: "json",
    t: "10",
    s: "21",
    lb: "PT",
    lbb: "100",
    rb: "BR",
    rbb: "10",
    api_key: KEY,
  });
  assert.equal(calls[0].init.method, "GET");
  assert.equal(calls[0].init.redirect, "error");
  assert.equal(header(calls[0], "Authorization"), null);
});

test("a Mojeek search can be limited to recent pages", async (t) => {
  const calls = scriptUpstream(t, answer());
  await search(t, { time_range: "week" });
  const since = new Date(Date.now() - 7 * 86_400_000).toISOString().slice(0, 10);
  assert.equal(new URL(calls[0].url).searchParams.get("since"), since.replaceAll("-", ""));
});

test("Mojeek results are never kept for another caller", async (t) => {
  const calls = scriptUpstream(t, answer([page(1)]), answer([page(2)]));
  const first = await search(t);
  const second = await search(t);
  assert.deepEqual(
    [first, second].map(({ data }) => [data.cached, data.results[0].title]),
    [
      [false, "Page 1"],
      [false, "Page 2"],
    ]
  );
  assert.equal(calls.length, 2);
  assert.equal(SEARCH_PROVIDERS[ID].cacheTTLMs, 0);
});

test("a Mojeek error arrives with HTTP 200 and still becomes an error", async (t) => {
  scriptUpstream(
    t,
    { response: { status: "ERROR: Daily Limit Reached" } },
    { response: { status: "ERROR: something else", results: [page(1)] } },
    {}
  );
  for (const expected of [429, 502, 502]) {
    const { status, data } = await search(t);
    assert.equal(status, expected);
    assert.equal(data.usage, undefined);
  }
});

const FAILURES: [name: string, status: number, reply: Reply][] = [
  ["a request that is never answered", 504, unanswered],
  ["an answer that never ends", 504, unfinished('{"response":')],
  ["a network error", 502, new Error(`cannot reach ${REQUEST_URL}`)],
  ["an HTTP error", 500, async () => new Response(`No route: ${REQUEST_URL}`, { status: 500 })],
  ["an error in the body", 502, { response: { status: `ERROR: ${REQUEST_URL} ${KEY}` } }],
  ["an answer that is not JSON", 502, async () => new Response(`${KEY} ${REQUEST_URL}`)],
];

/** Everything the server stored: each table without the connection's own key, and each file. */
function storedText(): string {
  const db = getDbInstance();
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all();
  const rows = (tables as { name: string }[]).map(({ name }) => {
    const all = db.prepare(`SELECT * FROM "${name}"`).all() as Record<string, unknown>[];
    return name === "provider_connections" ? all.map((row) => ({ ...row, api_key: null })) : all;
  });
  const files = readdirSync(DATA_DIR, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.includes(".sqlite"))
    .map((entry) => readFileSync(join(entry.parentPath, entry.name), "utf8"));
  return JSON.stringify(rows) + files.join("\n");
}

/** Records what the console and the search logger receive. */
function recordOutput(t: TestContext) {
  const lines: unknown[] = [];
  const record = (...args: unknown[]) => void lines.push(...args);
  for (const method of ["log", "info", "warn", "error", "debug"] as const) {
    t.mock.method(console, method, record);
  }
  const written = () => inspect(lines, { depth: 9, maxArrayLength: null, maxStringLength: null });
  return { log: { debug: record, info: record, warn: record, error: record }, written };
}

for (const [name, expected, reply] of FAILURES) {
  test(`Mojeek: ${name} never shows the key`, async (t) => {
    const config = SEARCH_PROVIDERS[ID];
    const { timeoutMs } = config;
    t.after(() => void (config.timeoutMs = timeoutMs));
    config.timeoutMs = 50;
    const { log, written } = recordOutput(t);
    const calls = scriptUpstream(t, reply);

    const { status, text } = await search(t);
    assert.equal(status, expected, text);
    // A new connection, because a refusal puts the first one on hold.
    await connect();
    const input = { query: t.name, provider: ID, log } as Parameters<typeof executeWebSearch>[0];
    await assert.rejects(executeWebSearch(input), (error: Error) => {
      assert.ok(!error.message.includes(KEY), error.message);
      return true;
    });
    assert.equal(calls.length, 2);
    assert.ok(calls.every(({ url }) => url.includes(KEY)));

    await waitForCallLogSaves(10_000);
    const stored = storedText();
    assert.ok(stored.includes(t.name), "the search was recorded");
    assert.ok(!stored.includes(KEY), "no table or file has the key");
    assert.ok(!text.includes(KEY), text);
    assert.notEqual(written(), "[]", "the failure was logged");
    assert.ok(!written().includes(KEY), "no log line has the key");
  });

  test(`Mojeek key check: ${name} never shows the key`, async (t) => {
    const preset = SAFE_OUTBOUND_FETCH_PRESETS.validationWrite;
    const { timeoutMs } = preset;
    t.after(() => void (preset.timeoutMs = timeoutMs));
    preset.timeoutMs = 50;
    const { written } = recordOutput(t);
    scriptUpstream(t, reply);

    const { url, init } = SEARCH_VALIDATOR_CONFIGS[ID](KEY);
    // A local check skips the host lookup, which could outlast this short deadline.
    const result = await validateSearchProvider(url, init, {}, true, ID);
    assert.equal(result.valid, false);
    assert.match(result.error, expected === 504 ? /timed out/ : /failed|cannot reach/i);
    const shown = JSON.stringify(result) + written() + storedText();
    assert.ok(!shown.includes(KEY), result.error);
  });
}

test("a search error that spans several lines is logged whole", async (t) => {
  const { log, written } = recordOutput(t);
  const body = JSON.stringify({ error: { message: "Search is closed today" } }, null, 2);
  scriptUpstream(t, async () => new Response(body, { status: 500 }));
  await connect();
  const input = { query: t.name, provider: ID, log } as Parameters<typeof executeWebSearch>[0];
  await assert.rejects(executeWebSearch(input));
  assert.match(written(), /mojeek-search error 500: .*Search is closed today/);
});

test("the Mojeek key check is one search for a single result", async (t) => {
  const { url, init } = SEARCH_VALIDATOR_CONFIGS[ID](KEY);
  const usedUp = { response: { status: "ERROR: Daily Limit Reached" } };
  const moved = new Response(null, { status: 302, headers: { Location: "https://example.com/" } });
  const calls = scriptUpstream(t, answer(), usedUp, moved);
  const valid: boolean[] = [];
  for (let i = 0; i < 3; i++) {
    valid.push((await validateSearchProvider(url, init, {}, true, ID)).valid);
  }
  // A key that has used up its day still works tomorrow, and a redirect is not followed.
  assert.deepEqual(valid, [true, true, false]);
  assert.equal(calls.length, 3);
  assert.deepEqual(Object.fromEntries(new URL(calls[0].url).searchParams), {
    q: "test",
    fmt: "json",
    t: "1",
    api_key: KEY,
  });
});
