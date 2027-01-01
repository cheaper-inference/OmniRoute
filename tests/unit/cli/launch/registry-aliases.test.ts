import assert from "node:assert/strict";
import { test } from "node:test";

import { createRegistry } from "../../../../bin/cli/launch/registry.mjs";

test("without manifest tools, canonical IDs beat aliases and the first adapter owns shared aliases", async () => {
  const first = { id: "zeta" };
  const second = { id: "alpha" };
  const registry = createRegistry({
    manifest: {},
    index: [
      {
        id: first.id,
        tier: "core",
        aliases: [" Shared ", "ALPHA", "zeta", "shared", ""],
        load: async () => first,
      },
      {
        id: second.id,
        tier: "core",
        aliases: ["shared"],
        load: async () => second,
      },
    ],
  });

  assert.deepEqual(registry.ids(), ["zeta", "alpha"]);
  assert.deepEqual(registry.aliasesOf("zeta"), ["shared", "alpha"]);
  assert.equal(registry.entry("shared")?.displayName, "zeta");
  assert.equal(await registry.load(" SHARED "), first);
  assert.equal(await registry.load("Alpha"), second);
});
