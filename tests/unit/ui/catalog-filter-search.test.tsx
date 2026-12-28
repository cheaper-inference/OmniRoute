// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ComboFilters from "@/app/(dashboard)/dashboard/models/ComboCatalogFilters";
import ModelFilters from "@/app/(dashboard)/dashboard/models/ModelCatalogFilters";
import {
  DEFAULT_MODEL_FILTERS,
  DEFAULT_COMBO_FILTERS,
} from "@/app/(dashboard)/dashboard/models/catalogUrlState";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

it.each(["model", "combo"])(
  "preserves %s search labels, query patches and clear behavior",
  (kind) => {
    const onChange = vi.fn();
    const onClear = vi.fn();
    const models = kind === "model";
    const label = models ? "searchModels" : "searchCombos";
    function panel(totalCount: number, hasActiveFilters: boolean) {
      const props = { totalCount, hasActiveFilters, onChange, onClear };
      return models ? (
        <ModelFilters
          {...props}
          filters={DEFAULT_MODEL_FILTERS}
          providerOptions={[]}
          typeOptions={[]}
          subtypeOptions={[]}
          capabilityOptions={[]}
        />
      ) : (
        <ComboFilters {...props} filters={DEFAULT_COMBO_FILTERS} strategyOptions={[]} />
      );
    }
    const { rerender } = render(panel(0, false));
    expect(screen.getByText("0 " + kind + "CountPlural")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "clearFilters" })).toBeNull();
    const input = screen.getByLabelText(label);
    expect(input.getAttribute("placeholder")).toBe(label + "Placeholder");
    fireEvent.change(input, { target: { value: "abc" } });
    expect(onChange.mock.calls).toEqual([[{ query: "abc" }]]);
    rerender(panel(1, true));
    expect(screen.getByText("1 " + kind + "CountSingle")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "clearFilters" }));
    expect(onClear).toHaveBeenCalledOnce();
  }
);
