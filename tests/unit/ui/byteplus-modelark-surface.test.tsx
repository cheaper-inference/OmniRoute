import React, { act, type ComponentProps } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

import AddApiKeyModal from "../../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/AddApiKeyModal";
import EditConnectionModal from "../../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/EditConnectionModal";

const calls: Array<{ url: string; body: unknown }> = [];
let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.method === "POST") {
        calls.push({ url, body: JSON.parse(String(init.body)) });
        return Response.json({ valid: true, warning: "Your key cannot use the selected plan" });
      }
      return Response.json({});
    })
  );
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  calls.length = 0;
  vi.unstubAllGlobals();
});

function endpointMode() {
  const label = [...document.querySelectorAll("label")].find(
    (element) => element.textContent === "byteplusEndpointModeLabel"
  );
  const field = label?.control;
  if (!(field instanceof HTMLSelectElement)) throw new Error("Missing BytePlus endpoint selector");
  return field;
}

function setInput(selector: string, value: string) {
  const field = document.querySelector<HTMLInputElement>(selector)!;
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
  act(() => {
    setter.call(field, value);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function chooseMode(value: string) {
  const field = endpointMode();
  act(() => {
    field.value = value;
    field.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

async function clickButton(label: string) {
  const button = [...document.querySelectorAll("button")].find(
    (element) => element.textContent?.trim() === label
  );
  if (!button) throw new Error(`Missing button ${label}`);
  await act(async () => button.click());
}

it("adds a Coding connection and checks the selected surface and validation model", async () => {
  const onSave = vi.fn<ComponentProps<typeof AddApiKeyModal>["onSave"]>(async () => undefined);
  await act(async () =>
    root.render(
      <AddApiKeyModal isOpen provider="byteplus" onSave={onSave} onClose={() => undefined} />
    )
  );
  expect(endpointMode().value).toBe("standard");
  chooseMode("coding");
  setInput('input[type="password"]', "ark-test-key");
  setInput('input[placeholder="validationModelIdPlaceholder"]', "custom-ark-model");
  await clickButton("save");
  expect(calls[0]).toMatchObject({
    url: "/api/providers/validate",
    body: { provider: "byteplus", endpointMode: "coding", validationModelId: "custom-ark-model" },
  });
  expect(onSave.mock.calls[0]?.[0].providerSpecificData).toMatchObject({
    endpointMode: "coding",
    validationModelId: "custom-ark-model",
  });
});

it("shows the stored Coding mode and its test warning, then saves a switch back to Standard", async () => {
  const onSave = vi.fn<ComponentProps<typeof EditConnectionModal>["onSave"]>(async () => undefined);
  await act(async () =>
    root.render(
      <EditConnectionModal
        isOpen
        providerId="byteplus"
        connection={{
          id: "ark-connection",
          name: "Ark",
          provider: "byteplus",
          authType: "apikey",
          providerSpecificData: { endpointMode: "coding", validationModelId: "custom-ark-model" },
        }}
        onSave={onSave}
        onClose={() => undefined}
      />
    )
  );
  expect(endpointMode().value).toBe("coding");
  await clickButton("testConnection");
  expect(document.body.textContent).toContain("Your key cannot use the selected plan");
  chooseMode("standard");
  setInput('input[placeholder="validationModelIdPlaceholder"]', "");
  await clickButton("save");
  expect(onSave.mock.calls[0]?.[0]).toMatchObject({
    providerSpecificData: {
      endpointMode: "standard",
      validationModelId: null,
    },
  });
});
