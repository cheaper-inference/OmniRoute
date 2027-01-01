// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ReasoningTokenBufferToggle from "@/app/(dashboard)/dashboard/combos/ReasoningTokenBufferToggle";

describe("ReasoningTokenBufferToggle", () => {
  afterEach(cleanup);
  it("defaults to enabled and preserves retry settings when disabled", () => {
    const setConfig = vi.fn();
    const { getByRole } = render(
      <ReasoningTokenBufferToggle
        config={{ maxRetries: 2 }}
        setConfig={setConfig}
        t={(key) => key}
      />
    );
    fireEvent.click(getByRole("checkbox", { name: "Reasoning token buffer", checked: true }));
    expect(setConfig).toHaveBeenCalledWith({ maxRetries: 2, reasoningTokenBufferEnabled: false });
  });
  it("uses the translated label and lets users restore an explicitly disabled buffer", () => {
    const setConfig = vi.fn();
    const t = Object.assign((key: string) => "Translated " + key, {
      has: (key: string) => key === "reasoningTokenBuffer",
    });
    const { getByRole } = render(
      <ReasoningTokenBufferToggle
        config={{ reasoningTokenBufferEnabled: false }}
        setConfig={setConfig}
        t={t}
      />
    );
    fireEvent.click(
      getByRole("checkbox", { name: "Translated reasoningTokenBuffer", checked: false })
    );
    expect(setConfig).toHaveBeenCalledWith({ reasoningTokenBufferEnabled: true });
  });
});
