import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { parse as parseToml } from "smol-toml";

import { CLI_TOOLS } from "../../src/shared/constants/cliTools.ts";

const require = createRequire(import.meta.url);
const en = require("../../src/i18n/messages/en.json");

// The dashboard fills these placeholders in DefaultToolCard.replaceVars; the base URL always ends in /v1.
const BASE = "http://localhost:20128/v1";
const KEY = "fixture-api-key";
const fill = (text: string) =>
  text
    .replace(/\{\{baseUrl\}\}/g, BASE)
    .replace(/\{\{apiKey\}\}/g, KEY)
    .replace(/\{\{model\}\}/g, "test-model");

function cardText(id: string): string {
  const tool = CLI_TOOLS[id];
  return [
    tool.description,
    ...(tool.guideSteps ?? []).flatMap((step) => [step.title, step.desc, step.value]),
    ...(tool.notes ?? []).map((note) => note.text),
    tool.codeBlock?.code,
  ]
    .filter(Boolean)
    .join("\n");
}

const step = (id: string, n: number) => CLI_TOOLS[id].guideSteps?.find((s) => s.step === n);
const enSteps = en.cliTools.guides.opencode.steps;

test("opencode: no setup text runs the missing `opencode config set` command", () => {
  assert.doesNotMatch(cardText("opencode"), /opencode config set/);
  assert.doesNotMatch(JSON.stringify(en.cliTools.guides.opencode), /opencode config set/);
});

test("opencode: the base URL step names the baseURL key of the config file", () => {
  assert.match(step("opencode", 3)?.desc ?? "", /options\.baseURL/);
  assert.match(enSteps["3"].desc, /options\.baseURL/);
  assert.match(enSteps["3"].desc, /\{baseUrl\}/, "English text keeps the ICU {baseUrl} slot");
});

test("opencode: the install step names the @opencode/cli package", () => {
  for (const desc of [step("opencode", 1)?.desc ?? "", enSteps["1"].desc]) {
    assert.match(desc, /@opencode\/cli/);
    assert.doesNotMatch(desc, /opencode-ai/);
  }
});

test("opencode: the thinking variant example selects the variant with model#variant", () => {
  assert.match(cardText("opencode"), /--model omniroute\/claude-sonnet-4-5-thinking#high/);
  assert.match(enSteps["5"].desc, /#high/);
});

test("goose: the API key is not a config.yaml key", () => {
  const code = fill(CLI_TOOLS.goose.codeBlock?.code ?? "");
  assert.doesNotMatch(code, /^\s*OPENAI_API_KEY\s*:/m);
  assert.doesNotMatch(code, /config\.yaml/);
  // The provider file names the variable; the key itself is exported, never written to the file.
  assert.match(code, /export OMNIROUTE_API_KEY="fixture-api-key"/);
  assert.match(code, /"api_key_env": "OMNIROUTE_API_KEY"/);
});

test("goose: the base URL keeps /v1 from being added twice", () => {
  const code = fill(CLI_TOOLS.goose.codeBlock?.code ?? "");
  // Goose appends chat/completions to a base_url that ends in a version segment, and v1/chat/completions
  // to one that does not, so the /v1 URL in the provider file is requested once.
  assert.doesNotMatch(code, /OPENAI_HOST\s*[=:]/);
  assert.match(code, /"base_url": "http:\/\/localhost:20128\/v1"/);
});

test("goose: the install step names the Goose CLI, not the retired Python package", () => {
  const desc = step("goose", 1)?.desc ?? "";
  assert.doesNotMatch(desc, /goose-ai|brew install goose\b/);
  assert.match(desc, /block-goose-cli|download_cli\.sh/);
});

test("interpreter: the card has none of the removed Python CLI flags or install", () => {
  assert.doesNotMatch(cardText("interpreter"), /--api_base|--api_key|--api-key|pip install/);
});

test("interpreter: the code block is a config.toml provider for OmniRoute", () => {
  const block = CLI_TOOLS.interpreter.codeBlock;
  assert.equal(block?.language, "toml");
  const code = fill(block?.code ?? "");
  const config = parseToml(code) as {
    model_provider: string;
    model: string;
    model_providers: { omniroute: Record<string, unknown> };
  };
  assert.equal(config.model_provider, "omniroute");
  assert.equal(config.model, "test-model");
  // smol-toml returns null-prototype tables; spread to a plain object for deepEqual.
  assert.deepEqual(
    { ...config.model_providers.omniroute },
    {
      name: "OmniRoute",
      base_url: BASE,
      env_key: "OMNIROUTE_API_KEY",
      wire_api: "chat",
    }
  );
  assert.doesNotMatch(code, new RegExp(KEY), "the key stays in the environment, not in the file");
});

test("interpreter: the install step uses the official installer", () => {
  assert.match(step("interpreter", 1)?.desc ?? "", /openinterpreter\.com\/install/);
});
