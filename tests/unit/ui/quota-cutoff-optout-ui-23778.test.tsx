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
  const m = locale === "en" ? en : zh;
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={{ usage: m.usage, common: m.common, connectionTest: m.connectionTest }}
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

function renderModal(overrides: Partial<React.ComponentProps<typeof QuotaCutoffModal>> = {}) {
  return render(
    wrapIntl(
      <QuotaCutoffModal
        isOpen={true}
        onClose={() => {}}
        connectionId="conn-1"
        connectionName="Account"
        provider="claude"
        windows={[{ key: "weekly", displayName: "Weekly" }]}
        current={{ weekly: 10 }}
        providerDefaults={{ weekly: 2 }}
        globalDefaultPercent={2}
        onSave={async () => {}}
        {...overrides}
      />
    )
  );
}

function renderCard(providerSpecificData: Record<string, unknown>, onOpenCutoff = () => {}) {
  return render(
    wrapIntl(
      <QuotaCard
        connection={{
          id: "conn-card",
          provider: "claude",
          authType: "oauth",
          name: "Claude Card",
          isActive: true,
          quotaWindowThresholds: { weekly: 10 },
          providerSpecificData,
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
}

describe("QuotaCutoffModal opt-out warnings and re-enable (#23778)", () => {
  it("shows tailored warnings for quotaPreflightEnabled, limitPolicy, both, and hides when clear", async () => {
    const onReenable = vi.fn(async () => {});
    const { rerender } = renderModal({
      quotaPreflightDisabled: true,
      onReenableQuotaChecks: onReenable,
    });
    expect(screen.getByRole("alert").textContent).toContain("quotaPreflightEnabled: false");
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Re-enable quota checks" }));
    });
    expect(onReenable).toHaveBeenCalledTimes(1);

    rerender(
      wrapIntl(
        <QuotaCutoffModal
          isOpen={true}
          onClose={() => {}}
          connectionId="conn-2"
          connectionName="Codex"
          provider="codex"
          windows={[{ key: "weekly", displayName: "Weekly" }]}
          current={{ weekly: 10 }}
          providerDefaults={{ weekly: 2 }}
          globalDefaultPercent={2}
          quotaPreflightDisabled={true}
          limitPolicyDisabled={true}
          onSave={async () => {}}
        />
      )
    );
    expect(screen.getByRole("alert").textContent).toContain("limitPolicy.enabled: false");

    cleanup();
    renderModal({ limitPolicyDisabled: true });
    expect(screen.getByRole("alert").textContent).toContain("Local quota limit policy is disabled");

    cleanup();
    renderModal();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("submits existing cutoffs on Save when quotaPreflightDisabled is true, including remaining cutoffs after partial clear", async () => {
    const onSave = vi.fn(async () => {});
    const onClose = vi.fn();
    renderModal({ quotaPreflightDisabled: true, onSave, onClose });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Save" }));
    });
    expect(onSave).toHaveBeenCalledWith({ weekly: 10 });
    expect(onClose).toHaveBeenCalledTimes(1);

    cleanup();
    onSave.mockClear();
    renderModal({
      quotaPreflightDisabled: true,
      windows: [
        { key: "session", displayName: "Session" },
        { key: "weekly", displayName: "Weekly" },
      ],
      current: { session: 5, weekly: 10 },
      onSave,
    });
    const sessionInput = screen.getByLabelText("Session") as HTMLInputElement;
    await act(async () => {
      fireEvent.change(sessionInput, { target: { value: "" } });
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Save" }));
    });
    expect(onSave).toHaveBeenCalledWith({ weekly: 10, session: null });

    cleanup();
    onSave.mockClear();
    renderModal({ quotaPreflightDisabled: true, current: { weekly: 10 }, onSave });
    const weeklyInput = screen.getByLabelText("Weekly") as HTMLInputElement;
    await act(async () => {
      fireEvent.change(weeklyInput, { target: { value: "" } });
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Save" }));
    });
    expect(onSave).toHaveBeenCalledWith({ weekly: null });
  });
});

describe("QuotaCard, HealthAccountCardContent, and useReenableQuotaChecks (#23778)", () => {
  it("shows opt-out badges on QuotaCard and keeps Edit cutoffs enabled without loaded windows", () => {
    const onOpenCutoff = vi.fn();
    renderCard({ quotaPreflightEnabled: false }, onOpenCutoff);
    expect(screen.getByText("Quota cutoffs disabled")).toBeTruthy();
    const editBtn = screen.getByRole("button", { name: "Edit cutoffs" }) as HTMLButtonElement;
    expect(editBtn.disabled).toBe(false);
    fireEvent.click(editBtn);
    expect(onOpenCutoff).toHaveBeenCalledTimes(1);

    cleanup();
    renderCard({ limitPolicy: { enabled: false } });
    expect(screen.getByText("Limit policy disabled")).toBeTruthy();

    cleanup();
    renderCard({});
    expect(screen.queryByText("Quota cutoffs disabled")).toBeNull();
    expect(screen.queryByText("Limit policy disabled")).toBeNull();
  });

  it("surfaces quotaPreflightEnabled:false in HealthAccountCardContent across locales", () => {
    for (const locale of ["en", "zh-CN"] as const) {
      cleanup();
      const catalog = (locale === "en" ? en : zh).usage as Record<string, string>;
      const expected = catalog.healthQuotaCutoffsDisabled ?? en.usage.healthQuotaCutoffsDisabled;
      const account = buildHealthAccount(
        {
          id: "claude-tip",
          provider: "claude",
          isActive: true,
          providerSpecificData: { quotaPreflightEnabled: false },
        },
        undefined,
        {},
        now,
        { availability: availability("claude-tip", decision()), availabilityObservedAt: now }
      );
      render(wrapIntl(<HealthAccountCardContent account={account} label="Claude" />, locale));
      expect(screen.getByText(expected)).toBeTruthy();
    }
  });

  it("useReenableQuotaChecks sends PUT with re-enable patch and refreshes", async () => {
    const fetchMock = vi.fn(async () => Response.json({ connection: { id: "conn-1" } }));
    vi.stubGlobal("fetch", fetchMock);
    const refresh = vi.fn(async () => {});
    const patch = {
      quotaPreflightEnabled: null,
      limitPolicy: { enabled: true, thresholdPercent: 85, windows: ["weekly"] },
    };

    const { result } = renderHook(() => useReenableQuotaChecks(refresh));
    await act(async () => {
      await result.current("conn-1", patch);
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/providers/conn-1",
      expect.objectContaining({
        method: "PUT",
        body: JSON.stringify({ providerSpecificData: patch }),
      })
    );
    expect(refresh).toHaveBeenCalledTimes(1);
  });
});
