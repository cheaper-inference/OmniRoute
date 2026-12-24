// @vitest-environment jsdom
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import OutputHeadroomToggle from "@/app/(dashboard)/dashboard/combos/OutputHeadroomToggle";
import en from "@/i18n/messages/en.json";

afterEach(cleanup);

const combos = en.combos as Record<string, unknown> & { advancedHelp: Record<string, string> };

function t(key: string): string {
  const help = key.match(/^advancedHelp\.(.+)$/);
  return String(help ? combos.advancedHelp[help[1]] : combos[key]);
}

function renderToggle(config: Record<string, unknown>) {
  const setConfig = vi.fn();
  const { getByRole } = render(
    <OutputHeadroomToggle
      config={config}
      setConfig={setConfig}
      t={Object.assign(t, { has: () => true })}
    />
  );
  const checkbox = getByRole("checkbox", { name: /more output room/i });
  return { checkbox, setConfig };
}

describe("OutputHeadroomToggle", () => {
  it("is off when the combo does not store the option", () => {
    const { checkbox } = renderToggle({ maxRetries: 1 });
    expect((checkbox as HTMLInputElement).checked).toBe(false);
  });

  it("stores the option and keeps the other settings", () => {
    const { checkbox, setConfig } = renderToggle({ maxRetries: 1 });
    fireEvent.click(checkbox);
    expect(setConfig).toHaveBeenCalledWith({ maxRetries: 1, demoteZeroOutputHeadroom: true });
  });

  it("turns a stored option off", () => {
    const { checkbox, setConfig } = renderToggle({ demoteZeroOutputHeadroom: true });
    expect((checkbox as HTMLInputElement).checked).toBe(true);
    fireEvent.click(checkbox);
    expect(setConfig).toHaveBeenCalledWith({ demoteZeroOutputHeadroom: false });
  });
});
