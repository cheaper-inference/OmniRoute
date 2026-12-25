/**
 * The Evals tab passed values (latency, date, case number, suite name, model output) to messages
 * that have no placeholder for them, so the screen showed the label and never the value.
 * Rendered with the real German catalog: the label follows the language and the value is there.
 */
import assert from "node:assert/strict";
import test, { mock } from "node:test";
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

const RUN = {
  id: "run-1",
  runGroupId: null,
  suiteId: "suite-1",
  suiteName: "Billing answers",
  target: { type: "model", id: "gpt-4o", key: "model:gpt-4o", label: "gpt-4o" },
  avgLatencyMs: 1234,
  summary: { total: 1, passed: 0, failed: 1, passRate: 0 },
  results: [
    {
      caseId: "case-1",
      caseName: "refund",
      passed: false,
      durationMs: 1234,
      details: { actualSnippet: "no refund today" },
    },
  ],
  outputs: {},
  createdAt: "2026-12-01T10:00:00.000Z",
};
const SUITE = {
  id: "suite-1",
  name: "Billing answers",
  source: "custom",
  updatedAt: "2026-12-02T10:00:00.000Z",
  cases: [
    {
      id: "case-1",
      name: "refund",
      model: "gpt-4o",
      input: { messages: [{ role: "user", content: "Can I get a refund?" }] },
      expected: { strategy: "contains", value: "yes" },
    },
  ],
};

mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) =>
  Response.json(
    init?.method === "POST" && String(url) === "/api/evals"
      ? { runs: [RUN], scorecard: null }
      : { suites: [SUITE], recentRuns: [RUN], scorecard: null, targets: [], apiKeys: [] }
  )
);
const { default: EvalsTab } = await import("@/app/(dashboard)/dashboard/usage/components/EvalsTab");

for (const [locale, catalog] of [
  ["en", en],
  ["de", de],
] as const) {
  const { usage } = catalog;
  const text = () => document.body.textContent ?? "";
  const press = (name: string) => fireEvent.click(screen.getAllByRole("button", { name })[0]);

  test.describe(`Evals tab in ${locale}`, () => {
    test.beforeEach(async () => {
      render(
        createElement(
          NextIntlClientProvider,
          { locale, messages: catalog, timeZone: "UTC" },
          createElement(EvalsTab)
        )
      );
      await screen.findAllByText("Billing answers");
    });

    test("shows when a suite was updated", () => {
      assert.match(text(), new RegExp(`${usage.suiteBuilderUpdatedAt}: \\S*\\d`));
    });

    test("shows the latency and the model output of a run", async () => {
      press(usage.runEval);
      await screen.findAllByText("refund");
      assert.ok(text().includes(`${usage.historyLatency}: 1234ms`), "no latency value on screen");
      assert.ok(
        text().includes(`${usage.actualOutputLabel}: no refund today`),
        "no model output on screen"
      );
    });

    test("names the suite in the delete confirmation", async () => {
      press(usage.delete);
      const dialog = (await screen.findByRole("alertdialog")).textContent ?? "";
      assert.ok(dialog.includes(usage.suiteBuilderDeleteConfirm));
      assert.ok(dialog.includes("Billing answers"), "the confirmation does not name the suite");
    });

    test("numbers the cards of the suite builder", async () => {
      press(usage.edit);
      const name = new RegExp(`^${usage.suiteBuilderCaseCardTitle}( \\d+)?$`);
      const title = await screen.findByRole("heading", { level: 4, name });
      assert.equal(title.textContent, `${usage.suiteBuilderCaseCardTitle} 1`);
    });
  });
}
