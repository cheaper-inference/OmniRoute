import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
  AlibabaProviderRegionChoices,
  XiaomiTokenPlanRegionChoices,
} from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/AlibabaProviderRegionField";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

it("uses Singapore only for the Alibaba coding plan and keeps its global region id", () => {
  const onSelect = vi.fn();
  const view = render(<AlibabaProviderRegionChoices onSelect={onSelect} />);
  fireEvent.click(screen.getByText("Global"));
  view.rerender(
    <AlibabaProviderRegionChoices provider="qwen-cloud-token-plan" onSelect={onSelect} />
  );
  fireEvent.click(screen.getByText("Singapore"));
  fireEvent.click(screen.getByText("Beijing"));
  expect(onSelect.mock.calls).toEqual([["global-sg"], ["global-sg"], ["china-beijing"]]);
});

it("selects the Xiaomi cluster shown by each button", () => {
  const onSelect = vi.fn();
  render(<XiaomiTokenPlanRegionChoices onSelect={onSelect} />);
  for (const name of ["Singapore", "Amsterdam", "China"]) fireEvent.click(screen.getByText(name));
  expect(onSelect.mock.calls).toEqual([["sgp"], ["ams"], ["cn"]]);
});
