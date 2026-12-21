import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import AddApiKeyModal from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/AddApiKeyModal";
import EditConnectionModal from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/EditConnectionModal";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ valid: true }))
  );
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

async function render(modal: ReactNode) {
  await act(async () => root.render(modal));
  return document.body;
}

function deploymentPoolInput(): HTMLInputElement {
  const label = [...document.body.querySelectorAll("label")].find(
    (label) => label.textContent === "azureDeploymentPoolLabel"
  );
  expect(label?.control).toBeInstanceOf(HTMLInputElement);
  return label!.control as HTMLInputElement;
}

function fill(input: HTMLInputElement, value: string) {
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
  act(() => {
    setValue.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function save() {
  const button = [...document.body.querySelectorAll("button")].find(
    (button) => button.textContent?.trim() === "save"
  );
  expect(button?.disabled).toBe(false);
  await act(async () => button!.click());
}

it("saves the normalized deployment pool with a new Azure OpenAI connection", async () => {
  const onSave = vi.fn(async () => undefined);
  const dialog = await render(
    <AddApiKeyModal
      isOpen
      provider="azure-openai"
      providerName="Azure OpenAI"
      initialBaseUrl="https://first.openai.azure.com"
      onSave={onSave}
      onClose={() => {}}
    />
  );

  fill(deploymentPoolInput(), "assistant-a, assistant-b, assistant-a, ");
  fill(dialog.querySelector<HTMLInputElement>('input[type="password"]')!, "azure-key");
  await save();
  expect(onSave).toHaveBeenCalledWith(
    expect.objectContaining({
      providerSpecificData: expect.objectContaining({
        azureDeployments: ["assistant-a", "assistant-b"],
      }),
    })
  );
});

it("loads and clears a saved deployment pool in the edit dialog", async () => {
  const onSave = vi.fn(async () => undefined);
  await render(
    <EditConnectionModal
      isOpen
      providerId="azure-openai"
      connection={{
        id: "conn-azure",
        name: "Azure OpenAI",
        provider: "azure-openai",
        authType: "apikey",
        providerSpecificData: {
          baseUrl: "https://first.openai.azure.com",
          azureDeployments: ["assistant-a", "assistant-b"],
        },
      }}
      onSave={onSave}
      onClose={() => {}}
    />
  );

  const input = deploymentPoolInput();
  expect(input.value).toBe("assistant-a, assistant-b");
  fill(input, "");
  await save();
  expect(onSave).toHaveBeenCalledWith(
    expect.objectContaining({
      providerSpecificData: expect.objectContaining({ azureDeployments: [] }),
    })
  );
});
