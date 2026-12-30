import assert from "node:assert/strict";
import test from "node:test";

import { fetchRadarStarGateFromHealth, starStatusFor } from "../../src/lib/radar/starGateStatus.ts";

const now = new Date("2026-12-20T00:00:00Z");
const future = "2027-01-10T00:00:00Z";
const past = "2026-12-19T00:00:00Z";
const enforce = { mode: "enforce", enforceAfter: future } as const;

test("reads the Radar health gate and distinguishes invalid configuration from unavailable health", async (t) => {
  const previousUrl = process.env.RADAR_FEED_URL;
  process.env.RADAR_FEED_URL = "https://radar-preview.example/";
  t.after(() => {
    if (previousUrl === undefined) delete process.env.RADAR_FEED_URL;
    else process.env.RADAR_FEED_URL = previousUrl;
  });

  const cases = [
    [200, { starGate: enforce }, enforce],
    [200, { starGate: { mode: "off", enforceAfter: null } }, { mode: "off", enforceAfter: null }],
    [200, { starGate: { mode: "enforce", enforceAfter: "invalid" } }, null],
    [200, { starGate: { mode: "invalid" } }, null],
    [200, {}, undefined],
    [500, { starGate: enforce }, undefined],
  ] as const;
  for (const [status, body, expected] of cases) {
    const calls: string[] = [];
    const result = await fetchRadarStarGateFromHealth({
      fetchImpl: async (url) => {
        calls.push(String(url));
        return Response.json(body, { status });
      },
    });
    assert.deepEqual(calls, ["https://radar-preview.example/health"]);
    assert.deepEqual(result, expected);
  }
  assert.equal(
    await fetchRadarStarGateFromHealth({ fetchImpl: async () => new Response("not json") }),
    undefined
  );
});

test("computes the public star status from the pass, cutoff and last feed observation", () => {
  const initial = { pass: false, mode: null, enforceAfter: null, lastGateResult: null } as const;
  assert.deepEqual(starStatusFor(initial, now), {
    state: "not_required",
    login: null,
    expiresAt: null,
    enforceAfter: null,
  });
  assert.deepEqual(starStatusFor({ ...initial, ...enforce }, now), {
    state: "announced",
    login: null,
    expiresAt: null,
    enforceAfter: future,
  });
  for (const cutoff of [null, past, now.toISOString()]) {
    assert.equal(
      starStatusFor({ ...initial, ...enforce, enforceAfter: cutoff }, now).state,
      "locked"
    );
  }
  assert.equal(
    starStatusFor({ ...initial, ...enforce, enforceAfter: "invalid" }, now).state,
    "not_required"
  );
  assert.equal(starStatusFor({ ...initial, lastGateResult: "star_required" }, now).state, "locked");
  assert.equal(
    starStatusFor({ ...initial, mode: "off", lastGateResult: "star_required" }, now).state,
    "not_required"
  );
  assert.deepEqual(
    starStatusFor({ ...initial, ...enforce, pass: true, login: "octo", expiresAt: future }, now),
    { state: "unlocked", login: "octo", expiresAt: future, enforceAfter: future }
  );
});
