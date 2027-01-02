"use client";

import Icon from "@/shared/components/Icon";

import { Suspense, useCallback, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import { Badge, Card, SegmentedControl, SegmentedPanel, SegmentedTabs } from "@/shared/components";
// Imported from its module (not the barrel) so the page's barrel stubs in tests stay as they were.
import KitButton from "@/shared/components/Button";
import TranslatorConceptCard from "./components/TranslatorConceptCard";
import TranslateTab from "./components/TranslateTab";
import MonitorTab from "./components/MonitorTab";
import AdvancedSection from "./components/advanced/AdvancedSection";
import RawJsonPanel from "./components/advanced/RawJsonPanel";
import PipelineView from "./components/advanced/PipelineView";
import type { PipelineStep } from "./components/advanced/PipelineView";
import StreamTransformerAccordion from "./components/advanced/StreamTransformerAccordion";
import TestBenchAccordion from "./components/advanced/TestBenchAccordion";
import CompressionPreviewAccordion from "./components/advanced/CompressionPreviewAccordion";
import { useTranslateDeepLink } from "./hooks/useTranslateDeepLink";
import { useTranslateSession } from "./hooks/useTranslateSession";
import type { AdvancedSlug, RawJsonSeed, TranslatorTab } from "./types";

function pipelineStatus(done: boolean, active: boolean): PipelineStep["status"] {
  if (done) return "done";
  return active ? "active" : "pending";
}

export default function TranslatorPageClient() {
  return (
    <Suspense fallback={<TranslatorLoading />}>
      <TranslatorPageClientInner />
    </Suspense>
  );
}

function TranslatorLoading() {
  const t = useTranslations("translator");
  return <div className="p-8 text-text-muted">{t("loading")}</div>;
}

function TranslatorPageClientInner() {
  const t = useTranslations("translator");
  const tSidebar = useTranslations("sidebar");
  const tHeader = useTranslations("header");
  const [sharedInputContent, setSharedInputContent] = useState("");
  const { state, setTab, setMode, setAdvanced } = useTranslateDeepLink();

  // Lift session to shell so PipelineView can receive real steps
  const session = useTranslateSession();

  // KEA-10222: "see translated JSON" opens the Raw JSON panel on the request the session translated
  // and its output (not the live draft). Each request gets a new id, used as the panel's key, so the
  // editors start from it and stay editable.
  const [rawJsonSeed, setRawJsonSeed] = useState<{ id: number; seed: RawJsonSeed } | null>(null);
  const handleSeeTranslatedJson = useCallback(() => {
    const r = session.result;
    if (!r.translatedJson || !r.request) return;
    const seed: RawJsonSeed = {
      input: r.request.json,
      output: r.translatedJson,
      intermediate: r.intermediateJson,
      sourceFormat: r.request.source,
      targetFormat: r.target,
      path: r.pipelinePath,
    };
    setRawJsonSeed((prev) => ({ id: (prev?.id ?? 0) + 1, seed }));
  }, [session.result]);

  const makeOpenHandler = (slug: AdvancedSlug) => (open: boolean) => {
    if (open) {
      setAdvanced(slug);
    } else if (state.advanced === slug) {
      setAdvanced(null);
    }
  };

  const tr = useCallback(
    (key: string, fallback: string): string => {
      try {
        const v = t(key as Parameters<typeof t>[0]);
        if (v === key || v === `translator.${key}`) return fallback;
        return v as string;
      } catch {
        return fallback;
      }
    },
    [t]
  );

  // Build PipelineStep[] from session.result so PipelineView reflects real state
  const pipelineSteps = useMemo<PipelineStep[]>(() => {
    const r = session.result;
    if (r.status === "idle") return [];

    const steps: PipelineStep[] = [];

    // Step 1 — Client Request (always present once started)
    steps.push({
      id: "1",
      name: tr("pipelineStepClientRequest", "Client Request"),
      description: tr("pipelineStepClientRequestDesc", "Request received in client format"),
      format: r.detected ?? "openai",
      content: sharedInputContent.slice(0, 500),
      status: r.status === "error" ? "error" : "done",
    });

    // Step 2 — Format Detected
    steps.push({
      id: "2",
      name: tr("pipelineStepFormatDetected", "Format Detected"),
      description: tr("pipelineStepFormatDetectedDesc", "Auto-detected source format"),
      format: r.detected ?? null,
      content: r.detected
        ? JSON.stringify({ detectedFormat: r.detected, confidence: "high" }, null, 2)
        : "",
      status: pipelineStatus(Boolean(r.detected), r.status === "translating"),
    });

    // Step 3 — OpenAI Intermediate (only when hub-and-spoke)
    if (r.pipelinePath === "hub-and-spoke") {
      steps.push({
        id: "3",
        name: tr("pipelineStepOpenAIIntermediate", "OpenAI Intermediate"),
        description: tr("pipelineStepOpenAIIntermediateDesc", "Translated to OpenAI hub format"),
        format: "openai",
        content: r.intermediateJson ?? "",
        status: pipelineStatus(Boolean(r.intermediateJson), r.status === "translating"),
      });
    }

    // Step 4 — Provider Format (translated result)
    steps.push({
      id: r.pipelinePath === "hub-and-spoke" ? "4" : "3",
      name: tr("pipelineStepProviderFormat", "Provider Format"),
      description: tr("pipelineStepProviderFormatDesc", "Translated to provider target format"),
      format: r.target,
      content: r.translatedJson ?? "",
      status: pipelineStatus(Boolean(r.translatedJson), r.status === "translating"),
    });

    // Step 5 — Provider Response (only when mode=send and response present)
    if (r.responsePreview !== null) {
      steps.push({
        id: r.pipelinePath === "hub-and-spoke" ? "5" : "4",
        name: tr("pipelineStepProviderResponse", "Provider Response"),
        description: tr("pipelineStepProviderResponseDesc", "Streaming response from provider"),
        format: "openai",
        content: r.responsePreview,
        status: pipelineStatus(r.status === "ok", r.status === "sending"),
      });
    }

    return steps;
  }, [session.result, sharedInputContent, tr]);

  const advancedSlot = (
    <AdvancedSection forceOpenSlug={state.advanced}>
      <RawJsonPanel
        key={rawJsonSeed?.id ?? 0}
        seed={rawJsonSeed?.seed ?? null}
        slug="rawjson"
        forceOpen={state.advanced === "rawjson"}
        onOpenChange={makeOpenHandler("rawjson")}
      />
      <PipelineView
        slug="pipeline"
        forceOpen={state.advanced === "pipeline"}
        onOpenChange={makeOpenHandler("pipeline")}
        pipelineSteps={pipelineSteps.length > 0 ? pipelineSteps : undefined}
      />
      <StreamTransformerAccordion
        forceOpen={state.advanced === "streamtransform"}
        onOpenChange={makeOpenHandler("streamtransform")}
      />
      <TestBenchAccordion
        forceOpen={state.advanced === "testbench"}
        onOpenChange={makeOpenHandler("testbench")}
      />
      <CompressionPreviewAccordion
        forceOpen={state.advanced === "compression"}
        onOpenChange={makeOpenHandler("compression")}
        inputContent={sharedInputContent}
      />
    </AdvancedSection>
  );

  const tabOptions = [
    { value: "translate", label: t("tabTranslate"), icon: "translate" },
    { value: "monitor", label: t("tabMonitor"), icon: "monitoring" },
  ];

  return (
    <SegmentedTabs
      value={state.tab}
      onChange={(v) => setTab(v as TranslatorTab)}
      className="min-w-0 gap-6"
    >
      <PageHeader
        compact
        title={tSidebar("translator")}
        description={tHeader("translatorDescription")}
      />
      <TranslatorConceptCard />

      <AutoFeaturesCard />

      <div className="flex justify-end min-w-0 overflow-x-auto">
        <SegmentedControl
          semantics="tabs"
          options={tabOptions}
          size="md"
          aria-label={t("tabTranslateAriaLabel")}
          className="min-w-max"
        />
      </div>

      <SegmentedPanel value="translate" className="space-y-6">
        <TranslateTab
          forceOpenAdvancedSlug={state.advanced}
          onAdvancedSlugChange={setAdvanced}
          linkMode={state.mode}
          onModeChange={setMode}
          session={session}
          onInputChange={setSharedInputContent}
          onSeeTranslatedJson={handleSeeTranslatedJson}
        />
        {advancedSlot}
      </SegmentedPanel>

      <SegmentedPanel value="monitor">
        <MonitorTab onGoToTranslate={() => setTab("translate")} />
      </SegmentedPanel>
    </SegmentedTabs>
  );
}

function AutoFeaturesCard() {
  const t = useTranslations("translator");
  const [showFeatures, setShowFeatures] = useState(false);

  return (
    <Card className="border-primary/10 bg-primary/5">
      <KitButton
        variant="ghost"
        onClick={() => setShowFeatures((prev) => !prev)}
        aria-expanded={showFeatures}
        aria-controls="auto-features-grid"
        className="h-auto w-full justify-between p-4 text-left"
      >
        <div className="flex items-center gap-2">
          <Icon name="auto_fix_high" size={20} className="text-primary" />
          <h3 className="ci-heading" data-size="sm">
            {t("autoFeaturesTitle")}
          </h3>
          <Badge variant="primary" size="sm">
            {t("autoFeaturesCount")}
          </Badge>
        </div>
        <Icon
          name={showFeatures ? "expand_less" : "expand_more"}
          size={18}
          className="text-text-muted"
        />
      </KitButton>

      {showFeatures && (
        <div
          id="auto-features-grid"
          className="grid grid-cols-1 gap-3 px-4 pb-4 sm:grid-cols-2 lg:grid-cols-4"
          data-testid="auto-features-grid"
        >
          <FeatureChip
            icon="psychology"
            title={t("featureReasoningCache")}
            description={t("featureReasoningCacheDesc")}
            color="purple"
          />
          <FeatureChip
            icon="schema"
            title={t("featureSchemaCoercion")}
            description={t("featureSchemaCoercionDesc")}
            color="blue"
          />
          <FeatureChip
            icon="swap_vert"
            title={t("featureRoleNormalization")}
            description={t("featureRoleNormalizationDesc")}
            color="amber"
          />
          <FeatureChip
            icon="fingerprint"
            title={t("featureToolCallIds")}
            description={t("featureToolCallIdsDesc")}
            color="emerald"
          />
          <FeatureChip
            icon="add_circle"
            title={t("featureMissingToolResponse")}
            description={t("featureMissingToolResponseDesc")}
            color="cyan"
          />
          <FeatureChip
            icon="tune"
            title={t("featureThinkingBudget")}
            description={t("featureThinkingBudgetDesc")}
            color="orange"
          />
          <FeatureChip
            icon="alt_route"
            title={t("featureDirectPaths")}
            description={t("featureDirectPathsDesc")}
            color="pink"
          />
          <FeatureChip
            icon="photo_size_select_large"
            title={t("featureImageMapping")}
            description={t("featureImageMappingDesc")}
            color="indigo"
          />
        </div>
      )}
    </Card>
  );
}

function FeatureChip({
  icon,
  title,
  description,
  color,
}: {
  icon: string;
  title: string;
  description: string;
  color: "purple" | "blue" | "amber" | "emerald" | "cyan" | "orange" | "pink" | "indigo";
}) {
  // Categorical chip accents on the kit chart/status tokens (theme-aware).
  const colorMap = {
    purple: { shell: "border-chart-3/20 bg-chart-3/5", icon: "text-chart-3" },
    blue: { shell: "border-chart-2/20 bg-chart-2/5", icon: "text-chart-2" },
    amber: { shell: "border-warning/20 bg-warning/5", icon: "text-warning" },
    emerald: { shell: "border-chart-4/20 bg-chart-4/5", icon: "text-chart-4" },
    cyan: { shell: "border-info/20 bg-info/5", icon: "text-info" },
    orange: { shell: "border-chart-5/20 bg-chart-5/5", icon: "text-chart-5" },
    pink: { shell: "border-chart-5/20 bg-chart-5/5", icon: "text-chart-5" },
    indigo: { shell: "border-chart-3/20 bg-chart-3/5", icon: "text-chart-3" },
  }[color];

  return (
    <div className={`rounded-lg border p-3 ${colorMap.shell}`} data-testid="feature-chip">
      <div className="mb-1 flex items-center gap-2">
        <Icon name={icon} size={16} className={colorMap.icon} />
        <p className="text-xs font-semibold text-text-main">{title}</p>
      </div>
      <p className="text-xs leading-relaxed text-text-muted">{description}</p>
    </div>
  );
}
