/**
 * Translator > Monitor: the copy has to match what the history records.
 *
 * The Translate tab has two modes. Sending a request writes an event to the history the
 * Monitor reads (translator-send-source-format.test.ts); a preview only translates and
 * writes none. The page used to promise that everything done in Translate shows up there.
 */
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import en from "../../src/i18n/messages/en.json" with { type: "json" };

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-translator-monitor-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getTranslationEvents } = await import("../../src/lib/translatorEvents.ts");
const { POST: translate } = await import("../../src/app/api/translator/translate/route.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

test("a preview is not recorded, and the Monitor says so", async () => {
  const before = getTranslationEvents().total;
  const response = await translate(
    new Request("http://omniroute.local/api/translator/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        step: "direct",
        sourceFormat: "openai",
        targetFormat: "claude",
        body: { model: "gpt-4.1-mini", messages: [{ role: "user", content: "test" }] },
      }),
    })
  );

  assert.equal(response.status, 200);
  assert.equal(getTranslationEvents().total, before);
  assert.match(en.translator.monitorOriginHint, /previews are not recorded/i);
});

test("the empty Monitor names the Translate mode that records a request", () => {
  const { monitorEmptyCta, simpleModeSend } = en.translator;
  assert.ok(monitorEmptyCta.includes(simpleModeSend), monitorEmptyCta);
});
