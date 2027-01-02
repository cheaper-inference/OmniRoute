import { fireEvent, render } from "@testing-library/react";
import React, { useState } from "react";
import { expect, it, vi } from "vitest";

import PeakHourProtectionEditor, {
  formatPeakHourSummary,
  normalizePeakHourProtectionForSave,
} from "@/app/(dashboard)/dashboard/providers/[id]/components/PeakHourProtectionEditor";
import type { PeakHourProtectionConfig } from "@/lib/providers/peakHourProtection";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

const times = { startUtc: "22:30", endUtc: "02:00" };

it("saves disabled schedules without editor IDs, empty labels or incomplete times", () => {
  const saved = normalizePeakHourProtectionForSave({
    enabled: false,
    mode: "avoid",
    windows: [
      { ...times, id: "night", name: " Night ", days: ["fri"] },
      { ...times, id: "daily", name: " ", days: [] },
      { ...times, startUtc: "9:00" },
      { ...times, endUtc: "" },
    ],
  });
  expect(saved).toEqual({
    enabled: false,
    mode: "avoid",
    windows: [{ ...times, name: "Night", days: ["fri"] }, times],
  });
  expect(formatPeakHourSummary(saved)).toBeNull();
});

it("clears a disabled empty schedule but retains an explicitly enabled empty configuration", () => {
  const config: PeakHourProtectionConfig = { enabled: true, mode: "block", windows: [] };
  expect(normalizePeakHourProtectionForSave({ ...config, enabled: false })).toBeNull();
  expect(normalizePeakHourProtectionForSave(config)).toEqual(config);
  for (const value of [null, [], config, { enabled: true, windows: "invalid" }]) {
    expect(formatPeakHourSummary(value)).toBeNull();
  }
});

it("summarizes only window records and defaults unknown modes to blocking", () => {
  const record = { ...times, id: "night" };
  expect(formatPeakHourSummary({ enabled: true, mode: "other", windows: [false, record] })).toBe(
    "Block during 1 peak window"
  );
  expect(
    formatPeakHourSummary({
      enabled: true,
      mode: "avoid",
      windows: [record, { id: "second", days: ["fri"] }],
    })
  ).toBe("Avoid during 2 peak windows");
});

it("replaces preset windows while keeping the routing mode and editing weekdays independently", () => {
  function Editor() {
    const [value, setValue] = useState<PeakHourProtectionConfig>({
      enabled: false,
      mode: "avoid",
      windows: [],
    });
    return (
      <>
        <PeakHourProtectionEditor value={value} onChange={setValue} t={(key) => key} />
        <output>{JSON.stringify(normalizePeakHourProtectionForSave(value))}</output>
      </>
    );
  }
  const view = render(<Editor />);
  const saved = () => JSON.parse(view.getByRole("status").textContent ?? "null");
  fireEvent.click(view.getByRole("button", { name: "Use DeepSeek preset" }));
  const days = ["mon", "tue", "wed", "thu", "fri"];
  expect(saved()).toEqual({
    enabled: true,
    mode: "avoid",
    windows: [
      { name: "Weekday peak", days, startUtc: "01:00", endUtc: "04:00" },
      { name: "Weekday peak", days, startUtc: "06:00", endUtc: "10:00" },
    ],
  });
  fireEvent.click(view.getAllByRole("button", { name: "Mon" })[0]);
  fireEvent.click(view.getAllByRole("button", { name: "Sat" })[0]);
  expect(saved().windows[0].days).toEqual(["tue", "wed", "thu", "fri", "sat"]);
  expect(saved().windows[1].days).toEqual(days);
  fireEvent.click(view.getByRole("button", { name: "Use Z.ai preset" }));
  expect(saved()).toEqual({
    enabled: true,
    mode: "avoid",
    windows: [{ name: "Daily peak", startUtc: "06:00", endUtc: "10:00" }],
  });
});
