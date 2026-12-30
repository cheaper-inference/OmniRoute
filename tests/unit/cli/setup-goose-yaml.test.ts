import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { load } from "js-yaml";

import { runSetupGooseCommand } from "../../../bin/cli/commands/setup-goose.mjs";

function setup(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "goose-config-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const output: string[] = [];
  t.mock.method(console, "log", (line: string) => output.push(line));
  const options = {
    remote: "https://gateway.test/v1/",
    apiKey: "fixture",
    configPath: join(dir, "config.yaml"),
    yes: true,
    allowContainerWrite: true,
  };
  return { options, output };
}

test("Goose writes the previewed settings without changing nested extension preferences", async (t) => {
  const { options, output } = setup(t);
  const request = t.mock.method(globalThis, "fetch", async () => Response.json([]));
  const original = "GOOSE_MODEL: old\nextensions:\n  tools:\n    enabled: false\n";
  writeFileSync(options.configPath, original);
  const model = "local/chat:latest";
  assert.equal(await runSetupGooseCommand({ ...options, model, dryRun: true }), 0);
  assert.equal(readFileSync(options.configPath, "utf8"), original);
  const preview = output.find((line) => line.includes("GOOSE_MODEL:"));
  assert.ok(preview);
  assert.equal(await runSetupGooseCommand({ ...options, model }), 0);
  const saved = readFileSync(options.configPath, "utf8");
  assert.equal(saved, preview.slice(1));
  assert.deepEqual(load(saved), {
    extensions: { tools: { enabled: false } },
    GOOSE_MODEL: model,
    GOOSE_PROVIDER: "openai",
    OPENAI_HOST: "https://gateway.test",
  });
  assert.equal(request.mock.callCount(), 0);
});

test("Goose creates a missing config directory and preserves a numeric model id as a string", async (t) => {
  const { options } = setup(t);
  const configPath = join(options.configPath, "nested", "config.yaml");
  assert.equal(await runSetupGooseCommand({ ...options, configPath, model: "123" }), 0);
  assert.deepEqual(load(readFileSync(configPath, "utf8")), {
    GOOSE_MODEL: "123",
    GOOSE_PROVIDER: "openai",
    OPENAI_HOST: "https://gateway.test",
  });
});

for (const [label, body] of [
  ["mixed rows", { models: ["local/a", null, { id: "local/b" }] }],
  ["an empty list", []],
  ["a missing list", {}],
] as const) {
  test(
    "Goose leaves the config absent without an explicit noninteractive selection for " + label,
    async (t) => {
      const { options, output } = setup(t);
      const request = t.mock.method(globalThis, "fetch", async () => Response.json(body));
      assert.equal(await runSetupGooseCommand(options), 2);
      assert.equal(request.mock.calls[0].arguments[0], "https://gateway.test/v1/models");
      assert.match(output.join("\n"), /A model is required/);
      assert.equal(existsSync(options.configPath), false);
    }
  );
}

for (const original of ["extensions: [", "plain scalar", "# empty config"]) {
  test("Goose previews defaults and preserves the original YAML for " + original, async (t) => {
    const { options, output } = setup(t);
    writeFileSync(options.configPath, original);
    assert.equal(await runSetupGooseCommand({ ...options, model: "local/chat", dryRun: true }), 0);
    const preview = output.find((line) => line.includes("GOOSE_MODEL:"));
    assert.ok(preview);
    assert.deepEqual(load(preview), {
      GOOSE_MODEL: "local/chat",
      GOOSE_PROVIDER: "openai",
      OPENAI_HOST: "https://gateway.test",
    });
    assert.equal(readFileSync(options.configPath, "utf8"), original);
  });
}

for (const response of [new Response(null, { status: 503 }), new Response("{")]) {
  test(
    "Goose preserves existing settings on an unusable catalog response with status " +
      response.status,
    async (t) => {
      const { options, output } = setup(t);
      const original = "GOOSE_MODEL: local/previous\n";
      writeFileSync(options.configPath, original);
      t.mock.method(globalThis, "fetch", async () => response);
      assert.equal(await runSetupGooseCommand(options), 2);
      assert.match(output.join("\n"), /Pass --model/);
      assert.equal(readFileSync(options.configPath, "utf8"), original);
    }
  );
}
