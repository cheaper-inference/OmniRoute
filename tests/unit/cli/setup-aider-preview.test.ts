import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { load } from "js-yaml";

import { runSetupAiderCommand } from "../../../bin/cli/commands/setup-aider.mjs";

async function preview(t: TestContext, original: string, catalog?: Response) {
  const dir = mkdtempSync(join(tmpdir(), "aider-preview-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const configPath = join(dir, "config.yml");
  writeFileSync(configPath, original);
  const lines: string[] = [];
  t.mock.method(console, "log", (line: string) => lines.push(line));
  const request = t.mock.method(globalThis, "fetch", async () => catalog ?? Response.json([]));
  const code = await runSetupAiderCommand({
    configPath,
    remote: "https://gateway.test/v1/",
    apiKey: "fixture",
    dryRun: true,
    yes: true,
    model: catalog ? undefined : "local/chat",
  });
  assert.equal(request.mock.callCount(), catalog ? 1 : 0);
  assert.equal(readFileSync(configPath, "utf8"), original);
  return { code, lines };
}

const target = { "openai-api-base": "https://gateway.test", model: "openai/local/chat" };

test("Aider previews an explicit model without fetching and retains unrelated YAML options", async (t) => {
  const { code, lines } = await preview(t, "model: old\nauto-commits: false\nread: [notes.md]\n");
  assert.equal(code, 0);
  const yaml = lines.find((line) => line.includes("openai-api-base:"));
  assert.ok(yaml);
  assert.deepEqual(load(yaml), { ...target, "auto-commits": false, read: ["notes.md"] });
});

for (const original of ["read: [", "false", "plain scalar"]) {
  test("Aider previews defaults without overwriting invalid settings: " + original, async (t) => {
    const { code, lines } = await preview(t, original);
    assert.equal(code, 0);
    const yaml = lines.find((line) => line.includes("openai-api-base:"));
    assert.ok(yaml);
    assert.deepEqual(load(yaml), target);
  });
}

for (const [label, catalog] of [
  ["available models", Response.json({ data: ["local/first", { id: "local/second" }] })],
  ["an HTTP error", new Response(null, { status: 503 })],
  ["malformed JSON", new Response("{")],
] as const) {
  test("noninteractive Aider requires an explicit model even with " + label, async (t) => {
    const { code, lines } = await preview(t, "model: old", catalog);
    assert.equal(code, 2);
    assert.match(lines.join("\n"), /A model is required.*--model/);
    assert.ok(!lines.some((line) => line.includes("openai-api-base:")));
  });
}
