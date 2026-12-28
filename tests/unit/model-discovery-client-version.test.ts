import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildProviderModelsUrl,
  getDiscoveryClientVersionOptions,
} from "../../src/app/api/providers/[id]/models/discoveryClientVersion.ts";

const base = "https://example.test/models?filter=chat%20only";

test("malformed settings and non-boolean opt-ins leave the model list URL byte-identical", () => {
  const enabled = { discoveryClientVersionEnabled: true, discoveryClientVersion: "1.2" };
  for (const raw of [
    null,
    "true",
    [enabled],
    { ...enabled, discoveryClientVersionEnabled: "true" },
  ]) {
    const options = getDiscoveryClientVersionOptions(raw);
    assert.equal(options.discoveryClientVersionEnabled, false);
    assert.equal(buildProviderModelsUrl(base, options), base);
  }
});

test("explicit opt-in still needs a nonblank string version", () => {
  for (const discoveryClientVersion of [undefined, 123, "  "]) {
    const options = getDiscoveryClientVersionOptions({
      discoveryClientVersionEnabled: true,
      discoveryClientVersion,
    });
    assert.equal(options.discoveryClientVersion, undefined);
    assert.equal(buildProviderModelsUrl(base, options), base);
  }
});

test("the trimmed version replaces duplicate values without changing other parameters", () => {
  const options = getDiscoveryClientVersionOptions({
    discoveryClientVersionEnabled: true,
    discoveryClientVersion: "  2.0+build.4  ",
  });
  const url = new URL(
    buildProviderModelsUrl(base + "&client_version=1&client_version=0#list", options)
  );
  assert.deepEqual(url.searchParams.getAll("client_version"), ["2.0+build.4"]);
  assert.equal(url.searchParams.get("filter"), "chat only");
  assert.equal(url.hash, "#list");
});

test("an invalid base URL is returned unchanged even with a valid opt-in", () => {
  const invalid = "https://[invalid/models";
  assert.equal(
    buildProviderModelsUrl(invalid, {
      discoveryClientVersionEnabled: true,
      discoveryClientVersion: "1.2.3",
    }),
    invalid
  );
});
