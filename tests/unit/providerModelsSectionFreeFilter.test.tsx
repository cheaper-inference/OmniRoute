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
  ModelSourceBadge: () => null,
  default: (props: {
    model: { id: string; isFree?: boolean };
    onToggleHidden?: (id: string, hidden: boolean) => Promise<void>;
  }) => (
    <div
      data-testid="model-row"
      data-model-id={props.model.id}
      data-free={String(props.model.isFree === true)}
    >
      <button
        data-testid="toggle-chat"
        onClick={() => props.onToggleHidden?.(props.model.id, true)}
      />
    </div>
  ),
  ModelVisibilityToolbar: (props: {
    freeFilter: string;
    onFreeFilterChange: (value: "all" | "free" | "paid") => void;
    onTestAll: () => void;
    onSelectAll?: () => void;
  }) => (
    <div data-testid="visibility-toolbar">
      <button data-testid="show-chat" onClick={props.onSelectAll} />
      <button data-testid="test-chat" onClick={props.onTestAll}>
        test
      </button>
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
import SearchProviderCard from "../../src/app/(dashboard)/dashboard/providers/[id]/components/SearchProviderCard";
import { buildServiceCatalog } from "../../src/app/(dashboard)/dashboard/providers/providerServiceCatalog";
import { getCompatibleFallbackModels } from "../../src/lib/providers/managedAvailableModels";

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
    compatibleFallbackModels: getCompatibleFallbackModels(overrides.providerId ?? PROVIDER_ID),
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

function createTestRoot() {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  roots.push({ root, el });
  return root;
}

function render(props: ProviderModelsSectionProps) {
  const root = createTestRoot();
  act(() => {
    root.render(<ProviderModelsSection {...props} />);
  });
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

describe("Provider service catalog", () => {
  const providerId = "minimax";
  const standard = "image-01";
  const live = "image-01-live";
  const endpoint = "/api/v1/providers/minimax/models?view=services";
  const props = (overrides: Partial<ProviderModelsSectionProps> = {}) =>
    buildProps({
      providerId,
      providerAlias: providerId,
      providerDisplayAlias: providerId,
      providerStorageAlias: providerId,
      models: [{ id: "MiniMax-M3" }, { id: standard, source: "imported" }],
      connections: [{ id: "primary", provider: providerId, isActive: true }],
      ...overrides,
    });
  const images = [standard, live].map((id) => ({ id, owned_by: providerId, type: "image" }));
  function catalog(
    data: Array<{
      id: string;
      owned_by: string;
      type?: string;
      subtype?: string;
      qualifiedId?: string;
    }>,
    url = endpoint
  ) {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (path: string) => Response.json(path === url ? { data } : {}))
    );
  }

  it("loads the service catalog when the provider has no compatible fallback list", async () => {
    catalog(images);
    const p = props();
    expect(p.compatibleFallbackModels).toBeUndefined();
    await act(async () => {
      render(p);
    });
    expect(rowIds()).toEqual(["MiniMax-M3"]);
    expect(Array.from(document.querySelectorAll("section code"), (n) => n.textContent)).toEqual([
      `${providerId}/${standard}`,
      `${providerId}/${live}`,
    ]);
  });

  it.each(["catalog", "compatible", "passthrough"])(
    "hides and restores an imported image through the %s section using the image modality",
    async (branch) => {
      const qualified = `${providerId}/${standard}`;
      let hidden = false;
      const patches: unknown[] = [];
      vi.stubGlobal(
        "fetch",
        vi.fn(async (url: string, init?: RequestInit) => {
          if (url === endpoint) return Response.json({ data: hidden ? [] : [images[0]] });
          if (url === "/api/models/catalog?includeHidden=1&view=services") {
            const visibility = {
              modality: "images",
              targets: [{ provider: providerId, modelId: standard }],
            };
            const row = { id: qualified, type: "image", visibility, hidden };
            return Response.json({ catalog: { [providerId]: { models: [row] } } });
          }
          if (url === "/api/provider-models?provider=minimax" && init?.method === "PATCH") {
            const patch = JSON.parse(String(init.body));
            patches.push(patch);
            hidden = patch.isHidden;
          }
          return Response.json({});
        })
      );
      const p = props({
        isManagedAvailableModelsProvider: branch === "compatible",
        providerInfo: { name: "MiniMax", passthroughModels: branch === "passthrough" },
        syncedAvailableModels: [{ id: standard }],
      });
      const root = createTestRoot();
      await act(async () => root.render(<ProviderModelsSection {...p} />));
      const toggle = (action: string) =>
        document.querySelector<HTMLButtonElement>(
          `button[aria-label="${action}Model ${qualified}"]`
        );
      expect(toggle("hide")).not.toBeNull();
      await act(async () => toggle("hide")!.click());
      expect(p.fetchProviderModelMeta).toHaveBeenCalledOnce();
      expect(toggle("show")).not.toBeNull();
      expect(rowIds()).not.toContain(standard);
      expect(document.querySelector(`button[aria-label="copyModel ${standard}"]`)).toBeNull();
      if (branch === "catalog") {
        await act(async () =>
          root.render(<ProviderModelsSection {...p} visibilityFilter="visible" />)
        );
        expect(toggle("show")).toBeNull();
        await act(async () =>
          root.render(<ProviderModelsSection {...p} visibilityFilter="hidden" />)
        );
        expect(toggle("show")).not.toBeNull();
      }
      await act(async () => toggle("show")!.click());
      expect(patches).toEqual(
        [true, false].map((isHidden) => ({
          isHidden,
          modelIds: [standard],
          modality: "images",
        }))
      );
      expect(p.handleToggleModelHidden).not.toHaveBeenCalled();
      await act(async () => root.render(<ProviderModelsSection {...p} />));
      expect(toggle("hide")).not.toBeNull();
    }
  );

  it.each(["alias", "canonical", "nested", "nested-pruned", "alias-pruned", "canonical-pruned"])(
    "matches only the intended synced OCR visibility target (%s)",
    async (scenario) => {
      const nested = scenario.startsWith("nested");
      const canonical = scenario.startsWith("canonical");
      const pruned = scenario.endsWith("-pruned");
      const root = "ali/fixture-ocr";
      const qualifiedId = nested ? `alibaba/${root}` : canonical ? "alibaba/fixture-ocr" : root;
      const target = nested || canonical ? root : "fixture-ocr";
      let hidden = false;
      const patches: unknown[] = [];
      vi.stubGlobal(
        "fetch",
        vi.fn(async (url: string, init?: RequestInit) => {
          if (init?.method === "PATCH") {
            const patch = JSON.parse(String(init.body));
            patches.push(patch);
            hidden = patch.isHidden;
            return Response.json({});
          }
          if (url.includes("includeHidden")) {
            const row = (id: string, modelId: string, hidden: boolean) => ({
              id,
              type: "ocr",
              hidden,
              visibility: { modality: "ocr", targets: [{ provider: "alibaba", modelId }] },
            });
            const models = pruned ? [] : [row(qualifiedId, target, hidden)];
            models.unshift(
              nested
                ? row(root, "fixture-ocr", false)
                : row(`alibaba/${root}`, `alibaba/${root}`, false)
            );
            return Response.json({ catalog: { alibaba: { models } } });
          }
          // A scoped read can still have the old row when management reports it hidden.
          return Response.json({
            data: [{ id: root, qualifiedId, owned_by: "alibaba", type: "ocr" }],
          });
        })
      );
      await act(async () => {
        render(
          props({
            providerId: "alibaba",
            providerAlias: "ali",
            providerDisplayAlias: "ali",
            providerStorageAlias: "alibaba",
            connections: [{ provider: "alibaba" }],
            models: [],
          })
        );
      });
      if (pruned) {
        expect(document.querySelector("section code")?.textContent).toBe(qualifiedId);
        for (const action of ["hide", "show"]) {
          expect(
            document.querySelector(`section button[aria-label^="${action}Model "]`)
          ).toBeNull();
        }
        expect(patches).toEqual([]);
        return;
      }
      for (const action of ["hide", "show"]) {
        const button = document.querySelector<HTMLButtonElement>(
          `button[aria-label="${action}Model ${qualifiedId}"]`
        );
        expect(button).not.toBeNull();
        expect(document.querySelectorAll("section code")).toHaveLength(1);
        await act(async () => button!.click());
      }
      expect(patches).toEqual(
        [true, false].map((isHidden) => ({
          isHidden,
          modality: "ocr",
          modelIds: [target],
        }))
      );
    }
  );

  it("restores one video row across the canonical and registered alias prefixes", async () => {
    const id = "happyhorse-1.1-i2v";
    const models = ["alibaba", "ali"].map((provider) => ({
      id: `${provider}/${id}`,
      type: "video",
      hidden: true,
      visibility: { modality: "videos", targets: [{ provider, modelId: id }] },
    }));
    const patches: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init?: RequestInit) => {
        if (init?.method === "PATCH") patches.push(url);
        if (url.includes("includeHidden"))
          return Response.json({ catalog: { alibaba: { models } } });
        return Response.json({ data: [] });
      })
    );
    await act(async () => {
      render(
        props({
          providerId: "alibaba",
          providerAlias: "alibaba",
          providerDisplayAlias: "alibaba",
          providerStorageAlias: "alibaba",
          connections: [{ provider: "alibaba" }],
          models: [],
        })
      );
    });
    expect(Array.from(document.querySelectorAll("section code"), (row) => row.textContent)).toEqual(
      [`alibaba/${id}`]
    );
    await act(async () =>
      document
        .querySelector<HTMLButtonElement>(`button[aria-label="showModel alibaba/${id}"]`)!
        .click()
    );
    expect(patches).toEqual([
      "/api/provider-models?provider=alibaba",
      "/api/provider-models?provider=ali",
    ]);
  });

  it("refreshes the scoped services after single and bulk chat visibility updates", async () => {
    catalog(images);
    const p = props();
    const reads = () => vi.mocked(fetch).mock.calls.filter(([url]) => url === endpoint).length;
    await act(async () => {
      render(p);
    });
    expect(reads()).toBe(1);
    await act(async () =>
      document.querySelector<HTMLButtonElement>('[data-testid="toggle-chat"]')!.click()
    );
    expect(p.handleToggleModelHidden).toHaveBeenCalledOnce();
    expect(reads()).toBe(2);
    await act(async () =>
      document.querySelector<HTMLButtonElement>('[data-testid="show-chat"]')!.click()
    );
    expect(p.handleBulkToggleModelHidden).toHaveBeenCalledOnce();
    expect(reads()).toBe(3);
  });

  it("keeps hidden Codex reasoning variants out of a refreshed service catalog", async () => {
    const provider = "codex";
    const base = "gpt-5";
    const data = [`${base}-high`, "standalone-high"].map((id) => ({
      id,
      owned_by: provider,
      type: "chat",
    }));
    vi.stubGlobal(
      "fetch",
      vi.fn(async (path: string) => {
        if (path === "/api/settings")
          return Response.json({ codexHideForcedReasoningModels: true });
        return Response.json(
          path === "/api/v1/providers/codex/models?view=services" ? { data } : {}
        );
      })
    );
    const p = buildProps({
      providerId: provider,
      providerAlias: provider,
      providerDisplayAlias: provider,
      providerStorageAlias: provider,
      models: [{ id: base }],
      syncedAvailableModels: [],
    });
    await act(async () => {
      render(p);
    });
    expect(rowIds().sort()).toEqual([base, "standalone-high"]);
  });

  it("uses the scoped catalog when Gemini has only environment credentials", async () => {
    const provider = "gemini";
    const id = "gemini-embedding-2";
    const url = `/api/v1/providers/${provider}/models?view=services`;
    catalog([{ id, owned_by: provider, type: "embedding" }], url);
    const p = buildProps({
      providerId: provider,
      providerAlias: provider,
      providerDisplayAlias: provider,
      providerStorageAlias: provider,
      connections: [],
      models: [],
      syncedAvailableModels: [],
    });
    const root = createTestRoot();
    const inactive = [{ provider, isActive: false }];
    const disabled = <ProviderModelsSection {...p} connections={inactive} />;
    await act(async () => root.render(disabled));
    expect(vi.mocked(fetch).mock.calls.map(([path]) => path)).not.toContain(url);

    await act(async () => root.render(<ProviderModelsSection {...p} />));
    expect(Array.from(document.querySelectorAll("section code"), (n) => n.textContent)).toEqual([
      `${provider}/${id}`,
    ]);
    await act(async () => root.render(disabled));
    expect(document.querySelector("section code")).toBeNull();
  });

  it("keeps registered services hidden when an unconfigured provider returns no rows", async () => {
    catalog([]);
    await act(async () => {
      render(props({ connections: [] }));
    });
    expect(fetch).toHaveBeenCalledWith(endpoint, { headers: { "x-skip-model-sync": "1" } });
    expect(document.querySelector("section code")).toBeNull();
    expect(rowIds()).toEqual(["MiniMax-M3"]);
  });

  it("shows search services without saved accounts and clears them on disable", async () => {
    const provider = "tavily-search";
    const url = `/api/v1/providers/${provider}/models?view=services`;
    catalog([{ id: provider, owned_by: provider, type: "webSearch" }], url);
    const root = createTestRoot();
    const card = { providerId: provider, t, onCopy: vi.fn() };
    await act(async () => root.render(<SearchProviderCard {...card} connections={[]} />));
    expect(document.querySelector("section code")?.textContent).toBe(provider);

    const inactive = [{ provider, isActive: false }];
    await act(async () => root.render(<SearchProviderCard {...card} connections={inactive} />));
    expect(document.querySelector("section code")).toBeNull();
    expect(document.body.textContent).toContain("searchProviderDesc");
    expect(vi.mocked(fetch).mock.calls.map(([path]) => path)).toEqual([url]);
  });

  it("reloads omitted models only when the active account's policy changes", async () => {
    const published = [images[0]];
    catalog(published);
    const root = createTestRoot();
    const p = props();
    const update = (providerSpecificData: unknown) => {
      const connections = [{ ...p.connections[0], providerSpecificData }];
      return act(async () =>
        root.render(<ProviderModelsSection {...p} connections={connections} />)
      );
    };
    const requests = () => vi.mocked(fetch).mock.calls.filter(([url]) => url === endpoint);
    await update({ excludedModels: [live, "other"] });
    expect(document.body.textContent).toContain(`${providerId}/${standard}`);
    expect(document.body.textContent).not.toContain(live);

    const toJSON = vi.fn();
    await update({ excluded_models: `other, ${live}`, autoFetchModels: true, toJSON });
    expect(toJSON).not.toHaveBeenCalled();
    expect(requests()).toHaveLength(1);

    published.push(images[1]);
    await update({ excludedModels: [] });
    expect(document.body.textContent).toContain(`${providerId}/${live}`);
    expect(requests()).toHaveLength(2);
  });

  it("refreshes search services on re-enable and ignores a late disabled response", async () => {
    const provider = "tavily-search";
    const url = `/api/v1/providers/${provider}/models?view=services`;
    const root = createTestRoot();
    const card = { providerId: provider, t, onCopy: vi.fn() };
    await act(async () => root.render(<SearchProviderCard providerId={provider} t={t} />));
    const unrelated = [{ provider: "other" }, { provider, isActive: false }];
    await act(async () => root.render(<SearchProviderCard {...card} connections={unrelated} />));
    expect(fetch).not.toHaveBeenCalled();

    const stale = Promise.withResolvers<Response>();
    const data = [{ id: provider, owned_by: provider, type: "webFetch" }];
    vi.mocked(fetch)
      .mockReturnValueOnce(stale.promise)
      .mockResolvedValueOnce(Response.json({ data }));
    const update = (disabledKinds: string[]) => {
      const connections = [{ provider, providerSpecificData: { disabledKinds } }];
      return act(async () =>
        root.render(<SearchProviderCard {...card} connections={connections} />)
      );
    };
    await update(["webFetch"]);
    await update([]);
    expect(document.querySelector("section code")?.textContent).toBe(provider);
    await act(async () => stale.resolve(Response.json({ data: [] })));
    expect(document.querySelector("section code")?.textContent).toBe(provider);
    expect(vi.mocked(fetch).mock.calls.map(([path]) => path)).toEqual([url, url]);
  });

  it("groups video and speech alongside images and chat", async () => {
    const videos = ["MiniMax-Hailuo-02", "MiniMax-Hailuo-2.3", "T2V-01-Director"];
    catalog([
      ...images,
      ...images,
      ...videos.map((id) => ({ id, type: "video", owned_by: providerId })),
      { id: "speech-2.8-turbo", type: "audio", subtype: "speech", owned_by: providerId },
      { id: "other-region-only", type: "video", owned_by: "minimax-cn" },
      { id: "MiniMax-M3.1-Flash-high", owned_by: providerId },
    ]);
    const p = props({
      models: [{ id: "MiniMax-M3" }, { id: "MiniMax-Hailuo-02" }, { id: "speech-2.8-turbo" }],
    });
    await act(async () => {
      render(p);
    });
    expect(rowIds()).toEqual(["MiniMax-M3", "MiniMax-M3.1-Flash-high"]);
    for (const [kind, ids] of Object.entries({
      image: [standard, live],
      video: videos,
      tts: ["speech-2.8-turbo"],
    })) {
      const section = document
        .querySelector(`a[href="/dashboard/media-providers/${kind}/${providerId}"]`)
        ?.closest("section");
      expect(section?.querySelector('h3.ci-heading[data-size="sm"] span')?.textContent).toBe(
        String(ids.length)
      );
      expect(Array.from(section?.querySelectorAll("code") ?? [], (n) => n.textContent)).toEqual(
        ids.map((id) => `${providerId}/${id}`)
      );
    }
    expect(document.body.textContent).not.toContain("other-region-only");
    act(() => document.querySelector<HTMLButtonElement>('[data-testid="test-chat"]')?.click());
    expect(p.handleTestAll).toHaveBeenCalledWith(
      rowIds().map((modelId) => ({ modelId, fullModel: `${providerId}/${modelId}` }))
    );
  });

  it("lists transcription separately from speech for a provider with both audio services", async () => {
    const region = "minimax-cn";
    catalog(
      [
        { id: "asr-1.0", type: "audio", subtype: "transcription", owned_by: region },
        { id: "speech-2.8-turbo", type: "audio", subtype: "speech", owned_by: region },
      ],
      `/api/v1/providers/${region}/models?view=services`
    );
    await act(async () => {
      render(
        props({
          providerId: region,
          providerAlias: region,
          providerDisplayAlias: region,
          providerStorageAlias: region,
          connections: [{ provider: region, isActive: true }],
          models: [{ id: "asr-1.0" }, { id: "speech-2.8-turbo" }],
        })
      );
    });
    expect(rowIds()).toEqual([]);
    for (const [kind, id] of Object.entries({ stt: "asr-1.0", tts: "speech-2.8-turbo" })) {
      const link = document.querySelector(`a[href="/dashboard/media-providers/${kind}/${region}"]`);
      expect(link?.closest("section")?.querySelector("code")?.textContent).toBe(`${region}/${id}`);
    }
  });

  it("uses one eligible connection per service, and keeps media out of chat even while disabled", async () => {
    catalog([
      { id: "MiniMax-Hailuo-02", type: "video", owned_by: providerId },
      { id: "speech-2.8-turbo", type: "audio", subtype: "speech", owned_by: providerId },
      ...images,
    ]);
    const p = props({
      connections: [
        { provider: providerId, isActive: false },
        { provider: providerId, providerSpecificData: { disabledKinds: ["video", "image"] } },
        {
          provider: providerId,
          providerSpecificData: {
            disabledKinds: ["tts"],
            excludedModels: ["MiniMax-Hailuo-02", live],
          },
        },
      ],
      models: [{ id: "MiniMax-Hailuo-02" }, { id: live }, { id: "speech-2.8-turbo" }],
    });
    await act(async () => {
      render(p);
    });
    expect(rowIds()).toEqual([]);
    expect(Array.from(document.querySelectorAll("code"), (n) => n.textContent).sort()).toEqual([
      `${providerId}/${standard}`,
      `${providerId}/speech-2.8-turbo`,
    ]);
  });

  it("uses the catalog for other providers, preserves nested IDs and never treats text+image chat as a dedicated endpoint", async () => {
    const provider = "openai";
    const data = ["embedding", "rerank", "image", "moderation", "music", "ocr", "video"].map(
      (type) => ({ type, id: `vendor/${type}-demo`, owned_by: provider })
    );
    catalog(data, `/api/v1/providers/${provider}/models?view=services`);
    const p = props({
      providerId: provider,
      providerAlias: "oa",
      providerDisplayAlias: "oa",
      providerStorageAlias: "oa",
      connections: [{ provider }],
      models: [{ id: "multimodal", supportedEndpoints: ["chat", "images"] }, ...data],
    });
    await act(async () => {
      render(p);
    });
    expect(rowIds()).toEqual(["multimodal"]);
    expect(Array.from(document.querySelectorAll("code"), (n) => n.textContent).sort()).toEqual(
      data.map((m) => `${provider}/${m.id}`).sort()
    );
    expect(document.querySelector('a[href*="/moderation/"]')).toBeNull();
    expect(document.querySelector('a[href*="/rerank/"]')).toBeNull();
  });

  it.each([
    {
      provider: "codex",
      alias: "cx",
      id: "gpt-6.1-sol",
      media: "gpt-6.1-sol-image",
      type: "image",
    },
    { provider: "cursor", alias: "cu", id: "auto", media: "auto", type: "image" },
    {
      provider: "vertex",
      alias: "vertex",
      id: "gemini-2.5-pro",
      media: "gemini-2.5-pro",
      type: "audio",
    },
  ])(
    "keeps $provider chat and its dedicated service independently selectable",
    async ({ provider, alias, id, media, type }) => {
      const service = {
        id: media,
        owned_by: provider,
        type,
        subtype: type === "audio" ? "transcription" : undefined,
      };
      catalog(
        [{ id, owned_by: provider }, service],
        `/api/v1/providers/${provider}/models?view=services`
      );
      const p = props({
        providerId: provider,
        providerAlias: alias,
        providerStorageAlias: alias,
        providerDisplayAlias: alias,
        connections: [{ provider }],
        models: [{ id }],
      });
      await act(async () => {
        render(p);
      });
      expect(rowIds()).toEqual([id]);
      expect(Array.from(document.querySelectorAll("section code"), (n) => n.textContent)).toEqual([
        `${provider}/${media}`,
      ]);
      act(() => document.querySelector<HTMLButtonElement>('[data-testid="test-chat"]')?.click());
      expect(p.handleTestAll).toHaveBeenCalledWith([{ modelId: id, fullModel: `${alias}/${id}` }]);
    }
  );

  it("preserves shared chat IDs while loading or disabling media, respecting explicit endpoint limits", () => {
    for (const [provider, id, kind] of [
      ["codex", "gpt-5.6-luna", "image"],
      ["cursor", "composer-2.5", "image"],
      ["vertex", "gemini-2.5-flash", "stt"],
    ]) {
      const service = { id, owned_by: provider, type: kind };
      const account = { provider, providerSpecificData: { disabledKinds: [kind] } };
      for (const data of [[], [service]]) {
        const groups = buildServiceCatalog(provider, provider, provider, [account], data, false);
        expect(groups.rows).toEqual([]);
        expect(groups.isChat({ id })).toBe(true);
        expect(groups.isChat(service)).toBe(false);
        expect(groups.isChat({ id, supportedEndpoints: ["images"] })).toBe(false);
      }
    }
  });

  it("keeps both operations when a single image row advertises chat", () => {
    const dual = {
      id: "shared",
      owned_by: providerId,
      type: "image",
      supported_endpoints: ["chat", "images"],
    };
    const groups = buildServiceCatalog(
      providerId,
      providerId,
      providerId,
      [{ provider: providerId }],
      [dual],
      false,
      [dual]
    );
    expect(groups.rows.map((row) => row.id)).toEqual(["shared"]);
    expect(groups.chat.map((row) => row.id)).toEqual(["shared"]);
    expect(groups.isChat(dual)).toBe(true);
  });

  it("keeps dedicated media IDs and legacy display aliases out of chat before the catalog arrives", () => {
    for (const [provider, id] of [
      ["ideogram", "V_3"],
      ["leonardo", "phoenix"],
      ["haiper", "gen2"],
      ["haiper", "gen2-image"],
      ["gemini", "gemini-3.1-flash-tts-preview"],
      ["codex", "gpt-6.1-sol-image"],
      ["cursor", "composer-2"],
      ["vertex", "gemini-2.0-flash"],
    ]) {
      const groups = buildServiceCatalog(provider, provider, provider, [{ provider }], [], false);
      expect(groups.isChat({ id }), `${provider}/${id}`).toBe(false);
    }
  });

  it("lists and copies both image IDs without offering them to chat tests", async () => {
    catalog([...images, { id: "other-image", owned_by: "minimax-cn", type: "image" }]);
    const p = props();
    await act(async () => {
      render(p);
    });
    expect(document.body.textContent).toContain(`${providerId}/${standard}`);
    expect(document.body.textContent).toContain(`${providerId}/${live}`);
    expect(document.body.textContent).not.toContain("other-image");
    expect(
      document.querySelector(`a[href="/dashboard/media-providers/image/${providerId}"]`)
    ).toBeTruthy();
    const copy = document.querySelector<HTMLButtonElement>(`button[aria-label*="${live}"]`);
    expect(copy).toBeTruthy();
    act(() => copy?.click());
    expect(p.onCopy).toHaveBeenCalledWith(`${providerId}/${live}`, `model-${live}`);
    expect(rowIds()).toEqual(["MiniMax-M3"]);
    act(() => document.querySelector<HTMLButtonElement>('[data-testid="test-chat"]')?.click());
    expect(p.handleTestAll).toHaveBeenCalledWith([
      { modelId: "MiniMax-M3", fullModel: "minimax/MiniMax-M3" },
    ]);
  });

  it("keeps compatible node prefixes and skips explicitly non-chat models during bulk tests", async () => {
    const provider = "openai-compatible-chat-00000000-0000-0000-0000-000000000000";
    catalog(
      [{ id: "v/e", owned_by: "local", type: "embedding", qualifiedId: "local/v/e" }],
      `/api/v1/providers/${provider}/models?view=services`
    );
    const p = props({
      providerId: provider,
      providerAlias: provider,
      providerStorageAlias: provider,
      providerDisplayAlias: "local",
      isManagedAvailableModelsProvider: true,
      connections: [{ provider }],
      syncedAvailableModels: [
        { id: "v/e" },
        { id: "qwen" },
        { id: "hidden-service", supportedEndpoints: ["videos"] },
      ],
      models: [],
    });
    await act(async () => {
      render(p);
    });
    expect(document.body.textContent).toContain("local/v/e");
    expect(document.body.textContent).not.toContain("hidden-service");
    act(() => document.querySelector<HTMLButtonElement>('[data-testid="test-chat"]')?.click());
    expect(p.handleTestAll).toHaveBeenCalledWith([{ modelId: "qwen", fullModel: "local/qwen" }]);
  });

  it("offers tool-only service IDs for copying and never attempts chat sync or tests", async () => {
    const provider = "tavily-search";
    const onCopy = vi.fn();
    const url = `/api/v1/providers/${provider}/models?view=services`;
    catalog(
      ["webSearch", "webFetch"].map((type) => ({ id: provider, owned_by: provider, type })),
      url
    );
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    try {
      await act(async () =>
        root.render(
          <SearchProviderCard
            providerId={provider}
            connections={[{ provider, providerSpecificData: { disabledKinds: ["webFetch"] } }]}
            t={t}
            copied={null}
            onCopy={onCopy}
          />
        )
      );
      expect(Array.from(container.querySelectorAll("code"), (n) => n.textContent)).toEqual([
        provider,
      ]);
      expect(container.querySelector("a")?.getAttribute("href")).toBe(
        `/dashboard/media-providers/webSearch/${provider}`
      );
      act(() => container.querySelector<HTMLButtonElement>("section button")?.click());
      expect(onCopy).toHaveBeenCalledWith(provider, expect.any(String));
      expect(container.querySelector("[data-testid=test-chat]")).toBeNull();
      expect(vi.mocked(fetch).mock.calls.map(([path]) => path)).toEqual([url]);
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });

  it("keeps a passthrough account's imported chat subset separate from the published services", async () => {
    catalog([...images, { id: "extra-chat", owned_by: providerId }]);
    const p = props({
      providerInfo: { name: "Passthrough", passthroughModels: true },
      models: [],
      syncedCatalogAuthoritative: true,
      syncedAvailableModels: [{ id: "chosen" }, { id: standard }],
    });
    await act(async () => {
      render(p);
    });
    expect(document.body.textContent).toContain(`${providerId}/${standard}`);
    expect(document.body.textContent).not.toContain("extra-chat");
    await act(async () => {
      document.querySelector<HTMLButtonElement>('[data-testid="test-chat"]')?.click();
    });
    const probes = vi.mocked(fetch).mock.calls.filter(([url]) => url === "/api/models/test-all");
    expect(probes).toHaveLength(1);
    expect(probes[0][1].body).toContain('"chosen"');
    expect(probes[0][1].body).not.toContain(standard);
  });

  it("matches image searches, respects the returned catalog and stays independent of chat visibility", async () => {
    catalog([images[0], { ...images[1], owned_by: "minimax-cn" }]);
    const p = props({ modelFilter: "image 01", effectiveModelHidden: () => true });
    await act(async () => {
      render(p);
    });
    expect(rowIds()).toEqual([]);
    expect(document.body.textContent).toContain(`${providerId}/${standard}`);
    expect(document.body.textContent).not.toContain(live);
    expect(document.body.textContent).not.toContain("No models match");
    expect(document.body.textContent).not.toContain("noModelsMatch");
    act(() => document.querySelector<HTMLButtonElement>('[data-testid="filter-free"]')?.click());
    expect(document.body.textContent).not.toContain(standard);
  });

  it("keeps empty, disabled and excluded image catalogs out of the chat list and never syncs", async () => {
    catalog([]);
    await act(async () => {
      render(props());
    });
    expect(rowIds()).toEqual(["MiniMax-M3"]);
    expect(document.body.textContent).not.toContain(standard);
    expect(vi.mocked(fetch).mock.calls.some(([url]) => String(url).includes("sync-models"))).toBe(
      false
    );
    catalog(images);
    await act(async () => {
      render(
        props({
          models: [],
          connections: [
            {
              id: "disabled",
              provider: providerId,
              providerSpecificData: { disabledKinds: ["image"] },
            },
            {
              id: "excluded",
              provider: providerId,
              providerSpecificData: { excludedModels: [live] },
            },
          ],
        })
      );
    });
    expect(document.body.textContent).toContain(`${providerId}/${standard}`);
    expect(document.body.textContent).not.toContain(live);
  });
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
