import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-web-fetch-fallback-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const webFetchRoute = await import("../../src/app/api/v1/web/fetch/route.ts");

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedConnection(
  provider: string,
  overrides: {
    apiKey?: string | null;
    rateLimitedUntil?: string | null;
  } = {}
) {
  return providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-${Math.random().toString(16).slice(2, 8)}`,
    apiKey: overrides.apiKey ?? "test-key",
    isActive: true,
    testStatus: "active",
    rateLimitedUntil: overrides.rateLimitedUntil ?? null,
    providerSpecificData: {},
  });
}

function postWebFetch(body: Record<string, unknown>) {
  return webFetchRoute.POST(
    new Request("http://localhost/api/v1/web/fetch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: "https://example.com", ...body }),
    })
  );
}

interface WebFetchTestBody {
  provider?: string;
  content?: string;
  error?: { message: string };
}

async function readJson(response: Response): Promise<WebFetchTestBody> {
  return (await response.json()) as WebFetchTestBody;
}

const FUTURE_ISO = new Date(Date.now() + 5 * 60 * 1000).toISOString();

test.beforeEach(async () => {
  await resetStorage();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// ── (a) credential-time: rate-limited stub is skipped, not short-circuited ──

test("auto-select skips a rate-limited firecrawl and falls to jina-reader", async () => {
  await seedConnection("firecrawl", { rateLimitedUntil: FUTURE_ISO });
  await seedConnection("jina-reader", { apiKey: "jina-key" });

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes("api.firecrawl.dev")) {
      throw new Error("firecrawl should never be called once rate-limited");
    }
    if (u.includes("r.jina.ai")) {
      return new Response(JSON.stringify({ data: { content: "jina content", links: [] } }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    throw new Error(`unexpected fetch to ${u}`);
  };

  try {
    const response = await postWebFetch({});
    const body = await readJson(response);

    assert.equal(response.status, 200);
    assert.equal(body.provider, "jina-reader");
    assert.equal(body.content, "jina content");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

// ── (b) request-time: credentialed provider returns 429 → falls through ────

test("auto-select falls through to jina-reader when firecrawl returns 429 at request time", async () => {
  await seedConnection("firecrawl", { apiKey: "fc-key" });
  await seedConnection("jina-reader", { apiKey: "jina-key" });

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes("api.firecrawl.dev")) {
      return new Response(JSON.stringify({ error: "rate limited" }), {
        status: 429,
        headers: { "content-type": "application/json" },
      });
    }
    if (u.includes("r.jina.ai")) {
      return new Response(JSON.stringify({ data: { content: "jina content", links: [] } }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    throw new Error(`unexpected fetch to ${u}`);
  };

  try {
    const response = await postWebFetch({});
    const body = await readJson(response);

    assert.equal(response.status, 200);
    assert.equal(body.provider, "jina-reader");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

// ── (c) provider-specific quota status (402/403) triggers fallback; plain 400 does NOT ──

test("auto-select falls through to jina-reader when firecrawl returns 403 (quota-style)", async () => {
  await seedConnection("firecrawl", { apiKey: "fc-key" });
  await seedConnection("jina-reader", { apiKey: "jina-key" });

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes("api.firecrawl.dev")) {
      return new Response(JSON.stringify({ error: "quota exceeded" }), {
        status: 403,
        headers: { "content-type": "application/json" },
      });
    }
    if (u.includes("r.jina.ai")) {
      return new Response(JSON.stringify({ data: { content: "jina content", links: [] } }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    throw new Error(`unexpected fetch to ${u}`);
  };

  try {
    const response = await postWebFetch({});
    const body = await readJson(response);

    assert.equal(response.status, 200);
    assert.equal(body.provider, "jina-reader");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("auto-select does NOT fall through when firecrawl returns a plain 400 bad request", async () => {
  await seedConnection("firecrawl", { apiKey: "fc-key" });
  await seedConnection("jina-reader", { apiKey: "jina-key" });

  let jinaWasCalled = false;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes("api.firecrawl.dev")) {
      return new Response(JSON.stringify({ error: "bad url" }), {
        status: 400,
        headers: { "content-type": "application/json" },
      });
    }
    if (u.includes("r.jina.ai")) {
      jinaWasCalled = true;
      return new Response(JSON.stringify({ data: { content: "jina content", links: [] } }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    throw new Error(`unexpected fetch to ${u}`);
  };

  try {
    const response = await postWebFetch({});
    const body = await readJson(response);

    assert.equal(response.status, 400);
    assert.equal(jinaWasCalled, false, "jina-reader must not be tried for a non-quota 400");
    assert.ok(!(body.error?.message ?? "").includes("at /"), "error must not leak stack paths");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

// ── (d) explicit rate-limited provider → 429, no silent fallback ───────────

test("explicit rate-limited provider request returns 429 without falling back", async () => {
  await seedConnection("firecrawl", { rateLimitedUntil: FUTURE_ISO });
  await seedConnection("jina-reader", { apiKey: "jina-key" });

  let jinaWasCalled = false;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes("r.jina.ai")) {
      jinaWasCalled = true;
    }
    throw new Error(`unexpected fetch to ${u}`);
  };

  try {
    const response = await postWebFetch({ provider: "firecrawl" });
    const body = await readJson(response);

    assert.equal(response.status, 429);
    assert.equal(jinaWasCalled, false, "explicit provider request must never fall back");
    assert.ok(response.headers.get("Retry-After"), "should include a Retry-After header");
    assert.ok(!(body.error?.message ?? "").includes("at /"), "error must not leak stack paths");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("explicit DeepSeek Fetch reuses the chat key when no fetch key is configured", async (t) => {
  await seedConnection("deepseek", { apiKey: "deepseek-chat-key" });
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ content: "DeepSeek content" })
  );

  const response = await postWebFetch({ provider: "deepseek-search" });
  assert.equal(response.status, 200);
  assert.equal((await readJson(response)).provider, "deepseek-search");
  assert.equal(upstream.mock.callCount(), 1);
  const [url, init] = upstream.mock.calls[0].arguments as [string, RequestInit];
  assert.equal(url, "https://api.deepseek.com/v1/tools/fetch");
  assert.equal(new Headers(init.headers).get("Authorization"), "Bearer deepseek-chat-key");
});

test("explicit DeepSeek Fetch accepts the opt-in environment key without a stored connection", async (t) => {
  const env = {
    OMNIROUTE_PROVIDER_ENV_KEYS: "true",
    DEEPSEEK_API_KEY: "deepseek-env-test-key",
  };
  for (const [key, value] of Object.entries(env)) {
    const previous = process.env[key];
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
    process.env[key] = value;
  }
  const upstream = t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(url, "https://api.deepseek.com/v1/tools/fetch");
    assert.equal(new Headers(init.headers).get("Authorization"), "Bearer deepseek-env-test-key");
    return Response.json({ content: "DeepSeek content" });
  });

  const response = await postWebFetch({ provider: "deepseek-search" });
  assert.equal(response.status, 200);
  assert.equal(upstream.mock.callCount(), 1);
});

test("explicit DeepSeek Fetch uses the chat key while its own key is rate limited, as Search does", async (t) => {
  await seedConnection("deepseek-search", { rateLimitedUntil: FUTURE_ISO });
  await seedConnection("deepseek", { apiKey: "deepseek-chat-key" });
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ content: "DeepSeek content" })
  );

  const response = await postWebFetch({ provider: "deepseek-search" });
  assert.equal(response.status, 200);
  assert.equal((await readJson(response)).content, "DeepSeek content");
  assert.equal(upstream.mock.callCount(), 1);
  const [, init] = upstream.mock.calls[0].arguments as [string, RequestInit];
  assert.equal(new Headers(init.headers).get("Authorization"), "Bearer deepseek-chat-key");
});

test("explicit DeepSeek Fetch returns 429 when its own key and the chat key are rate limited", async (t) => {
  await seedConnection("deepseek-search", { rateLimitedUntil: FUTURE_ISO });
  await seedConnection("deepseek", { rateLimitedUntil: FUTURE_ISO });
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ content: "should not be fetched" })
  );

  const response = await postWebFetch({ provider: "deepseek-search" });
  assert.equal(response.status, 429);
  assert.ok(response.headers.get("Retry-After"));
  assert.equal(upstream.mock.callCount(), 0);
});

// ── (e) whole pool exhausted at request time → single 429 with retry-after ─

test("auto-select returns a single 429 with retry-after when the whole pool is exhausted", async () => {
  await seedConnection("firecrawl", { apiKey: "fc-key" });
  await seedConnection("jina-reader", { apiKey: "jina-key" });
  await seedConnection("tavily-search", { apiKey: "tavily-key" });
  await seedConnection("tinyfish", { apiKey: "tf-key" });

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    return new Response(JSON.stringify({ error: "rate limited" }), {
      status: 429,
      headers: { "content-type": "application/json" },
    });
  };

  try {
    const response = await postWebFetch({});
    const body = await readJson(response);

    assert.equal(response.status, 429);
    assert.ok(response.headers.get("Retry-After"), "should include a Retry-After header");
    assert.ok(!(body.error?.message ?? "").includes("at /"), "error must not leak stack paths");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

// ── No credentials at all → generic 400 (unchanged behavior) ──────────────

test("auto-select returns 400 when no web-fetch provider is configured", async () => {
  const response = await postWebFetch({});
  const body = await readJson(response);

  assert.equal(response.status, 400);
  assert.ok((body.error?.message ?? "").includes("No credentials configured"));
});

for (const [upstreamStatus, expectedStatus] of [
  [402, 429],
  [403, 403],
]) {
  test(`DeepSeek Fetch ${upstreamStatus} is ${upstreamStatus === 402 ? "pool exhaustion" : "a policy rejection"}`, async () => {
    await seedConnection("deepseek", { apiKey: "deepseek-test-key" });
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (url) => {
      assert.equal(String(url), "https://api.deepseek.com/v1/tools/fetch");
      return new Response(JSON.stringify({ error: { message: "upstream failure" } }), {
        status: upstreamStatus,
      });
    };
    try {
      // With no other usable provider, insufficient balance exhausts the pool.
      // A Fetch security-policy denial must remain 403, not become quota exhaustion.
      assert.equal((await postWebFetch({})).status, expectedStatus);
      assert.equal((await postWebFetch({ provider: "deepseek-search" })).status, upstreamStatus);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
}

// DeepSeek Fetch only returns markdown, so the pool never routes another format to it.
test("auto-select skips DeepSeek Fetch when the format is not markdown", async () => {
  await seedConnection("deepseek", { apiKey: "deepseek-test-key" });
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    throw new Error(`no upstream call expected, got ${String(url)}`);
  };
  try {
    const response = await postWebFetch({ format: "html" });
    const body = await readJson(response);
    assert.equal(response.status, 400);
    assert.ok(
      (body.error?.message ?? "").includes("No credentials configured"),
      body.error?.message
    );
    assert.ok(!(body.error?.message ?? "").includes("DeepSeek"), body.error?.message);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("fallback does not move a non-markdown fetch to DeepSeek Fetch", async () => {
  await seedConnection("firecrawl");
  await seedConnection("deepseek", { apiKey: "deepseek-test-key" });
  const calls: string[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const host = new URL(String(url)).hostname;
    calls.push(host);
    if (host === "api.firecrawl.dev") {
      return Response.json({ error: "rate limited" }, { status: 429 });
    }
    throw new Error(`unexpected upstream ${host}`);
  };
  try {
    const response = await postWebFetch({ format: "links" });
    const body = await readJson(response);
    // The pool is exhausted after Firecrawl; DeepSeek is never tried for links.
    assert.equal(response.status, 429, body.error?.message);
    assert.ok(!(body.error?.message ?? "").includes("DeepSeek"), body.error?.message);
    assert.deepEqual(calls, ["api.firecrawl.dev"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("auto-select continues past Jina insufficient balance after Firecrawl rejects a site", async () => {
  await seedConnection("firecrawl");
  await seedConnection("jina-reader");
  await seedConnection("tavily-search");
  const calls: string[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const host = new URL(String(url)).hostname;
    calls.push(host);
    if (host === "api.firecrawl.dev") {
      return Response.json({ error: "we do not support this site" }, { status: 403 });
    }
    if (host === "r.jina.ai") {
      return Response.json({ name: "InsufficientBalanceError", status: 40203 }, { status: 402 });
    }
    if (host === "api.tavily.com") {
      return Response.json({ results: [{ raw_content: "complete extracted content" }] });
    }
    throw new Error(`Unexpected upstream: ${host}`);
  };
  try {
    const response = await postWebFetch({});
    const body = await readJson(response);
    assert.equal(response.status, 200);
    assert.equal(body.provider, "tavily-search");
    assert.equal(body.content, "complete extracted content");
    assert.deepEqual(calls, ["api.firecrawl.dev", "r.jina.ai", "api.tavily.com"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

for (const status of [401, 403]) {
  test(`auto-select preserves Jina ${status} authorization failures`, async () => {
    await seedConnection("jina-reader");
    await seedConnection("tavily-search");
    const calls: string[] = [];
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (url) => {
      const host = new URL(String(url)).hostname;
      calls.push(host);
      return Response.json({ error: "Access denied" }, { status });
    };
    try {
      const response = await postWebFetch({});
      assert.equal(response.status, status);
      assert.deepEqual(calls, ["r.jina.ai"]);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
}

// Outcrawl lists 402, 403 and 429 for a read and does not say which one ends the monthly credits.
for (const status of [402, 403, 429]) {
  test(`auto-select moves from Outcrawl to fastCRW on ${status}`, async () => {
    await seedConnection("outcrawl");
    await seedConnection("fastcrw");
    const calls: string[] = [];
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (url) => {
      const host = new URL(String(url)).hostname;
      calls.push(host);
      if (host.endsWith("outcrawl.ai")) {
        return Response.json({ message: "monthly credits used up" }, { status });
      }
      return Response.json({ success: true, data: { markdown: "page text" } });
    };
    try {
      const response = await postWebFetch({});
      const body = await readJson(response);
      assert.equal(response.status, 200, body.error?.message);
      assert.equal(body.provider, "fastcrw");
      assert.equal(body.content, "page text");
      assert.equal(calls.length, 2, calls.join(" "));
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
}

test("a fastCRW account without credits counts as an exhausted pool", async () => {
  await seedConnection("fastcrw");
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    Response.json({ success: false, error: "Credits exhausted" }, { status: 402 });
  try {
    assert.equal((await postWebFetch({})).status, 429);
    assert.equal((await postWebFetch({ provider: "fastcrw" })).status, 402);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("explicit Jina insufficient balance does not silently choose another provider", async () => {
  await seedConnection("jina-reader");
  await seedConnection("tavily-search");
  const calls: string[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    calls.push(new URL(String(url)).hostname);
    return Response.json({ name: "InsufficientBalanceError", status: 40203 }, { status: 402 });
  };
  try {
    const response = await postWebFetch({ provider: "jina-reader" });
    assert.equal(response.status, 402);
    assert.deepEqual(calls, ["r.jina.ai"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("auto-select reports exhausted pool after Jina insufficient balance with no fallback", async () => {
  await seedConnection("jina-reader");
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    Response.json({ name: "InsufficientBalanceError", status: 40203 }, { status: 402 });
  try {
    const response = await postWebFetch({});
    assert.equal(response.status, 429);
    assert.ok(response.headers.get("Retry-After"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("auto-select reports exhausted pool when Olostep is out of credits", async () => {
  await seedConnection("olostep-search");
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    Response.json(
      { object: "error", code: "insufficient_credits", title: "Out of credits" },
      { status: 402 }
    );
  try {
    const response = await postWebFetch({});
    assert.equal(response.status, 429);
    assert.ok(response.headers.get("Retry-After"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("auto-select never hands olostep-search a format it cannot return", async () => {
  await seedConnection("firecrawl", { apiKey: "fc-key" });
  await seedConnection("olostep-search");
  const originalFetch = globalThis.fetch;
  const hosts: string[] = [];
  globalThis.fetch = async (url) => {
    hosts.push(new URL(String(url)).hostname);
    return Response.json({ error: "rate limited" }, { status: 429 });
  };
  try {
    const screenshot = await postWebFetch({ format: "screenshot" });
    assert.equal(screenshot.status, 429);
    assert.ok(screenshot.headers.get("Retry-After"));
    assert.deepEqual(hosts, ["api.firecrawl.dev"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("auto-select still falls back to olostep-search for html", async () => {
  await seedConnection("firecrawl", { apiKey: "fc-key" });
  await seedConnection("olostep-search");
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) =>
    new URL(String(url)).hostname === "api.olostep.com"
      ? Response.json({ result: { html_content: "<p>Body</p>" } })
      : Response.json({ error: "rate limited" }, { status: 429 });
  try {
    const response = await postWebFetch({ format: "html" });
    const body = await readJson(response);
    assert.equal(response.status, 200);
    assert.equal(body.provider, "olostep-search");
    assert.equal(body.content, "<p>Body</p>");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("auto-select skips Epochal on 402 quota exhaustion and reports an exhausted pool", async () => {
  await seedConnection("epochal-search");
  const originalFetch = globalThis.fetch;
  const hosts: string[] = [];
  globalThis.fetch = async (url) => {
    hosts.push(new URL(String(url)).hostname);
    return Response.json(
      { error: { type: "insufficient_credits", message: "Out of credits" } },
      { status: 402 }
    );
  };
  try {
    // Firecrawl is not seeded, so Epochal is the only configured fetch provider.
    const response = await postWebFetch({});
    assert.equal(response.status, 429);
    assert.ok(response.headers.get("Retry-After"));
    assert.deepEqual(hosts, ["api.epochal.com"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("auto-select never hands epochal-search a non-markdown format", async () => {
  await seedConnection("firecrawl");
  await seedConnection("epochal-search");
  const originalFetch = globalThis.fetch;
  const hosts: string[] = [];
  globalThis.fetch = async (url) => {
    hosts.push(new URL(String(url)).hostname);
    return Response.json({ error: "rate limited" }, { status: 429 });
  };
  try {
    // Firecrawl supports links and gets tried; Epochal (markdown-only) must be skipped,
    // leaving the pool exhausted at 429 rather than falling through to a 400 or an Epochal call.
    const response = await postWebFetch({ format: "links" });
    assert.equal(response.status, 429);
    assert.deepEqual(hosts, ["api.firecrawl.dev"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
