// @vitest-environment jsdom
// Team Reports notices: sign-in, estimated subscription cost, usage history retention, and
// account emails that follow the dashboard's email privacy setting.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextIntlClientProvider } from "next-intl";

import messages from "../../../src/i18n/messages/en.json";
import ReportsPageClient from "../../../src/app/(dashboard)/dashboard/analytics/team-reports/ReportsPageClient";
import { startsBeforeRetention } from "../../../src/app/(dashboard)/dashboard/analytics/team-reports/reportFilters";
import type {
  AgentSessionReport,
  ReportBreakdownRow,
} from "../../../src/lib/usage/agentSessionReports";
import useEmailPrivacyStore from "../../../src/store/emailPrivacyStore";

const page = vi.hoisted(() => ({ search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: () => {} }),
  usePathname: () => "/dashboard/analytics/team-reports",
  useSearchParams: () => new URLSearchParams(page.search),
}));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const EMAIL = "person.name@example.com";
const MASKED = "per********@********com";
const TOKENS = {
  input: 1_000,
  output: 100,
  cacheRead: 0,
  cacheCreation: 0,
  reasoning: 0,
  uncachedInput: 1_000,
  total: 1_100,
};

function row(key: string, label: string | null = null, costUsd = 1): ReportBreakdownRow {
  return {
    key,
    label,
    detail: null,
    requests: 1,
    errors: 0,
    unpricedRequests: 0,
    costUsd,
    tokens: TOKENS,
    sessions: 1,
    members: 1,
    projects: 1,
    lastSeenAt: "2026-09-25T10:00:00.000Z",
  };
}

function reportWith(providers: ReportBreakdownRow[]): AgentSessionReport {
  return {
    totals: {
      ...row("", null),
      cacheHitRate: null,
      avgLatencyMs: null,
      p95LatencyMs: null,
      avgTtftMs: null,
      costPerSession: null,
      activeMs: 0,
      modelMs: 0,
    },
    breakdowns: {
      members: [],
      projects: [],
      clients: [],
      providers,
      models: [],
      accounts: [row("conn-1", EMAIL)],
      daily: [],
      branches: [],
      errorCodes: [],
      serviceTiers: [],
      teams: [],
    },
  };
}

const FACETS = {
  members: [],
  projects: [],
  clients: [],
  providers: [],
  models: [],
  accounts: [{ value: "conn-1", label: EMAIL, requests: 1 }],
  branches: [],
  serviceTiers: [],
  errorCodes: [],
  teams: [],
};

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  page.search = "";
  useEmailPrivacyStore.setState({ emailsVisible: false });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

async function render(report: AgentSessionReport, status = 200) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => ({
      ok: status === 200,
      status,
      json: async () =>
        url.startsWith("/api/reports/facets")
          ? FACETS
          : url.startsWith("/api/reports/summary")
            ? report
            : {},
    }))
  );
  await act(async () => {
    root.render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <ReportsPageClient />
      </NextIntlClientProvider>
    );
  });
  for (let i = 0; i < 3; i += 1) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
}

describe("Team Reports notices", () => {
  it("asks to sign in on 401 and keeps the general message for other failures", async () => {
    await render(reportWith([]), 401);
    expect(container.textContent).toContain(messages.teamCosts.unauthorized);
    expect(container.textContent).not.toContain(messages.reports.loadFailed);

    await render(reportWith([]), 500);
    act(() => screen.getByRole("button", { name: messages.reports.refresh }).click());
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    expect(container.textContent).toContain(messages.reports.loadFailed);
  });

  it("says that a subscription's cost is an estimate", async () => {
    await render(reportWith([row("claude")]));
    expect(container.textContent).toContain(messages.costs.flatRateEstimateNotice);
  });

  it("does not show that notice for providers billed per token", async () => {
    await render(reportWith([row("anthropic"), row("claude", null, 0)]));
    expect(container.textContent).not.toContain(messages.costs.flatRateEstimateNotice);
  });

  it("warns about deleted usage history only for a range longer than 30 days", async () => {
    await render(reportWith([]));
    expect(container.textContent).not.toContain(messages.reports.retentionNote);
    await act(async () => {
      fireEvent.click(screen.getByRole("radio", { name: messages.reports.preset_all }));
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    expect(container.textContent).toContain(messages.reports.retentionNote);

    const now = Date.parse("2026-12-30T12:00:00.000Z");
    expect(startsBeforeRetention({ from: "2026-12-01T00:00" }, now)).toBe(false);
    expect(startsBeforeRetention({ from: "2026-10-01T00:00" }, now)).toBe(true);
  });

  it("masks account emails in the tab and the filter until emails are made visible", async () => {
    page.search = "tab=accounts&connectionId=conn-1";
    await render(reportWith([]));
    expect(container.textContent).toContain(MASKED);
    expect(container.innerHTML).not.toContain(EMAIL);

    act(() => useEmailPrivacyStore.setState({ emailsVisible: true }));
    expect(container.textContent).toContain(EMAIL);
  });
});
