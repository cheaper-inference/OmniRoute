import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

import { CLI_TOOLS } from "../../src/shared/constants/cliTools.ts";

// The dashboard fills these placeholders in DefaultToolCard.replaceVars; the base URL always ends in /v1.
const KEY = "fixture-api-key";
const card = CLI_TOOLS["cursor-cli"];
const code = (card.codeBlock?.code ?? "").replace(/\{\{apiKey\}\}/g, KEY);
const guide = (card.guideSteps ?? []).map((s) => `${s.title}\n${s.desc ?? ""}\n${s.value ?? ""}`);
const text = [...guide, ...(card.notes ?? []).map((n) => n.text)].join("\n");

const DOC = fs.readFileSync("docs/providers/CURSOR-API-KEY-AND-CLI.md", "utf8");
const docEndpoint = DOC.match(/export CURSOR_API_ENDPOINT=(\S+)/)?.[1];

test("cursor-cli card: no step shows the bare {{baseUrl}}, which always ends in /v1", () => {
  for (const step of card.guideSteps ?? []) {
    assert.doesNotMatch(step.value ?? "", /\{\{baseUrl\}\}/, `step ${step.step} value`);
  }
  assert.doesNotMatch(code, /\{\{baseUrl\}\}/);
});

test("cursor-cli card: the endpoint is the OmniRoute root plus /api/cursor-cli, no /v1", () => {
  const endpoint = code.match(/^export CURSOR_API_ENDPOINT="?([^"\s]+)"?$/m)?.[1];
  assert.ok(endpoint, "the code block exports CURSOR_API_ENDPOINT");
  assert.match(endpoint, /^https?:\/\/[^/]+\/api\/cursor-cli$/);
  assert.doesNotMatch(endpoint, /\/v1/);
});

test("cursor-cli card: the endpoint matches the provider guide", () => {
  assert.ok(docEndpoint, "the provider guide shows CURSOR_API_ENDPOINT");
  assert.match(code, new RegExp(`^export CURSOR_API_ENDPOINT="?${docEndpoint}"?$`, "m"));
});

test("cursor-cli card: the OmniRoute key goes in CURSOR_API_KEY", () => {
  assert.match(code, new RegExp(`^export CURSOR_API_KEY="${KEY}"$`, "m"));
});

test("cursor-cli card: the card says to turn on useHttp1ForAgent and why", () => {
  assert.match(text, /useHttp1ForAgent/);
  assert.match(text, /~\/\.cursor\/cli-config\.json/);
  assert.match(text, /HTTP\/2/);
  assert.match(text, /merge|do not replace/i, "the file may hold other settings");
});

test("cursor-cli card: the card names the cursor-api connection the requests are forwarded through", () => {
  assert.match(text, /cursor-api/);
});
