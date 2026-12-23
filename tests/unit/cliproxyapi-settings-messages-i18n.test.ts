/**
 * The CLIProxyAPI section of Settings printed key names spelled out as words ("Cliproxyapi
 * Lifecycle Notice Before"), dropped the counts of an import, and showed "{count} healthy" for a
 * healthy service because it used a message that needs a count.
 */
import assert from "node:assert/strict";
import test, { mock } from "node:test";
import { JSDOM } from "jsdom";
import { NextIntlClientProvider } from "next-intl";
import { createElement } from "react";

import { deepMergeFallback } from "@/i18n/request";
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

mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
  if (init?.method === "POST") return Response.json({ imported: 3, scanned: 7, skipped: 4 });
  if (String(url) === "/api/settings") {
    return Response.json({ cliproxyapi_fallback_enabled: true });
  }
  return Response.json([
    { tool: "cliproxyapi", status: "running", healthStatus: "healthy", installedVersion: "6.1.0" },
  ]);
});
const { default: CliproxyapiSettingsTab } =
  await import("@/app/(dashboard)/dashboard/settings/components/CliproxyapiSettingsTab");
const text = () => document.body.textContent ?? "";

async function show(locale: string, messages: Record<string, unknown>) {
  render(
    createElement(
      NextIntlClientProvider,
      { locale, messages: messages as typeof en, timeZone: "UTC", onError: () => {} },
      createElement(CliproxyapiSettingsTab)
    )
  );
  await screen.findByText("v6.1.0");
}

test("the CLIProxyAPI settings show sentences, not key names", async () => {
  await show("en", en);
  assert.doesNotMatch(text(), /Cliproxyapi [A-Z]/);
  assert.ok(
    text().includes("Install, start and stop CLIProxyAPI from the Embedded Services page.")
  );
  const link = screen.getByRole("link", { name: "Embedded Services" });
  assert.equal(link.getAttribute("href"), "/dashboard/providers/services");
});

test("the CLIProxyAPI import reports its counts", async () => {
  await show("en", en);
  fireEvent.click(screen.getByRole("button", { name: en.settings.cliproxyapiImportAuthButton }));
  const result = await screen.findByText(/^Imported: /);
  assert.equal(result.textContent, "Imported: 3. Skipped: 4. Files scanned: 7.");
});

for (const [locale, catalog] of [
  ["en", en],
  ["de", deepMergeFallback(structuredClone(de), en)],
] as const) {
  test(`the status and the fallback settings are labelled in ${locale}`, async () => {
    const { common, embeddedServices, settings } = catalog as typeof en;
    await show(locale, catalog);
    assert.ok(!text().includes("{count}"), "a raw placeholder is on screen");
    assert.ok(screen.getByText(common.healthy));
    assert.ok(screen.getByText(settings.status));
    assert.ok(screen.getByText(embeddedServices.fallbackRoutingDescription));
    assert.ok(screen.getByText(embeddedServices.fallbackCodes));
    fireEvent.change(screen.getByDisplayValue("http://127.0.0.1:8317"), {
      target: { value: "not a url" },
    });
    assert.ok(screen.getByText(embeddedServices.invalidUrl));
  });
}
