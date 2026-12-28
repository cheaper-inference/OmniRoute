/**
 * #18075 — the MCP service toggle printed a hard-coded "ON"/"OFF" next to its switch.
 * #19620 — the state text is gone from both pages: the switch shows the state, and its translated
 * enable/disable name says what a press does. tests/unit/ui/mcp-a2a-service-toggle-19620.test.tsx
 * checks the rendered result.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (p: string) =>
  fs.readFileSync(path.join(ROOT, "src/app/(dashboard)/dashboard", p), "utf8");

for (const service of ["mcp", "a2a"]) {
  test(`${service} uses its own translations for the shared service switch`, () => {
    const src = read(`${service}/page.tsx`);
    assert.match(src, /<ServiceToggle\b/);
    assert.ok(src.includes(`namespace="${service}Dashboard"`));
    assert.doesNotMatch(src, /["'](ON|OFF)["']/, "no hard-coded ON/OFF literal");
    assert.doesNotMatch(src, /tCommon\("(on|off)"\)/, "no state text next to the switch");
  });
}

test("the shared switch uses the translated action as its accessible name without state text", () => {
  const src = read("endpoint/components/ServiceToggle.tsx");
  assert.doesNotMatch(src, /["'](ON|OFF)["']|tCommon\("(on|off)"\)/);
  assert.match(src, /const t = useTranslations\(namespace\)/);
  assert.match(
    src,
    /const action = enabled \? t\("disableLabel", \{ label \}\) : t\("enableLabel", \{ label \}\)/
  );
  assert.match(src, /aria-label=\{action\}/);
});

test("common.on / common.off exist in the English catalog", () => {
  const en = JSON.parse(fs.readFileSync(path.join(ROOT, "src/i18n/messages/en.json"), "utf8"));
  assert.equal(typeof en.common.on, "string");
  assert.equal(typeof en.common.off, "string");
});
