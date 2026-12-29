import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test, { type TestContext } from "node:test";
import { load } from "js-yaml";

import { SEARCH_PROVIDERS as SEARCH_REGISTRY } from "@omniroute/open-sse/config/searchRegistry.ts";
import {
  WEB_FETCH_FREE_QUOTA,
  summarizeWebFetchFreeQuotas,
} from "@omniroute/open-sse/config/webFetchProviders.ts";
import {
  ANONYMOUS_CAPABLE_WEB_FETCH_PROVIDERS,
  EXPLICIT_ONLY_WEB_FETCH_PROVIDERS,
  WEB_FETCH_PROVIDERS,
  handleWebFetch,
  type WebFetchFormat,
  type WebFetchProviderId,
} from "@omniroute/open-sse/handlers/webFetch.ts";
import { webFetchInput } from "@omniroute/open-sse/mcp-server/schemas/tools.ts";
import { SEARCH_PROVIDERS } from "@/shared/constants/providers/search.ts";
import { v1WebFetchSchema } from "@/shared/validation/schemas/apiV1.ts";

const apiKey = "fixture-value";
const page = "https://example.com/page";
const stackDetail = "Upstream failed\n    at run (/srv/app/index.js:10:5)";
const png = "data:image/png;base64,QQ==";
const READERS = ["outcrawl", "fastcrw"] as const satisfies readonly WebFetchProviderId[];

/** The answer each API gives for the same page: Outcrawl has no envelope. */
const answers = {
  outcrawl: (fields: object) => ({ url: page, statusCode: 200, cacheState: "miss", ...fields }),
  fastcrw: (fields: object) => ({ success: true, data: fields }),
};

async function read(
  t: TestContext,
  provider: WebFetchProviderId,
  respond: () => Response,
  request: { format?: WebFetchFormat; include_metadata?: boolean } = {},
  key: string | undefined = apiKey
) {
  const calls: { url: string; init: RequestInit }[] = [];
  const fetchMock = t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    calls.push({ url: String(url), init });
    return respond();
  });
  try {
    const result = await handleWebFetch({ url: page, ...request }, { apiKey: key }, provider);
    return { result, calls };
  } finally {
    fetchMock.mock.restore();
  }
}

test("both page readers join every fetch surface and need a key", () => {
  for (const provider of READERS) {
    assert.ok(WEB_FETCH_PROVIDERS.includes(provider), `${provider} joins WEB_FETCH_PROVIDERS`);
    assert.deepEqual(SEARCH_PROVIDERS[provider].serviceKinds, ["webSearch", "webFetch"]);
    assert.equal(v1WebFetchSchema.parse({ url: page, provider }).provider, provider);
    assert.equal(webFetchInput.parse({ url: page, provider }).provider, provider);
    assert.equal(EXPLICIT_ONLY_WEB_FETCH_PROVIDERS.has(provider), false);
    assert.equal(ANONYMOUS_CAPABLE_WEB_FETCH_PROVIDERS.has(provider), false);
  }
  // Registry order drives automatic provider selection: keep outcrawl ahead of
  // fastcrw without requiring the pair to remain the final two entries.
  const outcrawlIndex = WEB_FETCH_PROVIDERS.indexOf("outcrawl");
  const fastcrwIndex = WEB_FETCH_PROVIDERS.indexOf("fastcrw");
  assert.ok(outcrawlIndex !== -1 && fastcrwIndex !== -1, "both readers are registered");
  assert.ok(outcrawlIndex < fastcrwIndex, "outcrawl must precede fastcrw in WEB_FETCH_PROVIDERS");
});

test("the OpenAPI fetch route lists the providers the schema accepts", () => {
  const spec = load(readFileSync(new URL("../../docs/openapi.yaml", import.meta.url), "utf8")) as {
    paths: Record<string, unknown>;
  };
  assert.partialDeepStrictEqual(spec.paths["/api/v1/web/fetch"], {
    post: {
      requestBody: {
        content: {
          "application/json": {
            schema: { properties: { provider: { enum: [...WEB_FETCH_PROVIDERS] } } },
          },
        },
      },
    },
  });
});

test("credits shared with search are counted once, on the search side", () => {
  const others = Object.fromEntries(
    Object.entries(WEB_FETCH_FREE_QUOTA).filter(([id]) => !READERS.some((own) => own === id))
  );
  assert.deepEqual(summarizeWebFetchFreeQuotas(), summarizeWebFetchFreeQuotas(others));
  assert.deepEqual(
    READERS.map((id) => WEB_FETCH_FREE_QUOTA[id]),
    [
      { monthly: 1_000, unit: "credits", sharedWithSearch: true },
      { monthly: 0, unit: "credits", sharedWithSearch: true },
    ]
  );
  // 1,000 credits at 5 per search, and one-time credits that are no monthly allowance.
  assert.equal(SEARCH_REGISTRY.outcrawl.freeMonthlyQuota, 200);
  assert.equal(SEARCH_REGISTRY.fastcrw.freeMonthlyQuota, 0);
  assert.match(
    SEARCH_PROVIDERS.fastcrw.freeNote,
    /search costs 2 credits and reading a page costs 1\.$/
  );
});

for (const provider of READERS) {
  test(`${provider} reads a page in each format, with the provider's own cache default`, async (t) => {
    const fields = {
      markdown: "# Page",
      html: "<h1>Page</h1>",
      links: ["https://example.com/a"],
      // Outcrawl sends bare base64 and fastCRW a data URL.
      screenshot: provider === "outcrawl" ? "QQ==" : png,
      metadata: { title: "Page", description: "", stoppedOn: "parser-finished" },
    };
    for (const [format, content] of [
      ["markdown", "# Page"],
      ["html", "<h1>Page</h1>"],
      ["links", '["https://example.com/a"]'],
      ["screenshot", ""],
    ] as const) {
      const { result, calls } = await read(
        t,
        provider,
        () => Response.json(answers[provider](fields)),
        { format, include_metadata: true }
      );
      const [{ url, init }] = calls;
      assert.equal(calls.length, 1);
      assert.equal(
        url,
        `https://api.${provider}.${provider === "outcrawl" ? "ai" : "com"}/v1/scrape`
      );
      assert.equal(init.redirect, "error");
      assert.equal(new Headers(init.headers).get("Authorization"), `Bearer ${apiKey}`);
      assert.deepEqual(JSON.parse(String(init.body)), { url: page, formats: [format] });
      assert.deepEqual(result, {
        success: true,
        data: {
          provider,
          url: page,
          content,
          links: fields.links,
          metadata: { title: "Page", description: null },
          screenshot_url: format === "screenshot" ? png : null,
        },
      });
    }
  });

  test(`${provider} keeps the error status and hides upstream internals`, async (t) => {
    const { result } = await read(t, provider, () =>
      Response.json({ message: stackDetail, error: stackDetail }, { status: 429 })
    );
    assert.equal(result.status, 429);
    assert.match(result.error ?? "", /HTTP 429\): Upstream failed$/);

    const opaque = await read(
      t,
      provider,
      () => new Response(`<html>${apiKey}</html>`, { status: 503 })
    );
    assert.equal(opaque.result.status, 503);
    assert.match(opaque.result.error ?? "", /HTTP 503\)$/);
  });

  test(`${provider} fails without the asked format, on a timeout and without a key`, async (t) => {
    const empty = await read(t, provider, () => Response.json(answers[provider]({})));
    assert.equal(empty.result.status, 502);

    for (const name of ["TimeoutError", "AbortError"]) {
      const late = await read(t, provider, () => {
        throw new DOMException("The operation timed out", name);
      });
      assert.equal(late.result.status, 504, name);
    }

    const keyless = await read(t, provider, () => Response.json({}), {}, "");
    assert.equal(keyless.result.status, 401);
    assert.equal(keyless.calls.length, 0);
  });
}

test("a challenge page or a blocked read is a failure, never content", async (t) => {
  const challenge = answers.outcrawl({
    markdown: "Verify you are human",
    metadata: { stoppedOn: "challenge" },
  });
  const blocked = { success: false, error: stackDetail, data: { markdown: "Access denied" } };
  for (const [provider, answer, error] of [
    ["outcrawl", challenge, "Outcrawl reached a challenge page instead of the content"],
    ["fastcrw", blocked, "fastCRW could not read the page"],
  ] as const) {
    const { result } = await read(t, provider, () => Response.json(answer));
    assert.deepEqual(result, { success: false, status: 502, error });
  }
});
