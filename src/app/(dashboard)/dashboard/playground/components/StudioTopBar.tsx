"use client";

import Button from "@/shared/components/Button";
import Modal from "@/shared/components/Modal";
import SegmentedControl from "@/shared/components/SegmentedControl";

// src/app/(dashboard)/dashboard/playground/components/StudioTopBar.tsx

import { useState } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import TokenCostCounter from "./TokenCostCounter";
import ExportCodeModal from "./ExportCodeModal";
import type { StreamMetrics } from "@/shared/schemas/playground";
import type { PlaygroundState } from "@/lib/playground/codeExport";

const LocalPreview = dynamic(() => import("./LocalPreview"), { ssr: false });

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

  return (
    <>
      <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-border bg-bg-alt shrink-0">
        {/* Tabs (kit capsule tabs via the SegmentedControl adapter) */}
        <SegmentedControl
          semantics="tabs"
          options={TABS.map((tab) => ({ value: tab.id, label: t(tab.labelKey), icon: tab.icon }))}
          aria-label={t("playgroundTabs")}
          size="sm"
        />

        {/* Right side: token counter + export button */}
        <div className="flex items-center gap-3">
          <TokenCostCounter
            tokensIn={metrics.tokensIn}
            tokensOut={metrics.tokensOut}
            costUsd={metrics.costUsd}
          />

          <LocalPreview />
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
