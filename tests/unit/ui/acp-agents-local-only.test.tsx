// @vitest-environment jsdom
/**
 * KEA-10220: Local agents page on a remote dashboard.
 *
 * `/api/acp/agents` is a local-only route. A remote session read the guard's 403 body as an
 * empty agent list and told the user to install a CLI the page could never detect.
 */
import React from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";

import messages from "../../../src/i18n/messages/en.json";
import AgentsPage from "../../../src/app/(dashboard)/dashboard/acp-agents/page";
import type { LocalOnlyAccessSnapshot } from "../../../src/shared/constants/localOnlyFeatures";
import { LocalOnlyAccessProvider } from "../../../src/shared/hooks/useLocalOnlyAccess";
import { __resetLocalOnlyRejectionsForTests } from "../../../src/shared/utils/localOnlyAccess";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/dashboard/acp-agents",
}));

const AGENTS_PATH = "/api/acp/agents";
const NOTICE_TITLE = "Only available on the local machine";

function localOnlyRejection(): Response {
  return new Response(
    JSON.stringify({
      error: { code: "LOCAL_ONLY", message: "This endpoint requires localhost access" },
    }),
    { status: 403 }
  );
}

async function renderPage(access?: LocalOnlyAccessSnapshot) {
  const page = (
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <AgentsPage />
    </NextIntlClientProvider>
  );
  await act(async () => {
    render(
      access ? <LocalOnlyAccessProvider value={access}>{page}</LocalOnlyAccessProvider> : page
    );
  });
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  __resetLocalOnlyRejectionsForTests();
});

describe("Local agents page on a remote dashboard (KEA-10220)", () => {
  it("a known-remote session gets the notice and no request", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await renderPage({ locality: "remote", remoteBlockedPaths: [AGENTS_PATH] });

    expect(screen.getByRole("heading", { name: messages.acpAgents.pageTitle })).toBeTruthy();
    expect(screen.getByText(NOTICE_TITLE)).toBeTruthy();
    expect(screen.queryByText(messages.acpAgents.addCustomAgent)).toBeNull();
    expect(screen.queryByRole("button", { name: messages.acpAgents.refresh })).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("a LOCAL_ONLY rejection is not an empty agent list: notice, no add form, no raw code", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => localOnlyRejection())
    );

    await renderPage();

    expect(screen.getByText(NOTICE_TITLE)).toBeTruthy();
    expect(screen.queryByText(messages.acpAgents.addCustomAgent)).toBeNull();
    expect(screen.queryByText(messages.acpAgents.setupGuideTitle)).toBeNull();
    expect(document.body.textContent).not.toMatch(/LOCAL_ONLY|403|localhost access/);
  });

  it("a local session still lists its agents", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(
            JSON.stringify({
              agents: [
                {
                  id: "demo-agent",
                  name: "Demo Agent",
                  binary: "demo-agent",
                  version: "1.0.0",
                  installed: true,
                  protocol: "stdio",
                },
              ],
              summary: { total: 1, installed: 1, notFound: 0, builtIn: 1, custom: 0 },
            }),
            { status: 200 }
          )
      )
    );

    await renderPage({ locality: "local", remoteBlockedPaths: [AGENTS_PATH] });

    expect(screen.getByText("Demo Agent")).toBeTruthy();
    expect(screen.queryByText(NOTICE_TITLE)).toBeNull();
  });
});
