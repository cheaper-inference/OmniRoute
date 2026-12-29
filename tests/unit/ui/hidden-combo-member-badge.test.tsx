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

  it("removes the badge when switching from a legacy chat hide to the images endpoint", () => {
    const refs = [
      { model: "openai/shared-model" },
      { model: "openai/shared-model", endpoint: "" },
      { model: "openai/image-only", endpoint: "images" },
    ];
    const entry = { kind: "model", providerId: "openai", model: "shared-model" };
    const chat = buildHiddenModelSet(refs);
    const images = buildHiddenModelSet(refs, "images");
    assert.deepEqual([...chat], ["openai/shared-model"]);
    assert.deepEqual([...images], ["openai/image-only"]);

    const { rerender } = render(
      <HiddenComboStepBadge entry={entry} hiddenModels={chat} label="Hidden" />
    );
    assert.ok(screen.getByTitle("Hidden"));
    rerender(<HiddenComboStepBadge entry={entry} hiddenModels={images} label="Hidden" />);
    assert.equal(screen.queryByTitle("Hidden"), null);
  });

  it("ignores malformed references and leaves the badge absent without a usable list", () => {
    const refs = [null, "openai/shared-model", {}, { model: 42 }, { model: "" }];
    assert.equal(buildHiddenModelSet(refs).size, 0);
    const missing = buildHiddenModelSet(undefined);
    assert.equal(missing.size, 0);
    render(
      <HiddenComboStepBadge
        entry={{ providerId: "openai", model: "shared-model" }}
        hiddenModels={missing}
        label="Hidden"
      />
    );
    assert.equal(screen.queryByTitle("Hidden"), null);
  });
});
