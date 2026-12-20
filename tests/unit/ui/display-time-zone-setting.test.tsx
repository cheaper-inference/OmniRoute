import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";

import DisplayTimeZoneSetting from "@/app/(dashboard)/dashboard/settings/components/DisplayTimeZoneSetting";
import messages from "@/i18n/messages/en.json";
import { useProviderDailyUsage } from "@/shared/components/analytics/useProviderDailyUsage";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";
import { formatLogTimestamp } from "@/shared/utils/formatting";

function DateConsumers() {
  const timeZone = useDisplayTimeZone();
  useProviderDailyUsage("7d", "");
  const instant = new Date("2025-03-10T03:30:00Z");
  return <output>{formatLogTimestamp(instant, instant, "en-US", timeZone)}</output>;
}

function renderSettings() {
  return render(
    <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
      <DisplayTimeZoneSetting />
      <DateConsumers />
    </NextIntlClientProvider>
  );
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

it("applies a saved display zone to both log timestamps and analytics requests", async () => {
  const fetchMock = vi.fn(async () => Response.json({ rows: [] }));
  vi.stubGlobal("fetch", fetchMock);
  const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const selectedZone = browserZone === "America/New_York" ? "Asia/Tokyo" : "America/New_York";
  const panel = renderSettings();
  const select = screen.getByRole<HTMLInputElement>("combobox", { name: "Display time zone" });
  expect(select.value).toBe("");
  expect(fetchMock).toHaveBeenLastCalledWith(
    `/api/usage/requests-by-provider-date?${new URLSearchParams({ timeZone: browserZone, range: "7d" })}`,
    expect.objectContaining({ signal: expect.any(AbortSignal) })
  );

  fireEvent.change(select, { target: { value: selectedZone } });
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(screen.getByRole("status").textContent).toBe(
    selectedZone === "Asia/Tokyo" ? "12:30:00" : "23:30:00"
  );
  await waitFor(() => {
    expect(fetchMock).toHaveBeenLastCalledWith(
      `/api/usage/requests-by-provider-date?${new URLSearchParams({ timeZone: selectedZone, range: "7d" })}`,
      expect.objectContaining({ signal: expect.any(AbortSignal) })
    );
  });

  panel.unmount();
  renderSettings();
  const restored = screen.getByRole<HTMLInputElement>("combobox", { name: "Display time zone" });
  expect(restored.value).toBe(selectedZone);
  fireEvent.change(restored, { target: { value: "" } });
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(screen.getByRole<HTMLInputElement>("combobox", { name: "Display time zone" }).value).toBe(
    ""
  );
  await waitFor(() => {
    expect(fetchMock).toHaveBeenLastCalledWith(
      `/api/usage/requests-by-provider-date?${new URLSearchParams({ timeZone: browserZone, range: "7d" })}`,
      expect.objectContaining({ signal: expect.any(AbortSignal) })
    );
  });
});
