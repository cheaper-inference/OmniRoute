/**
 * google-ai-ultra-hermes: the Portal supplies only the secret of the pinned
 * Hermes desktop client id. One test per guard on that lookup; no test goes to
 * the network.
 */
import assert from "node:assert/strict";
import test from "node:test";

import {
  GOOGLE_AI_ULTRA_CONFIG_URL,
  GOOGLE_AI_ULTRA_DEFAULT_CLIENT_ID,
  GOOGLE_AI_ULTRA_PORTAL_MAX_BYTES,
  GOOGLE_AI_ULTRA_PORTAL_TIMEOUT_MS,
  clearGoogleAiUltraClientCache,
  generateDpopJwk,
  refreshGoogleAiUltraToken,
  resolveGoogleAiUltraClient,
} from "../../open-sse/services/googleAiUltraAuth.ts";
import { resolvePublicCred } from "../../open-sse/utils/publicCreds.ts";

const PINNED_ID = resolvePublicCred("google_ai_ultra_id");
// A fake secret with the installed-app shape, built at run time.
const FAKE_SECRET = ["GOC", "SPX-"].join("") + "x".repeat(28);

type Call = { url: string; init: RequestInit | undefined };

function recordingFetch(respond: (call: Call) => Response | Promise<Response>) {
  const calls: Call[] = [];
  const fetchImpl = (async (input: string | URL | Request, init?: RequestInit) => {
    const call = { url: String(input), init };
    calls.push(call);
    return respond(call);
  }) as typeof fetch;
  return { calls, fetchImpl };
}

function jsonResponse(
  body: unknown,
  init: { status?: number; headers?: Record<string, string> } = {}
) {
  return new Response(JSON.stringify(body), {
    status: init.status ?? 200,
    headers: { "content-type": "application/json", ...(init.headers || {}) },
  });
}

const validBody = () => ({ client_id: PINNED_ID, client_secret: FAKE_SECRET });

test.beforeEach(() => clearGoogleAiUltraClientCache());
test.after(() => clearGoogleAiUltraClientCache());

test("1. a valid Portal answer gives the pinned id and its secret, cached within the TTL", async () => {
  assert.ok(PINNED_ID, "the pinned client id is embedded");
  assert.equal(GOOGLE_AI_ULTRA_DEFAULT_CLIENT_ID, PINNED_ID);
  assert.match(PINNED_ID, /\.apps\.googleusercontent\.com$/);
  const { calls, fetchImpl } = recordingFetch(() =>
    jsonResponse(validBody(), { headers: { "cache-control": "max-age=120" } })
  );
  const first = await resolveGoogleAiUltraClient({}, fetchImpl);
  const second = await resolveGoogleAiUltraClient({}, fetchImpl);
  assert.deepEqual(first, { clientId: PINNED_ID, clientSecret: FAKE_SECRET });
  assert.deepEqual(second, first);
  assert.equal(calls.length, 1, "the second call reads the cache");
  assert.equal(calls[0].url, GOOGLE_AI_ULTRA_CONFIG_URL);
});

test("2. a Portal answer for another client id is refused and the id stays pinned", async () => {
  const { fetchImpl } = recordingFetch(() =>
    jsonResponse({
      client_id: "other-client.apps.googleusercontent.com",
      client_secret: FAKE_SECRET,
    })
  );
  const client = await resolveGoogleAiUltraClient({}, fetchImpl);
  assert.deepEqual(client, { clientId: PINNED_ID, clientSecret: "" });
});

test("3. a secret outside the installed-app shape is refused", async () => {
  const prefix = ["GOC", "SPX-"].join("");
  const shapes: unknown[] = [
    prefix + "x".repeat(5),
    "ABCDEF-" + "x".repeat(28),
    prefix + "x".repeat(14) + " " + "x".repeat(13),
    12345,
  ];
  for (const secret of shapes) {
    clearGoogleAiUltraClientCache();
    const { fetchImpl } = recordingFetch(() =>
      jsonResponse({ client_id: PINNED_ID, client_secret: secret })
    );
    const client = await resolveGoogleAiUltraClient({}, fetchImpl);
    assert.equal(client.clientSecret, "", `refused: ${typeof secret}`);
    assert.equal(client.clientId, PINNED_ID);
  }
});

function trackedStream(chunks: Uint8Array[]) {
  const state = { cancelled: false };
  let index = 0;
  const stream = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (index < chunks.length) controller.enqueue(chunks[index++]);
      else controller.close();
    },
    cancel() {
      state.cancelled = true;
    },
  });
  return { state, stream };
}

test("4a. a body declared larger than the limit is refused before it is read", async () => {
  const { state, stream } = trackedStream([new TextEncoder().encode(JSON.stringify(validBody()))]);
  const { fetchImpl } = recordingFetch(
    () =>
      new Response(stream, {
        status: 200,
        headers: {
          "content-type": "application/json",
          "content-length": String(GOOGLE_AI_ULTRA_PORTAL_MAX_BYTES + 1),
        },
      })
  );
  const client = await resolveGoogleAiUltraClient({}, fetchImpl);
  assert.equal(client.clientSecret, "");
  assert.equal(state.cancelled, true, "the body is cancelled");
});

test("4b. a streamed body that passes the limit is cancelled and refused", async () => {
  assert.equal(GOOGLE_AI_ULTRA_PORTAL_MAX_BYTES, 8192);
  const chunk = new Uint8Array(4096).fill(32);
  const { state, stream } = trackedStream([chunk, chunk, chunk, chunk]);
  const { fetchImpl } = recordingFetch(
    () => new Response(stream, { status: 200, headers: { "content-type": "application/json" } })
  );
  const client = await resolveGoogleAiUltraClient({}, fetchImpl);
  assert.equal(client.clientSecret, "");
  assert.equal(state.cancelled, true, "the reader is cancelled");
});

test("5. a non-JSON content type is refused", async () => {
  const { fetchImpl } = recordingFetch(
    () =>
      new Response(JSON.stringify(validBody()), {
        status: 200,
        headers: { "content-type": "text/html" },
      })
  );
  const client = await resolveGoogleAiUltraClient({}, fetchImpl);
  assert.equal(client.clientSecret, "");
});

test("6. invalid JSON, an array and null are refused", async () => {
  for (const text of ["{not json", JSON.stringify([validBody()]), "null"]) {
    clearGoogleAiUltraClientCache();
    const { fetchImpl } = recordingFetch(
      () => new Response(text, { status: 200, headers: { "content-type": "application/json" } })
    );
    const client = await resolveGoogleAiUltraClient({}, fetchImpl);
    assert.equal(client.clientSecret, "", text);
  }
});

test("7. a redirect status and a server error are refused, and redirects are not followed", async () => {
  for (const status of [302, 500]) {
    clearGoogleAiUltraClientCache();
    const { calls, fetchImpl } = recordingFetch(() =>
      status === 302
        ? new Response(null, { status, headers: { location: "https://example.invalid/" } })
        : jsonResponse(validBody(), { status })
    );
    const client = await resolveGoogleAiUltraClient({}, fetchImpl);
    assert.equal(client.clientSecret, "", String(status));
    assert.equal(calls[0].init?.redirect, "error");
  }
});

test("8. the lookup carries an abort signal with the 5 s timeout and only an Accept header", async () => {
  assert.equal(GOOGLE_AI_ULTRA_PORTAL_TIMEOUT_MS, 5000);
  const { calls, fetchImpl } = recordingFetch(() => jsonResponse(validBody()));
  await resolveGoogleAiUltraClient({}, fetchImpl);
  assert.ok(calls[0].init?.signal instanceof AbortSignal);
  assert.deepEqual(calls[0].init?.headers, { Accept: "application/json" });
  assert.equal(calls[0].init?.credentials, undefined);
});

test("9. an expired cache is not reused when the next lookup fails", async () => {
  const realNow = Date.now;
  let fail = false;
  const { calls, fetchImpl } = recordingFetch(() => {
    if (fail) throw new Error("portal down");
    return jsonResponse(validBody(), { headers: { "cache-control": "max-age=30" } });
  });
  try {
    const first = await resolveGoogleAiUltraClient({}, fetchImpl);
    assert.equal(first.clientSecret, FAKE_SECRET);
    fail = true;
    const later = realNow() + 3_600_000;
    Date.now = () => later;
    const second = await resolveGoogleAiUltraClient({}, fetchImpl);
    assert.deepEqual(second, { clientId: PINNED_ID, clientSecret: "" });
    assert.equal(calls.length, 2);
  } finally {
    Date.now = realNow;
  }
});

test("10. GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL=off turns the lookup off", async () => {
  const { calls, fetchImpl } = recordingFetch(() => jsonResponse(validBody()));
  const client = await resolveGoogleAiUltraClient(
    { GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL: "off" },
    fetchImpl
  );
  assert.equal(calls.length, 0);
  assert.deepEqual(client, { clientId: PINNED_ID, clientSecret: "" });
});

test("11. any other GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL value still reads the fixed URL", async () => {
  const other = "https://example.invalid/config";
  const previous = process.env.GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL;
  process.env.GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL = other;
  try {
    const { calls, fetchImpl } = recordingFetch(() => jsonResponse(validBody()));
    await resolveGoogleAiUltraClient({ GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL: other }, fetchImpl);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, GOOGLE_AI_ULTRA_CONFIG_URL);
  } finally {
    if (previous === undefined) delete process.env.GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL;
    else process.env.GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL = previous;
  }
});

test("12. an operator client pair in the environment skips the lookup", async () => {
  const { calls, fetchImpl } = recordingFetch(() => jsonResponse(validBody()));
  const client = await resolveGoogleAiUltraClient(
    { GOOGLE_AI_ULTRA_CLIENT_ID: "env-id", GOOGLE_AI_ULTRA_CLIENT_SECRET: "env-secret" },
    fetchImpl
  );
  assert.equal(calls.length, 0);
  assert.deepEqual(client, { clientId: "env-id", clientSecret: "env-secret" });
});

test("13. with no secret, refresh and sign-in stop before the token endpoint", async () => {
  const warnings: string[] = [];
  const { calls, fetchImpl } = recordingFetch(() => {
    throw new Error("portal down");
  });
  const refreshed = await refreshGoogleAiUltraToken(
    {
      refreshToken: "rt",
      providerSpecificData: { dpopPrivateJwk: JSON.stringify(generateDpopJwk()) },
    },
    { warn: (_tag, message) => warnings.push(message) },
    fetchImpl
  );
  assert.equal(refreshed, null);
  assert.ok(
    calls.every((call) => call.url === GOOGLE_AI_ULTRA_CONFIG_URL),
    "no token call"
  );
  assert.match(warnings.join("\n"), /not configured/);

  const { googleAiUltra } = await import("../../src/lib/oauth/providers/googleAiUltra.ts");
  const realFetch = globalThis.fetch;
  const previous = process.env.GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL;
  let globalCalls = 0;
  globalThis.fetch = (async () => {
    globalCalls++;
    return new Response("{}");
  }) as typeof fetch;
  process.env.GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL = "off";
  try {
    await assert.rejects(
      googleAiUltra.exchangeToken(googleAiUltra.config, "code", "http://127.0.0.1/cb", "v", "st"),
      /not configured/
    );
    assert.equal(globalCalls, 0, "the code exchange never reaches Google");
  } finally {
    globalThis.fetch = realFetch;
    if (previous === undefined) delete process.env.GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL;
    else process.env.GOOGLE_AI_ULTRA_DESKTOP_CONFIG_URL = previous;
  }
});
