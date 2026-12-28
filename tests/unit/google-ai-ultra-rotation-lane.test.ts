/**
 * Google AI Ultra (Hermes) rotates the refresh token on every refresh, so two sibling
 * connections refreshing at the same time must not POST to the token endpoint together:
 * the provider shares the rotation lane that serializes every other rotating provider.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ultra-lane-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.CODEX_REFRESH_SPACING_MS = "0";
process.env.GOOGLE_AI_ULTRA_CLIENT_ID = "ultra-lane-client";
process.env.GOOGLE_AI_ULTRA_CLIENT_SECRET = ["GOCSPX", "ultraLaneFixtureSecretValue"].join("-");

const core = await import("../../src/lib/db/core.ts");
const { getAccessToken } = await import("../../open-sse/services/tokenRefresh.ts");
const { rotationGroupFor, __resetRefreshSerializerForTest } =
  await import("../../open-sse/services/refreshSerializer.ts");
const { GOOGLE_AI_ULTRA_TOKEN_URL, clearGoogleAiUltraClientCache, generateDpopJwk } =
  await import("../../open-sse/services/googleAiUltraAuth.ts");

const realFetch = globalThis.fetch;

test.after(() => {
  globalThis.fetch = realFetch;
  clearGoogleAiUltraClientCache();
  delete process.env.GOOGLE_AI_ULTRA_CLIENT_ID;
  delete process.env.GOOGLE_AI_ULTRA_CLIENT_SECRET;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

// Fixture token values, built at run time so no literal looks like a credential.
const fixtureToken = (label: string) => ["ultra", label, String(Date.now())].join("-");

test("google-ai-ultra-hermes refreshes on its own rotation lane", () => {
  assert.equal(rotationGroupFor("google-ai-ultra-hermes"), "google-ai-ultra-hermes");
});

test("two sibling Google AI Ultra connections refresh one POST at a time", async () => {
  __resetRefreshSerializerForTest();
  clearGoogleAiUltraClientCache();
  let active = 0;
  let maxActive = 0;
  let posts = 0;
  let releaseFirst: (() => void) | null = null;
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = String(input instanceof Request ? input.url : input);
    if (!url.startsWith(GOOGLE_AI_ULTRA_TOKEN_URL)) {
      throw new Error("unexpected request in the lane test: " + url);
    }
    posts++;
    active++;
    maxActive = Math.max(maxActive, active);
    if (posts === 1) {
      // Hold the first POST open until the second one arrives (without the lane it does,
      // right away) or a generous deadline passes (with the lane it cannot arrive while
      // the first one is open), so the result does not hang on a short sleep.
      await new Promise<void>((resolve) => {
        const deadline = setTimeout(resolve, 1000);
        releaseFirst = () => {
          clearTimeout(deadline);
          resolve();
        };
      });
    } else {
      releaseFirst?.();
    }
    active--;
    return new Response(
      JSON.stringify({
        access_token: fixtureToken("access-" + posts),
        refresh_token: fixtureToken("rotated-" + posts),
        expires_in: 3599,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;

  const sibling = (label: string) => ({
    connectionId: "ultra-sibling-" + label,
    refreshToken: fixtureToken("refresh-" + label),
    providerSpecificData: { dpopPrivateJwk: JSON.stringify(generateDpopJwk()) },
  });
  const results = await Promise.all([
    getAccessToken("google-ai-ultra-hermes", sibling("a")),
    getAccessToken("google-ai-ultra-hermes", sibling("b")),
  ]);

  assert.equal(posts, 2, "each sibling refreshes once");
  assert.equal(maxActive, 1, "the two refreshes never reach the token endpoint together");
  for (const result of results) {
    assert.ok(result && typeof result === "object" && "accessToken" in result);
  }
});
