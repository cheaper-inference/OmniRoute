import { describe, it } from "vitest";
import assert from "node:assert/strict";
import { render, screen } from "@testing-library/react";
import { buildHiddenModelSet } from "@/lib/combos/hiddenComboMemberMark";
import {
  HiddenComboStepBadge,
  HiddenModelBadge,
} from "@/app/(dashboard)/dashboard/combos/StaleModelBadge";

describe("HiddenComboStepBadge", () => {
  const hidden = buildHiddenModelSet(
    [
      { model: "openai/shared-model", endpoint: "chat" },
      { model: "openai/shared-model", endpoint: "images" },
    ],
    "chat"
  );

  it("renders the hidden label", () => {
    render(<HiddenModelBadge label="Hidden" />);
    const badge = screen.getByTitle("Hidden");
    assert.match(badge.textContent || "", /Hidden/);
  });

  it("marks a hidden explicit step and leaves a visible step unmarked", () => {
    const { rerender } = render(
      <HiddenComboStepBadge
        entry={{ providerId: "openai", model: "shared-model" }}
        hiddenModels={hidden}
        label="Hidden"
      />
    );
    assert.ok(screen.getByTitle("Hidden"));

    rerender(
      <HiddenComboStepBadge
        entry={{ providerId: "openai", model: "gpt-4o-mini" }}
        hiddenModels={hidden}
        label="Hidden"
      />
    );
    assert.equal(screen.queryByTitle("Hidden"), null);
  });

  it("does not mark a combo ref or a provider wildcard", () => {
    const { rerender } = render(
      <HiddenComboStepBadge
        entry={{ kind: "combo-ref", comboName: "openai/shared-model" }}
        hiddenModels={hidden}
        label="Hidden"
      />
    );
    assert.equal(screen.queryByTitle("Hidden"), null);

    rerender(
      <HiddenComboStepBadge
        entry={{ kind: "provider-wildcard", providerId: "openai", modelPattern: "*" }}
        hiddenModels={hidden}
        label="Hidden"
      />
    );
    assert.equal(screen.queryByTitle("Hidden"), null);
  });
});
