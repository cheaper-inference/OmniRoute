// @vitest-environment jsdom
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";

import Status from "../../../src/app/(dashboard)/dashboard/memory/components/MemoryEngineStatus";
import type { MemoryEngineStatus } from "@/shared/schemas/memory";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: Record<string, unknown>) => {
    if (values) return `${key}:${JSON.stringify(values)}`;
    return key;
  },
}));

const status: MemoryEngineStatus = {
  keyword: { available: true, backend: "FTS5", reason: "ready" },
  embedding: {
    source: null,
    model: null,
    dimensions: null,
    available: true,
    reason: "test embedding",
    cacheStats: { hits: 0, misses: 0, size: 0 },
  },
  vectorStore: {
    backend: "none",
    available: false,
    rowCount: 0,
    needsReindex: 2,
    reason: "missing",
  },
  qdrant: { enabled: false, healthy: null, latencyMs: null, error: null },
  rerank: {
    enabled: false,
    provider: null,
    model: null,
    available: false,
    reason: "rerank disabled",
  },
};
afterEach(() => vi.unstubAllGlobals());

it("prioritizes installation hints and distinguishes unknown from failed Qdrant health", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  const root = createRoot(container);
  try {
    const configure = vi.fn();
    const renderStatus = async (healthy: boolean | null) => {
      await act(async () => {
        root.render(
          <Status
            status={{
              ...status,
              qdrant: { ...status.qdrant, enabled: true, healthy },
            }}
            onConfigure={configure}
          />
        );
      });
    };
    await renderStatus(null);
    expect(container.textContent).toContain("engine.vectorStoreInstallHint");
    expect(container.textContent).not.toContain("engine.needsReindex");
    expect(container.textContent).toContain("engine.qdrantError");
    const selector = '[data-testid="engine-cta-qdrant"]';
    expect(container.querySelector(selector)).toBeNull();
    await renderStatus(false);
    container.querySelector<HTMLButtonElement>(selector)!.click();
    expect(configure).toHaveBeenCalledWith("qdrant");
    await renderStatus(true);
    expect(container.textContent).toContain('engine.qdrantOk:{"latencyMs":0}');
    expect(container.querySelector(selector)).toBeNull();
  } finally {
    act(() => root.unmount());
  }
});
