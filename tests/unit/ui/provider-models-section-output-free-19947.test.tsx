// @vitest-environment jsdom

import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/app/(dashboard)/dashboard/providers/[id]/components/ModelCompatPopover", () => ({
  default: () => null,
}));

const notifications = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }));
vi.mock("@/store/notificationStore", () => ({ useNotificationStore: () => notifications }));

const { default: ProviderModelsSection } =
  await import("@/app/(dashboard)/dashboard/providers/[id]/components/ProviderModelsSection");
const { useModelOutputOverrides } =
  await import("@/app/(dashboard)/dashboard/providers/[id]/hooks/useModelOutputOverrides");

type SectionProps = React.ComponentProps<typeof ProviderModelsSection>;

const t = ((key: string) => key) as SectionProps["t"];
const PROVIDER_ID = "tokenrouter";
const STORAGE_ALIAS = "trk";
const MODEL_ID = "some-model:free";

function buildProps(overrides: Partial<SectionProps> = {}): SectionProps {
  return {
    providerId: PROVIDER_ID,
    providerAlias: STORAGE_ALIAS,
    providerStorageAlias: STORAGE_ALIAS,
    providerDisplayAlias: STORAGE_ALIAS,
    providerInfo: { name: "TokenRouter" },
    isCcCompatible: false,
    isAnthropicCompatible: false,
    isAnthropicProtocolCompatible: false,
    isManagedAvailableModelsProvider: false,
    compatibleSupportsModelImport: false,
    allowModelImport: true,
    models: [{ id: MODEL_ID, name: "Some Model", source: "system" }],
    modelMeta: { customModels: [], modelCompatOverrides: [] },
    modelAliases: {},
    syncedAvailableModels: [],
    compatibleFallbackModels: [],
    copied: null,
    onCopy: vi.fn(),
    onSetAlias: vi.fn().mockResolvedValue(undefined),
    onDeleteAlias: vi.fn().mockResolvedValue(undefined),
    fetchProviderModelMeta: vi.fn().mockResolvedValue(undefined),
    connections: [],
    selectedConnection: null,
    canImportModels: false,
    importingModels: false,
    handleImportModels: vi.fn().mockResolvedValue(undefined),
    isAutoSyncEnabled: false,
    togglingAutoSync: false,
    handleToggleAutoSync: vi.fn().mockResolvedValue(undefined),
    isAutoFetchModelsEnabled: false,
    togglingAutoFetchModels: false,
    handleToggleAutoFetchModels: vi.fn().mockResolvedValue(undefined),
    handleCompatibleImportWithProgress: vi.fn().mockResolvedValue(undefined),
    compatSavingModelId: null,
    togglingModelId: null,
    bulkVisibilityAction: null,
    clearingModels: false,
    modelFilter: "",
    testingModelId: null,
    modelTestStatus: {},
    onModelTestStatusChange: vi.fn(),
    testingAll: false,
    testProgress: null,
    autoHideFailed: false,
    visibilityFilter: "all",
    providerAliasEntries: [],
    setModelFilter: vi.fn(),
    setAutoHideFailed: vi.fn(),
    setVisibilityFilter: vi.fn(),
    saveModelCompatFlags: vi.fn().mockResolvedValue(undefined),
    handleToggleModelHidden: vi.fn().mockResolvedValue(undefined),
    handleBulkToggleModelHidden: vi.fn().mockResolvedValue(undefined),
    handleClearAllModels: vi.fn().mockResolvedValue(undefined),
    onTestModel: vi.fn().mockResolvedValue(undefined),
    handleTestAll: vi.fn().mockResolvedValue(undefined),
    effectiveModelNormalize: () => false,
    effectiveModelPreserveDeveloper: () => false,
    effectiveModelHidden: () => false,
    getUpstreamHeadersRecordForModel: () => ({}),
    t,
    ...overrides,
  } as SectionProps;
}

type FetchCall = { url: string; init?: RequestInit };
type StoredOutput = { modelId: string; maxOutputTokenOverride: number };
type OutputPutBody = {
  provider?: string;
  modelId?: string;
  maxOutputTokenOverride?: number | null;
};

let calls: FetchCall[] = [];
let storedOutput: StoredOutput[] = [];
const mounted: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

async function render(props: SectionProps): Promise<HTMLDivElement> {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  await act(async () => {
    root.render(<ProviderModelsSection {...props} />);
  });
  mounted.push({ root, el });
  return el;
}

function setInputValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")!.set!;
  setter.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

function outputEditButton(el: HTMLElement): HTMLButtonElement | undefined {
  const button = el.querySelector('button[aria-label="maxOutputTokenOverrideLabel"]');
  return button instanceof HTMLButtonElement ? button : undefined;
}

function outputInput(el: HTMLElement): HTMLInputElement {
  const input = el.querySelector('input[aria-label="maxOutputTokenOverrideLabel"]');
  if (!(input instanceof HTMLInputElement)) throw new Error("output token input not found");
  return input;
}

function putBodies(): Record<string, unknown>[] {
  return calls
    .filter((call) => call.init?.method === "PUT" && call.url === "/api/provider-models")
    .map((call) => JSON.parse(String(call.init?.body)) as Record<string, unknown>);
}

function freeBadgeCount(el: HTMLElement): number {
  return [...el.querySelectorAll("span.shrink-0")].filter((badge) => badge.textContent === "Free")
    .length;
}

async function editOutput(el: HTMLElement, value: string) {
  const edit = outputEditButton(el);
  if (!edit) throw new Error("output token edit button not found");
  act(() => edit.click());
  const input = outputInput(el);
  await act(async () => setInputValue(input, value));
  await act(async () => {
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  });
}

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  calls = [];
  storedOutput = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url: String(url), init });
      if (init?.method === "PUT") {
        const body = JSON.parse(String(init.body)) as OutputPutBody;
        if (typeof body.modelId === "string" && "maxOutputTokenOverride" in body) {
          storedOutput =
            typeof body.maxOutputTokenOverride === "number"
              ? [
                  {
                    modelId: body.modelId,
                    maxOutputTokenOverride: body.maxOutputTokenOverride,
                  },
                ]
              : [];
        }
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      }
      return new Response(
        JSON.stringify({
          models: [],
          modelCompatOverrides: [],
          modelContextOverrides: [],
          modelOutputOverrides: storedOutput,
          flags: [],
        }),
        { status: 200 }
      );
    })
  );
});

afterEach(() => {
  for (const { root, el } of mounted.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("ProviderModelsSection catalog output tokens and Free badge", () => {
  it("shows a stored output token limit read under the canonical provider id", async () => {
    storedOutput = [{ modelId: MODEL_ID, maxOutputTokenOverride: 4096 }];
    const el = await render(buildProps());
    expect(el.textContent).toContain("4,096");
    const reads = calls
      .filter((call) => !call.init?.method || call.init.method === "GET")
      .map((call) => call.url);
    expect(reads).toContain("/api/provider-models?provider=" + PROVIDER_ID);
    expect(reads.some((url) => url.includes("provider=" + STORAGE_ALIAS))).toBe(false);
  });

  it("saves an edited limit with the canonical provider and model ids", async () => {
    storedOutput = [{ modelId: MODEL_ID, maxOutputTokenOverride: 4096 }];
    const el = await render(buildProps());
    await editOutput(el, "8192");
    expect(putBodies()).toContainEqual({
      provider: PROVIDER_ID,
      modelId: MODEL_ID,
      maxOutputTokenOverride: 8192,
    });
    expect(el.textContent).toContain("8,192");
  });

  it("sends null when the output token limit is cleared", async () => {
    storedOutput = [{ modelId: MODEL_ID, maxOutputTokenOverride: 4096 }];
    const el = await render(buildProps());
    await editOutput(el, "");
    expect(putBodies()).toContainEqual({
      provider: PROVIDER_ID,
      modelId: MODEL_ID,
      maxOutputTokenOverride: null,
    });
  });

  it("shows the Free badge only for a free model", async () => {
    const free = await render(buildProps());
    expect(freeBadgeCount(free)).toBe(1);
    const paid = await render(
      buildProps({ models: [{ id: "paid-model", name: "Paid Model", source: "system" }] })
    );
    expect(freeBadgeCount(paid)).toBe(0);
  });

  it("does not fetch when the output override hook is disabled", async () => {
    function Probe() {
      useModelOutputOverrides(PROVIDER_ID, t, { enabled: false });
      return null;
    }
    const el = document.createElement("div");
    document.body.appendChild(el);
    const root = createRoot(el);
    await act(async () => {
      root.render(<Probe />);
    });
    mounted.push({ root, el });
    expect(calls).toEqual([]);
  });
});
