import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { validateManifest } from "../../src/lib/plugins/manifest.ts";
import { testPlugin } from "../../src/lib/plugins/testRunner.ts";

test("the plugin runner records synchronous and asynchronous hook outputs", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "plugin-test-runner-"));
  t.after(() => rm(dir, { recursive: true, force: true, maxRetries: 5 }));
  const entry = join(dir, "index.mjs");
  await writeFile(
    entry,
    `
    export function onResponse(ctx, response) { return response.choices[0].message.content; }
    export async function onError(ctx, error) { return error.message; }
  `
  );
  const results = await testPlugin(
    entry,
    validateManifest({
      name: "mixed-hooks",
      version: "1.0.0",
      main: "index.mjs",
      hooks: { onResponse: true, onError: true },
    })
  );
  assert.deepEqual(
    results.map(({ hook, passed, output }) => ({ hook, passed, output })),
    [
      { hook: "onResponse", passed: true, output: "test" },
      { hook: "onError", passed: true, output: "test error" },
    ]
  );
});
