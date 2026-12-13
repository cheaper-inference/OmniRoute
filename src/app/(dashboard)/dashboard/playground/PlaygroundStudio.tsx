"use client";

// src/app/(dashboard)/dashboard/playground/PlaygroundStudio.tsx

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useChatLibrary } from "./hooks/useChatLibrary";
import ThreadLibrary from "./components/ThreadLibrary";
import { useState, useSyncExternalStore } from "react";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import type { StreamMetrics } from "@/shared/schemas/playground";
import { SegmentedPanel, SegmentedTabs } from "@/shared/components/SegmentedControl";
import StudioTopBar, { type StudioTab } from "./components/StudioTopBar";
import StudioConfigPane, { type ConfigState } from "./components/StudioConfigPane";
import { DEFAULT_PARAMS } from "./components/ParamSliders";
import CompareTab from "./components/tabs/CompareTab";

// Lazy-load tabs to reduce initial bundle size
const ChatTab = dynamic(() => import("./components/tabs/ChatTab"), { ssr: false });
const ApiTab = dynamic(() => import("./components/tabs/ApiTab"), { ssr: false });
const BuildTab = dynamic(() => import("./components/tabs/BuildTab"), { ssr: false });

const INITIAL_METRICS: StreamMetrics = {
  ttftMs: null,
  totalMs: null,
  tokensIn: 0,
  tokensOut: 0,
  tps: null,
  costUsd: null,
};

const INITIAL_CONFIG: ConfigState = {
  endpoint: "chat.completions",
  baseUrl: typeof window !== "undefined" ? window.location.origin : "http://localhost:20128",
  model: "",
  systemPrompt: "You are a helpful assistant.",
  params: DEFAULT_PARAMS,
};

function resolveTab(value: string | null): StudioTab {
  if (value === "chat" || value === "compare" || value === "api" || value === "build") {
    return value;
  }
  return "chat";
}

/**
 * PlaygroundStudio — orchestrator component for the Playground Studio.
 * - Manages active tab state (supports ?tab=chat|compare|api|build deep-link)
 * - Manages shared configState for all tabs
 * - Renders StudioTopBar + content + StudioConfigPane
 *
 * F7 SLOTS:
 * - SLOT_PRESETS: F7 will replace the comment in StudioConfigPane with PresetPicker
 * - SLOT_IMPROVE: F7 will replace the comment in StudioConfigPane with ImprovePromptButton
 */
export function PlaygroundStudio() {
  const tSidebar = useTranslations("sidebar");
  const tHeader = useTranslations("header");
  const searchParams = useSearchParams();
  // Derive active tab from URL — no effect needed, avoids setState-in-effect lint violation.
  // When URL changes (client nav), searchParams updates, component re-renders with new tab.
  const activeTab: StudioTab = resolveTab(searchParams.get("tab"));
  const [manualTab, setManualTab] = useState<StudioTab | null>(null);
  const effectiveTab = manualTab ?? activeTab;

  const library = useChatLibrary(INITIAL_CONFIG);
  const {
    active: { thread, config: configState },
    setConfigState,
    busy: desktopBusy,
  } = library;
  // A background reply can finish after the user has switched chats.
  const metrics = useSyncExternalStore(
    thread.subscribe,
    () => thread.getSnapshot().messages.at(-1)?.metrics ?? INITIAL_METRICS,
    () => INITIAL_METRICS
  );

  return (
    <SegmentedTabs
      value={effectiveTab}
      onChange={(tab) => setManualTab(tab as StudioTab)}
      className="h-[calc(100vh-4rem)] gap-0 overflow-hidden"
    >
      {/* Inside the fixed-height column: the studio below keeps what the title leaves. */}
      <PageHeader
        compact
        className="shrink-0 pb-4"
        title={tSidebar("playground")}
        description={tHeader("playgroundDescription")}
      />
      {/* Top bar with tabs + token/cost counter + export button */}
      <StudioTopBar
        metrics={metrics}
        exportState={{
          endpoint: configState.endpoint,
          baseUrl: configState.baseUrl,
          model: configState.model,
          systemPrompt: configState.systemPrompt,
          params: configState.params,
        }}
      />

      {/* Main content area: tab content + config pane */}
      {/* Below md the pane stacks under the tab content (#18071): a side column at 390 px
          left the chat ~100 px wide. Stacked, the tab content keeps a 10rem minimum (the pane
          shrinks and scrolls instead) and scrolls itself, since ApiTab has no height of its own. */}
      <div
        className="flex flex-1 flex-col overflow-hidden md:flex-row"
        data-desktop-busy={desktopBusy ? "true" : undefined}
      >
        {/* Tab content */}
        <div className="min-h-40 flex-1 overflow-y-auto md:min-h-0 md:overflow-hidden">
          <SegmentedPanel value="chat" className="h-full">
            <div className="flex h-full min-h-0 flex-col">
              <ThreadLibrary host={library} />
              <div className="min-h-0 flex-1">
                <ChatTab key={library.active.id} thread={thread} configState={configState} />
              </div>
            </div>
          </SegmentedPanel>
          <SegmentedPanel value="compare" className="h-full">
            <CompareTab configState={configState} />
          </SegmentedPanel>
          <SegmentedPanel value="api" className="h-full">
            <ApiTab configState={configState} />
          </SegmentedPanel>
          <SegmentedPanel value="build" className="h-full">
            <BuildTab configState={configState} />
          </SegmentedPanel>
        </div>

        {/* Config pane — always visible, collapsible */}
        {/* SLOT_PRESETS and SLOT_IMPROVE are inside StudioConfigPane */}
        <StudioConfigPane configState={configState} setConfigState={setConfigState} />
      </div>
    </SegmentedTabs>
  );
}
