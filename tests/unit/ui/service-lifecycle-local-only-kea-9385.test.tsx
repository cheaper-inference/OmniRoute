// @vitest-environment jsdom
/**
 * KEA-9385: a remote session can read CLIProxyAPI status, so the tab renders and offers
 * lifecycle actions that the route guard rejects with 403 LOCAL_ONLY. The actions should
 * show the local-only notice in a remote session or after the guard rejects a request.
 */
import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";

import messages from "../../../src/i18n/messages/en.json";
import * as serviceLifecycle from "../../../src/app/(dashboard)/dashboard/providers/services/components/ServiceLifecycleButtons";
import { LocalOnlyAccessProvider } from "../../../src/shared/hooks/useLocalOnlyAccess";
import { __resetLocalOnlyRejectionsForTests } from "../../../src/shared/utils/localOnlyAccess";
import { resolveDashboardLocalAccess } from "../../../src/lib/security/dashboardLocalAccess";
import { AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS } from "../../../src/server/authz/headers";

const STATUS = "/api/services/cliproxy/status";
const INSTALL = "/api/services/cliproxy/install";
const { ServiceLifecycleButtons } = serviceLifecycle;
const { install, start, stop, restart, update } = messages.embeddedServices;

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  __resetLocalOnlyRejectionsForTests();
});

function localOnly403() {
  return new Response(
    JSON.stringify({
      error: {
        code: "LOCAL_ONLY",
        message: "This endpoint is only available from the local machine.",
      },
    }),
    { status: 403, headers: { "content-type": "application/json" } }
  );
}

function statusResponse(installedVersion: string | null) {
  return Response.json({
    tool: "cliproxy",
    state: "stopped",
    pid: null,
    port: 8317,
    health: "unknown",
    startedAt: null,
    lastError: null,
    installedVersion,
    latestVersion: null,
    updateAvailable: false,
    autoStart: false,
    adopted: false,
    autoRestartAdopted: false,
  });
}

function renderLifecycle(headers: Headers, installedVersion: string | null) {
  const access = resolveDashboardLocalAccess(headers);
  const status = statusResponse(installedVersion);
  const readStatus = vi.spyOn(status, "json");
  const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method ?? "GET";
    if (method === "GET" && url === STATUS) return status;
    if (
      method === "POST" &&
      /^\/api\/services\/cliproxy\/(install|start|stop|restart|update)$/.test(url)
    ) {
      return localOnly403();
    }
    return new Response("{}", { status: 404 });
  });
  vi.stubGlobal("fetch", fetchMock);

  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <LocalOnlyAccessProvider value={access}>
        <ServiceLifecycleButtons name="cliproxy" />
      </LocalOnlyAccessProvider>
    </NextIntlClientProvider>
  );

  return { access, fetchMock, readStatus };
}

describe("KEA-9385 service lifecycle buttons on a remote session", () => {
  it("shows the local-only notice instead of Install for a remote session", async () => {
    const { fetchMock, readStatus } = renderLifecycle(
      new Headers({ [AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS]: "remote" }),
      null
    );

    await waitFor(() => expect(readStatus).toHaveBeenCalled());
    expect(screen.getByTestId("local-only-notice")).toBeTruthy();
    expect(screen.queryByRole("button", { name: install })).toBeNull();
    expect(fetchMock.mock.calls.some(([, init]) => init?.method === "POST")).toBe(false);
  });

  it("shows the local-only notice instead of installed service actions remotely", async () => {
    const { readStatus } = renderLifecycle(
      new Headers({ [AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS]: "remote" }),
      "6.0.0"
    );

    await waitFor(() => expect(readStatus).toHaveBeenCalled());
    expect(screen.getByTestId("local-only-notice")).toBeTruthy();
    for (const name of [start, stop, restart, update]) {
      expect(screen.queryByRole("button", { name })).toBeNull();
    }
  });

  it("offers Install when the session is local", async () => {
    const { readStatus } = renderLifecycle(
      new Headers({ [AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS]: "local" }),
      null
    );

    await waitFor(() => {
      expect(readStatus).toHaveBeenCalled();
      expect(screen.getByRole("button", { name: install })).toBeTruthy();
    });
    expect(screen.queryByTestId("local-only-notice")).toBeNull();
  });

  it("replaces Install with the notice after a LOCAL_ONLY response in an unknown session", async () => {
    const { access, fetchMock, readStatus } = renderLifecycle(new Headers(), null);
    expect(access.locality).toBe("unknown");

    await waitFor(() => expect(readStatus).toHaveBeenCalled());
    fireEvent.click(screen.getByRole("button", { name: install }));
    expect(fetchMock).toHaveBeenCalledWith(INSTALL, expect.objectContaining({ method: "POST" }));

    await waitFor(() => expect(screen.getByTestId("local-only-notice")).toBeTruthy());
    expect(screen.queryByRole("button", { name: install })).toBeNull();
    expect(
      screen.queryByText("This endpoint is only available from the local machine.")
    ).toBeNull();
  });

  it("uses the registered Install path to detect blocked lifecycle actions remotely", () => {
    const remote = resolveDashboardLocalAccess(
      new Headers({ [AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS]: "remote" })
    );
    expect(remote.remoteBlockedPaths).toContain(INSTALL);
    expect(serviceLifecycle.serviceLifecyclePath("cliproxy")).toBe(INSTALL);
  });
});
