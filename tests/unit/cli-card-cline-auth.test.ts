import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

import { CLI_TOOLS } from "../../src/shared/constants/cliTools.ts";

const require = createRequire(import.meta.url);
const en = require("../../src/i18n/messages/en.json");

const step = CLI_TOOLS.cline.guideSteps?.find((s) => s.step === 1);
const enStep = en.cliTools.guides.cline?.steps?.["1"];

test("cline card: the setup step shows Cline CLI's own auth command with the OmniRoute base URL", () => {
  assert.ok(step, "the cline card has a setup step");
  assert.match(step.value ?? "", /^cline auth -p openai-compatible /);
  assert.match(step.value ?? "", / -b \{\{baseUrl\}\}$/);
  assert.match(step.value ?? "", / -m MODEL_ID /);
});

test("cline card: the API key comes from the environment, never from the card", () => {
  assert.match(step?.value ?? "", / -k "\$OMNIROUTE_API_KEY" /);
  assert.doesNotMatch(step?.value ?? "", /\{\{apiKey\}\}/);
});

test("cline card: the step says where Cline 3.x keeps its provider", () => {
  assert.match(step?.desc ?? "", /data\/settings\/providers\.json/);
});

test("cline card: the English message carries the same step text as the catalog", () => {
  assert.ok(enStep, "en.json has the cline step");
  assert.equal(enStep.title, step?.title);
  assert.equal(enStep.desc, step?.desc);
});

test("cline card: the card does not write providers.json itself", async () => {
  const fs = await import("node:fs");
  const route = fs.readFileSync("src/app/api/cli-tools/cline-settings/route.ts", "utf8");
  assert.doesNotMatch(route, /providers\.json/);
});
