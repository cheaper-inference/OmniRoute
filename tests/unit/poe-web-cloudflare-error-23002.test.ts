import { afterEach, test } from "node:test";
import assert from "node:assert/strict";

// #23002: poe.com answers a plain fetch with a Cloudflare challenge page (HTTP 403,
// "Just a moment..."). The executor copied the whole HTML page into the error message
// that reaches the client. A challenge must produce a short fixed message, and any
// other upstream error body must reach the client cut short and without HTML.
const { PoeWebExecutor } = await import("../../open-sse/executors/poe-web.ts");
const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");

const CF_CHALLENGE_HTML =
  '<!DOCTYPE html><html lang="en-US"><head><title>Just a moment...</title></head>' +
  "<body><noscript>Enable JavaScript and cookies to continue</noscript>" +
  "<script>window._cf_chl_opt={cvId:'3',cZone:'www.poe.com',cType:'managed'};</script>" +
  "</body></html>";

const originalFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = originalFetch;
});

function stubFetch(status: number, body: string, headers: Record<string, string> = {}) {
  globalThis.fetch = (async () => new Response(body, { status, headers })) as typeof fetch;
}

async function runPoe() {
  const executor = new PoeWebExecutor();
  const result = await executor.execute({
    model: "poe-default",
    body: { model: "poe-default", messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { apiKey: "p-b=test-cookie" },
    signal: undefined,
  } as Parameters<PoeWebExecutor["execute"]>[0]);
  const json = (await result.response.json()) as { error?: { message?: unknown } };
  return { status: result.response.status, message: String(json.error?.message ?? "") };
}

const challengeCases: Array<[string, string, Record<string, string>]> = [
  [
    "challenge page with cf-mitigated header",
    CF_CHALLENGE_HTML,
    { "content-type": "text/html; charset=UTF-8", "cf-mitigated": "challenge" },
  ],
  ["challenge page without the header", CF_CHALLENGE_HTML, { "content-type": "text/html" }],
  ["cf-mitigated header with an empty body", "", { "cf-mitigated": "challenge" }],
];

for (const [name, body, headers] of challengeCases) {
  test(`#23002 403 ${name} gives a short Cloudflare message without the page`, async () => {
    stubFetch(403, body, headers);
    const { status, message } = await runPoe();
    assert.equal(status, 403);
    assert.match(message, /cloudflare/i);
    assert.match(message, /challenge/i);
    assert.doesNotMatch(message, /<!DOCTYPE|<html|<script|<title|_cf_chl_opt|just a moment/i);
    assert.ok(message.length <= 200, `message has ${message.length} chars`);
  });
}

test("#23002 a Cloudflare challenge is not classified as a terminal FORBIDDEN", async () => {
  stubFetch(403, CF_CHALLENGE_HTML, { "cf-mitigated": "challenge" });
  const { message } = await runPoe();
  assert.notEqual(
    classifyProviderError(403, message, "poe-web"),
    PROVIDER_ERROR_TYPES.FORBIDDEN,
    "a challenge says nothing about the cookie and must not ban the connection"
  );
});

test("#23002 a long plain-text error body is cut short", async () => {
  stubFetch(500, "upstream failure ".repeat(800), { "content-type": "text/plain" });
  const { status, message } = await runPoe();
  assert.equal(status, 500);
  assert.match(message, /^Poe error: upstream failure/);
  assert.ok(message.length <= 220, `message has ${message.length} chars`);
});

test("#23002 an HTML error page that is not a challenge is left out of the message", async () => {
  const page =
    "<!DOCTYPE html><html><head><title>502 Bad Gateway</title></head><body>" +
    "<h1>Bad Gateway</h1>" +
    "<p>The server returned an invalid response.</p>".repeat(40) +
    "</body></html>";
  stubFetch(502, page, { "content-type": "text/html" });
  const { status, message } = await runPoe();
  assert.equal(status, 502);
  assert.match(message, /502/);
  assert.doesNotMatch(message, /<!DOCTYPE|<html|<body|<h1/i);
  assert.ok(message.length <= 220, `message has ${message.length} chars`);
});
