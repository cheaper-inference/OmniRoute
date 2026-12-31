// @vitest-environment jsdom
import React, { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import ApiManagerPageClient from "../../../src/app/(dashboard)/dashboard/api-manager/ApiManagerPageClient";
import ApiKeyDetailsPageClient from "../../../src/app/(dashboard)/dashboard/api-manager/[id]/ApiKeyDetailsPageClient";
import { SelfServiceQuotaSettings } from "../../../src/app/(dashboard)/dashboard/api-manager/components/SelfServiceQuotaSettings";
import type { SelfServiceQuota } from "../../../src/app/(dashboard)/dashboard/api-manager/selfServiceQuota";
import { SELF_SERVICE_FIXTURE } from "../fixtures/apiKeySelfServiceView";

interface Call {
  url: string;
  method: string;
  body: unknown;
}

function stubFetch(route: (url: string, method: string) => { status?: number; body: unknown }) {
  const calls: Call[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      const method = init?.method ?? "GET";
      calls.push({ url, method, body: init?.body ? JSON.parse(String(init.body)) : undefined });
      const { status = 200, body } = route(url, method);
      return { ok: status < 400, status, json: async () => body };
    })
  );
  return calls;
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("SelfServiceQuotaSettings", () => {
  function Harness({
    initial,
    onEmit,
  }: {
    initial: SelfServiceQuota;
    onEmit: (v: SelfServiceQuota) => void;
  }) {
    const [value, setValue] = useState(initial);
    return (
      <SelfServiceQuotaSettings
        value={value}
        onChange={(next) => {
          onEmit(next);
          setValue(next);
        }}
        providerOptions={[
          { provider: "anthropic", connectionCount: 1 },
          { provider: "codex", connectionCount: 2, quotaSupported: false },
        ]}
      />
    );
  }

  it("emits a subset, [] for none and null for all providers", () => {
    const emitted: SelfServiceQuota[] = [];
    render(
      <Harness
        initial={{ sharedQuotaProviders: null, anthropicRateLimitHeaders: "auto" }}
        onEmit={(v) => emitted.push(v)}
      />
    );

    fireEvent.click(screen.getByRole("radio", { name: "Only selected providers" }));
    expect(emitted.at(-1)?.sharedQuotaProviders).toEqual(["anthropic", "codex"]);
    expect(screen.getByText("no quota data")).toBeTruthy();

    fireEvent.click(screen.getByRole("checkbox", { name: /codex/ }));
    expect(emitted.at(-1)?.sharedQuotaProviders).toEqual(["anthropic"]);

    fireEvent.click(screen.getByRole("checkbox", { name: /anthropic/ }));
    expect(emitted.at(-1)?.sharedQuotaProviders).toEqual([]);
    expect(screen.getByText(/No provider selected/)).toBeTruthy();

    fireEvent.change(screen.getByLabelText("Anthropic rate-limit headers"), {
      target: { value: "forward" },
    });
    expect(emitted.at(-1)).toEqual({
      sharedQuotaProviders: [],
      anthropicRateLimitHeaders: "forward",
    });

    fireEvent.click(screen.getByRole("radio", { name: "All providers the key can reach" }));
    expect(emitted.at(-1)?.sharedQuotaProviders).toBeNull();
  });

  it("keeps the header mode editable when the key does not share account quota", () => {
    const onChange = vi.fn();
    render(
      <SelfServiceQuotaSettings
        value={{ sharedQuotaProviders: null, anthropicRateLimitHeaders: "auto" }}
        onChange={onChange}
        providerOptions={[{ provider: "anthropic", connectionCount: 1 }]}
        showProviderPicker={false}
      />
    );

    expect(screen.queryByRole("radio", { name: "All providers the key can reach" })).toBeNull();
    fireEvent.change(screen.getByLabelText("Anthropic rate-limit headers"), {
      target: { value: "strip" },
    });
    expect(onChange).toHaveBeenCalledWith({
      sharedQuotaProviders: null,
      anthropicRateLimitHeaders: "strip",
    });
  });
});

// The permissions modal this slice originally extended was replaced on the release tip by
// the full-page access editor (#14885). Self-service settings are edited on the details page
// (PUT /api/keys/{id}/self-service, covered below); the key list only links to it.
describe("API key list", () => {
  it("links each key to its usage, limits and quota page", async () => {
    stubFetch((url) => {
      if (url === "/api/keys") {
        return {
          body: {
            keys: [
              {
                id: "key-1",
                name: "Team key",
                key: "sk-test-1234",
                allowedModels: [],
                allowedCombos: [],
                allowedConnections: [],
                scopes: ["self:usage", "self:account-quota"],
                createdAt: "2026-09-01T00:00:00.000Z",
              },
            ],
          },
        };
      }
      return { body: {} };
    });

    render(<ApiManagerPageClient />);
    const link = await screen.findByRole("link", {
      name: /View usage, limits and quota for Team key/,
    });
    expect(link.getAttribute("href")).toBe("/dashboard/api-manager/key-1");
    // The retired icon font must not leave a text ligature in the row action.
    expect(link.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
    expect(link.textContent).toBe("");
  });
});

describe("API key details page", () => {
  function routeDetails(
    selfService: unknown,
    selfServiceStatus = 200,
    keyBody: Record<string, unknown> = {},
    tokenLimits: unknown[] = []
  ) {
    return stubFetch((url, method) => {
      if (url === "/api/keys/key-1/self-service") {
        return method === "PUT"
          ? { body: { settings: SELF_SERVICE_FIXTURE.settings } }
          : { status: selfServiceStatus, body: selfService };
      }
      if (url === "/api/keys/key-1") {
        if (method === "PATCH") return { body: { success: true } };
        return {
          body: {
            id: "key-1",
            name: "Team key",
            scopes: ["self:usage"],
            usageLimitEnabled: false,
            ...keyBody,
          },
        };
      }
      if (url.startsWith("/api/usage/token-limits")) return { body: { limits: tokenLimits } };
      if (url.startsWith("/api/usage/key-quota")) {
        return {
          body: {
            limits: { tpmLimit: null, rpmLimit: 60, monthlyAmountUsd: null },
            counters: { tpmUsed: 0, rpmUsed: 3, monthlyAmountUsd: 2 },
          },
        };
      }
      return { body: {} };
    });
  }

  it("renders usage, limits and shared account quotas from the status body", async () => {
    routeDetails(SELF_SERVICE_FIXTURE);
    render(<ApiKeyDetailsPageClient keyId="key-1" />);

    expect(await screen.findByRole("heading", { level: 1, name: "Team key" })).toBeTruthy();
    expect(screen.getByText("Own usage visible to the holder of this key")).toBeTruthy();
    expect(screen.getByText("Account quota hidden from the holder of this key")).toBeTruthy();

    const limits = screen.getByRole("region", { name: "Limits" });
    expect(within(limits).getByText("USD usage limit")).toBeTruthy();
    expect(within(limits).getByText("Exceeded")).toBeTruthy();
    expect(within(limits).getByText("Provider: anthropic")).toBeTruthy();
    const bars = within(limits).getAllByRole("progressbar");
    expect(bars.map((bar) => bar.getAttribute("aria-valuenow"))).toEqual(["100", "25"]);

    const quotas = screen.getByRole("region", { name: "Shared account quota" });
    expect(within(quotas).getByRole("heading", { name: "t***@e***.com" })).toBeTruthy();
    expect(within(quotas).getByText("Stale")).toBeTruthy();
    expect(within(quotas).getByText("42% used")).toBeTruthy();
    expect(within(quotas).getByText("This provider does not report account quota.")).toBeTruthy();
    expect(within(quotas).getByText(/Preview only/)).toBeTruthy();

    expect(screen.getByText("No token limits yet.")).toBeTruthy();
  });

  it("names budget rules and tells input from output token limits", async () => {
    const base = SELF_SERVICE_FIXTURE.status.limits[1];
    const tokenLimit = {
      scopeType: "global",
      scopeValue: "",
      resetInterval: "daily",
      resetTime: "00:00",
      enabled: true,
      tokensUsed: 0,
      nextResetAt: null,
    };
    const calls = routeDetails(
      {
        ...SELF_SERVICE_FIXTURE,
        status: {
          ...SELF_SERVICE_FIXTURE.status,
          limits: [
            {
              ...base,
              id: "budget_rule:pool:g1:total",
              source: "budget_rule",
              metric: "usd",
              window: "total",
              scope: { type: "global", value: null },
              label: "Team A",
            },
            { ...base, id: "token_limit:in", tokenMetric: "input" },
            { ...base, id: "token_limit:out", tokenMetric: "output" },
          ],
        },
      },
      200,
      {},
      [
        { ...tokenLimit, id: "in", metric: "input", tokenLimit: 0 },
        { ...tokenLimit, id: "out", metric: "output", tokenLimit: 500 },
      ]
    );
    render(<ApiKeyDetailsPageClient keyId="key-1" />);

    const limits = await screen.findByRole("region", { name: "Limits" });
    expect(within(limits).getByText("Budget rule")).toBeTruthy();
    expect(within(limits).getByText("Total")).toBeTruthy();
    expect(within(limits).getByText("Team A")).toBeTruthy();
    expect(within(limits).getByText("Input tokens")).toBeTruthy();
    expect(within(limits).getByText("Output tokens")).toBeTruthy();

    const editor = screen.getByRole("region", { name: "Token limits" });
    expect(within(editor).getByText("Input tokens")).toBeTruthy();
    expect(within(editor).getByText("Output tokens")).toBeTruthy();
    fireEvent.click(
      within(editor).getByRole("button", {
        name: "Edit token limit All requests (Input tokens)",
      })
    );
    fireEvent.click(within(editor).getByRole("button", { name: /Save/ }));
    await waitFor(() => expect(calls.some((call) => call.method === "POST")).toBe(true));
    expect(calls.find((call) => call.method === "POST")?.body).toMatchObject({
      id: "in",
      metric: "input",
      tokenLimit: 0,
    });
  });

  it("links to the page that edits the key's permissions", async () => {
    routeDetails(SELF_SERVICE_FIXTURE);
    render(<ApiKeyDetailsPageClient keyId="key-1" />);
    const link = await screen.findByRole("link", { name: "Edit permissions" });
    expect(link.getAttribute("href")).toBe("/dashboard/api-manager/key-1/access");
  });

  it("shows empty states when the key has no limits or shared quota", async () => {
    routeDetails({
      ...SELF_SERVICE_FIXTURE,
      status: { ...SELF_SERVICE_FIXTURE.status, limits: [], accountQuotas: [] },
    });
    render(<ApiKeyDetailsPageClient keyId="key-1" />);
    expect(await screen.findByText("No limits are configured for this key.")).toBeTruthy();
    expect(screen.getByText("No shared account quota for this key.")).toBeTruthy();
  });

  it("saves self-service settings immediately and refetches", async () => {
    const calls = routeDetails(SELF_SERVICE_FIXTURE);
    render(<ApiKeyDetailsPageClient keyId="key-1" />);
    const settings = await screen.findByRole("region", { name: "Shared quota and headers" });
    const loadsBefore = calls.filter((c) => c.url === "/api/keys/key-1/self-service").length;

    fireEvent.click(
      within(settings).getByRole("radio", { name: "All providers the key can reach" })
    );

    await waitFor(() => expect(calls.some((c) => c.method === "PUT")).toBe(true));
    expect(calls.find((c) => c.method === "PUT")?.body).toEqual({
      sharedQuotaProviders: null,
      anthropicRateLimitHeaders: "auto",
    });
    await waitFor(() =>
      expect(calls.filter((c) => c.url === "/api/keys/key-1/self-service").length).toBe(
        loadsBefore + 2
      )
    );
  });

  it("asks through the kit confirm dialog before removing the key quota", async () => {
    const calls = routeDetails(SELF_SERVICE_FIXTURE);
    const nativeConfirm = vi.fn(() => true);
    vi.stubGlobal("confirm", nativeConfirm);
    render(<ApiKeyDetailsPageClient keyId="key-1" />);
    const removeQuota = await screen.findByRole("button", { name: "Remove quota" });
    const deletes = () =>
      calls.filter((c) => c.method === "DELETE" && c.url.startsWith("/api/usage/key-quota"));

    fireEvent.click(removeQuota);
    const dialog = await screen.findByRole("alertdialog", { name: "Confirm" });
    expect(
      within(dialog).getByText("Remove every rate and spend quota from this key?")
    ).toBeTruthy();
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    expect(deletes()).toHaveLength(0);

    fireEvent.click(removeQuota);
    fireEvent.click(
      within(await screen.findByRole("alertdialog", { name: "Confirm" })).getByRole("button", {
        name: "Confirm",
      })
    );
    await waitFor(() => expect(deletes()).toHaveLength(1));
    expect(deletes()[0].url).toBe("/api/usage/key-quota?apiKeyId=key-1");
    expect(nativeConfirm).not.toHaveBeenCalled();
  });

  it("edits and saves the rolling 5-hour USD limit with the daily and weekly ones", async () => {
    const calls = routeDetails(SELF_SERVICE_FIXTURE, 200, {
      usageLimitEnabled: true,
      dailyUsageLimitUsd: 10,
      weeklyUsageLimitUsd: 50,
      fiveHourUsageLimitUsd: 3,
    });
    render(<ApiKeyDetailsPageClient keyId="key-1" />);
    const card = await screen.findByRole("region", { name: "USD usage limit" });
    const fiveHour = within(card).getByLabelText("5-hour quota (USD)") as HTMLInputElement;
    expect(fiveHour.value).toBe("3");

    fireEvent.change(fiveHour, { target: { value: "4.5" } });
    fireEvent.click(within(card).getByRole("button", { name: "Save" }));

    const patch = () => calls.find((c) => c.method === "PATCH" && c.url === "/api/keys/key-1");
    await waitFor(() => expect(patch()).toBeTruthy());
    expect(patch()?.body).toEqual({
      usageLimitEnabled: true,
      dailyUsageLimitUsd: 10,
      weeklyUsageLimitUsd: 50,
      fiveHourUsageLimitUsd: 4.5,
    });
  });

  it("shows a sanitized error instead of the raw body when loading fails", async () => {
    routeDetails({ error: { message: "stack at x (file.ts:1)" } }, 404);
    render(<ApiKeyDetailsPageClient keyId="key-1" />);
    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toContain("This API key was not found");
    expect(alert.textContent).not.toContain("stack");
  });
});
