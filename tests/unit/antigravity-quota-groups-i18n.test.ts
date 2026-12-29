/**
 * The Antigravity card of the quota page wrote its texts in the code, so they stayed in English in
 * every language while the cards of the other providers followed it.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { JSDOM } from "jsdom";
import { NextIntlClientProvider } from "next-intl";
import { createElement } from "react";

import de from "@/i18n/messages/de.json" with { type: "json" };
import en from "@/i18n/messages/en.json" with { type: "json" };

// One jsdom window for the file, installed before Testing Library and Radix load (both read it then).
const { window } = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "http://localhost/",
  pretendToBeVisual: true,
});
const replaced = ["window", "document", "localStorage", "Event", "CustomEvent"];
for (const name of new Set([...replaced, ...Object.getOwnPropertyNames(window)])) {
  if (name in globalThis && !replaced.includes(name)) continue;
  Object.defineProperty(globalThis, name, {
    configurable: true,
    writable: true,
    value: name === "window" ? window : window[name],
  });
}
globalThis.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
const { cleanup, fireEvent, render, screen } = await import("@testing-library/react");
test.afterEach(cleanup);

const { default: AntigravityQuotaGroups } =
  await import("@/app/(dashboard)/dashboard/usage/components/ProviderLimits/AntigravityQuotaGroups");

const NOW = Date.parse("2026-12-01T10:00:00.000Z");
const GROUPS = [
  {
    id: "gemini",
    displayName: "Gemini",
    windows: { session: { remainingPercentage: 75, resetAt: "2026-12-01T12:30:00.000Z" } },
    models: ["a1", "a2", "a3", "a4", "a5", "a6"],
  },
];

for (const [locale, catalog] of [
  ["en", en],
  ["de", de],
] as const) {
  test(`the Antigravity quota card follows the language (${locale})`, () => {
    const { usage } = catalog;
    // The app fills a key that has no translation yet from en.json, as here.
    const messages = { ...catalog, usage: { ...en.usage, ...usage } } as typeof en;
    render(
      createElement(
        NextIntlClientProvider,
        { locale, messages, timeZone: "UTC" },
        createElement(AntigravityQuotaGroups, { groups: GROUPS, now: NOW })
      )
    );
    assert.ok(screen.getByRole("meter", { name: usage.healthFiveHour }));
    assert.ok(screen.getByText(usage.providerQuotaTotalPercent.replace("{percent}", "75")));
    assert.ok(screen.getByText(`${usage.resetsIn} 2h 30m`));
    assert.ok(screen.getByText(`${usage.weekly}: ${usage.noQuotaData}`));
    assert.ok(screen.getByText(messages.usage.antigravityModelsAvailable.replace("{count}", "6")));

    fireEvent.click(
      screen.getByRole("button", { name: usage.showMoreQuotas.replace("{count}", "2") })
    );
    assert.ok(screen.getByText("a6"));
    assert.ok(screen.getByRole("button", { name: usage.showLessQuotas }));
  });
}
