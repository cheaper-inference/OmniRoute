// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ProviderModelsSection, {
  type ProviderModelsSectionProps,
} from "../../../src/app/(dashboard)/dashboard/providers/[id]/components/ProviderModelsSection";

// The service groups share the provider page with the chat list. A model that moves to a group
// keeps the controls it had in the list, and the chat list keeps its place and its length.
vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

const t = ((key: string) => key) as ProviderModelsSectionProps["t"];
const PROVIDER = "openai";
const CHAT = "gpt-5.5";
const VOICE = "tts-1";
const EMBEDDING = "text-embedding-3-small";
const endpoints: Record<string, string[]> = {
  [CHAT]: ["chat"],
  [VOICE]: ["audio-speech"],
  [EMBEDDING]: ["embeddings"],
};
const row = (id: string) => ({ id, name: id, supportedEndpoints: endpoints[id] });
const published = {
  [CHAT]: { id: CHAT, owned_by: PROVIDER },
  [VOICE]: { id: VOICE, owned_by: PROVIDER, type: "audio", subtype: "speech" },
  [EMBEDDING]: { id: EMBEDDING, owned_by: PROVIDER, type: "embedding" },
};

type Kind = "catalog" | "passthrough" | "compatible";
const kinds: Kind[] = ["catalog", "passthrough", "compatible"];

function buildProps(
  kind: Kind,
  overrides: Partial<ProviderModelsSectionProps> = {}
): ProviderModelsSectionProps {
  const rows = [CHAT, VOICE, EMBEDDING].map(row);
  const noop = () => vi.fn().mockResolvedValue(undefined);
  return {
    providerId: PROVIDER,
    providerAlias: PROVIDER,
    providerStorageAlias: PROVIDER,
    providerDisplayAlias: PROVIDER,
    providerInfo: { name: "OpenAI", passthroughModels: kind === "passthrough" },
    isCcCompatible: false,
    isAnthropicCompatible: false,
    isAnthropicProtocolCompatible: false,
    isManagedAvailableModelsProvider: kind === "compatible",
    compatibleSupportsModelImport: false,
    allowModelImport: false,
    models: rows,
    modelMeta: { customModels: [], modelCompatOverrides: [] },
    modelAliases: {},
    syncedAvailableModels: rows,
    syncedCatalogAuthoritative: true,
    compatibleFallbackModels: [],
    copied: null,
    onCopy: vi.fn(),
    onSetAlias: noop(),
    onDeleteAlias: noop(),
    fetchProviderModelMeta: noop(),
    connections: [{ id: "primary", provider: PROVIDER, isActive: true }],
    selectedConnection: null,
    canImportModels: false,
    importingModels: false,
    handleImportModels: noop(),
    isAutoSyncEnabled: false,
    togglingAutoSync: false,
    handleToggleAutoSync: noop(),
    isAutoFetchModelsEnabled: false,
    togglingAutoFetchModels: false,
    handleToggleAutoFetchModels: noop(),
    handleCompatibleImportWithProgress: noop(),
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
    saveModelCompatFlags: noop(),
    handleToggleModelHidden: noop(),
    handleBulkToggleModelHidden: noop(),
    handleClearAllModels: noop(),
    onTestModel: noop(),
    handleTestAll: noop(),
    effectiveModelNormalize: () => false,
    effectiveModelPreserveDeveloper: () => false,
    effectiveModelHidden: () => false,
    getUpstreamHeadersRecordForModel: () => ({}),
    t,
    ...overrides,
  } as ProviderModelsSectionProps;
}

let served: unknown[] = [];
let root: ReturnType<typeof createRoot>;
let container: HTMLDivElement;
const render = (props: ProviderModelsSectionProps) =>
  act(async () => root.render(<ProviderModelsSection {...props} />));

beforeEach(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  served = Object.values(published);
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      if (String(url).startsWith("/api/v1/")) return Response.json({ data: served });
      if (!String(url).includes("includeHidden")) return Response.json({ flags: [] });
      const visibility = { modality: "audio", targets: [{ provider: PROVIDER, modelId: VOICE }] };
      const voice = { id: `${PROVIDER}/${VOICE}`, type: "audio", subtype: "speech", visibility };
      return Response.json({ catalog: { [PROVIDER]: { models: [voice] } } });
    })
  );
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

const group = (kind: string) =>
  container.querySelector<HTMLElement>(`section[aria-label="${kind}"]`);
const buttons = (scope: Element | null, name: string) =>
  Array.from(scope?.querySelectorAll<HTMLButtonElement>("button") ?? []).filter((button) =>
    button.getAttribute("aria-label")?.toLowerCase().startsWith(name)
  );
const openSettings = (scope: Element | null) =>
  act(async () => buttons(scope, "advancedsettings")[0]?.click());

describe.each(kinds)("service groups on the %s provider page", (kind) => {
  it("keeps the controls of a model that moves to its group", async () => {
    const props = buildProps(kind);
    await render(props);
    const voice = group("tts");
    expect(buttons(voice, "testmodel")).toHaveLength(0);

    await openSettings(voice);
    await act(async () => buttons(voice, "testmodel")[0]?.click());
    expect(props.onTestModel).toHaveBeenCalledWith(VOICE, `${PROVIDER}/${VOICE}`);
    // The group's own button hides the voice service. A second one would write the chat flag.
    expect(buttons(voice, "hide")).toHaveLength(1);

    await openSettings(voice);
    expect(buttons(voice, "testmodel")).toHaveLength(0);
  });

  it("offers no settings for a model the page does not manage", async () => {
    served.push({ id: "tts-elsewhere", owned_by: PROVIDER, type: "audio", subtype: "speech" });
    await render(buildProps(kind));
    expect(group("tts")?.querySelectorAll("code")).toHaveLength(2);
    expect(buttons(group("tts"), "advancedsettings")).toHaveLength(1);
  });

  it("lists the chat models before the services", async () => {
    await render(buildProps(kind));
    const [chat] = buttons(container, "testmodel");
    const following = chat.compareDocumentPosition(group("tts")!);
    expect(following & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

it("gives a published reasoning level of a listed model no row and no bulk test", async () => {
  const levels = ["low", "medium", "high", "xhigh"].map((level) => `${CHAT}-${level}`);
  const other = "gpt-published-only";
  served.push(...[...levels, other].map((id) => ({ id, owned_by: PROVIDER })));
  const props = buildProps("catalog", {
    allowModelImport: true,
    syncedAvailableModels: [],
    syncedCatalogAuthoritative: false,
  });
  await render(props);
  const testAll = Array.from(container.querySelectorAll("button")).find((button) =>
    button.textContent?.toLowerCase().includes("test all")
  );
  await act(async () => testAll?.click());
  expect(props.handleTestAll).toHaveBeenCalledWith(
    [CHAT, other].map((modelId) => ({ modelId, fullModel: `${PROVIDER}/${modelId}` }))
  );
});
