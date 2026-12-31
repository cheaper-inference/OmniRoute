// @vitest-environment jsdom
/**
 * Health page on a dashboard without a management session (login disabled).
 *
 * `/api/monitoring/health` answers an anonymous caller with only the liveness view
 * (`{ status }`, GHSA-mvf8-qc78-5mxm). The page read that 200 as the full payload and the
 * render threw on `system.uptime`, so the whole route showed "Internal Server Error".
 */
import React from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import HealthPage from "../../../src/app/(dashboard)/dashboard/health/page";
import messages from "../../../src/i18n/messages/en.json";

vi.mock("@/lib/display/useProviderNodeMap", () => ({
  useProviderNodeMap: () => new Map(),
  resolveProviderName: (provider: string) => provider,
}));
vi.mock("../../../src/app/(dashboard)/dashboard/health/TelemetryCard", () => ({
  default: () => null,
}));
vi.mock("../../../src/app/(dashboard)/dashboard/health/ProviderHealthAutopilotCard", () => ({
  default: () => null,
}));
vi.mock("../../../src/app/(dashboard)/dashboard/health/ProviderHealthMatrixCard", () => ({
  default: () => null,
}));
vi.mock("../../../src/app/(dashboard)/dashboard/health/ConcurrencyQueuesCard", () => ({
  default: () => null,
}));

const SIGN_IN_NOTICE =
  "Sign in to see detailed health. If login is off, turn on Require login in Settings → Security first.";

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status });
}

function stubFetch(healthBody: unknown) {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (input) =>
      input === "/api/monitoring/health" ? json(healthBody) : json({})
    )
  );
}

async function renderHealthPage() {
  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <HealthPage />
    </NextIntlClientProvider>
  );
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0);
  });
}

describe("Health page with the anonymous liveness view", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("renders the liveness status and a sign-in notice instead of throwing", async () => {
    stubFetch({ status: "healthy", setupComplete: true });
    await renderHealthPage();

    expect(screen.getByText(SIGN_IN_NOTICE)).toBeTruthy();
    expect(screen.getByText("All systems operational")).toBeTruthy();
    expect(screen.queryByText("Uptime")).toBeNull();
  });

  it("does not claim all systems are operational when the liveness verdict is not healthy", async () => {
    stubFetch({ status: "degraded" });
    await renderHealthPage();

    expect(screen.getByText(SIGN_IN_NOTICE)).toBeTruthy();
    expect(screen.queryByText("All systems operational")).toBeNull();
  });
});
