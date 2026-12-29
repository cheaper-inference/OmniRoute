import test from "node:test";
import assert from "node:assert/strict";

const { validateGeminiWebProvider } =
  await import("../../src/lib/providers/validation/webProvidersB.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { classifyFailure } =
  await import("../../src/app/api/providers/[id]/test/publicErrorBoundary.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const originalFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});
test.after(resetDbInstance);

const SIGNED_OUT_HTML = "<html><body>Gemini landing page (signed out)</body></html>";
const SIGNED_IN_HTML = '<html><script>WIZ_global_data={"SNlM0e":"AKlEn5xyz123"}</script></html>';

test("gemini-web public validator: 200 signed-out page is not a valid session", async () => {
  globalThis.fetch = async (url) => {
    assert.equal(String(url), "https://gemini.google.com/app");
    return new Response(SIGNED_OUT_HTML, { status: 200 });
  };

  const result = await validateProviderApiKey({
    provider: "gemini-web",
    apiKey: "__Secure-1PSID=eyJPSID",
  });

  assert.equal(result.valid, false);
  assert.match(result.error || "", /Not signed in/i);
});

const exportedCookies = [
  { name: "__Secure-1PSID", value: "FAKE-PSID", domain: ".google.com", path: "/" },
  { name: "__Secure-1PSIDTS", value: "FAKE-TS" },
];

for (const [format, exported] of [
  ["array", exportedCookies],
  ["wrapped array", { cookies: exportedCookies }],
] as const) {
  test(`gemini-web public validator accepts a Cookie-Editor ${format}`, async () => {
    const requests: { url: string; cookie: string | null }[] = [];
    globalThis.fetch = async (url, init) => {
      requests.push({ url: String(url), cookie: new Headers(init?.headers).get("cookie") });
      return new Response(SIGNED_IN_HTML, { status: 200 });
    };

    const result = await validateProviderApiKey({
      provider: "gemini-web",
      apiKey: JSON.stringify(exported),
    });

    assert.deepEqual(requests, [
      {
        url: "https://gemini.google.com/app",
        cookie: "__Secure-1PSID=FAKE-PSID; __Secure-1PSIDTS=FAKE-TS",
      },
    ]);
    assert.equal(result.valid, true);
  });
}

test("gemini-web public validator sends a comma-separated paste as a cookie header (#22589)", async () => {
  const cookies: (string | null)[] = [];
  globalThis.fetch = async (_url, init) => {
    cookies.push(new Headers(init?.headers).get("cookie"));
    return new Response(SIGNED_IN_HTML, { status: 200 });
  };

  const result = await validateProviderApiKey({
    provider: "gemini-web",
    apiKey: "__Secure-1PSIDTS=FAKE-TS, __Secure-1PSID=FAKE-PSID",
  });

  assert.deepEqual(cookies, ["__Secure-1PSIDTS=FAKE-TS; __Secure-1PSID=FAKE-PSID"]);
  assert.equal(result.valid, true);
});

test("junk cookie value + 200 signed-out landing page (no SNlM0e) must be invalid (#15387)", async () => {
  globalThis.fetch = async () =>
    new Response(SIGNED_OUT_HTML, { status: 200, headers: { "content-type": "text/html" } });
  const result = await validateGeminiWebProvider({ apiKey: "junk123" });
  assert.equal(result.valid, false);
});

test("non-PSID cookie foo=bar must be rejected before any network call (#15387)", async () => {
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return new Response(SIGNED_OUT_HTML, { status: 200 });
  };
  const result = await validateGeminiWebProvider({ apiKey: "foo=bar" });
  assert.equal(result.valid, false);
  assert.equal(calls, 0);
});

test("pasted 'Cookie:' header prefix is stripped and PSID still found (#15387)", async () => {
  let sentCookie = "";
  globalThis.fetch = async (_url, init) => {
    sentCookie = String((init?.headers as Record<string, string>)?.Cookie ?? "");
    return new Response(SIGNED_IN_HTML, { status: 200 });
  };
  const result = await validateGeminiWebProvider({
    apiKey: "Cookie: __Secure-1PSID=g.a0abcdef; __Secure-1PSIDTS=ts",
  });
  assert.equal(result.valid, true);
  assert.ok(sentCookie.startsWith("__Secure-1PSID=g.a0abcdef"), sentCookie);
});

test("unknown redirect (non-Google host) must not be valid (#15387)", async () => {
  globalThis.fetch = async () =>
    new Response(null, { status: 302, headers: { location: "https://example.com/x" } });
  const result = await validateGeminiWebProvider({ apiKey: "__Secure-1PSID=g.a0abcdef" });
  assert.equal(result.valid, false);
});

test("200 with SNlM0e token stays valid (control)", async () => {
  globalThis.fetch = async () => new Response(SIGNED_IN_HTML, { status: 200 });
  const result = await validateGeminiWebProvider({ apiKey: "__Secure-1PSID=g.a0abcdef" });
  assert.equal(result.valid, true);
});

const LIVE_REQUEST_HINT =
  /full Cookie header from the request headers of a live gemini\.google\.com request/;

test("a 403 is reported as a refusal by Google, not as an expired cookie (#22589)", async () => {
  globalThis.fetch = async () => new Response("forbidden", { status: 403 });

  const result = await validateProviderApiKey({
    provider: "gemini-web",
    apiKey: "__Secure-1PSID=FAKE-PSID",
  });

  assert.equal(result.valid, false);
  assert.match(result.error || "", /^Access denied by Google \(403\)/);
  assert.match(result.error || "", /cookie may not be the cause/);
  assert.doesNotMatch(result.error || "", /Invalid or expired/i);
  assert.equal(classifyFailure({ error: result.error }).type, "upstream_auth_error");
});

// classifyFailure() reads the message text, so the hint must not contain words such as "network".
for (const [name, apiKey, respond, expected, diagnosis] of [
  ["missing cookie", "foo=bar", null, /^No __Secure-1PSID cookie found/, "upstream_error"],
  [
    "401",
    "__Secure-1PSID=FAKE-PSID",
    () => new Response("unauthorized", { status: 401 }),
    /^Invalid or expired __Secure-1PSID cookie \(401\)/,
    "token_expired",
  ],
  [
    "signed-out page",
    "__Secure-1PSID=FAKE-PSID",
    () => new Response(SIGNED_OUT_HTML, { status: 200 }),
    /^Not signed in/,
    "upstream_error",
  ],
  [
    "redirect to the Google login",
    "__Secure-1PSID=FAKE-PSID",
    () =>
      new Response(null, {
        status: 302,
        headers: { location: "https://accounts.google.com/ServiceLogin?continue=x" },
      }),
    /^Session expired/,
    "token_expired",
  ],
] as const) {
  test(`${name}: the message points to a live request, not to cookie storage (#22589)`, async () => {
    globalThis.fetch = async () => {
      assert.ok(respond, "no network call expected");
      return respond();
    };

    const result = await validateGeminiWebProvider({ apiKey });

    assert.equal(result.valid, false);
    assert.match(result.error || "", expected);
    assert.match(result.error || "", LIVE_REQUEST_HINT);
    assert.doesNotMatch(result.error || "", /DevTools → Cookies/);
    assert.equal(classifyFailure({ error: result.error }).type, diagnosis);
  });
}
