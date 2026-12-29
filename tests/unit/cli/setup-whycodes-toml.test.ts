import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { parse } from "smol-toml";

import {
  buildWhyCodesToml,
  buildWhyCodesCliRecipe,
  readWhyCodesProviderBaseUrl,
  runSetupWhyCodesCommand,
} from "../../../bin/cli/commands/setup-whycodes.mjs";

const baseUrl = "https://gateway.test/v1";

function setup(t: TestContext, original: string) {
  const dir = mkdtempSync(join(tmpdir(), "whycodes-toml-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const configPath = join(dir, "config.toml");
  writeFileSync(configPath, original);
  const output: string[] = [];
  t.mock.method(console, "log", (line: string) => output.push(line));
  const options = {
    remote: baseUrl,
    configPath,
    yes: true,
    apiKey: "fixture",
    allowContainerWrite: true,
  };
  return { options, output };
}

test("WhyCodes uses api_base only when base_url is absent or empty", async (t) => {
  const legacy = '[providers.omniroute]\napi_base = "https://legacy.test/v1"\n';
  const {
    options: { configPath },
  } = setup(t, legacy);
  assert.equal(await readWhyCodesProviderBaseUrl(configPath), "https://legacy.test/v1");
  writeFileSync(configPath, legacy + 'base_url = ""\n');
  assert.equal(await readWhyCodesProviderBaseUrl(configPath), "https://legacy.test/v1");
  writeFileSync(configPath, legacy + 'base_url = "https://gateway.test/v1"\n');
  assert.equal(await readWhyCodesProviderBaseUrl(configPath), baseUrl);
});

test("a provider-only WhyCodes configuration omits model selection in TOML and CLI instructions", () => {
  const input = { baseUrl, model: "" };
  assert.equal(parse(buildWhyCodesToml(input)).default_model, undefined);
  const recipe = buildWhyCodesCliRecipe(input);
  assert.doesNotMatch(recipe, /model default| -m /);
  assert.match(recipe, /whycodes -P omniroute generate/);
});

test("WhyCodes refuses to replace malformed TOML even with an explicit model", async (t) => {
  const original = "[broken\n";
  const { options, output } = setup(t, original);
  assert.equal(await runSetupWhyCodesCommand({ ...options, model: "local/chat" }), 1);
  assert.match(output.join("\n"), /not valid TOML/);
  assert.equal(readFileSync(options.configPath, "utf8"), original);
});

test("WhyCodes updates the selected model while retaining other TOML settings", async (t) => {
  const { options } = setup(t, '[editor]\ntheme = "dark"\n[default_model]\ncustom = true\n');
  const model = 'local/chat "large"';
  assert.equal(await runSetupWhyCodesCommand({ ...options, model }), 0);
  const saved = parse(readFileSync(options.configPath, "utf8"));
  const expected = parse(`
[editor]
theme = "dark"
[default_model]
custom = true
provider_id = "omniroute"
model_id = 'local/chat "large"'
supports_tools = true
`);
  assert.deepEqual(saved.editor, expected.editor);
  assert.deepEqual(saved.default_model, expected.default_model);
  assert.equal(await readWhyCodesProviderBaseUrl(options.configPath), baseUrl);
});

for (const [label, response] of [
  ["a bare list", Response.json(["local/chat"])],
  ["an empty data list", Response.json({ data: [] })],
  ["a missing list", Response.json({})],
  ["a populated list", Response.json({ models: ["local/chat", { id: "local/other" }] })],
  ["an HTTP error", new Response(null, { status: 503 })],
  ["invalid JSON", new Response("{")],
] as const) {
  test(
    "WhyCodes leaves TOML unchanged without noninteractive selection after " + label,
    async (t) => {
      const original = '[editor]\ntheme = "dark"\n';
      const { options, output } = setup(t, original);
      const request = t.mock.method(globalThis, "fetch", async () => response);
      assert.equal(await runSetupWhyCodesCommand(options), 2);
      assert.equal(request.mock.calls[0].arguments[0], baseUrl + "/models");
      assert.match(output.join("\n"), /Pass --model/);
      assert.equal(readFileSync(options.configPath, "utf8"), original);
    }
  );
}

test("WhyCodes previews a new default without changing the existing file", async (t) => {
  const original = '[editor]\ntheme = "dark"\n';
  const { options, output } = setup(t, original);
  assert.equal(await runSetupWhyCodesCommand({ ...options, model: "local/chat", dryRun: true }), 0);
  const preview = output.find((line) => line.includes("[default_model]"));
  assert.ok(preview);
  assert.deepEqual(parse(preview).editor, parse(original).editor);
  assert.match(preview, /model_id = "local\/chat"/);
  assert.equal(readFileSync(options.configPath, "utf8"), original);
});

test("the WhyCodes dashed config path and dry-run options preview the specified file", async (t) => {
  const original = 'title = "alternate"\n';
  const { options, output } = setup(t, original);
  const code = await runSetupWhyCodesCommand({
    remote: baseUrl,
    apiKey: "fixture",
    "config-path": options.configPath,
    "dry-run": true,
    model: "local/alternate",
  });
  assert.equal(code, 0);
  const preview = output.find((line) => line.includes("[default_model]"));
  assert.ok(preview);
  assert.equal(parse(preview).title, "alternate");
  assert.equal(readFileSync(options.configPath, "utf8"), original);
});
