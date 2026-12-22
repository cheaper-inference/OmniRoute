// @vitest-environment jsdom
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import en from "../../../src/i18n/messages/en.json";
import zh from "../../../src/i18n/messages/zh-CN.json";
import QuotaCutoffModal from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCutoffModal";
import QuotaCard from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/QuotaCard";
import { HealthAccountCardContent } from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/HealthAccountTooltip";
import { buildHealthAccount } from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/healthOverview";
import { useReenableQuotaChecks } from "../../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/useConfirmedAvailabilityChange";
import { availability, decision } from "../quota-availability-fixtures";

vi.unmock("next-intl");

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const now = Date.parse("2099-01-01T00:00:00Z");

function wrapIntl(children: React.ReactNode, locale: "en" | "zh-CN" = "en") {
  const messages = locale === "en" ? en : zh;
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={{
        usage: messages.usage,
        common: messages.common,
        connectionTest: messages.connectionTest,
      }}
      timeZone="UTC"
      now={new Date(now)}
      onError={(error) => {
        throw error;
      }}
    >
      {children}
    </NextIntlClientProvider>
  );
}

describe("QuotaCutoffModal hidden opt-out warnings and re-enable (#23778)", () => {
  it("warns and allows one-click re-enable when quotaPreflightEnabled is false for any provider", async () => {
    const onReenableQuotaChecks = vi.fn(async () => {});
    const onSave = vi.fn(async () => {});

    render(
      wrapIntl(
        <QuotaCutoffModal
          isOpen={true}
          onClose={() => {}}
          connectionId="claude-conn-1"
          connectionName="Claude Primary"
          provider="claude"
          windows={[{ key: "weekly", displayName: "Weekly" }]}
          current={{ weekly: 10 }}
          providerDefaults={{ weekly: 2 }}
          globalDefaultPercent={2}
          quotaPreflightDisabled={true}
          limitPolicyDisabled={false}
          onReenableQuotaChecks={onReenableQuotaChecks}
          onSave={onSave}
        />
      )
    );

    const warning = screen.getByRole("alert");
    expect(warning.textContent).toContain("Quota cutoffs are disabled for this account");
    expect(warning.textContent).toContain("quotaPreflightEnabled: false");

    const reenableBtn = screen.getByRole("button", { name: "Re-enable quota checks" });
    await act(async () => {
      fireEvent.click(reenableBtn);
    });
    expect(onReenableQuotaChecks).toHaveBeenCalledTimes(1);
  });

  it("shows combined warning when both quotaPreflightEnabled and limitPolicy.enabled are false", () => {
    render(
      wrapIntl(
        <QuotaCutoffModal
          isOpen={true}
          onClose={() => {}}
          connectionId="codex-conn-1"
          connectionName="Codex Main"
          provider="codex"
          windows={[{ key: "weekly", displayName: "Weekly" }]}
          current={{ weekly: 10 }}
          providerDefaults={{ weekly: 2 }}
          globalDefaultPercent={2}
          quotaPreflightDisabled={true}
          limitPolicyDisabled={true}
          onReenableQuotaChecks={async () => {}}
          onSave={async () => {}}
        />
      )
    );

    const warning = screen.getByRole("alert");
    expect(warning.textContent).toContain("Quota checks are disabled for this account");
    expect(warning.textContent).toContain("limitPolicy.enabled: false");
  });

  it("shows limitPolicy warning when only limitPolicy.enabled is false", () => {
    render(
      wrapIntl(
        <QuotaCutoffModal
          isOpen={true}
          onClose={() => {}}
          connectionId="codex-conn-2"
          connectionName="Codex Secondary"
          provider="codex"
          windows={[{ key: "weekly", displayName: "Weekly" }]}
          current={null}
          providerDefaults={{ weekly: 2 }}
          globalDefaultPercent={2}
          quotaPreflightDisabled={false}
          limitPolicyDisabled={true}
          onReenableQuotaChecks={async () => {}}
          onSave={async () => {}}
        />
      )
    );

    const warning = screen.getByRole("alert");
    expect(warning.textContent).toContain("Local quota limit policy is disabled");
  });

  it("submits existing cutoffs on Save when quotaPreflightDisabled is true so stale opt-out clears", async () => {
    const onSave = vi.fn(async () => {});
    const onClose = vi.fn();

    render(
      wrapIntl(
        <QuotaCutoffModal
          isOpen={true}
          onClose={onClose}
          connectionId="claude-conn-2"
          connectionName="Claude Existing"
          provider="claude"
          windows={[{ key: "weekly", displayName: "Weekly" }]}
          current={{ weekly: 10 }}
          providerDefaults={{ weekly: 2 }}
          globalDefaultPercent={2}
          quotaPreflightDisabled={true}
          onSave={onSave}
        />
      )
    );

    const saveBtn = screen.getByRole("button", { name: "Save" });
    await act(async () => {
      fireEvent.click(saveBtn);
    });

    expect(onSave).toHaveBeenCalledWith({ weekly: 10 });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("hides warning banner when neither opt-out flag is set", () => {
    render(
      wrapIntl(
        <QuotaCutoffModal
          isOpen={true}
          onClose={() => {}}
          connectionId="claude-conn-3"
          connectionName="Claude Normal"
          provider="claude"
          windows={[{ key: "weekly", displayName: "Weekly" }]}
          current={{ weekly: 10 }}
          providerDefaults={{ weekly: 2 }}
          globalDefaultPercent={2}
          onSave={async () => {}}
        />
      )
    );

    expect(screen.queryByRole("alert")).toBeNull();
  });
});

describe("QuotaCard and HealthAccountCardContent opt-out observability (#23778)", () => {
  it("shows disabled-cutoffs badge on QuotaCard and keeps Edit cutoffs enabled even before windows load", () => {
    const onOpenCutoff = vi.fn();

    render(
      wrapIntl(
        <QuotaCard
          connection={{
            id: "claude-optout",
            provider: "claude",
            authType: "oauth",
            name: "Claude OptOut",
            isActive: true,
            quotaWindowThresholds: { weekly: 10 },
            providerSpecificData: { quotaPreflightEnabled: false },
          }}
          quota={{ quotas: [] }}
          loading={false}
          error={null}
          emailsVisible={true}
          providerLabel="Claude"
          onRefresh={() => {}}
          onOpenCutoff={onOpenCutoff}
          onToggleActive={() => {}}
          togglingActive={false}
        />
      )
    );

    expect(screen.getByText("Quota cutoffs disabled")).toBeTruthy();
    const editBtn = screen.getByRole("button", { name: "Edit cutoffs" });
    expect((editBtn as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(editBtn);
    expect(onOpenCutoff).toHaveBeenCalledTimes(1);
  });

  it("shows limit-policy badge when only limitPolicy.enabled is false and hides badge for normal accounts", () => {
    const { rerender } = render(
      wrapIntl(
        <QuotaCard
          connection={{
            id: "codex-lp",
            provider: "codex",
            authType: "oauth",
            name: "Codex LP",
            isActive: true,
            providerSpecificData: { limitPolicy: { enabled: false } },
          }}
          quota={{ quotas: [] }}
          loading={false}
          error={null}
          emailsVisible={true}
          providerLabel="Codex"
          onRefresh={() => {}}
          onOpenCutoff={() => {}}
          onToggleActive={() => {}}
          togglingActive={false}
        />
      )
    );
    expect(screen.getByText("Limit policy disabled")).toBeTruthy();

    rerender(
      wrapIntl(
        <QuotaCard
          connection={{
            id: "codex-normal",
            provider: "codex",
            authType: "oauth",
            name: "Codex Normal",
            isActive: true,
            providerSpecificData: {},
          }}
          quota={{ quotas: [] }}
          loading={false}
          error={null}
          emailsVisible={true}
          providerLabel="Codex"
          onRefresh={() => {}}
          onOpenCutoff={() => {}}
          onToggleActive={() => {}}
          togglingActive={false}
        />
      )
    );
    expect(screen.queryByText("Limit policy disabled")).toBeNull();
    expect(screen.queryByText("Quota cutoffs disabled")).toBeNull();
  });

  it("surfaces quotaPreflightEnabled:false in HealthAccountCardContent across locales without throwing", () => {
    for (const locale of ["en", "zh-CN"] as const) {
      cleanup();
      const account = buildHealthAccount(
        {
          id: "claude-optout-tooltip",
          provider: "claude",
          isActive: true,
          providerSpecificData: { quotaPreflightEnabled: false },
        },
        undefined,
        {},
        now,
        {
          availability: availability("claude-optout-tooltip", decision()),
          availabilityObservedAt: now,
        }
      );

      render(
        wrapIntl(<HealthAccountCardContent account={account} label="Claude account" />, locale)
      );

      expect(
        screen.getByText(
          "Quota cutoffs are disabled for this account (quotaPreflightEnabled: false)."
        )
      ).toBeTruthy();
    }
  });

  it("useReenableQuotaChecks sends PUT with re-enable patch and triggers refresh", async () => {
    const fetchMock = vi.fn(async () => Response.json({ connection: { id: "conn-1" } }));
    vi.stubGlobal("fetch", fetchMock);
    const refresh = vi.fn(async () => {});

    const { result } = renderHook(() => useReenableQuotaChecks(refresh));
    await act(async () => {
      await result.current("conn-1", {
        quotaPreflightEnabled: null,
        limitPolicy: { enabled: true, thresholdPercent: 85, windows: ["weekly"] },
      });
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/providers/conn-1",
      expect.objectContaining({
        method: "PUT",
        body: JSON.stringify({
          providerSpecificData: {
            quotaPreflightEnabled: null,
            limitPolicy: { enabled: true, thresholdPercent: 85, windows: ["weekly"] },
          },
        }),
      })
    );
    expect(refresh).toHaveBeenCalledTimes(1);
  });
});
