/**
 * #22483 -- PR-mode guard for the catalogs completed by this PR.
 *
 * The locale-parity assertions (`i18n-pt-br.test.ts`, `i18n-vi-completeness.test.ts`,
 * `cli-i18n-catalog.test.ts`) are release-mode only (`tests/_helpers/localeParityMode.ts`):
 * in a feature PR they are skipped, so nothing in PR CI notices a catalog that lost one of
 * the keys the nightly run asserts. This test pins the exact keys this PR adds, cheaply,
 * in every mode, and keeps the ICU placeholders of the `agy` CLI strings in sync with the
 * English source.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");

const UI_KEYS = [
  "apiManager.mcpConnectEnabled",
  "apiManager.mcpConnectEnabledDesc",
  "apiManager.compressionReadEnabled",
  "apiManager.compressionReadEnabledDesc",
  "usage.claudeMonthlySpendRemaining",
  "usage.claudeMonthlySpendUnavailable",
  "usage.claudeMonthlySpendUnavailableReason",
  "usage.openClaudeUsageSettings",
] as const;

const CLI_KEYS = [
  "usage.agy.description",
  "usage.agy.json",
  "usage.agy.error.output",
  "usage.agy.error.timeout_value",
  "usage.agy.error.not_found",
  "usage.agy.error.timeout",
  "usage.agy.error.execution",
  "usage.agy.error.signal",
  "runtime.agy.description",
  "runtime.agy.error.not_found",
  "runtime.agy.error.execution",
  "runtime.agy.error.signal",
] as const;

function leaves(
  node: unknown,
  prefix = "",
  out = new Map<string, unknown>()
): Map<string, unknown> {
  if (node && typeof node === "object" && !Array.isArray(node)) {
    for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
      leaves(value, prefix ? `${prefix}.${key}` : key, out);
    }
  } else {
    out.set(prefix, node);
  }
  return out;
}

function catalog(relativePath: string): Map<string, unknown> {
  return leaves(JSON.parse(fs.readFileSync(path.join(ROOT, relativePath), "utf8")));
}

function placeholders(value: unknown): string[] {
  const text = typeof value === "string" ? value : "";
  return [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
}

for (const locale of ["pt-BR", "vi"]) {
  test(`${locale} carries the UI keys added for the new dashboard toggles`, () => {
    const entries = catalog(`src/i18n/messages/${locale}.json`);
    for (const key of UI_KEYS) {
      const value = entries.get(key);
      assert.equal(typeof value, "string", `${locale} is missing ${key}`);
      assert.ok((value as string).trim().length > 0, `${locale}.${key} is empty`);
    }
  });
}

for (const locale of ["zh-CN", "zh-TW"]) {
  test(`${locale} carries the Antigravity CLI keys with the English placeholders`, () => {
    const entries = catalog(`bin/cli/locales/${locale}.json`);
    const english = catalog("bin/cli/locales/en.json");
    for (const key of CLI_KEYS) {
      const value = entries.get(key);
      assert.equal(typeof value, "string", `${locale} is missing ${key}`);
      assert.ok((value as string).trim().length > 0, `${locale}.${key} is empty`);
      assert.deepEqual(
        placeholders(value),
        placeholders(english.get(key)),
        `${locale}.${key} must keep the ICU placeholders of en.json`
      );
    }
  });
}
