import test, { afterEach } from "node:test";
import assert from "node:assert/strict";

import { validateMuseSparkWebProvider } from "../../src/lib/providers/validation/webProvidersB.ts";
import {
  __fetchFreshAccessTokenForTesting,
  __resetMuseSparkTokenCacheForTesting,
  __setMuseSparkBrowserPoolForTesting,
} from "../../open-sse/executors/muse-spark-web/fresh-access-token.ts";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
  __setMuseSparkBrowserPoolForTesting(undefined);
  __resetMuseSparkTokenCacheForTesting();
});

const COOKIE = "ecto_1_sess=stale-session-value";

test("#22524 a GraphQL error body with HTTP 200 does not validate the session", async () => {
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        errors: [
          {
            message: "You must be logged in to send messages.",
            severity: "CRITICAL",
          },
        ],
        data: null,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  const result = await validateMuseSparkWebProvider({ apiKey: COOKIE });

  assert.equal(result.valid, false);
  assert.match(result.error ?? "", /ecto_1_sess/i);
});

test("#22524 an SSE-framed GraphQL error body with HTTP 200 does not validate the session", async () => {
  globalThis.fetch = async () =>
    new Response('data: {"errors":[{"message":"Session expired. Please log in again."}]}\n\n', {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });

  const result = await validateMuseSparkWebProvider({ apiKey: COOKIE });

  assert.equal(result.valid, false);
  assert.match(result.error ?? "", /ecto_1_sess/i);
});

test("#22524 a healthy GraphQL response still validates", async () => {
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ data: { sendMessage: { botResponseId: "1" } } }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  const result = await validateMuseSparkWebProvider({ apiKey: COOKIE });

  assert.deepEqual(result, { valid: true, error: null });
});

test("#22524 a 5xx with a GraphQL error body still reports Meta AI as unavailable", async () => {
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ errors: [{ message: "Internal server error" }] }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });

  const result = await validateMuseSparkWebProvider({ apiKey: COOKIE });

  assert.equal(result.valid, false);
  assert.match(result.error ?? "", /unavailable \(500\)/);
  assert.doesNotMatch(result.error ?? "", /ecto_1_sess/);
});

test("#22524 a missing Playwright Chromium is reported as an install problem", async () => {
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ data: { heisenberg: {} } }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  __setMuseSparkBrowserPoolForTesting({
    acquire: async () => {
      throw new Error(
        "browserType.launch: Executable doesn't exist at /Users/me/Library/Caches/ms-playwright/chromium-1200/chrome-mac/Chromium.app/Contents/MacOS/Chromium"
      );
    },
  });

  const result = await __fetchFreshAccessTokenForTesting(COOKIE);

  assert.equal(result.ok, false);
  assert.match(result.error, /npx playwright install chromium/);
  assert.match(result.error, /Playwright Chromium/i);
});
