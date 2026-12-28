/**
 * The detail of a proxy log event wrote its date with a fixed pt-BR format (and an en-US clock) in
 * every language, so 3 November read 03/11/2026 next to a list row that said "Nov 3".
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
window.matchMedia = () =>
  ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }) as unknown as MediaQueryList;
const { cleanup, fireEvent, render, screen } = await import("@testing-library/react");
test.afterEach(cleanup);

const LOG = {
  id: "log-1",
  timestamp: "2026-11-03T12:00:00.000Z",
  status: "success",
  proxy: { type: "http", host: "127.0.0.1", port: 8080, name: "reg-test" },
  level: "provider",
  provider: "openai",
  targetUrl: "openai/gpt-5",
  latencyMs: 42,
};
mock.method(globalThis, "fetch", async (url: string) =>
  Response.json(String(url).includes("/api/provider-nodes") ? { nodes: [] } : [LOG])
);
window.localStorage.setItem("omniroute:display-time-zone", "UTC");
const { default: ProxyLogger } = await import("@/shared/components/ProxyLogger");

for (const [locale, catalog, expected] of [
  ["en", en, "Nov 3, 2026, 12:00:00 UTC"],
  ["de", de, "3. Nov. 2026, 12:00:00 UTC"],
] as const) {
  test(`the proxy log detail writes the date in ${locale}`, async () => {
    render(
      createElement(
        NextIntlClientProvider,
        { locale, messages: catalog, timeZone: "UTC" },
        createElement(ProxyLogger)
      )
    );
    fireEvent.click(await screen.findByText("openai/gpt-5"));
    const dialog = await screen.findByRole("dialog");
    const label = Array.from(dialog.querySelectorAll("div")).find(
      (element) => element.textContent === catalog.proxyLog.time
    );
    assert.equal(label?.nextElementSibling?.textContent, expected);
  });
}
