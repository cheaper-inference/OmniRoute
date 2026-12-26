import assert from "node:assert/strict";
import test from "node:test";
import { JSDOM } from "jsdom";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime.js";
import { SearchParamsContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime.js";
import { NextIntlClientProvider } from "next-intl";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import messages from "../../src/i18n/messages/en.json" with { type: "json" };

test("the Providers page restores a status filter and saves changes in its URL", async (t) => {
  const dom = new JSDOM("<!doctype html><div id='root'></div>", {
    url: "http://localhost/dashboard/providers?cat=compatible&search=NoMatchingProvider&mode=compact&status=no-connection",
  });
  Object.defineProperty(dom.window, "matchMedia", {
    value: () => ({
      matches: false,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
    }),
  });
  const globals = {
    window: dom.window,
    document: dom.window.document,
    Element: dom.window.Element,
    HTMLElement: dom.window.HTMLElement,
    Node: dom.window.Node,
    Event: dom.window.Event,
    self: dom.window,
    IS_REACT_ACT_ENVIRONMENT: true,
  };
  const previousGlobals = Object.keys(globals).map(
    (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const
  );
  for (const [key, value] of Object.entries(globals)) {
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
  }
  t.after(() => {
    for (const [key, descriptor] of previousGlobals) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
    dom.window.close();
  });
  t.mock.method(globalThis, "fetch", async () => Response.json({}));

  const { default: ProvidersPage } =
    await import("../../src/app/(dashboard)/dashboard/providers/page.tsx");
  const noop = () => {};
  const router = {
    back: noop,
    forward: noop,
    refresh: noop,
    push: noop,
    replace: noop,
    prefetch: noop,
    bfcacheId: "providers",
  };
  const container = dom.window.document.getElementById("root");
  assert.ok(container);
  const root = createRoot(container);
  try {
    await act(async () => {
      root.render(
        createElement(
          NextIntlClientProvider,
          { locale: "en", messages, timeZone: "UTC" },
          createElement(
            AppRouterContext.Provider,
            { value: router },
            createElement(
              SearchParamsContext.Provider,
              { value: new URLSearchParams(dom.window.location.search) },
              createElement(ProvidersPage)
            )
          )
        )
      );
    });
    const select = container.querySelector<HTMLSelectElement>(
      'select[aria-label="Connection status"]'
    );
    assert.ok(select);
    assert.equal(select.value, "no-connection");
    const emptyState = () =>
      container.querySelector('[data-testid="provider-compact-empty"]')?.textContent;
    assert.equal(emptyState(), "No providers match these filters.");

    await act(async () => {
      select.value = "all";
      select.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    });
    const params = new URLSearchParams(dom.window.location.search);
    assert.equal(params.has("status"), false);
    assert.equal(params.get("cat"), "compatible");
    assert.equal(params.get("search"), "NoMatchingProvider");
    assert.equal(params.get("mode"), "compact");
    assert.equal(emptyState(), "No providers match your search.");
  } finally {
    await act(async () => root.unmount());
  }
});
