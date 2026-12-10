// @vitest-environment jsdom
/**
 * KEA-10219: Discovery page on a remote dashboard.
 *
 * The whole discovery API is a strict-loopback route. A remote session got the guard's raw
 * "This endpoint requires localhost access" text, an enabled Scan button that could only fail,
 * and the "no findings" empty state, as if nothing had been scanned.
 */
import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import messages from "../../../src/i18n/messages/en.json";
import { DiscoveryPageClient } from "../../../src/app/(dashboard)/dashboard/discovery/DiscoveryPageClient";
import type { LocalOnlyAccessSnapshot } from "../../../src/shared/constants/localOnlyFeatures";
import { LocalOnlyAccessProvider } from "../../../src/shared/hooks/useLocalOnlyAccess";
import { __resetLocalOnlyRejectionsForTests } from "../../../src/shared/utils/localOnlyAccess";

const RESULTS_PATH = "/api/discovery/results";
const NOTICE_TITLE = "Only available on the local machine";
const RAW_GUARD_MESSAGE = "This endpoint requires localhost access";

// The kit Table measures itself with ResizeObserver, which jsdom does not implement.
beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

function localOnlyRejection(): Response {
  return new Response(
    JSON.stringify({ error: { code: "LOCAL_ONLY", message: RAW_GUARD_MESSAGE } }),
    { status: 403 }
  );
}

async function renderPage(access?: LocalOnlyAccessSnapshot) {
  const page = (
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <DiscoveryPageClient />
    </NextIntlClientProvider>
  );
  await act(async () => {
    render(
      access ? <LocalOnlyAccessProvider value={access}>{page}</LocalOnlyAccessProvider> : page
    );
  });
}

function scanControls() {
  return {
    input: screen.getByLabelText(messages.discovery.scanLabel) as HTMLInputElement,
    button: screen.getByRole("button", { name: messages.discovery.scan }) as HTMLButtonElement,
  };
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  __resetLocalOnlyRejectionsForTests();
});

describe("Discovery page on a remote dashboard (KEA-10219)", () => {
  it("a known-remote session gets the notice, disabled scan controls and no request", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await renderPage({ locality: "remote", remoteBlockedPaths: [RESULTS_PATH] });

    expect(screen.getByText(NOTICE_TITLE)).toBeTruthy();
    const { input, button } = scanControls();
    expect(input.disabled).toBe(true);
    expect(button.disabled).toBe(true);
    expect(screen.queryByText(messages.discovery.emptyTitle)).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("a LOCAL_ONLY rejection shows the notice, not the guard's raw text or the empty state", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => localOnlyRejection())
    );

    await renderPage();

    expect(screen.getByText(NOTICE_TITLE)).toBeTruthy();
    expect(document.body.textContent).not.toContain(RAW_GUARD_MESSAGE);
    expect(document.body.textContent).not.toMatch(/LOCAL_ONLY|403/);
    expect(screen.queryByText(messages.discovery.emptyTitle)).toBeNull();
    expect(screen.queryByText(messages.discovery.emptyDescription)).toBeNull();

    const { input, button } = scanControls();
    fireEvent.change(input, { target: { value: "huggingchat" } });
    expect(button.disabled).toBe(true);
  });

  it("a local session still loads results and can scan", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ results: [] }), { status: 200 }))
    );

    await renderPage({ locality: "local", remoteBlockedPaths: [RESULTS_PATH] });

    expect(screen.queryByText(NOTICE_TITLE)).toBeNull();
    expect(screen.getByText(messages.discovery.emptyTitle)).toBeTruthy();
    const { input, button } = scanControls();
    expect(input.disabled).toBe(false);
    fireEvent.change(input, { target: { value: "huggingchat" } });
    expect(button.disabled).toBe(false);
  });
});
