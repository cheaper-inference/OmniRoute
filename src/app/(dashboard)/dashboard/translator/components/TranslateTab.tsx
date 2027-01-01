"use client";

import { useState } from "react";
import { Card } from "@/shared/components";
import { useTranslateSession } from "../hooks/useTranslateSession";
import type { UseTranslateSessionReturn } from "../hooks/useTranslateSession";
import { useProviderOptions } from "../hooks/useProviderOptions";
import SimpleControls from "./SimpleControls";
import ResultNarrated from "./ResultNarrated";
import type { AdvancedSlug, FormatId, TranslateMode } from "../types";

interface TranslateTabProps {
  /**
   * F9 integration: tells TranslateTab to open a specific advanced accordion.
   * When null, no accordion is forced open.
   */
  forceOpenAdvancedSlug?: AdvancedSlug | null;
  /**
   * F9 integration: called when an advanced accordion slug should change
   * (open or close), with the mode on screen. F9 syncs both with the URL query string.
   */
  onAdvancedSlugChange?: (slug: AdvancedSlug | null, mode: TranslateMode) => void;
  /** The mode named by the URL query string, if any. */
  linkMode?: TranslateMode | null;
  /** Called when the user picks a mode, so the shell can put it in the URL query string. */
  onModeChange?: (mode: TranslateMode) => void;
  /**
   * Optional session lifted from shell (TranslatorPageClient) so PipelineView
   * can read the result at the shell level. When undefined, an internal session
   * is used (isolated rendering mode, e.g. tests).
   */
  session?: UseTranslateSessionReturn;
  /**
   * Callback to sync internal inputText with the shell-level sharedInputContent (GAP-NOVO-2).
   * When provided, called every time inputText changes so CompressionPreviewAccordion
   * and pipeline Step 1 see the real input text.
   */
  onInputChange?: (text: string) => void;
  /**
   * KEA-10222: called when the user asks to see the translated JSON, before the Raw JSON panel
   * opens, so the shell can hand it the session's translation.
   */
  onSeeTranslatedJson?: () => void;
}

/**
 * The mode on screen: the one the user picked, else the default. KEA-10222: with no active
 * connection a send can only fail, so the default is preview, even from a link that names send.
 */
function useTranslateMode(
  linkMode: TranslateMode | null,
  hasConnections: boolean | null,
  onPick?: (mode: TranslateMode) => void
) {
  const [choice, setChoice] = useState<TranslateMode | null>(null);
  const startsInPreview = linkMode === "preview" || hasConnections === false;
  const mode: TranslateMode = choice ?? (startsInPreview ? "preview" : "send");
  const pickMode = (next: TranslateMode) => {
    setChoice(next);
    onPick?.(next);
  };
  return { mode, pickMode };
}

export default function TranslateTab({
  forceOpenAdvancedSlug = null,
  onAdvancedSlugChange,
  linkMode = null,
  onModeChange,
  session: sessionProp,
  onInputChange,
  onSeeTranslatedJson,
}: TranslateTabProps) {
  // Internal simple-mode state
  const [source, setSource] = useState<FormatId>("claude");
  const [inputText, setInputText] = useState<string>("");

  // Unified input change handler — keeps internal state and notifies shell (GAP-NOVO-2)
  const handleInputChange = (text: string) => {
    setInputText(text);
    onInputChange?.(text);
  };

  // Provider/target state: derive from useProviderOptions
  // GAP-3: useProviderOptions lives only here; SimpleControls receives it as props
  const { provider, setProvider, providerOptions, loading, hasConnections } =
    useProviderOptions("openai");
  const { mode, pickMode } = useTranslateMode(linkMode, hasConnections, onModeChange);
  // target FormatId mirrors provider selection; managed via SimpleControls callback
  const [target, setTarget] = useState<FormatId>("openai");

  // Rules of Hooks: always call unconditionally; fall back to prop when provided
  const internalSession = useTranslateSession();
  const { result, run } = sessionProp ?? internalSession;

  const handleSubmit = () => {
    run({ source, target, provider, inputText, mode });
  };

  const handleOpenAdvanced = (slug: AdvancedSlug = "rawjson") => {
    onAdvancedSlugChange?.(slug, mode);
    // Restore scroll-into-view after URL change (UX polish — was lost in GAP-5 cleanup)
    if (typeof document !== "undefined") {
      const advancedEl = document.getElementById("translator-advanced-section");
      if (advancedEl && typeof advancedEl.scrollIntoView === "function") {
        // Defer to next tick so React commits the open state first
        requestAnimationFrame(() => {
          advancedEl.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  };

  const handleSeeTranslatedJson = () => {
    onSeeTranslatedJson?.();
    handleOpenAdvanced("rawjson");
  };

  const handleSeePipeline = () => {
    handleOpenAdvanced("pipeline");
  };

  // Sync provider options: when providerOptions loads, keep provider in sync
  // (useProviderOptions handles this internally; we just need to expose setProvider)
  const handleProviderChange = (prov: string) => {
    setProvider(prov);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 2-column grid: SimpleControls (left) + ResultNarrated (right) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: controls */}
        <Card className="p-4">
          <SimpleControls
            source={source}
            target={target}
            provider={provider}
            inputText={inputText}
            mode={mode}
            onSourceChange={setSource}
            onTargetChange={setTarget}
            onProviderChange={handleProviderChange}
            onInputChange={handleInputChange}
            onModeChange={pickMode}
            onSubmit={handleSubmit}
            onOpenAdvanced={() => handleOpenAdvanced("rawjson")}
            isLoading={result.status === "translating" || result.status === "sending"}
            providerOptions={providerOptions}
            loading={loading}
          />
        </Card>

        {/* Right: narrated result */}
        <ResultNarrated
          result={result}
          onSeeTranslatedJson={handleSeeTranslatedJson}
          onSeePipeline={handleSeePipeline}
        />
      </div>
    </div>
  );
}
