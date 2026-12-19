// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import ModelRow from "@/app/(dashboard)/dashboard/providers/[id]/components/ModelRow";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("ModelRow vision override (#23363)", () => {
  let container: HTMLDivElement | null = null;
  let root: Root | null = null;

  afterEach(() => {
    if (root) {
      act(() => root?.unmount());
      root = null;
    }
    container?.remove();
    container = null;
  });

  it("renders the Vision capable checkbox on built-in catalog rows and calls onSaveVisionOverride", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    const onSaveVisionOverride = vi.fn().mockResolvedValue(true);
    const t = (key: string) => key;

    act(() => {
      root?.render(
        <ModelRow
          model={{ id: "deepseek/deepseek-v4.1-flash-1214-free", source: "imported" }}
          fullModel="trk/deepseek/deepseek-v4.1-flash-1214-free"
          provider="tokenrouter"
          onCopy={() => {}}
          t={t}
          effectiveModelNormalize={() => false}
          effectiveModelPreserveDeveloper={() => false}
          getUpstreamHeadersRecord={() => ({})}
          saveModelCompatFlags={() => {}}
          supportsVision={false}
          visionOverride={null}
          onSaveVisionOverride={onSaveVisionOverride}
          savingVisionOverride={false}
        />
      );
    });

    const checkbox = container.querySelector<HTMLInputElement>(
      'input[type="checkbox"][aria-label="visionCapableLabel"]'
    );
    expect(checkbox).toBeTruthy();
    expect(checkbox?.checked).toBe(false);

    act(() => {
      checkbox?.click();
    });

    expect(onSaveVisionOverride).toHaveBeenCalledWith(
      "deepseek/deepseek-v4.1-flash-1214-free",
      true
    );
  });

  it("clears the vision override (null) when unchecked", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    const onSaveVisionOverride = vi.fn().mockResolvedValue(true);
    const t = (key: string) => key;

    act(() => {
      root?.render(
        <ModelRow
          model={{ id: "deepseek/deepseek-v4.1-flash-1214-free", source: "imported" }}
          fullModel="trk/deepseek/deepseek-v4.1-flash-1214-free"
          provider="tokenrouter"
          onCopy={() => {}}
          t={t}
          effectiveModelNormalize={() => false}
          effectiveModelPreserveDeveloper={() => false}
          getUpstreamHeadersRecord={() => ({})}
          saveModelCompatFlags={() => {}}
          supportsVision={true}
          visionOverride={true}
          onSaveVisionOverride={onSaveVisionOverride}
          savingVisionOverride={false}
        />
      );
    });

    const checkbox = container.querySelector<HTMLInputElement>(
      'input[type="checkbox"][aria-label="visionCapableLabel"]'
    );
    expect(checkbox?.checked).toBe(true);

    act(() => {
      checkbox?.click();
    });

    expect(onSaveVisionOverride).toHaveBeenCalledWith(
      "deepseek/deepseek-v4.1-flash-1214-free",
      null
    );
  });
});
