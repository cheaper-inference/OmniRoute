// @vitest-environment jsdom
import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { it, expect, vi, afterEach } from "vitest";
import StudioConfigPane, {
  type ConfigState,
} from "@/app/(dashboard)/dashboard/playground/components/StudioConfigPane";
import { DEFAULT_PARAMS } from "@/app/(dashboard)/dashboard/playground/components/ParamSliders";

const catalog = vi.hoisted(() => ({ availableModels: [] as string[], modelCapabilities: {} }));
vi.mock("@/app/(dashboard)/dashboard/translator/hooks/useAvailableModels", () => ({
  useAvailableModels: () => catalog,
}));
vi.mock("@/app/(dashboard)/dashboard/translator/hooks/useProviderOptions", () => ({
  useProviderOptions: () => ({ provider: "", providerOptions: [], setProvider: vi.fn() }),
}));
vi.mock("@/shared/components/CodexPowerControls", () => ({
  CodexPowerControls: ({ pinned, onPin }: { pinned: boolean; onPin: (value: boolean) => void }) => (
    <button onClick={() => onPin(!pinned)}>{pinned ? "Unpin" : "Pin"}</button>
  ),
}));

function Pane() {
  const [config, setConfig] = useState<ConfigState>({
    model: "cx/gpt-6.2-sol",
    endpoint: "chat.completions",
    baseUrl: "http://localhost",
    systemPrompt: "",
    params: DEFAULT_PARAMS,
  });
  return (
    <>
      <output>{config.model}</output>
      <StudioConfigPane configState={config} setConfigState={setConfig} />
    </>
  );
}
afterEach(cleanup);

it("keeps a model pinned before catalog resolution and resumes defaults on unpin", () => {
  const view = render(<Pane />);
  fireEvent.click(screen.getByText("Pin"));
  catalog.availableModels = ["openai/gpt-4o"];
  view.rerender(<Pane />);
  expect(screen.getByRole("status").textContent).toBe("cx/gpt-6.2-sol");
  fireEvent.click(screen.getByText("Unpin"));
  expect(screen.getByRole("status").textContent).toBe("openai/gpt-4o");
});
