import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Machine translation turned product names on the CLI tools page into common words:
// French showed Cursor as "du curseur" and Factory Droid as "droïdes d'usine", and
// German told the reader to open the claw. These names stay as written in every locale.

const messagesDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../src/i18n/messages"
);

// Each entry lists the spellings accepted for one name.
const NAMES: Record<string, string[][]> = {
  antigravity: [["Google"], ["Antigravity"]],
  claude: [["Anthropic"], ["Claude Code"]],
  codex: [["OpenAI Codex", "Codex OpenAI", "Codex da OpenAI"]],
  "grok-build": [["xAI"], ["Grok Build"]],
  droid: [["Factory Droid"]],
  openclaw: [["Open Claw", "OpenClaw"]],
  cline: [["Cline"]],
  kilo: [["Kilo Code"]],
  qwen: [["Qwen Code"]],
  cursor: [["Cursor"]],
  continue: [["Continue"]],
  hermes: [["Hermes"]],
  "hermes-agent": [["Hermes Agent"]],
  custom: [["OpenAI"]],
  "mistral-vibe": [["Mistral Vibe"], ["vibe-acp"]],
};

// These two leave the vendor out and keep the product name.
const VENDOR_LEFT_OUT = new Set(["zh-CN claude Anthropic", "zh-TW claude Anthropic"]);

type Catalog = {
  cliTools: { toolDescriptions: Record<string, string> };
  toolDescriptions: Record<string, string>;
};

function load(locale: string): Catalog {
  return JSON.parse(readFileSync(path.join(messagesDir, `${locale}.json`), "utf8")) as Catalog;
}

// Whole word only: "Continuer" is a translation of Continue, not the name.
function hasName(value: string, name: string): boolean {
  const at = value.indexOf(name);
  if (at === -1) return false;
  const before = value[at - 1] ?? "";
  const after = value[at + name.length] ?? "";
  return !/[A-Za-z]/.test(before) && !/[a-z]/.test(after);
}

const locales = readdirSync(messagesDir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.slice(0, -".json".length));

test("CLI tool descriptions keep product names untranslated in every locale", () => {
  assert.ok(locales.length > 60, "expected the full set of locale catalogs");
  const violations: string[] = [];
  for (const locale of locales) {
    const descriptions = load(locale).cliTools.toolDescriptions;
    for (const [tool, names] of Object.entries(NAMES)) {
      const value = descriptions[tool];
      assert.ok(value, `${locale} has no description for ${tool}`);
      for (const spellings of names) {
        if (spellings.some((name) => hasName(value, name))) continue;
        if (VENDOR_LEFT_OUT.has(`${locale} ${tool} ${spellings[0]}`)) continue;
        violations.push(`${locale} ${tool}: ${JSON.stringify(value)} lacks ${spellings[0]}`);
      }
    }
  }
  assert.deepEqual(violations, [], `translated product names:\n  ${violations.join("\n  ")}`);
});

test("the short tool names are the same in every locale, letter case aside", () => {
  const en = load("en").toolDescriptions;
  const violations: string[] = [];
  for (const locale of locales) {
    const names = load(locale).toolDescriptions;
    for (const [tool, name] of Object.entries(en)) {
      if (names[tool]?.toLowerCase() !== name.toLowerCase())
        violations.push(`${locale} ${tool}: ${names[tool]}`);
    }
  }
  assert.deepEqual(violations, []);
});
