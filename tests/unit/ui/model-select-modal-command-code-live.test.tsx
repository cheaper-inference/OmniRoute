import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ModelSelectModal from "@/shared/components/ModelSelectModal";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

const modelsUrl = "/api/providers/cmd-conn/models?excludeHidden=true&chatOnly=true";
// #21978 added `deepseek/deepseek-v4.1-flash` to the bundled catalog, so the static row now
// wins the dedupe. Use an id that is still discovery-only so this test keeps exercising the
// live-catalog merge instead of the static catalog.
const liveModel = {
  id: "deepseek/deepseek-v4.1-flash-live-21978",
  name: "DeepSeek V4.1 Flash Live",
};
const hiddenModel = { id: "deepseek/deepseek-v4.1-flash-fast", name: "Hidden DeepSeek" };

function renderPicker(models: Array<{ id: string; name: string }>) {
  const fetchMock = vi.fn(async (url: string) => {
    if (url === modelsUrl) return Response.json({ models });
    if (url === "/api/provider-models") {
      return Response.json({
        models: { "command-code": [{ id: "custom-id", name: "My Custom Model" }] },
        hiddenModelsByProvider: { "command-code": [hiddenModel.id] },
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
      activeProviders={[{ provider: "command-code", id: "cmd-conn" }]}
      title="Add model to combo"
    />
  );
  return { fetchMock, onSelect };
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("selects the sole discovered Command Code model under the cmd alias", async () => {
  const { fetchMock, onSelect } = renderPicker([liveModel]);

  const button = await screen.findByRole("button", { name: /DeepSeek V4\.1 Flash Live/ });
  expect(fetchMock).toHaveBeenCalledWith(modelsUrl);
  fireEvent.click(button);

  expect(onSelect).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ value: `cmd/${liveModel.id}`, source: "auto" })
  );
});

it("merges the partial live catalog with static and custom rows while filtering duplicates and hidden ids", async () => {
  renderPicker([
    liveModel,
    { ...liveModel, name: "Duplicate DeepSeek" },
    { id: "gpt-5.5", name: "Live GPT Duplicate" },
    { id: "custom-id", name: "Live Custom Duplicate" },
    hiddenModel,
  ]);

  await screen.findByRole("button", { name: /DeepSeek V4\.1 Flash Live/ });
  expect(screen.getByRole("button", { name: /Claude Opus 4\.7/ })).toBeTruthy();
  expect(screen.getByRole("button", { name: /GPT-5\.5 \(CC\)/ })).toBeTruthy();
  expect(screen.getByRole("button", { name: /My Custom Model/ })).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Duplicate|Hidden DeepSeek/ })).toBeNull();
});
