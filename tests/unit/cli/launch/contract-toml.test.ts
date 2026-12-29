import assert from "node:assert/strict";
import test from "node:test";
import { parse } from "smol-toml";

import { LaunchError, toml, tomlKey } from "../../../../bin/cli/launch/contract.mjs";

test("toml preserves literal dots in key segments and nested inline tables", () => {
  const value = { "model.name": "alpha", options: [{ label: "a\rb\u007f", enabled: false }] };
  const assignment = toml(["providers", "local.dev"], value);
  assert.deepEqual(JSON.parse(JSON.stringify(parse(assignment))), {
    providers: { "local.dev": value },
  });
  assert.equal(tomlKey("providers.local.dev"), "providers.local.dev");
});

test("toml rejects missing key segments before emitting an assignment", () => {
  for (const key of [[], ["providers", ""]]) {
    assert.throws(() => toml(key, 1), { code: "Internal", message: /Invalid TOML key/ });
  }
});

test("toml rejects nested JSON null instead of serializing an incomplete table", () => {
  const config = JSON.parse('{"models":[{"name":"first"},{"name":null}]}');
  assert.throws(
    () => toml("config", config),
    (error: unknown) => {
      assert.ok(error instanceof LaunchError);
      assert.equal(error.code, "Internal");
      assert.match(error.message, /Unsupported TOML value/);
      return true;
    }
  );
});
