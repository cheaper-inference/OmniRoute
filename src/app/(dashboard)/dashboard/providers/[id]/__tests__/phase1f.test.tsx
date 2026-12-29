// @vitest-environment jsdom
//
// Phase 1f smoke tests for Issue #3501 (strangler-fig decomposition).
// Validates:
//   1. useProviderConnections initialises with expected defaults.
//   2. useProviderSettings initialises with expected defaults.
//   3. useProviderModels initialises with expected defaults.
//   4. No cycle: none of the three hooks import from ProviderDetailPageClient.
//
// Uses createRoot + act to mount each hook inside a minimal wrapper component
// so we test real React hook semantics without a full Next.js server context.

import React, { act, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import path from "node:path";

// ---------------------------------------------------------------------------
// Global mocks required by the extracted hooks
// ---------------------------------------------------------------------------

vi.mock("next/navigation", () => ({
  useParams: () => ({ id: "test-provider" }),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/providers/test-provider",
}));

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string, values?: Record<string, unknown>) => {
    if (values) {
      return Object.entries(values).reduce((acc, [k, v]) => acc.replace(`{${k}}`, String(v)), key);
    }
    return key;
  },
}));

vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => ({
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
    warning: vi.fn(),
  }),
}));

// Stub fetch so the hooks don't fire real network calls during mount
const fetchStub = vi.fn().mockResolvedValue({
  ok: true,
  json: async () => ({}),
  text: async () => "",
  headers: { get: () => null },
} as any);
vi.stubGlobal("fetch", fetchStub);

// The extracted-hook module trees are heavy — importing them inside the first
// test body takes several seconds on a slow/loaded host, blowing vitest's 5s
// per-test timeout and making this file flaky (a timed-out import leaves React
// mid-mount, so sibling tests see a null `result`). Import each hook once at
// module scope so the cost is paid during collection, not inside a test.
// (Static import can't be used: hooks must load only AFTER the mocks above are
// registered, and top-level `await import` guarantees that ordering.)
const { useProviderConnections } = await import("../hooks/useProviderConnections");
const { useProviderSettings } = await import("../hooks/useProviderSettings");
const { useProviderModels } = await import("../hooks/useProviderModels");

// ---------------------------------------------------------------------------
// useProviderConnections
// ---------------------------------------------------------------------------

describe("useProviderConnections — initial state", () => {
  let container: HTMLElement;
  let root: ReturnType<typeof createRoot>;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    fetchStub.mockClear();
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("exposes connections=[], loading=true, batchTesting=false on first render", async () => {
    type HookResult = ReturnType<typeof useProviderConnections>;
    let result: HookResult | null = null;

    function TestWrapper() {
      const hookResult = useProviderConnections("openai", true, false);
      useEffect(() => {
        result = hookResult;
      }, [hookResult]);
      return (
        <span data-testid="loaded">
          {String(hookResult.connections.length)}|{String(hookResult.batchTesting)}
        </span>
      );
    }

    await act(async () => {
      root.render(<TestWrapper />);
    });

    expect(result).not.toBeNull();
    expect(result!.connections).toEqual([]);
    expect(result!.batchTesting).toBe(false);
    expect(result!.batchDeleting).toBe(false);
    expect(result!.selectedIds.size).toBe(0);
    expect(result!.batchDeleteConfirmOpen).toBe(false);
    expect(result!.healthFilter).toBe("all");
    expect(result!.page).toBe(0);
  });

  it("exposes all expected handler functions", async () => {
    type HookResult = ReturnType<typeof useProviderConnections>;
    let result: HookResult | null = null;

    function TestWrapper() {
      const hookResult = useProviderConnections("openai", true, false);
      useEffect(() => {
        result = hookResult;
      }, [hookResult]);
      return <span />;
    }

    await act(async () => {
      root.render(<TestWrapper />);
    });

    const expected = [
      "fetchConnections",
      "fetchProxyConfig",
      "handleUpdateConnectionStatus",
      "handleToggleRateLimit",
      "handleToggleQuotaVisibility",
      "handleToggleClaudeExtraUsage",
      "handleToggleCodexLimit",
      "handleToggleCliproxyapiMode",
      "handleToggleProxyEnabled",
      "handleTogglePerKeyProxyEnabled",
      "handleRetestConnection",
      "handleRefreshToken",
      "handleSwapPriority",
      "handleBatchSetActive",
      "handleBatchDeleteOpenModal",
      "handleBatchDeleteConfirm",
      "handleBatchRetest",
      "handleBatchTestAll",
      "handleToggleSelectOne",
      "handleToggleSelectAll",
      "handleDistributeProxies",
      "parseApiErrorMessage",
      "getAttachmentFilename",
    ] as const;

    for (const fn of expected) {
      expect(typeof (result as any)[fn]).toBe("function");
    }
  });
});

// ---------------------------------------------------------------------------
// useProviderSettings
// ---------------------------------------------------------------------------

describe("useProviderSettings — initial state", () => {
  let container: HTMLElement;
  let root: ReturnType<typeof createRoot>;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    fetchStub.mockClear();
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("exposes codex defaults for a non-codex provider", async () => {
    type HookResult = ReturnType<typeof useProviderSettings>;
    let result: HookResult | null = null;

    function TestWrapper() {
      const hookResult = useProviderSettings("openai");
      useEffect(() => {
        result = hookResult;
      }, [hookResult]);
      return <span />;
    }

    await act(async () => {
      root.render(<TestWrapper />);
    });

    expect(result).not.toBeNull();
    // Non-codex provider: settings stay at defaults
    expect(result!.codexGlobalServiceMode).toBe("none");
    expect(result!.codexSettingsLoaded).toBe(false);
    expect(result!.savingCodexGlobalServiceMode).toBe(false);
    // Claude routing starts unloaded
    expect(result!.preferClaudeCodeForUnprefixedClaudeModels).toBe(false);
    expect(result!.claudeRoutingSettingsLoaded).toBe(false);
    expect(result!.savingClaudeRoutingPreference).toBe(false);
  });

  it("exposes handler functions", async () => {
    type HookResult = ReturnType<typeof useProviderSettings>;
    let result: HookResult | null = null;

    function TestWrapper() {
      const hookResult = useProviderSettings("codex");
      useEffect(() => {
        result = hookResult;
      }, [hookResult]);
      return <span />;
    }

    await act(async () => {
      root.render(<TestWrapper />);
    });

    expect(typeof result!.loadCodexSettings).toBe("function");
    expect(typeof result!.handleChangeCodexGlobalServiceMode).toBe("function");
    expect(typeof result!.loadClaudeRoutingSettings).toBe("function");
    expect(typeof result!.handleToggleClaudeRoutingPreference).toBe("function");
    expect(Array.isArray(result!.codexGlobalServiceModeOptions)).toBe(true);
    expect(result!.codexGlobalServiceModeOptions.length).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// useProviderModels
// ---------------------------------------------------------------------------

describe("useProviderModels — initial state", () => {
  let container: HTMLElement;
  let root: ReturnType<typeof createRoot>;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    fetchStub.mockClear();
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("initialises with empty arrays and empty alias map", async () => {
    type HookResult = ReturnType<typeof useProviderModels>;
    let result: HookResult | null = null;

    function TestWrapper() {
      const hookResult = useProviderModels("openai", false);
      useEffect(() => {
        result = hookResult;
      }, [hookResult]);
      return <span />;
    }

    await act(async () => {
      root.render(<TestWrapper />);
    });

    expect(result).not.toBeNull();
    expect(result!.modelMeta.customModels).toEqual([]);
    expect(result!.modelMeta.modelCompatOverrides).toEqual([]);
    expect(result!.syncedAvailableModels).toEqual([]);
    expect(result!.modelAliases).toEqual({});
  });

  it("exposes handler functions", async () => {
    type HookResult = ReturnType<typeof useProviderModels>;
    let result: HookResult | null = null;

    function TestWrapper() {
      const hookResult = useProviderModels("openai", false);
      useEffect(() => {
        result = hookResult;
      }, [hookResult]);
      return <span />;
    }

    await act(async () => {
      root.render(<TestWrapper />);
    });

    expect(typeof result!.fetchProviderModelMeta).toBe("function");
    expect(typeof result!.fetchAliases).toBe("function");
    expect(typeof result!.handleSetAlias).toBe("function");
    expect(typeof result!.handleDeleteAlias).toBe("function");
  });

  it.each([
    ["openrouter", "vendor/model", "model", "openrouter/vendor/model"],
    ["nvidia", "nvidia/nemotron-3", "nemotron-3", "nvidia/nvidia/nemotron-3"],
  ])("stores the full upstream model id in a %s alias", async (prefix, modelId, alias, model) => {
    type HookResult = ReturnType<typeof useProviderModels>;
    let result: HookResult | null = null;

    function TestWrapper() {
      const hookResult = useProviderModels("test-provider", false);
      useEffect(() => {
        result = hookResult;
      }, [hookResult]);
      return <span />;
    }

    await act(async () => {
      root.render(<TestWrapper />);
    });
    await act(async () => {
      await result!.handleSetAlias(modelId, alias, prefix);
    });

    const put = fetchStub.mock.calls.find(([, init]) => init?.method === "PUT");
    expect(JSON.parse(put![1].body)).toEqual({ model, alias });
  });

  it("surfaces the runtime live-catalog gate next to the listing catalog (#20065)", async () => {
    type HookResult = ReturnType<typeof useProviderModels>;
    let result: HookResult | null = null;
    fetchStub.mockImplementation(async (url: unknown) => ({
      ok: true,
      json: async () =>
        String(url).includes("synced-available-models")
          ? {
              authoritative: false,
              models: [],
              liveCatalog: { authoritative: true, modelIds: ["my-custom"] },
            }
          : { models: [{ id: "my-custom", source: "custom" }] },
    }));

    function TestWrapper() {
      const hookResult = useProviderModels("deepseek", false);
      useEffect(() => {
        result = hookResult;
      }, [hookResult]);
      return <span />;
    }

    try {
      await act(async () => {
        root.render(<TestWrapper />);
      });
      expect(result!.liveCatalog).toBeUndefined();
      await act(async () => {
        await result!.fetchProviderModelMeta();
      });
      // Listing authority stays the custom-free one; the flag gets the runtime's.
      expect(result!.syncedCatalogAuthoritative).toBe(false);
      expect(result!.syncedAvailableModels).toEqual([]);
      expect(result!.liveCatalog).toEqual({ authoritative: true, modelIds: ["my-custom"] });
    } finally {
      fetchStub.mockReset();
      fetchStub.mockResolvedValue({
        ok: true,
        json: async () => ({}),
        text: async () => "",
        headers: { get: () => null },
      } as any);
    }
  });

  it("does not auto-fetch on isSearchProvider=true", async () => {
    const { useProviderModels } = await import("../hooks/useProviderModels");

    function TestWrapper() {
      useProviderModels("perplexity-search", true);
      return <span />;
    }

    const callCountBefore = fetchStub.mock.calls.length;

    await act(async () => {
      root.render(<TestWrapper />);
    });

    // No fetch should have been triggered by the hook itself (the client
    // gates the effect on !isSearchProvider).
    const callsForModelMeta = fetchStub.mock.calls.filter((c: any[]) =>
      String(c[0]).includes("provider-models")
    );
    expect(callsForModelMeta.length).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// Cycle-safety: hooks must NOT import from ProviderDetailPageClient
// ---------------------------------------------------------------------------

// Resolve the hooks dir from the repo root (vitest runs from cwd). Was a
// hardcoded absolute worktree path that broke the test outside that worktree
// (#3501 Phase 1g-1j).
const HOOKS_DIR = path.join(process.cwd(), "src/app/(dashboard)/dashboard/providers/[id]/hooks");

describe("Cycle-safety — hooks do not import ProviderDetailPageClient", () => {
  // We allow the name in JSDoc comments; what we forbid is an actual ES import statement.
  function hasImport(source: string): boolean {
    return /^import[^;]*ProviderDetailPageClient/m.test(source);
  }

  it("useProviderConnections has no ES import of ProviderDetailPageClient", async () => {
    const fs = await import("fs/promises");
    const source = await fs.readFile(`${HOOKS_DIR}/useProviderConnections.ts`, "utf-8");
    expect(hasImport(source)).toBe(false);
  });

  it("useProviderSettings has no ES import of ProviderDetailPageClient", async () => {
    const fs = await import("fs/promises");
    const source = await fs.readFile(`${HOOKS_DIR}/useProviderSettings.ts`, "utf-8");
    expect(hasImport(source)).toBe(false);
  });

  it("useProviderModels has no ES import of ProviderDetailPageClient", async () => {
    const fs = await import("fs/promises");
    const source = await fs.readFile(`${HOOKS_DIR}/useProviderModels.ts`, "utf-8");
    expect(hasImport(source)).toBe(false);
  });
});
