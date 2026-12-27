import test from "node:test";
import assert from "node:assert/strict";

import { CLI_TOOLS } from "../../src/shared/constants/cliTools.ts";

// The dashboard fills these placeholders in DefaultToolCard.replaceVars; the base URL always ends in /v1.
const BASE = "http://localhost:20128/v1";
const KEY = "fixture-api-key";
const fill = (text: string) =>
  text
    .replace(/\{\{baseUrl\}\}/g, BASE)
    .replace(/\{\{apiKey\}\}/g, KEY)
    .replace(/\{\{model\}\}/g, "test-model");

const goose = CLI_TOOLS.goose;
const code = fill(goose.codeBlock?.code ?? "");

// The provider file is written by a quoted heredoc; the JSON body sits between the markers.
function providerFile(): { path: string; body: Record<string, unknown> } {
  const match = code.match(/cat > (\S+) <<'EOF'\n([\s\S]*?)\nEOF/);
  assert.ok(match, "the code block writes the provider file with a quoted heredoc");
  return { path: match[1], body: JSON.parse(match[2]) };
}

test("goose card: the code block writes a custom_providers JSON file for OmniRoute", () => {
  const { path, body } = providerFile();
  assert.equal(path, "~/.config/goose/custom_providers/custom_omniroute.json");
  assert.equal(body.name, "custom_omniroute");
  assert.equal(body.engine, "openai");
  assert.equal(body.display_name, "OmniRoute");
  assert.equal(body.base_url, BASE);
  assert.equal(body.api_key_env, "OMNIROUTE_API_KEY");
  assert.equal(body.session_id_header_override, "x-session-id");
});

test("goose card: every model carries a context_limit so Goose does not assume 128000", () => {
  const { body } = providerFile();
  const models = body.models as Array<{ name: string; context_limit: number }>;
  assert.equal(models.length, 1);
  assert.equal(models[0].name, "test-model");
  assert.ok(Number.isInteger(models[0].context_limit) && models[0].context_limit > 0);
});

test("goose card: the key stays in the environment, never in the provider file", () => {
  const { body } = providerFile();
  assert.doesNotMatch(JSON.stringify(body), new RegExp(KEY));
  assert.match(code, /^export OMNIROUTE_API_KEY="fixture-api-key"$/m);
});

test("goose card: the shell lines select the provider written to the file", () => {
  const { body } = providerFile();
  assert.match(code, new RegExp(`^export GOOSE_PROVIDER="${body.name}"$`, "m"));
  assert.match(code, /^export GOOSE_MODEL="test-model"$/m);
  assert.doesNotMatch(code, /OPENAI_HOST|OPENAI_BASE_URL|OPENAI_API_KEY/);
});

test("goose card: a step and a note explain the file location and the context window", () => {
  const steps = (goose.guideSteps ?? []).map((s) => `${s.title} ${s.desc ?? ""}`).join("\n");
  assert.match(steps, /custom_providers/);
  assert.match(steps, /%APPDATA%/);
  const notes = (goose.notes ?? []).map((n) => n.text).join("\n");
  assert.match(notes, /context_limit/);
  assert.match(notes, /128000/);
  assert.match(notes, /context_length/);
});
