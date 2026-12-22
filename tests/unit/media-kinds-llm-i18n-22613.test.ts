import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import path from "node:path";

import { SERVICE_KIND_VALUES } from "../../src/shared/constants/serviceKinds.ts";

const messagesDirectory = path.resolve("src/i18n/messages");

// Parse the catalogs in a short-lived child, never in this process. They add up to about 80 MB
// of JSON, and parsing them here left the heap at its limit with concurrent Sparkplug/Maglev jobs
// still running when --test-force-exit called process.exit() (same pattern as
// tests/unit/modality-bridge-video-i18n.test.ts).
const KINDS_READER = `
const fs = require("node:fs");
const path = require("node:path");
const [directory] = [process.argv[1]];
const catalogs = {};
for (const file of fs.readdirSync(directory).filter((entry) => entry.endsWith(".json")).sort()) {
  const { media } = JSON.parse(fs.readFileSync(path.join(directory, file), "utf8"));
  catalogs[file] = media && media.kinds ? media.kinds : null;
}
process.stdout.write(JSON.stringify(catalogs));
`;

const kindsByCatalog = JSON.parse(
  execFileSync(process.execPath, ["-e", KINDS_READER, messagesDirectory], {
    encoding: "utf8",
  })
) as Record<string, Record<string, unknown> | null>;

/**
 * ServiceKindTabs (src/app/(dashboard)/dashboard/media-providers/components/
 * ServiceKindTabs.tsx) renders `t(\`kinds.${kind}\`)` under the `media` namespace for every
 * ServiceKind, and a provider connection can include `llm` alongside media kinds. Issue
 * #22613: `media.kinds.llm` was absent from en.json, so any provider detail page whose
 * connection had ≥2 service kinds crashed in dev with
 * `MISSING_MESSAGE: Could not resolve media.kinds.llm in messages for locale en`.
 */
test("en.json media.kinds carries a label for every ServiceKind (no MISSING_MESSAGE)", () => {
  const kinds = kindsByCatalog["en.json"];
  assert.ok(kinds, "en.json must define media.kinds");
  const catalogKeys = Object.keys(kinds).sort();
  const expectedKeys = [...SERVICE_KIND_VALUES].sort();
  assert.deepEqual(
    catalogKeys,
    expectedKeys,
    "media.kinds in en.json must match SERVICE_KIND_VALUES exactly"
  );
  for (const key of SERVICE_KIND_VALUES) {
    const value = kinds[key];
    assert.equal(typeof value, "string", `en.json: media.kinds.${key} missing`);
    assert.ok(String(value).trim().length > 0, `en.json: media.kinds.${key} empty`);
    assert.equal(
      String(value).startsWith("__MISSING__:"),
      false,
      `en.json: media.kinds.${key} placeholder`
    );
  }
  // The kind that shipped without a label (issue #22613) — pinned so the acronym copy
  // ("LLM" is language-neutral, like OCR) does not silently drift.
  assert.equal(kinds.llm, "LLM");
});
