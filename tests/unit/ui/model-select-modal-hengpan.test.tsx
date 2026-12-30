import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ModelSelectModal from "@/shared/components/ModelSelectModal";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("selects discovered Hengpan models alongside aliases and custom models", async () => {
  const fetchMock = vi.fn(async (url: string) => {
    if (url === "/api/providers/hengpan-connection/models?excludeHidden=true&chatOnly=true") {
      return Response.json({
        models: [
          { id: "deepseek-v4-flash", name: "DeepSeek Flash" },
          { id: "deepseek-v4-flash", name: "Duplicate DeepSeek" },
          { id: "custom-model", name: "Duplicate Custom" },
          { id: "alias-model", name: "Duplicate Alias" },
          { id: "hidden-model", name: "Hidden Model" },
        ],
      });
    }
    if (url === "/api/provider-models") {
      return Response.json({
        models: { hengpan: [{ id: "custom-model", name: "Custom Model" }] },
        hiddenModelsByProvider: { hengpan: ["hidden-model"] },
      });
    }
    return Response.json({});
  });
  vi.stubGlobal("fetch", fetchMock);
  const onSelect = vi.fn();
  render(
    <ModelSelectModal
      isOpen
      onClose={vi.fn()}
      onSelect={onSelect}
      activeProviders={[{ provider: "hengpan", id: "hengpan-connection" }]}
      modelAliases={{ "Alias Model": "hengpan/alias-model" }}
    />
  );

  const discovered = await screen.findByRole("button", { name: /DeepSeek Flash/ });
  expect(fetchMock).toHaveBeenCalledWith(
    "/api/providers/hengpan-connection/models?excludeHidden=true&chatOnly=true"
  );
  expect(screen.getByRole("button", { name: /Custom Model/ })).toBeTruthy();
  expect(screen.getByRole("button", { name: /Alias Model/ })).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Duplicate|Hidden Model/ })).toBeNull();
  fireEvent.click(discovered);
  expect(onSelect).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ value: "hengpan/deepseek-v4-flash", source: "auto" })
  );
});
