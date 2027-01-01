import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { findLocaleString } from "./helpers/findLocaleString.ts";

// Regression guard for #7918: the "Block extra Claude usage" toggle copy must describe
// what the code actually does (quarantine the connection until quota resets so fallback
// can route elsewhere), not a display-dedup feature that does not exist in
// src/lib/providers/claudeExtraUsage.ts::buildClaudeExtraUsageConnectionUpdate.

const messagesDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../src/i18n/messages"
);

function loadMessages(locale: "en" | "pt-BR"): unknown {
  return JSON.parse(readFileSync(path.join(messagesDir, `${locale}.json`), "utf8"));
}

test("en.json blockClaudeExtraUsage copy describes the quarantine/fallback behavior, not row dedup", () => {
  const messages = loadMessages("en");
  const label = findLocaleString(messages, "blockClaudeExtraUsageLabel");
  const description = findLocaleString(messages, "blockClaudeExtraUsageDescription");

  assert.ok(label, "blockClaudeExtraUsageLabel must exist in en.json");
  assert.ok(description, "blockClaudeExtraUsageDescription must exist in en.json");

  // Must NOT describe a display/dedup feature that does not exist in the code.
  assert.doesNotMatch(
    description.toLowerCase(),
    /hide|duplicate|dedup/,
    "description must not describe hiding/deduplicating display rows"
  );
  assert.doesNotMatch(
    label.toLowerCase(),
    /duplicate/,
    "label must not describe duplicate-row blocking"
  );

  // Must describe the actual behavior: marking the connection unavailable so fallback
  // routes to another connection instead of continuing on extra billing.
  assert.match(
    description.toLowerCase(),
    /unavailable/,
    "description must mention the connection becoming unavailable"
  );
  assert.match(
    description.toLowerCase(),
    /fallback/,
    "description must mention fallback switching to another connection"
  );
});

// The connection-row pill reads "<claudeExtraUsageShort> ON/OFF" where ON means extra usage is
// ALLOWED (blocking is off). English says "Extra usage ON", so a locale that translates the short
// label as an action ("Block extra") flips the meaning of ON/OFF for its users.
test("claudeExtraUsageShort names the state, not the blocking action (en, pt-BR)", () => {
  const blockWords = /bloque|block/i;
  const en = loadMessages("en");
  assert.doesNotMatch(findLocaleString(en, "claudeExtraUsageShort") ?? "", blockWords);

  const ptBr = loadMessages("pt-BR");
  const label = findLocaleString(ptBr, "claudeExtraUsageShort");
  assert.ok(label, "claudeExtraUsageShort must exist in pt-BR.json");
  assert.doesNotMatch(label, blockWords, "pt-BR pill label must not read as 'Bloquear Extra'");
});
