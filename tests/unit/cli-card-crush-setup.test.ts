import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import fs from "node:fs";

import { CLI_TOOLS } from "../../src/shared/constants/cliTools.ts";

const require = createRequire(import.meta.url);
const en = require("../../src/i18n/messages/en.json");

const crush = CLI_TOOLS.crush;
const enGuide = en.cliTools.guides.crush;

test("crush card: the catalog entry has setup steps, so the dashboard shows a guide and not Coming soon", () => {
  assert.ok(Array.isArray(crush.guideSteps) && crush.guideSteps.length >= 3);
  assert.ok(crush.guideSteps.some((s) => s.type === "apiKeySelector"));
  assert.ok(crush.guideSteps.some((s) => s.value === "{{baseUrl}}" && s.copyable));
});

test("crush card: the steps send the user to the command that writes the openai-compat provider", () => {
  const text = (crush.guideSteps ?? []).map((s) => `${s.title} ${s.desc ?? ""}`).join("\n");
  assert.match(text, /omniroute setup-crush/);
  assert.match(text, /openai-compat/);
  assert.match(text, /~\/\.config\/crush\/crush\.json/);
});

test("crush card: the key stays in the environment, never in the card text", () => {
  const text = (crush.guideSteps ?? []).map((s) => `${s.desc ?? ""} ${s.value ?? ""}`).join("\n");
  assert.match(text, /OMNIROUTE_API_KEY/);
  assert.doesNotMatch(text, /\{\{apiKey\}\}/);
});

test("crush card: the note says an anthropic-type provider takes the root URL without /v1", () => {
  const note = crush.notes?.[0]?.text ?? "";
  assert.match(note, /anthropic/);
  assert.match(note, /\/v1\/messages/);
  assert.match(note, /without \/v1/);
  assert.match(note, /\/v1\/v1\/messages/);
  assert.match(note, /also serves/);
});

test("crush card: the English messages carry the same step titles, step texts and note as the catalog", () => {
  assert.ok(enGuide, "en.json has cliTools.guides.crush");
  assert.ok((crush.guideSteps ?? []).length > 0);
  for (const s of crush.guideSteps ?? []) {
    const msg = enGuide?.steps?.[String(s.step)];
    assert.ok(msg, `en.json has crush step ${s.step}`);
    assert.equal(msg.title, s.title);
    assert.equal(msg.desc, s.desc);
  }
  assert.equal(enGuide?.notes?.["0"], crush.notes?.[0]?.text);
});

test("crush card: the guide text has no ICU slot that the dashboard would try to fill", () => {
  assert.doesNotMatch(JSON.stringify(enGuide), /\{[A-Za-z]+\}/);
});

test("crush card: the integrations guide lists the anthropic-type provider with the root URL", () => {
  const doc = fs.readFileSync("docs/guides/CLI-INTEGRATIONS.md", "utf8");
  assert.match(
    doc,
    /\| Crush, hand-made `anthropic` provider \(`base_url`\)\s+\| root\s+\| No — Crush appends `\/v1\/messages`\s+\|/
  );
  assert.match(doc, /post `\/v1\/v1\/messages`/);
  // setup-crush still writes the openai-compat provider with /v1
  assert.match(doc, /`setup-crush`, `setup-cursor` \| with `\/v1`/);
});

test("crush card: OmniRoute serves the doubled path the note mentions", async () => {
  const { classifyRoute } = await import("../../src/server/authz/classify.ts");
  const doubled = classifyRoute("/v1/v1/messages", "POST");
  assert.equal(doubled.routeClass, "CLIENT_API");
  assert.equal(doubled.normalizedPath, "/api/v1/messages");
  assert.equal(classifyRoute("/v1/messages", "POST").normalizedPath, "/api/v1/messages");
  assert.ok(fs.existsSync("src/app/api/v1/messages/handler.ts"));
  const handler = fs.readFileSync("src/app/api/v1/messages/handler.ts", "utf8");
  assert.match(handler, /export\s+const\s+POST\s*=/);
  const routeGo = fs.readFileSync("src/app/api/v1/[...path]/route.go", "utf8");
  assert.match(routeGo, /func\s+POST\s*\(/);
});
