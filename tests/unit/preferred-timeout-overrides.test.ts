import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_PREFERRED_FAILOVER_SETTINGS,
  normalizePreferredFailoverSettings as normalize,
} from "../../src/sse/services/preferredConnectionFailover.ts";

const fallback = {
  ...DEFAULT_PREFERRED_FAILOVER_SETTINGS,
  providerTimeoutsMs: { backup: 700 },
  modelTimeoutsMs: { other: 800 },
};

test("invalid settings and override containers retain configured fallbacks", () => {
  for (const value of [null, [], 42, "text"]) {
    assert.deepEqual(normalize(value, fallback), fallback);
    assert.deepEqual(
      normalize({ providerTimeoutsMs: value, modelTimeoutsMs: value }, fallback),
      fallback
    );
  }
});

test("valid maps retain only integer overrides within bounds or zero", () => {
  const settings = normalize(
    {
      providerTimeoutsMs: {
        " A ": 500,
        b: 120000,
        c: 0,
        d: "700",
        e: 499,
        f: 120001,
        g: 700.5,
        h: null,
      },
      modelTimeoutsMs: { " P/M* ": 600 },
    },
    fallback
  );
  assert.deepEqual(settings.providerTimeoutsMs, { a: 500, b: 120000, c: 0 });
  assert.deepEqual(settings.modelTimeoutsMs, { "p/m*": 600 });
});

test("the override limit applies to each map before filtering", () => {
  const entries = Array.from({ length: 64 }, (_, i): [string, number] => [`p${i}`, 500]);
  const providers = Object.fromEntries(entries);
  const settings = normalize(
    { providerTimeoutsMs: providers, modelTimeoutsMs: { ...providers, invalid: null } },
    fallback
  );
  assert.deepEqual(settings.providerTimeoutsMs, providers);
  assert.deepEqual(settings.modelTimeoutsMs, fallback.modelTimeoutsMs);
});
