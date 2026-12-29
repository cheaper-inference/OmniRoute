import { setImmediate } from "node:timers/promises";
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import CompatibleModelsSection from "@/app/(dashboard)/dashboard/providers/[id]/components/CompatibleModelsSection";

vi.mock("@/shared/components", async () => ({
  ...(await import("../../helpers/sharedComponentStubs")).formStubs,
  Modal: ({
    title,
    children,
    footer,
  }: {
    title: string;
    children: React.ReactNode;
    footer: React.ReactNode;
  }) => (
    <section role="dialog" aria-label={title}>
      {children}
      {footer}
    </section>
  ),
}));
vi.mock("@/app/(dashboard)/dashboard/providers/[id]/components/PassthroughModelRow", () => ({
  default: () => null,
}));

const container = document.createElement("div");
let root: Root;
const provider = "openai-compatible-selective-import";

beforeEach(() => {
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function click(label: string) {
  const button = [...container.querySelectorAll("button")].findLast(
    (candidate) => candidate.textContent === label
  );
  expect(button, label).toBeDefined();
  await act(async () => button?.click());
}

function checkbox(label: string) {
  const row = [...container.querySelectorAll("label")].find(
    (candidate) => candidate.textContent === label
  );
  const input = row?.querySelector<HTMLInputElement>('input[type="checkbox"]');
  expect(input, label).toBeDefined();
  return input!;
}

it.each([false, true])("imports checked models (refresh rejects: %s)", async (refreshRejects) => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const onFullImport = vi.fn();
  const onModelsChanged = vi.fn();
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url === "/api/providers/active/models?preview=true") {
      return Response.json({
        source: "api",
        models: [
          { id: "vendor/chosen", name: "Chosen", supportsVision: true },
          { id: "unselected", name: "unselected" },
          { id: "manual", name: "manual" },
          { id: "alias-target", name: "alias-target" },
        ],
      });
    }
    if (url === "/api/provider-models" && init?.method === "POST") return Response.json({});
    return Response.json({});
  });
  vi.stubGlobal("fetch", fetchMock);

  await act(async () => {
    root.render(
      <CompatibleModelsSection
        providerStorageAlias={provider}
        providerDisplayAlias="local"
        modelAliases={{ existing: `${provider}/alias-target` }}
        customModels={[{ id: "manual" }]}
        allowImport
        description=""
        inputLabel="Model ID"
        inputPlaceholder=""
        onCopy={vi.fn()}
        onSetAlias={vi.fn()}
        onDeleteAlias={vi.fn()}
        connections={[{ id: "inactive", isActive: false }, { id: "active" }]}
        onImportWithProgress={onFullImport}
        t={Object.assign((key: string) => key, { has: () => true })}
        effectiveModelNormalize={() => false}
        effectiveModelPreserveDeveloper={() => false}
        getUpstreamHeadersRecord={() => ({})}
        saveModelCompatFlags={vi.fn()}
        isModelHidden={() => false}
        onToggleHidden={vi.fn()}
        onBulkToggleHidden={vi.fn()}
        onModelsChanged={() => {
          onModelsChanged();
          // Vitest tracks rejected promises returned by mocks.
          if (refreshRejects) return Promise.reject(new TypeError("Refresh failed"));
        }}
      />
    );
  });

  await click("fetchModelsForImport");
  expect(container.querySelector('[role="dialog"]')).toBeTruthy();
  await click("fetchModelsForImport");
  expect(fetchMock).toHaveBeenCalledWith(
    "/api/providers/active/models?preview=true",
    expect.anything()
  );
  expect(fetchMock.mock.calls.filter(([, init]) => init?.method === "POST")).toEqual([]);
  expect(checkbox("manualalreadyRegisteredModel").disabled).toBe(true);
  expect(checkbox("alias-targetalreadyRegisteredModel").disabled).toBe(true);

  await click("deselectAllModels");
  await act(async () => checkbox("Chosenvendor/chosen").click());
  const onUnhandled = vi.fn<(reason: unknown) => void>();
  const logError = vi.spyOn(console, "error").mockImplementation(() => {});
  process.on("unhandledRejection", onUnhandled);
  try {
    await click("importSelectedModels");
    await setImmediate();
    expect(onUnhandled).not.toHaveBeenCalled();
    if (refreshRejects) {
      expect(logError).toHaveBeenCalledWith("Failed to refresh imported models", "TypeError");
    }
  } finally {
    process.off("unhandledRejection", onUnhandled);
  }

  const writes = fetchMock.mock.calls.filter(([, init]) => init?.method === "POST");
  expect(writes).toHaveLength(1);
  expect(writes[0][0]).toBe("/api/provider-models");
  expect(JSON.parse(String(writes[0][1]?.body))).toMatchObject({
    provider,
    modelId: "vendor/chosen",
    modelName: "Chosen",
    source: "manual",
    supportsVision: true,
  });
  expect(onModelsChanged).toHaveBeenCalledOnce();
  expect(onFullImport).not.toHaveBeenCalled();
  expect(container.querySelector('[role="dialog"]')).toBeNull();
});

it.each([
  [provider, "local/vendor/model", "vendor/model"],
  [provider, `${provider}/model`, "model"],
  ["openrouter", "openrouter/vendor/model", "vendor/model"],
  ["openrouter", "openrouter/auto", "openrouter/auto"],
])("on %s, aliases a manually added %s as %s", async (storageAlias, typed, modelId) => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_url: string, init?: RequestInit) => {
      // Like the server, drop only the node's configured prefix.
      const id = init?.body ? JSON.parse(String(init.body)).modelId.replace(/^local\//, "") : "";
      return Response.json({ model: { id } });
    })
  );
  const onSetAlias = vi.fn().mockResolvedValue(undefined);

  await act(async () => {
    root.render(
      <CompatibleModelsSection
        providerStorageAlias={storageAlias}
        providerDisplayAlias="local"
        modelAliases={{}}
        description=""
        inputLabel="Model ID"
        inputPlaceholder="model-id"
        onCopy={vi.fn()}
        onSetAlias={onSetAlias}
        onDeleteAlias={vi.fn()}
        connections={[{ id: "active" }]}
        t={Object.assign((key: string) => key, { has: () => true })}
        effectiveModelNormalize={() => false}
        effectiveModelPreserveDeveloper={() => false}
        getUpstreamHeadersRecord={() => ({})}
        saveModelCompatFlags={vi.fn()}
        isModelHidden={() => false}
        onToggleHidden={vi.fn()}
        onBulkToggleHidden={vi.fn()}
      />
    );
  });

  const input = container.querySelector<HTMLInputElement>('input[placeholder="model-id"]')!;
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, typed);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await click("add");

  expect(onSetAlias).toHaveBeenCalledWith(modelId, expect.any(String), storageAlias);
});
