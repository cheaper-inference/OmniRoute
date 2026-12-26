import assert from "node:assert/strict";
import { syncBuiltinESMExports } from "node:module";
import os from "node:os";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { loadConfigFromFile } from "vite";

const configPath = fileURLToPath(new URL("../../vitest.config.ts", import.meta.url));

test("the UI Vitest config caps CI at four workers on an eight-CPU runner", async (t) => {
  const previousCI = process.env.CI;
  const availableParallelism = t.mock.method(os, "availableParallelism", () => 8);
  syncBuiltinESMExports();
  process.env.CI = "true";

  try {
    // Use the same config loader as Vitest, which supplies __dirname in the config.
    const loaded = await loadConfigFromFile({ command: "serve", mode: "test" }, configPath);
    assert.equal(loaded?.config.test?.maxWorkers, 4);
  } finally {
    if (previousCI === undefined) delete process.env.CI;
    else process.env.CI = previousCI;
    availableParallelism.mock.restore();
    syncBuiltinESMExports();
  }
});
