import assert from "node:assert/strict";
import test from "node:test";

import {
  evaluatePreflight,
  parseVersion,
  readDottedKey,
} from "../../../../bin/cli/launch/core/preflight.mjs";

test("version patterns without captures return the match while empty captures remain unknown", () => {
  assert.equal(parseVersion("build 24.7 stable", "[0-9]+[.][0-9]+"), "24.7");
  assert.equal(parseVersion("build stable", "build ([0-9]*)stable"), undefined);
});

test("dotted configuration lookup distinguishes missing paths from explicit false and null values", () => {
  const config = { profiles: [{ enabled: false, override: null }] };
  assert.deepEqual(readDottedKey(config, "profiles.0.enabled"), { found: true, value: false });
  assert.deepEqual(readDottedKey(config, "profiles.0.override"), { found: true, value: null });
  for (const key of [
    "profiles.0.override.name",
    "profiles.0.enabled.name",
    "profiles.1",
    "toString",
  ]) {
    assert.deepEqual(readDottedKey(config, key), { found: false, value: undefined });
  }
});

test("unavailable version and port checks fail independently and preserve subsequent results", async () => {
  const results = await evaluatePreflight(
    [
      { kind: "node-version", binary: "fixture-node", range: ">=22", why: "runtime" },
      { kind: "port-free", port: 4100, why: "first" },
      { kind: "port-free", port: 4101, why: "second" },
      { kind: "port-free", port: 4102, why: "third" },
      { kind: "tool-version", min: "1.2.0", why: "tool" },
    ],
    {
      execFile: async () => {
        throw new Error("unavailable");
      },
      probePortFree: async (port: number) => {
        if (port === 4100) throw new Error("probe unavailable");
        return port === 4102;
      },
      toolVersion: "1.2.0",
    }
  );
  assert.deepEqual(
    results.map((result) => result.status),
    ["fail", "fail", "fail", "pass", "pass"]
  );
  assert.match(results[0].message, /could not run fixture-node --version/);
  assert.match(results[1].message, /4100/);
  assert.match(results[3].message, /4102 is free/);
});

test("an unreadable environment value fails only its own check", async () => {
  const results = await evaluatePreflight(
    [
      { kind: "env-equals", key: "MODE", value: "local", why: "profile" },
      { kind: "env-absent", key: "OVERRIDE", severity: "error", why: "defaults" },
    ],
    {
      env: {
        get MODE(): string {
          throw new Error("unavailable");
        },
      },
    }
  );
  assert.deepEqual(
    results.map((result) => result.status),
    ["fail", "pass"]
  );
  assert.equal(results[0].message, "profile (check could not be evaluated)");
});
