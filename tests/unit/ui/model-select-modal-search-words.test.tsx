// @vitest-environment jsdom
import React from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import ModelSelectModal from "@/shared/components/ModelSelectModal";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) =>
      Response.json(
        String(input).includes("/api/provider-models")
          ? {
              models: {
                requesty: [
                  { id: "m1", name: "DeepSeek V4.1 Flash" },
                  { id: "m2", name: "DeepSeek V4.1 Pro" },
                ],
              },
              modelCompatOverrides: [],
            }
          : { combos: [], nodes: [] }
      )
    )
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("finds a model by words typed in any order, provider included", async () => {
  render(
    <ModelSelectModal
      isOpen
      onClose={vi.fn()}
      onSelect={vi.fn()}
      activeProviders={[{ provider: "requesty", id: "conn-1" }]}
      modelAliases={{}}
      title="Add model"
    />
  );
  await screen.findByText("DeepSeek V4.1 Flash");
  const search = screen.getByRole("textbox", { name: "search" });

  // "requesty" is only in the provider name, never in the model's own id or name.
  for (const query of ["flash deepseek", "flash requesty"]) {
    fireEvent.change(search, { target: { value: query } });
    await waitFor(() => expect(screen.queryByText("DeepSeek V4.1 Pro")).toBeNull());
    expect(screen.getByText("DeepSeek V4.1 Flash")).toBeDefined();
    fireEvent.change(search, { target: { value: "" } });
    await screen.findByText("DeepSeek V4.1 Pro");
  }
});
