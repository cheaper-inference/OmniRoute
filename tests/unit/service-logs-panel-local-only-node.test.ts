import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { JSDOM } from "jsdom";
import { NextIntlClientProvider } from "next-intl";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";

// Import before the dashboard modules, which may initialize SQLite.
import "../_setup/isolateDataDir.ts";

import { ServiceLogsPanel } from "@/app/(dashboard)/dashboard/providers/services/components/ServiceLogsPanel";
import { serviceLogsPath } from "@/app/(dashboard)/dashboard/providers/services/hooks/useServiceLogs";
import messages from "@/i18n/messages/en.json" with { type: "json" };
import { resetDbInstance } from "@/lib/db/core";
import { resolveDashboardLocalAccess } from "@/lib/security/dashboardLocalAccess";
import { AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS } from "@/server/authz/headers";
import { LocalOnlyAccessProvider } from "@/shared/hooks/useLocalOnlyAccess";

test.after(() => resetDbInstance());

async function renderLogs(t: TestContext, locality: "remote" | "local") {
  const dom = new JSDOM("<!doctype html><div id='root'></div>", { url: "http://localhost" });
  const streamUrls: string[] = [];
  class FakeEventSource extends EventTarget {
    constructor(url: string) {
      super();
      streamUrls.push(url);
    }

    close() {}
  }

  Object.defineProperty(dom.window.Element.prototype, "scrollIntoView", {
    configurable: true,
    value: () => {},
  });
  const globals = {
    window: dom.window,
    document: dom.window.document,
    EventSource: FakeEventSource,
    IS_REACT_ACT_ENVIRONMENT: true,
  };
  const previousGlobals = Object.keys(globals).map(
    (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const
  );
  for (const [key, value] of Object.entries(globals)) {
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
  }

  const container = dom.window.document.getElementById("root");
  assert.ok(container);
  const root = createRoot(container);
  t.after(async () => {
    try {
      await act(async () => root.unmount());
    } finally {
      for (const [key, descriptor] of previousGlobals) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else Reflect.deleteProperty(globalThis, key);
      }
      dom.window.close();
    }
  });

  const access = resolveDashboardLocalAccess(
    new Headers({ [AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS]: locality })
  );
  await act(async () => {
    root.render(
      createElement(
        NextIntlClientProvider,
        { locale: "en", timeZone: "UTC", messages },
        createElement(
          LocalOnlyAccessProvider,
          { value: access },
          createElement(ServiceLogsPanel, { name: "cliproxy" })
        )
      )
    );
  });

  return { container, streamUrls };
}

test("remote CLIProxyAPI logs show the local-only notice without opening a stream", async (t) => {
  const { container, streamUrls } = await renderLogs(t, "remote");

  assert.ok(container.querySelector('[data-testid="local-only-notice"]'));
  assert.deepEqual(streamUrls, []);
});

test("local CLIProxyAPI logs open a stream with a tail of 200", async (t) => {
  const { container, streamUrls } = await renderLogs(t, "local");

  assert.equal(container.querySelector('[data-testid="local-only-notice"]'), null);
  assert.equal(streamUrls.length, 1);
  assert.match(streamUrls[0], /^\/api\/services\/cliproxy\/logs\?tail=200(?:&|$)/);
});

test("serviceLogsPath builds the Mux logs path", () => {
  assert.equal(serviceLogsPath("mux"), "/api/services/mux/logs");
});
