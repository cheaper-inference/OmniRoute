// @vitest-environment jsdom
import React from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ServiceLogsPanel } from "../../../src/app/(dashboard)/dashboard/providers/services/components/ServiceLogsPanel";
import messages from "../../../src/i18n/messages/en.json";
import { resetDbInstance } from "../../../src/lib/db/core";
import { resolveDashboardLocalAccess } from "../../../src/lib/security/dashboardLocalAccess";
import { AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS } from "../../../src/server/authz/headers";
import { LocalOnlyAccessProvider } from "../../../src/shared/hooks/useLocalOnlyAccess";
import {
  __resetLocalOnlyRejectionsForTests,
  reportLocalOnlyRejection,
} from "../../../src/shared/utils/localOnlyAccess";

const CLIPROXY_LOGS = "/api/services/cliproxy/logs";
const streamUrls: string[] = [];
const closeStream = vi.fn();

class FakeEventSource extends EventTarget {
  constructor(url: string) {
    super();
    streamUrls.push(url);
  }

  close = closeStream;
}

Element.prototype.scrollIntoView ??= () => {};

function renderLogs(locality: "local" | "remote", name = "cliproxy") {
  const access = resolveDashboardLocalAccess(
    new Headers({ [AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS]: locality })
  );

  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <LocalOnlyAccessProvider value={access}>
        <ServiceLogsPanel name={name} />
      </LocalOnlyAccessProvider>
    </NextIntlClientProvider>
  );
}

describe("KEA-9385 embedded service logs", () => {
  beforeEach(() => {
    streamUrls.length = 0;
    closeStream.mockClear();
    vi.stubGlobal("EventSource", FakeEventSource);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    __resetLocalOnlyRejectionsForTests();
  });

  afterAll(() => resetDbInstance());

  it("shows the notice in a remote CLIProxyAPI session without opening a log stream", () => {
    renderLogs("remote");

    expect(streamUrls).toEqual([]);
    expect(screen.getByTestId("local-only-notice")).toBeTruthy();
    expect(
      screen.queryByText(messages.embeddedServices.logStreamFailed.replace("{name}", "cliproxy"))
    ).toBeNull();
  });

  it("opens the log stream in a local CLIProxyAPI session", () => {
    renderLogs("local");

    expect(streamUrls).toEqual([expect.stringMatching(/^\/api\/services\/cliproxy\/logs\?/)]);
    expect(screen.queryByTestId("local-only-notice")).toBeNull();
  });

  it("closes the log stream and shows the notice when a rejection is recorded", () => {
    renderLogs("local");
    expect(streamUrls).toHaveLength(1);

    act(() => reportLocalOnlyRejection(CLIPROXY_LOGS));

    expect(closeStream).toHaveBeenCalledOnce();
    expect(streamUrls).toHaveLength(1);
    expect(screen.getByTestId("local-only-notice")).toBeTruthy();
  });

  it("opens the log stream for a service whose logs path is absent from the remote blocklist", () => {
    renderLogs("remote", "mux");

    expect(streamUrls).toEqual([expect.stringMatching(/^\/api\/services\/mux\/logs\?/)]);
    expect(screen.queryByTestId("local-only-notice")).toBeNull();
  });
});
