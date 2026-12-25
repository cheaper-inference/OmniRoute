// @vitest-environment jsdom
/**
 * Shift+click on the provider connection list selects the rows on screen in
 * the current sort order, and Shift+click again clears that same range.
 */
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

import ConnectionsListPanel from "@/app/(dashboard)/dashboard/providers/[id]/components/ConnectionsListPanel";

type PanelProps = React.ComponentProps<typeof ConnectionsListPanel>;
type SelectedUpdate = React.SetStateAction<Set<string>>;

const noop = () => {};

const ROWS = [
  { id: "low", name: "Low", priority: 1, isActive: false, testStatus: "error" },
  { id: "mid", name: "Mid", priority: 2, isActive: true, testStatus: "success" },
  { id: "high", name: "High", priority: 3, isActive: true, testStatus: "active" },
];

function translate(key: string, values?: { count?: number } | string): string {
  if (values && typeof values === "object" && typeof values.count === "number") {
    return `${key}:${values.count}`;
  }
  return key;
}

describe("provider connection shift selection", () => {
  const mounted: Array<{ root: Root; el: HTMLDivElement }> = [];
  let selectedIds = new Set<string>();

  function setSelectedIds(value: SelectedUpdate) {
    selectedIds = typeof value === "function" ? value(selectedIds) : value;
  }

  function props(): PanelProps {
    return {
      connections: ROWS,
      providerId: "openai",
      isCcCompatible: false,
      isOAuth: false,
      codexGlobalServiceMode: "default",
      selectedIds,
      batchUpdating: null,
      batchRetesting: false,
      batchDeleting: false,
      batchTesting: false,
      retestingId: null,
      refreshingId: null,
      distributingProxies: false,
      healthFilter: "all",
      page: 0,
      accountSearch: "",
      PAGE_SIZE: 2,
      connProxyMap: {},
      proxyConfig: null,
      applyingCodexAuthId: null,
      exportingCodexAuthId: null,
      applyingClaudeAuthId: null,
      exportingClaudeAuthId: null,
      emailsVisible: true,
      setSelectedIds,
      setPage: noop,
      setHealthFilter: noop,
      setAccountSearch: noop,
      deleteConfirm: {
        connection: null,
        deleting: false,
        request: noop,
        confirm: async () => {},
        cancel: noop,
      },
      handleUpdateConnectionStatus: noop,
      handleToggleRateLimit: noop,
      handleToggleQuotaVisibility: noop,
      handleToggleClaudeExtraUsage: noop,
      handleToggleCodexPaidCredits: noop,
      handleToggleCliproxyapiMode: noop,
      handleSetUpstreamProxyMode: noop,
      upstreamProxyMode: "native",
      upstreamProxyFallbackBackend: "cliproxyapi",
      handleToggleCodexLimit: noop,
      handleToggleProxyEnabled: noop,
      handleTogglePerKeyProxyEnabled: noop,
      handleRetestConnection: noop,
      handleRefreshToken: noop,
      handleSwapPriority: noop,
      handleBatchSetActive: noop,
      handleBatchDeleteOpenModal: noop,
      handleBatchRetest: noop,
      handleToggleSelectOne: noop,
      handleToggleSelectAll: noop,
      handleDistributeProxies: noop,
      cpaProviderEnabled: false,
      quotaByConnectionId: {},
      quotaRefreshingIds: new Set<string>(),
      handleRefreshQuota: noop,
      onOpenEditModal: noop,
      onOpenOAuth: noop,
      onSetProxyTarget: noop,
      onOpenApplyCodexModal: noop,
      onExportCodexAuthFile: noop,
      onOpenApplyClaudeModal: noop,
      onExportClaudeAuthFile: noop,
      gateConnectionFlow: noop,
      t: translate,
    };
  }

  function mount() {
    const el = document.createElement("div");
    document.body.appendChild(el);
    const root = createRoot(el);
    mounted.push({ root, el });
    const render = () => {
      act(() => {
        root.render(<ConnectionsListPanel {...props()} />);
      });
    };
    return { el, render };
  }

  function rowNames(el: HTMLElement): string[] {
    return Array.from(el.querySelectorAll("p span:first-child"), (node) => node.textContent ?? "");
  }

  function selectionBoxes(el: HTMLElement): HTMLInputElement[] {
    return Array.from(el.querySelectorAll<HTMLInputElement>("input.ci-checkbox__input"));
  }

  function pressCheckbox(box: HTMLInputElement, shiftKey: boolean) {
    act(() => {
      // mousedown keeps Shift when the change event itself drops it. The click
      // toggles the box before React reads it; setting checked first flips it back.
      box.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, shiftKey }));
      box.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, shiftKey }));
    });
  }

  beforeEach(() => {
    selectedIds = new Set();
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    for (const { root, el } of mounted.splice(0)) {
      act(() => root.unmount());
      el.remove();
    }
  });

  it("sorts the page, then shift-click selects and clears that visible range", () => {
    const view = mount();
    view.render();

    expect(rowNames(view.el)).toEqual(["Low", "Mid"]);
    const initialBoxes = selectionBoxes(view.el);
    expect(initialBoxes[0]).toBe(view.el.querySelector("input.ci-checkbox__input"));

    const sort = view.el.querySelector<HTMLSelectElement>(
      'select[aria-label="connectionSortLabel"]'
    );
    expect(sort).not.toBeNull();
    act(() => {
      sort!.value = "active-first";
      sort!.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(rowNames(view.el)).toEqual(["Mid", "High"]);

    const boxes = () => selectionBoxes(view.el);
    pressCheckbox(boxes()[1], false);
    view.render();
    expect([...selectedIds]).toEqual(["mid"]);
    expect(boxes()[1].checked).toBe(true);
    expect(boxes()[2].checked).toBe(false);

    pressCheckbox(boxes()[2], true);
    view.render();
    expect([...selectedIds]).toEqual(["mid", "high"]);
    expect(boxes()[1].checked).toBe(true);
    expect(boxes()[2].checked).toBe(true);
    expect(view.el.textContent).toContain("batchActivateSelected:2");
    expect(view.el.textContent).toContain("batchDeactivateSelected:2");

    pressCheckbox(boxes()[1], true);
    view.render();
    expect([...selectedIds]).toEqual([]);
    expect(boxes()[1].checked).toBe(false);
    expect(boxes()[2].checked).toBe(false);
    expect(view.el.textContent).not.toContain("Low");
  });
});
