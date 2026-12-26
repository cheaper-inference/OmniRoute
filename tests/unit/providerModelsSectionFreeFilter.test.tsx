// @vitest-environment jsdom
//
// Regression test for #22041: the provider page's "Free only" filter showed
// nothing for providers outside the shipped free-tier catalog (kilocode,
// aggregators), even when the model ids ended in `:free` and the synced rows
// carried `isFree: true`.
//
// The page mapped rows with `isFreeModel()` — the ROUTING decider that reads
// only FREE_MODEL_BUDGETS — while the rest of the dashboard badges models with
// `isModelFreeBadge()`, which honors `:free`/`isFree` under the default
// (non-strict) flag. The filter therefore disagreed with the badge and emptied
// the grid for any reseller provider.
//
// These tests render the catalog branch of ProviderModelsSection with a
// kilocode row set and assert the Free filter (and the row flag feeding the
// badge/sort) follows the display rule. Before the fix the `:free` row is
// classified paid, so the first test fails with an empty grid.

import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const FREE_ROW = "recursive/flint-v1.0:free";
const PAID_ROW = "openai/gpt-4o";

vi.mock("../../src/app/(dashboard)/dashboard/providers/[id]/components/ModelRow", () => ({
  default: (props: { model: { id: string; isFree?: boolean } }) => (
    <div
      data-testid="model-row"
      data-model-id={props.model.id}
      data-free={String(props.model.isFree === true)}
    />
  ),
  ModelVisibilityToolbar: (props: {
    freeFilter: string;
    onFreeFilterChange: (value: "all" | "free" | "paid") => void;
  }) => (
    <div data-testid="visibility-toolbar">
      <span data-testid="free-filter-state">{props.freeFilter}</span>
      <button data-testid="filter-free" onClick={() => props.onFreeFilterChange("free")}>
        free
      </button>
    </div>
  ),
}));

import ProviderModelsSection, {
  type ProviderModelsSectionProps,
} from "../../src/app/(dashboard)/dashboard/providers/[id]/components/ProviderModelsSection";
import { FREE_BADGE_STRICT_FLAG, providerHasFreeModels } from "../../src/shared/utils/freeModels";

const t = ((key: string) => key) as ProviderModelsSectionProps["t"];

const PROVIDER_ID = "anthropic";

function buildProps(overrides: Partial<ProviderModelsSectionProps>): ProviderModelsSectionProps {
  const rows = [
    { id: FREE_ROW, name: "Recursive: Flint (free)" },
    { id: PAID_ROW, name: "GPT-4o" },
  ];
  return {
    providerId: PROVIDER_ID,
    providerAlias: PROVIDER_ID,
    providerStorageAlias: PROVIDER_ID,
    providerDisplayAlias: PROVIDER_ID,
    providerInfo: { name: "Kilo Code" },
    isCcCompatible: false,
    isAnthropicCompatible: false,
    isAnthropicProtocolCompatible: false,
    isManagedAvailableModelsProvider: false,
    compatibleSupportsModelImport: false,
    allowModelImport: true,
    models: rows,
    modelMeta: { customModels: [], modelCompatOverrides: [] },
    modelAliases: {},
    syncedAvailableModels: rows,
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
  } as ProviderModelsSectionProps;
}

const roots: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

function render(props: ProviderModelsSectionProps) {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  act(() => {
    root.render(<ProviderModelsSection {...props} />);
  });
  roots.push({ root, el });
  return root;
}

const rowIds = () =>
  Array.from(document.querySelectorAll("[data-testid='model-row']")).map((el) =>
    el.getAttribute("data-model-id")
  );

const freeFlagFor = (modelId: string) =>
  document
    .querySelector(`[data-testid='model-row'][data-model-id='${modelId}']`)
    ?.getAttribute("data-free");

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, json: async () => ({ flags: [] }) })
  );
});

afterEach(() => {
  for (const { root, el } of roots.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("ProviderModelsSection Free filter (#22041)", () => {
  it("the provider has no documented free tier — this is why the routing decider said paid", () => {
    expect(providerHasFreeModels(PROVIDER_ID)).toBe(false);
  });

  it("classifies a :free row as free and keeps it under Free only", () => {
    render(buildProps({}));

    expect(rowIds()).toEqual([FREE_ROW, PAID_ROW]);
    expect(freeFlagFor(FREE_ROW)).toBe("true");
    expect(freeFlagFor(PAID_ROW)).toBe("false");

    const filterFree = document.querySelector("[data-testid='filter-free']");
    expect(filterFree).not.toBeNull();
    act(() => filterFree?.dispatchEvent(new MouseEvent("click", { bubbles: true })));

    // Pre-fix this is [] because isFreeModel() gated on the shipped free catalog.
    expect(rowIds()).toEqual([FREE_ROW]);
  });

  it("honors the strict flag: the :free heuristic drops for a provider without a free tier", async () => {
    (globalThis.fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: true,
      json: async () => ({
        flags: [{ key: FREE_BADGE_STRICT_FLAG, effectiveValue: "true" }],
      }),
    });

    render(buildProps({}));
    // let useStrictFreeBadge's effect resolve
    await act(async () => {
      await Promise.resolve();
    });
    await act(async () => {
      await Promise.resolve();
    });

    expect(freeFlagFor(FREE_ROW)).toBe("false");
  });
});
