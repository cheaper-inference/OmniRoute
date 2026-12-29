import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { IntlMessageFormat } from "intl-messageformat";

const messagesDir = join(import.meta.dirname, "../../src/i18n/messages");

/**
 * #14752: `settings.proxySubscription.selectorHelp` is rendered by SubscriptionTab
 * through a plain `t()` call, so next-intl compiles it as an ICU message. A bare
 * `<name>` parses as an unclosed rich-text tag and the help line falls back to the
 * raw key. The placeholder must be ICU-escaped (`'<name>'`) so it renders literally.
 * Same class as #12302 / #12505.
 */
const localeFiles = readdirSync(messagesDir).filter((f: string) => f.endsWith(".json"));

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function selectorHelp(catalog: unknown): unknown {
  if (!isRecord(catalog) || !isRecord(catalog.settings)) return undefined;
  const subscription = catalog.settings.proxySubscription;
  return isRecord(subscription) ? subscription.selectorHelp : undefined;
}

test("selectorHelp compiles as ICU and renders a literal <name> in every locale", () => {
  assert.ok(localeFiles.length >= 40, `expected the full locale set, got ${localeFiles.length}`);

  const failures: string[] = [];
  for (const file of localeFiles) {
    const parsed: unknown = JSON.parse(readFileSync(join(messagesDir, file), "utf8"));
    const value = selectorHelp(parsed);
    if (typeof value !== "string") {
      failures.push(`${file}: selectorHelp missing`);
      continue;
    }
    try {
      const rendered = new IntlMessageFormat(value, "en").format();
      if (rendered === undefined || !rendered.includes("selector=<name>")) {
        failures.push(`${file}: rendered without a literal selector=<name>: ${rendered}`);
      }
    } catch (err: unknown) {
      failures.push(`${file}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  assert.deepEqual(failures, [], `ICU-invalid selectorHelp messages:\n${failures.join("\n")}`);
});
