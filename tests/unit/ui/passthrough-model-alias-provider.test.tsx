import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import PassthroughModelsSection from "@/app/(dashboard)/dashboard/providers/[id]/components/PassthroughModelsSection";
import { useProviderModels } from "@/app/(dashboard)/dashboard/providers/[id]/hooks/useProviderModels";

const { notify } = vi.hoisted(() => ({
  notify: { success: vi.fn(), error: vi.fn(), info: vi.fn(), warning: vi.fn() },
}));

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));
vi.mock("@/store/notificationStore", () => ({ useNotificationStore: () => notify }));

let container: HTMLDivElement;
let root: Root;
let aliases: Record<string, string>;

/** The section wired to the hook that writes the alias, as on the provider page. */
function Page(props: { providerId: string; providerAlias: string; models?: string[] }) {
  const { modelAliases, handleSetAlias } = useProviderModels(props.providerId, false);
  return (
    <PassthroughModelsSection
      providerId={props.providerId}
      providerAlias={props.providerAlias}
      connectionId=""
      modelAliases={modelAliases}
      availableModels={(props.models ?? []).map((id) => ({ id, name: id }))}
      description=""
      inputLabel="Model ID"
      inputPlaceholder="model-id"
      onCopy={vi.fn()}
      onSetAlias={handleSetAlias}
      onDeleteAlias={vi.fn()}
      t={(key) => key}
      effectiveModelNormalize={() => false}
      effectiveModelPreserveDeveloper={() => true}
      getUpstreamHeadersRecord={() => ({})}
      saveModelCompatFlags={vi.fn()}
      isModelHidden={() => false}
      onToggleHidden={vi.fn()}
      onBulkToggleHidden={vi.fn()}
    />
  );
}

beforeEach(() => {
  aliases = {};
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      if (url !== "/api/models/alias") return Response.json({ overrides: {} });
      if (init?.method === "PUT") {
        const { alias, model } = JSON.parse(String(init.body));
        aliases = { ...aliases, [alias]: model };
      }
      return Response.json({ aliases });
    })
  );
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

async function type(input: HTMLInputElement, value: string) {
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => {
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  });
}

const addModel = (id: string) =>
  type(container.querySelector<HTMLInputElement>("#new-model-input")!, id);

it.each([
  { case: "a vendor id", typed: "vendor/model" },
  { case: "an id with the provider alias", typed: "kc/vendor/model" },
  { case: "an id with the provider id", typed: "kilocode/vendor/model" },
])("adds $case under the provider and lists it", async ({ typed }) => {
  await act(async () => root.render(<Page providerId="kilocode" providerAlias="kc" />));
  await addModel(typed);

  expect(aliases).toEqual({ model: "kc/vendor/model" });
  expect(container.querySelector("code")?.textContent).toBe("kc/vendor/model");
});

it("keeps a known id that begins with the provider's own name", async () => {
  await act(async () =>
    root.render(
      <Page providerId="poolside" providerAlias="poolside" models={["poolside/laguna-s-2.1"]} />
    )
  );
  await addModel("poolside/laguna-s-2.1");

  expect(aliases).toEqual({ "laguna-s-2.1": "poolside/poolside/laguna-s-2.1" });
});

it.each(["vendor/model", "kc/vendor/model"])(
  "does not add a model twice when it is typed again as %s (#1850)",
  async (typedAgain) => {
    await act(async () => root.render(<Page providerId="kilocode" providerAlias="kc" />));
    await addModel("vendor/model");
    await addModel(typedAgain);

    expect(aliases).toEqual({ model: "kc/vendor/model" });
    expect(notify.warning).toHaveBeenCalledOnce();
  }
);

it("stores an alias edited on a row under the provider", async () => {
  await act(async () =>
    root.render(<Page providerId="kilocode" providerAlias="kc" models={["vendor/model"]} />)
  );
  await act(async () =>
    container.querySelector<HTMLElement>('[title="Click to set alias"]')!.click()
  );
  await type(container.querySelector<HTMLInputElement>('[aria-label="alias name"]')!, "short");

  expect(aliases).toEqual({ short: "kc/vendor/model" });
  expect(container.querySelector('[title^="Alias:"]')?.textContent).toBe("short");
});
