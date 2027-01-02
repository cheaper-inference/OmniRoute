// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useOpenRouterPresetControl } from "@/app/(dashboard)/dashboard/providers/[id]/components/OpenRouterPresetInput";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

function PresetForm({
  provider,
  save,
}: {
  provider: string;
  save: (create: Record<string, unknown>, patch: Record<string, unknown>) => void;
}) {
  const control = useOpenRouterPresetControl(provider, (key) => key);
  return (
    <>
      {control.input}
      <button
        onClick={() => {
          const create = {};
          control.applyTo(create);
          save(create, control.getPatch());
        }}
      >
        Save
      </button>
    </>
  );
}

function enterPreset(value: string) {
  fireEvent.change(screen.getByPlaceholderText("@preset/slug"), { target: { value } });
}

it("trims the OpenRouter preset for new and existing connections", () => {
  const save = vi.fn();
  render(<PresetForm provider="openrouter" save={save} />);
  enterPreset("  @preset/fast  ");
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(save).toHaveBeenCalledWith({ preset: "@preset/fast" }, { preset: "@preset/fast" });
});

it("omits a blank preset on creation and clears it on edit", () => {
  const save = vi.fn();
  render(<PresetForm provider="openrouter" save={save} />);
  enterPreset("@preset/old");
  enterPreset("   ");
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(save).toHaveBeenCalledWith({}, { preset: null });
});

it("hides the field and drops a previous preset when switching away from OpenRouter", () => {
  const save = vi.fn();
  const { rerender } = render(<PresetForm provider="openrouter" save={save} />);
  enterPreset("@preset/fast");
  rerender(<PresetForm provider="openai" save={save} />);
  expect(screen.queryByPlaceholderText("@preset/slug")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(save).toHaveBeenCalledWith({}, {});
});
