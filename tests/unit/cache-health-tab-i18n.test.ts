/**
 * Every message of the Cache Health tab was looked up with an English fallback, and none of the keys
 * existed in en.json: no locale could ever translate the tab, and no gate saw the missing keys.
 * A catalog whose `analytics` values are all marked shows which visible texts follow the language.
 */
import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { JSDOM } from "jsdom";
import { NextIntlClientProvider } from "next-intl";
import { createElement } from "react";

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
const { cleanup, render, screen } = await import("@testing-library/react");
test.afterEach(cleanup);

const MARK = "[xx] ";
function marked(value: unknown): unknown {
  if (typeof value === "string") return MARK + value;
  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).map(([key, child]) => [key, marked(child)])
  );
}

const SUMMARY = {
  totalCalls: 3,
  cacheReadTotal: 500,
  cacheWriteTotal: 150,
  writeReadRatio: 0.3,
  warmCalls: 2,
  coldCalls: 1,
  heavyWriteCalls: 1,
  heavyWriteCallShare: 0.33,
  heavyWriteTokenShare: 0.8,
  heavyWriteThreshold: 1024,
  writeP50: 20,
  writeP90: 100,
  writeP99: 100,
  writeMax: 100,
  verdict: "healthy",
  byModel: [
    {
      model: "claude-opus-4",
      calls: 3,
      cacheReadTotal: 500,
      cacheWriteTotal: 150,
      writeReadRatio: 0.3,
      heavyWriteCalls: 1,
    },
  ],
  timeRange: "24h",
  truncated: false,
};
let summary: unknown = SUMMARY;
const { default: CacheHealthTab } =
  await import("@/app/(dashboard)/dashboard/analytics/CacheHealthTab");

/** Visible texts with a word in them that did not come from the catalog. */
function untranslated(): string[] {
  const neutral = /^(1h|24h|7d|30d|p\d\d|max|W\/R|claude-opus-4)$/;
  const walker = document.createTreeWalker(document.body, window.NodeFilter.SHOW_TEXT);
  const found: string[] = [];
  while (walker.nextNode()) {
    const value = walker.currentNode.textContent?.trim() ?? "";
    if (/[a-z]{2}/i.test(value) && !neutral.test(value) && !value.startsWith("[xx]")) {
      found.push(value);
    }
  }
  return found;
}

function show(t: TestContext, analytics: unknown) {
  t.mock.method(globalThis, "fetch", async () => Response.json(summary));
  render(
    createElement(
      NextIntlClientProvider,
      { locale: "de", messages: { ...en, analytics } as typeof en, timeZone: "UTC" },
      createElement(CacheHealthTab)
    )
  );
}

test("every text of the Cache Health tab follows the language", async (t) => {
  summary = SUMMARY;
  show(t, marked(en.analytics));
  await screen.findByText("claude-opus-4");
  assert.deepEqual(untranslated(), []);
});

test("the empty window of the Cache Health tab follows the language", async (t) => {
  summary = { ...SUMMARY, totalCalls: 0, verdict: "no-data", byModel: [] };
  show(t, marked(en.analytics));
  await screen.findByText(/No calls with cache accounting/);
  assert.deepEqual(untranslated(), []);
});

test("a window with only incomplete measurements follows the language", async (t) => {
  const incomplete = { cacheWriteUnreportedCalls: 3, unclassifiedCalls: 3, writeReadRatio: null };
  summary = {
    ...SUMMARY,
    ...incomplete,
    verdict: "no-data",
    byModel: [{ ...SUMMARY.byModel[0], ...incomplete }],
  };
  show(t, marked(en.analytics));
  await screen.findByText("claude-opus-4");
  assert.deepEqual(untranslated(), []);
});

test("the English texts of the Cache Health tab stay as they were", async (t) => {
  summary = SUMMARY;
  show(t, en.analytics);
  await screen.findByText("claude-opus-4");
  const headers = screen.getAllByRole("columnheader").map((cell) => cell.textContent);
  assert.deepEqual(headers, ["Model", "Calls", "Read", "Written", "W/R", "Heavy"]);
  assert.ok(screen.getByText("2 warm · 1 cold"));
});
