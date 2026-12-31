import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";

import { runSetupCrushCommand } from "../../../bin/cli/commands/setup-crush.mjs";

async function preview(t: TestContext, response: Response, only?: string) {
  const dir = mkdtempSync(join(tmpdir(), "crush-preview-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const configPath = join(dir, "crush.json");
  const original = JSON.stringify({ providers: { local: { models: [] } } });
  writeFileSync(configPath, original);
  const lines: string[] = [];
  t.mock.method(console, "log", (line: string) => lines.push(line));
  const request = t.mock.method(globalThis, "fetch", async () => response);
  const code = await runSetupCrushCommand({
    configPath,
    remote: "https://gateway.test",
    apiKey: "fixture",
    dryRun: true,
    only,
  });
  assert.equal(request.mock.callCount(), 1);
  assert.equal(request.mock.calls[0].arguments[0], "https://gateway.test/v1/models");
  assert.equal(readFileSync(configPath, "utf8"), original);
  return { code, lines };
}

const rows = ["glm/glm-5.2", null, {}, { id: "glm/glm-5-turbo" }, { id: "kmc/kimi-k2.7" }];
for (const [shape, body] of Object.entries({
  array: rows,
  data: { data: rows },
  models: { models: rows },
})) {
  test(
    "Crush filters mixed catalog rows in the " + shape + " response and preserves other providers",
    async (t) => {
      const { code, lines } = await preview(t, Response.json(body), " turbo, , 5.2 ");
      assert.equal(code, 0);
      const output = lines.find((line) => line.trimStart().startsWith("{"));
      assert.ok(output);
      const { providers } = JSON.parse(output);
      assert.deepEqual(providers.local, { models: [] });
      assert.deepEqual(
        providers.omniroute.models.map((row: { id: string }) => row.id),
        ["glm/glm-5.2", "glm/glm-5-turbo"]
      );
    }
  );
}

test("Crush reports an empty catalog separately from a fetch failure", async (t) => {
  const { code, lines } = await preview(t, Response.json({}));
  assert.equal(code, 1);
  assert.match(lines.join("\n"), /No matching curated models/);
});

test("Crush reports the rejected catalog status without printing a provider preview", async (t) => {
  const { code, lines } = await preview(t, new Response(null, { status: 503 }));
  assert.equal(code, 1);
  assert.match(lines.join("\n"), /Could not fetch models: HTTP 503/);
  assert.ok(!lines.some((line) => line.trimStart().startsWith("{")));
});
