// @vitest-environment jsdom
//
// #23363: catalog model rows of built-in providers (TokenRouter, storage alias
// "trk") get the same "Vision capable" checkbox as compatible-provider rows.
// The override is read and written under the CANONICAL provider id, the key the
// Custom Models form and the runtime capability lookup use, not the alias.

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

const { useModelVisionOverrides } =
  await import("@/app/(dashboard)/dashboard/providers/[id]/hooks/useModelVisionOverrides");

type SectionProps = React.ComponentProps<typeof ProviderModelsSection>;

const t = ((key: string) => key) as SectionProps["t"];
const PROVIDER_ID = "tokenrouter";
const STORAGE_ALIAS = "trk";
const MODEL_ID = "deepseek/deepseek-v4.1-flash-1214-free";
const VISION_SELECTOR = 'input[aria-label="visionCapableLabel"]';

/**
 * Props for the catalog branch of a built-in provider.
 *
 * @param overrides - Props replacing the defaults.
 * @returns Complete ProviderModelsSection props.
 */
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
    models: [{ id: MODEL_ID, name: "DeepSeek V4.1 Flash", source: "imported" }],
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
let calls: FetchCall[] = [];
let storedVision: Record<string, boolean> = {};
let refreshes = 0;

const mounted: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

type ModelMeta = SectionProps["modelMeta"];

/**
 * Renders the section with modelMeta held in state, refreshed from
 * GET /api/provider-models the way useProviderModels does after a model edit.
 */
function Harness({
  initialMeta,
  onMetaSetter,
}: {
  initialMeta: ModelMeta;
  onMetaSetter?: (set: (meta: ModelMeta) => void) => void;
}) {
  const [modelMeta, setModelMeta] = React.useState<ModelMeta>(initialMeta);
  onMetaSetter?.(setModelMeta);
  const fetchProviderModelMeta = React.useCallback(async () => {
    refreshes += 1;
    const res = await fetch(`/api/provider-models?provider=${PROVIDER_ID}`);
    const data = await res.json();
    setModelMeta({ customModels: data.models, modelCompatOverrides: data.modelCompatOverrides });
  }, []);
  return <ProviderModelsSection {...buildProps({ modelMeta, fetchProviderModelMeta })} />;
}

/**
 * Mounts the harness and waits for its mount reads.
 *
 * @param initialMeta - modelMeta before any refresh.
 * @param onMetaSetter - Receives the modelMeta setter, to simulate other edits.
 * @returns The container element.
 */
async function render(
  initialMeta: ModelMeta = { customModels: [], modelCompatOverrides: [] },
  onMetaSetter?: (set: (meta: ModelMeta) => void) => void
): Promise<HTMLDivElement> {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  await act(async () => {
    root.render(<Harness initialMeta={initialMeta} onMetaSetter={onMetaSetter} />);
  });
  mounted.push({ root, el });
  return el;
}

/**
 * The model row's Vision capable checkbox.
 *
 * @param el - Container element.
 * @returns The checkbox input, or null when it is not rendered.
 */
function visionBox(el: HTMLElement): HTMLInputElement | null {
  return el.querySelector(VISION_SELECTOR);
}

/**
 * Body sent by each PUT to /api/provider-models, in call order.
 *
 * @returns Parsed PUT bodies.
 */
function putBodies(): unknown[] {
  return calls
    .filter((c) => c.init?.method === "PUT" && c.url === "/api/provider-models")
    .map((c) => JSON.parse(String(c.init?.body)));
}

/**
 * GET /api/provider-models reads, in call order.
 *
 * @returns Request URLs.
 */
function providerModelReads(): string[] {
  return calls
    .filter(
      (c) =>
        (!c.init?.method || c.init.method === "GET") && c.url.startsWith("/api/provider-models")
    )
    .map((c) => c.url);
}

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  calls = [];
  storedVision = {};
  refreshes = 0;
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url: String(url), init });
      if (init?.method === "PUT") {
        const body = JSON.parse(String(init.body));
        if (body.supportsVision === null) delete storedVision[body.modelId];
        else storedVision[body.modelId] = body.supportsVision;
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      }
      const models = Object.entries(storedVision).map(([id, supportsVision]) => ({
        id,
        supportsVision,
      }));
      return new Response(
        JSON.stringify({ models, modelCompatOverrides: [], modelContextOverrides: [] }),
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

describe("ProviderModelsSection catalog vision override (#23363)", () => {
  it("renders the Vision capable checkbox on a built-in provider row", async () => {
    const el = await render();
    expect(visionBox(el)).not.toBeNull();
    expect(visionBox(el)?.checked).toBe(false);
    expect(providerModelReads().some((url) => url.includes(`provider=${STORAGE_ALIAS}`))).toBe(
      false
    );
  });

  it("shows a stored custom-model or compat override as checked", async () => {
    const custom = await render({
      customModels: [{ id: MODEL_ID, supportsVision: true }],
      modelCompatOverrides: [],
    });
    expect(visionBox(custom)?.checked).toBe(true);
    const compat = await render({
      customModels: [],
      modelCompatOverrides: [{ id: MODEL_ID, supportsVision: true }],
    });
    expect(visionBox(compat)?.checked).toBe(true);
  });

  it("saves supportsVision true then null under the canonical provider id", async () => {
    const el = await render();

    await act(async () => {
      visionBox(el)?.click();
    });
    expect(visionBox(el)?.checked).toBe(true);

    await act(async () => {
      visionBox(el)?.click();
    });
    expect(visionBox(el)?.checked).toBe(false);

    expect(putBodies()).toEqual([
      { provider: PROVIDER_ID, modelId: MODEL_ID, supportsVision: true },
      { provider: PROVIDER_ID, modelId: MODEL_ID, supportsVision: null },
    ]);
    expect(refreshes).toBe(2);
    expect(notifications.error).not.toHaveBeenCalled();
  });

  it("follows an override cleared elsewhere, such as the Custom Models form", async () => {
    let setMeta: ((meta: ModelMeta) => void) | undefined;
    const el = await render(
      { customModels: [{ id: MODEL_ID, supportsVision: true }], modelCompatOverrides: [] },
      (set) => {
        setMeta = set;
      }
    );
    expect(visionBox(el)?.checked).toBe(true);
    // Custom Models saves supportsVision:null and refreshes the shared metadata.
    await act(async () => {
      setMeta?.({ customModels: [{ id: MODEL_ID }], modelCompatOverrides: [] });
    });
    expect(visionBox(el)?.checked).toBe(false);
  });

  it("skips the mount read when the hook is disabled", async () => {
    /** Mounts the hook the way the catalog branch does. */
    function Probe() {
      useModelVisionOverrides(PROVIDER_ID, t, undefined, { enabled: false });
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
