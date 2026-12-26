import assert from "node:assert/strict";
import test from "node:test";

import {
  resolveFreeTierSourceState,
  type RadarStatusSnapshot,
} from "../../src/app/(dashboard)/dashboard/free-tiers/freeTierSourceState.ts";
import type { FreeTierSummarySource } from "../../src/shared/types/freeTierSummary.ts";

const release: FreeTierSummarySource = {
  kind: "release",
  version: null,
  generatedAt: "2026-11-09",
  servedAt: "2026-11-21T12:00:00Z",
};

const optedIn: RadarStatusSnapshot = {
  httpStatus: 200,
  body: { settings: { optIn: true }, feeds: { catalog: { available: true } } },
};

test("Radar freshness uses the signed build date and the summary's served time", () => {
  const cases = [
    ["2026-11-20T10:00:01Z", "radar-fresh", 26 * 3_600_000 - 1000],
    ["2026-11-20T10:00:00Z", "radar-aging", 26 * 3_600_000],
    ["2026-11-14T12:00:00Z", "radar-aging", 7 * 86_400_000],
    ["2026-11-14T11:59:59.999Z", "radar-stale", 7 * 86_400_000 + 1],
    ["2026-11-22T00:00:00Z", "radar-fresh", 0],
    ["invalid", "radar-stale", null],
    [null, "radar-stale", null],
  ] as const;

  for (const [generatedAt, kind, ageMs] of cases) {
    assert.deepEqual(
      resolveFreeTierSourceState({
        source: { ...release, kind: "radar", version: "2026.11.20.520", generatedAt },
        radarStatus: optedIn,
      }),
      { kind, ageMs, showConsent: false, canRefresh: true }
    );
  }
});

test("only available Radar settings expose consent or refresh; a cached feed can lose to the release", () => {
  const resolve = (radarStatus: RadarStatusSnapshot) =>
    resolveFreeTierSourceState({ source: release, radarStatus });

  assert.deepEqual(resolve(optedIn), {
    kind: "release-newer",
    ageMs: null,
    showConsent: false,
    canRefresh: true,
  });
  assert.deepEqual(
    resolve({
      httpStatus: 200,
      body: { settings: { optIn: true }, feeds: { catalog: { available: false } } },
    }),
    { kind: "release", ageMs: null, showConsent: false, canRefresh: true }
  );
  assert.deepEqual(
    resolve({
      httpStatus: 200,
      body: { settings: { optIn: false }, feeds: { catalog: { available: true } } },
    }),
    { kind: "release", ageMs: null, showConsent: true, canRefresh: false }
  );
  for (const httpStatus of [404, 401, 0]) {
    assert.deepEqual(resolve({ httpStatus, body: null }), {
      kind: "release",
      ageMs: null,
      showConsent: false,
      canRefresh: false,
    });
  }
});
