"use client";

import Button from "@/shared/components/Button";
import Modal from "@/shared/components/Modal";
import SegmentedControl from "@/shared/components/SegmentedControl";

// src/app/(dashboard)/dashboard/playground/components/StudioTopBar.tsx

import { useState, useRef, useEffect } from "react";
import { observeStrip } from "@/lib/playground/chatReader";
import { tabIndexFor } from "@/lib/playground/composer";
import Select from "@/shared/components/Select";
import { useTranslations } from "next-intl";
import TokenCostCounter from "./TokenCostCounter";
import ExportCodeModal from "./ExportCodeModal";
import type { StreamMetrics } from "@/shared/schemas/playground";
import type { PlaygroundState } from "@/lib/playground/codeExport";

export type StudioTab = "chat" | "compare" | "api" | "build";

interface StudioTopBarProps {
  metrics: StreamMetrics;
  /** Optional playground state for the Export code modal. If omitted, a minimal state is used. */
  exportState?: PlaygroundState;
}

interface TabConfig {
  id: StudioTab;
  labelKey: "tabChat" | "tabCompare" | "tabApi" | "tabBuild";
  icon: string;
}

const TABS: TabConfig[] = [
  { id: "chat", labelKey: "tabChat", icon: "chat" },
  { id: "compare", labelKey: "tabCompare", icon: "compare" },
  { id: "api", labelKey: "tabApi", icon: "api" },
  { id: "build", labelKey: "tabBuild", icon: "build" },
];

/**
 * Top bar with tab switcher, token/cost counter, and export code button. Sits inside the
 * `SegmentedTabs` that holds the active tab and its panels.
 * Export code modal uses ExportCodeModal (F7) when exportState is provided.
 */
export default function StudioTopBar({ metrics, exportState }: StudioTopBarProps) {
  const t = useTranslations("playground");
  const [exportOpen, setExportOpen] = useState(false);
  const [shortcuts, setShortcuts] = useState("");
  const [configure, setConfigure] = useState(false);
  const strip = useTabStrip(shortcuts, exportOpen);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-border bg-bg-alt shrink-0">
        {/* Tabs (kit capsule tabs via the SegmentedControl adapter) */}
        <div className="min-w-0 max-w-full" ref={strip}>
          <SegmentedControl
            semantics="tabs"
            options={TABS.map((tab) => ({ value: tab.id, label: t(tab.labelKey), icon: tab.icon }))}
            aria-label={t("playgroundTabs")}
            size="sm"
          />
        </div>
        {/* Right side: token counter + export button */}
        <div className="flex items-center gap-3">
          <Button
            size="icon-sm"
            variant="ghost"
            icon="tune"
            aria-expanded={configure}
            aria-label={t("composer.shortcuts")}
            title={t("composer.shortcuts")}
            onClick={() => setConfigure(!configure)}
          />
          <TokenCostCounter
            tokensIn={metrics.tokensIn}
            tokensOut={metrics.tokensOut}
            costUsd={metrics.costUsd}
          />

          <Button
            variant="outline"
            size="sm"
            onClick={() => setExportOpen(true)}
            tone="muted"
            className="gap-1 text-xs"
            title={t("exportCode")}
            aria-label={t("exportCode")}
          >
            <span className="font-mono text-2xs" aria-hidden="true">
              &lt;/&gt;
            </span>
            <span>{t("exportShort")}</span>
          </Button>
        </div>
      </div>

      {configure && <TabShortcuts shortcuts={shortcuts} onChange={setShortcuts} />}
      {/* Export code modal — uses ExportCodeModal (F7) */}
      {exportOpen && exportState != null && (
        <ExportCodeModal state={exportState} onClose={() => setExportOpen(false)} />
      )}
      <Modal
        isOpen={exportOpen && exportState == null}
        onClose={() => setExportOpen(false)}
        title={t("exportCodeTitle")}
      >
        <p className="text-sm text-text-muted">{t("noStateToExport")}</p>
      </Modal>
    </>
  );
}

function useTabStrip(shortcuts: string, exportOpen: boolean) {
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = strip.current?.querySelector<HTMLElement>('[role="tablist"]');
    if (element) return observeStrip(element);
  }, []);
  useEffect(() => {
    if (!shortcuts || exportOpen) return;
    function onKey(e: KeyboardEvent) {
      const index = tabIndexFor(e, shortcuts);
      if (index === undefined || !window.getSelection()?.isCollapsed) return;
      const item = strip.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index];
      if (item && !item.disabled) {
        e.preventDefault();
        item.focus();
        item.click();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcuts, exportOpen]);

  return strip;
}

function TabShortcuts({
  shortcuts,
  onChange,
}: {
  shortcuts: string;
  onChange: (value: string) => void;
}) {
  const t = useTranslations("playground");
  return (
    <div className="px-4 py-1">
      <Select
        native
        compact
        nativeSize="sm"
        label={t("composer.shortcuts")}
        value={shortcuts}
        onChange={(e) => onChange(e.target.value)}
        options={[
          { value: "", label: t("composer.off") },
          { value: "alt", label: "Alt + 1–4" },
          { value: "shift", label: "Alt + Shift + 1–4" },
        ]}
      />
    </div>
  );
}
