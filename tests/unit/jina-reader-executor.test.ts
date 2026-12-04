import test from "node:test";
import assert from "node:assert/strict";

const { jinaReaderFetch, describeBlockedJinaPage } =
  await import("../../open-sse/executors/jina-reader-fetch.ts");

// ── jinaReaderFetch tests ─────────────────────────────────────────────────────

test("jinaReaderFetch calls r.jina.ai/{url} with Bearer auth", async () => {
  const originalFetch = globalThis.fetch;
  let captured: { url: string; headers: Record<string, string> } = { url: "", headers: {} };

  globalThis.fetch = async (url, init = {}) => {
    captured = {
      url: String(url),
      headers: (init as RequestInit).headers as Record<string, string>,
    };
    return new Response("# Hello from Jina", {
      status: 200,
      headers: { "content-type": "text/plain" },
    });
  };

  try {
    const result = await jinaReaderFetch({
      url: "https://example.com",
      format: "markdown",
      includeMetadata: false,
      credentials: { apiKey: "jina-test-key" },
    });

    assert.equal(result.success, true);
    assert.ok(
      captured.url.startsWith("https://r.jina.ai/"),
      `URL should start with https://r.jina.ai/, got: ${captured.url}`
    );
    assert.ok(
      captured.url.includes(encodeURIComponent("https://example.com")),
      "URL should include encoded target URL"
    );
    assert.equal(captured.headers["Authorization"], "Bearer jina-test-key");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("jinaReaderFetch without an API key uses the anonymous tier (no Authorization header)", async () => {
  const originalFetch = globalThis.fetch;
  let captured: { url: string; headers: Record<string, string> } = { url: "", headers: {} };

  globalThis.fetch = async (url, init = {}) => {
    captured = {
      url: String(url),
      headers: (init as RequestInit).headers as Record<string, string>,
    };
    return new Response(JSON.stringify({ data: { content: "# Keyless page" } }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };

  try {
    const result = await jinaReaderFetch({
      url: "https://example.com",
      format: "markdown",
      includeMetadata: false,
      credentials: {},
    });

    assert.equal(result.success, true);
    assert.equal(result.data?.content, "# Keyless page");
    assert.ok(captured.url.startsWith("https://r.jina.ai/"));
    assert.equal("Authorization" in captured.headers, false, "no key → no Authorization header");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("jinaReaderFetch propagates non-200 status without stack trace", async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () => {
    return new Response("Forbidden", {
      status: 403,
      headers: { "content-type": "text/plain" },
    });
  };

  try {
    const result = await jinaReaderFetch({
      url: "https://example.com",
      format: "markdown",
      includeMetadata: false,
      credentials: { apiKey: "bad-key" },
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 403);
    assert.ok(result.error, "should have error message");
    assert.ok(!result.error.includes("at /"), "error must not contain stack trace");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("jinaReaderFetch parses JSON response with data.content", async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () => {
    return new Response(
      JSON.stringify({
        data: {
          content: "# Parsed content",
          title: "Title from JSON",
          description: "A description",
          links: ["https://example.com/a", "https://example.com/b"],
        },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  try {
    const result = await jinaReaderFetch({
      url: "https://example.com",
      format: "markdown",
      includeMetadata: true,
      credentials: { apiKey: "jina-key" },
    });

    assert.equal(result.success, true);
    assert.ok(result.data, "should have data");
    assert.equal(result.data.provider, "jina-reader");
    assert.ok(result.data.content.includes("Parsed content"), "content should be parsed");
    assert.ok(result.data.metadata?.title === "Title from JSON", "metadata title should be set");
    assert.equal(result.data.screenshot_url, null);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("jinaReaderFetch falls back to plain text when response is not JSON", async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () => {
    return new Response("Plain text content from Jina", {
      status: 200,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  };

  try {
    const result = await jinaReaderFetch({
      url: "https://example.com",
      format: "markdown",
      includeMetadata: false,
      credentials: { apiKey: "jina-key" },
    });

    assert.equal(result.success, true);
    assert.ok(
      result.data?.content.includes("Plain text content"),
      "should include plain text content"
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("jinaReaderFetch sets X-Return-Format header to html for html format", async () => {
  const originalFetch = globalThis.fetch;
  let capturedHeaders: Record<string, string> = {};

  globalThis.fetch = async (_url, init = {}) => {
    capturedHeaders = (init as RequestInit).headers as Record<string, string>;
    return new Response("<html>content</html>", {
      status: 200,
      headers: { "content-type": "text/html" },
    });
  };

  try {
    await jinaReaderFetch({
      url: "https://example.com",
      format: "html",
      includeMetadata: false,
      credentials: { apiKey: "jina-key" },
    });

    assert.equal(capturedHeaders["X-Return-Format"], "html");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

// ── Blocked / CAPTCHA target pages ───────────────────────────────────────────
// Jina Reader answers HTTP 200 even when the TARGET site blocked it. The shapes
// below mirror live r.jina.ai responses (JSON mode): a 403 block page reports
// `data.httpStatus`, a CAPTCHA wall reports `data.warning`. Detection approach
// adapted from Agent Reach (github.com/Panniantong/Agent-Reach, MIT).

async function fetchWithStub(
  body: unknown,
  contentType = "application/json",
  options: { format?: "markdown" | "html"; includeMetadata?: boolean } = {}
) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(typeof body === "string" ? body : JSON.stringify(body), {
      status: 200,
      headers: { "content-type": contentType },
    });
  try {
    return await jinaReaderFetch({
      url: "https://blocked.example/page",
      format: options.format ?? "markdown",
      includeMetadata: options.includeMetadata ?? false,
      credentials: { apiKey: "jina-key" },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("jinaReaderFetch maps a target-side HTTP error (data.httpStatus 403) to 422", async () => {
  const result = await fetchWithStub({
    code: 200,
    data: {
      title: "",
      content: "You've been blocked by network security. Log in to continue.",
      httpStatus: 403,
      warning: "Target URL returned error 403: Forbidden",
    },
  });

  assert.equal(result.success, false);
  assert.equal(result.status, 422);
  assert.match(result.error ?? "", /target page returned HTTP 403/);
  assert.ok(!result.error?.includes("blocked by network security"), "block page is not echoed");
});

test("jinaReaderFetch maps a CAPTCHA wall with no content to 422", async () => {
  const result = await fetchWithStub({
    code: 200,
    data: {
      title: "shop.example",
      content: "",
      httpStatus: 200,
      warning:
        "This page maybe requiring CAPTCHA, please make sure you are authorized to access this page.",
    },
  });

  assert.equal(result.success, false);
  assert.equal(result.status, 422);
  assert.match(result.error ?? "", /CAPTCHA or anti-bot challenge/);
});

test("jinaReaderFetch maps a Cloudflare challenge page to 422", async () => {
  const result = await fetchWithStub({
    code: 200,
    data: {
      title: "Just a moment...",
      content: "## Performing security verification\n\nThis website uses a security service.",
      httpStatus: 200,
      warning:
        "This page maybe requiring CAPTCHA, please make sure you are authorized to access this page.",
    },
  });

  assert.equal(result.success, false);
  assert.equal(result.status, 422);
});

test("jinaReaderFetch keeps a real page that only carries the CAPTCHA warning", async () => {
  const result = await fetchWithStub({
    code: 200,
    data: {
      title: "Release notes",
      content: "# Release notes\n\nVersion 2.0 ships a new parser and faster startup.",
      httpStatus: 200,
      warning:
        "This page maybe requiring CAPTCHA, please make sure you are authorized to access this page.",
    },
  });

  assert.equal(result.success, true);
  assert.ok(result.data?.content.includes("new parser"));
});

test("jinaReaderFetch maps a target-side error in text mode to 422", async () => {
  const result = await fetchWithStub(
    "Title: \n\nURL Source: https://blocked.example/page\n\nWarning: Target URL returned error 404: Not Found\n\nMarkdown Content:\nPage not found",
    "text/plain; charset=utf-8"
  );

  assert.equal(result.success, false);
  assert.equal(result.status, 422);
  assert.match(result.error ?? "", /target page returned HTTP 404/);
});

test("jinaReaderFetch maps a Cloudflare block page in text mode to 422", async () => {
  const result = await fetchWithStub(
    "Title: Attention Required! | Cloudflare\n\nURL Source: https://blocked.example/page\n\nMarkdown Content:\nSorry, you have been blocked\n\nCloudflare Ray ID: 8f00000000000000",
    "text/plain; charset=utf-8"
  );

  assert.equal(result.success, false);
  assert.equal(result.status, 422);
});

// ── html format, text-mode metadata, the detection helper ───────────────────

const CAPTCHA_WARNING =
  "This page maybe requiring CAPTCHA, please make sure you are authorized to access this page.";

test("jinaReaderFetch reads data.html for the html format", async () => {
  // Live r.jina.ai with X-Return-Format: html puts the page in `data.html`, not `data.content`.
  const result = await fetchWithStub(
    {
      code: 200,
      data: { title: "Example", html: "<html><body>Hi</body></html>", httpStatus: 200 },
    },
    "application/json",
    { format: "html" }
  );

  assert.equal(result.success, true);
  assert.equal(result.data?.content, "<html><body>Hi</body></html>");
});

test("jinaReaderFetch keeps an html-format page that carries the CAPTCHA warning", async () => {
  const result = await fetchWithStub(
    {
      code: 200,
      data: {
        title: "Example",
        html: "<html><body><h1>Release notes</h1><p>Version 2.0</p></body></html>",
        httpStatus: 200,
        warning: CAPTCHA_WARNING,
      },
    },
    "application/json",
    { format: "html" }
  );

  assert.equal(result.success, true, "real html is not mistaken for an empty CAPTCHA wall");
  assert.ok(result.data?.content.includes("Release notes"));
});

test("jinaReaderFetch still maps an empty html-format CAPTCHA wall to 422", async () => {
  const result = await fetchWithStub(
    {
      code: 200,
      data: { title: "shop.example", html: "", httpStatus: 200, warning: CAPTCHA_WARNING },
    },
    "application/json",
    { format: "html" }
  );

  assert.equal(result.success, false);
  assert.equal(result.status, 422);
});

test("jinaReaderFetch returns null metadata for a text response, as before", async () => {
  const result = await fetchWithStub(
    "Title: Release notes\n\nURL Source: https://blocked.example/page\n\nMarkdown Content:\n# Release notes",
    "text/plain; charset=utf-8",
    { includeMetadata: true }
  );

  assert.equal(result.success, true);
  assert.equal(result.data?.metadata, null);
});

test("describeBlockedJinaPage explains blocked pages and passes real ones", () => {
  const real = { content: "# Docs", title: "Docs", httpStatus: 200, warning: "" };
  assert.equal(describeBlockedJinaPage(real), null);
  assert.match(
    describeBlockedJinaPage({ ...real, httpStatus: 451 }) ?? "",
    /target page returned HTTP 451/
  );
  assert.match(
    describeBlockedJinaPage({ ...real, content: "", warning: CAPTCHA_WARNING }) ?? "",
    /CAPTCHA or anti-bot challenge/
  );
  assert.equal(describeBlockedJinaPage({ ...real, warning: CAPTCHA_WARNING }), null);
});
