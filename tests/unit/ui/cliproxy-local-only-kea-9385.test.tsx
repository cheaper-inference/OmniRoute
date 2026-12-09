// @vitest-environment jsdom
/**
 * KEA-9385: on a remote session the CLIProxyAPI tab still renders the account-health card,
 * which calls the local-only /api/services/cliproxy/accounts, gets the guard's 403 LOCAL_ONLY
 * and shows "Management API is unreachable". It must show the local-only notice instead, and a
 * remote session must know on first render that the accounts and logs endpoints are blocked.
 */
import React from "react";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";

import messages from "../../../src/i18n/messages/en.json";
import { CliproxyAccountHealthCard } from "../../../src/app/(dashboard)/dashboard/providers/services/components/CliproxyAccountHealthCard";
import { LocalOnlyAccessProvider } from "../../../src/shared/hooks/useLocalOnlyAccess";
import { __resetLocalOnlyRejectionsForTests } from "../../../src/shared/utils/localOnlyAccess";
import { resolveDashboardLocalAccess } from "../../../src/lib/security/dashboardLocalAccess";
import { AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS } from "../../../src/server/authz/headers";

const ACCOUNTS = "/api/services/cliproxy/accounts";
const LOGS_PREFIX = "/api/services/cliproxy/logs";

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

describe("KEA-9385 CLIProxyAPI account card on a remote session", () => {
  it("shows the local-only notice, not 'Management API is unreachable', when accounts answers 403 LOCAL_ONLY", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.startsWith(ACCOUNTS)) return localOnly403();
      return new Response("{}", { status: 404 });
    });
    vi.stubGlobal("fetch", fetchMock);
    const remote = resolveDashboardLocalAccess(
      new Headers({ [AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS]: "remote" })
    );

    render(
      <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
        <LocalOnlyAccessProvider value={remote}>
          <CliproxyAccountHealthCard />
        </LocalOnlyAccessProvider>
      </NextIntlClientProvider>
    );

    // Let the first load settle either way (notice shown, or the 403 turned into a state label).
    await waitFor(() => {
      const settled =
        screen.queryByTestId("local-only-notice") ||
        screen.queryByText(messages.cliproxyHealth.stateUnreachable);
      expect(settled).not.toBeNull();
    });
    expect(screen.queryByText(messages.cliproxyHealth.stateUnreachable)).toBeNull();
    expect(screen.getByTestId("local-only-notice")).toBeTruthy();
  });

  it("lists the accounts and logs endpoints as blocked for a remote session, so the tab knows before it asks", () => {
    const remote = resolveDashboardLocalAccess(
      new Headers({ [AUTHZ_HEADER_DASHBOARD_LOCAL_ACCESS]: "remote" })
    );
    expect(remote.remoteBlockedPaths).toContain(ACCOUNTS);
    expect(remote.remoteBlockedPaths.some((p) => p.startsWith(LOGS_PREFIX))).toBe(true);
  });
});
