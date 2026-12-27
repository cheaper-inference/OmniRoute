import assert from "node:assert/strict";
import test from "node:test";

import {
  ANTIGRAVITY_CLI_FALLBACK_VERSION,
  ANTIGRAVITY_CLI_VERSION_OVERRIDE_ENV,
  ANTIGRAVITY_HUB_VERSION_OVERRIDE_ENV,
  ANTIGRAVITY_IDE_FALLBACK_VERSION,
  ANTIGRAVITY_IDE_VERSION_OVERRIDE_ENV,
  clearAntigravityVersionCaches,
  getCachedAntigravityCliVersion,
  getCachedAntigravityIdeVersion,
  resolveAntigravityCliVersion,
  resolveAntigravityIdeVersion,
} from "../../../open-sse/services/antigravityVersion.ts";
import {
  ANTIGRAVITY_IDE_APP_VERSION,
  antigravityIdeNodeUserAgent,
  antigravityIdeUserAgent,
} from "../../../open-sse/services/antigravityHeaders.ts";

// When a valid override is set, the resolver must not touch the release feed or GitHub.
const forbiddenFetch = (() => {
  throw new Error("fetch must not run when an override is set");
}) as unknown as typeof fetch;
const unavailableFetch = (async () =>
  new Response("{}", { status: 503 })) as unknown as typeof fetch;

async function withEnv(name: string, value: string | undefined, run: () => Promise<void>) {
  const previous = process.env[name];
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
  clearAntigravityVersionCaches();
  try {
    await run();
  } finally {
    if (previous === undefined) delete process.env[name];
    else process.env[name] = previous;
    clearAntigravityVersionCaches();
  }
}

test("the hub override wins over the feed and the floor, even below the floor (#19742)", async () => {
  await withEnv(ANTIGRAVITY_HUB_VERSION_OVERRIDE_ENV, "2.0.0", async () => {
    assert.equal(await resolveAntigravityIdeVersion(forbiddenFetch), "2.0.0");
    assert.equal(getCachedAntigravityIdeVersion(), "2.0.0");
    assert.match(antigravityIdeUserAgent(), /^antigravity\/hub\/2\.0\.0 /);
  });
});

for (const pinned of ["2.5.5", "2.10.0"]) {
  test(`an existing IDE pin of ${pinned} is never sent as a hub version`, async () => {
    await withEnv(ANTIGRAVITY_IDE_VERSION_OVERRIDE_ENV, pinned, async () => {
      // The hub line still comes from the feed or the floor.
      assert.equal(
        await resolveAntigravityIdeVersion(unavailableFetch),
        ANTIGRAVITY_IDE_FALLBACK_VERSION
      );
      assert.equal(getCachedAntigravityIdeVersion(), ANTIGRAVITY_IDE_FALLBACK_VERSION);
      const hubUserAgent = antigravityIdeUserAgent();
      assert.ok(
        hubUserAgent.startsWith(`antigravity/hub/${ANTIGRAVITY_IDE_FALLBACK_VERSION} `),
        `unexpected hub User-Agent: ${hubUserAgent}`
      );
      // The pin keeps naming the IDE application, on the login and onboarding User-Agent.
      assert.equal(
        antigravityIdeNodeUserAgent(),
        `antigravity/${pinned} darwin/arm64 google-api-nodejs-client/10.3.0`
      );
    });
  });
}

test("without an IDE pin the login User-Agent reports the built-in application version", async () => {
  await withEnv(ANTIGRAVITY_IDE_VERSION_OVERRIDE_ENV, undefined, async () => {
    assert.equal(
      antigravityIdeNodeUserAgent(),
      `antigravity/${ANTIGRAVITY_IDE_APP_VERSION} darwin/arm64 google-api-nodejs-client/10.3.0`
    );
  });
});

test("the CLI override skips the GitHub release lookup (#19742)", async () => {
  await withEnv(ANTIGRAVITY_CLI_VERSION_OVERRIDE_ENV, "1.5.4", async () => {
    assert.equal(await resolveAntigravityCliVersion(forbiddenFetch), "1.5.4");
    assert.equal(getCachedAntigravityCliVersion(), "1.5.4");
  });
});

for (const malformed of ["not-a-version", "v1.5.4", "1.5.4-beta.2", " 1.5.4", "1.5", "1.5.4.1"]) {
  test(`a malformed override "${malformed}" is ignored for the whole string (#19742)`, async () => {
    await withEnv(ANTIGRAVITY_CLI_VERSION_OVERRIDE_ENV, malformed, async () => {
      assert.equal(
        await resolveAntigravityCliVersion(unavailableFetch),
        ANTIGRAVITY_CLI_FALLBACK_VERSION
      );
      assert.equal(getCachedAntigravityCliVersion(), ANTIGRAVITY_CLI_FALLBACK_VERSION);
    });
  });
}

test("without an override the resolvers keep their floors on a failed lookup (#19742)", async () => {
  await withEnv(ANTIGRAVITY_HUB_VERSION_OVERRIDE_ENV, undefined, async () => {
    assert.equal(
      await resolveAntigravityIdeVersion(unavailableFetch),
      ANTIGRAVITY_IDE_FALLBACK_VERSION
    );
  });
  await withEnv(ANTIGRAVITY_CLI_VERSION_OVERRIDE_ENV, undefined, async () => {
    assert.equal(
      await resolveAntigravityCliVersion(unavailableFetch),
      ANTIGRAVITY_CLI_FALLBACK_VERSION
    );
  });
});
