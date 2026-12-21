import { afterEach, expect } from "vitest";

import { waitForConnectionFollowUps } from "../../src/lib/providers/connectionFollowUps.ts";

/**
 * The vitest twin of ./connectionFollowUps.ts, which hooks node:test's afterEach and so never
 * runs under vitest. A vitest file that drives the providers route calls this once at top level,
 * so every test's follow-ups settle before the next test starts. It keeps the same name, which
 * tests/unit/provider-route-follow-ups-guard.test.ts looks for in every file that imports the route.
 * A follow-up that never settles fails the test that started it.
 */
export function settleConnectionFollowUpsAfterEachTest(timeoutMs = 10_000): void {
  afterEach(async () => {
    expect(
      await waitForConnectionFollowUps(timeoutMs),
      `connection follow-ups still running ${timeoutMs} ms after the test ended`
    ).toBe(true);
  });
}
