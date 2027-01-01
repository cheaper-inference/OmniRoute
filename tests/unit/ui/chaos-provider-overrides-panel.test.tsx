// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect, vi } from "vitest";
import { ChaosProviderOverridesPanel } from "@/app/(dashboard)/dashboard/chaos/components/ChaosProviderOverridesPanel";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

it("keeps the row index and field-specific values when editing overrides", () => {
  const onUpdate = vi.fn();
  render(
    <ChaosProviderOverridesPanel
      overrides={[
        { providerId: "first", enabled: true },
        { providerId: "second", modelId: "old", enabled: false },
      ]}
      availableProviders={[]}
      title="Overrides"
      description="Per provider"
      addLabel="Add"
      onUpdate={onUpdate}
      onAdd={vi.fn()}
      onRemove={vi.fn()}
    />
  );
  fireEvent.change(screen.getAllByLabelText("providerId")[1], { target: { value: "new" } });
  fireEvent.change(screen.getByDisplayValue("old"), { target: { value: "" } });
  fireEvent.click(screen.getByRole("button", { pressed: false }));
  fireEvent.click(screen.getByRole("button", { pressed: true }));
  expect(onUpdate.mock.calls).toEqual([
    [1, "providerId", "new"],
    [1, "modelId", ""],
    [1, "enabled", true],
    [0, "enabled", false],
  ]);
});
