"use client";

import Icon from "@/shared/components/Icon";
import { Alert } from "@omniroute/ui-kit/alert";

import { useState, useEffect, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Progress } from "@omniroute/ui-kit/progress";
import Collapsible from "@/shared/components/Collapsible";
import { Card, Button, Select, Badge } from "@/shared/components";
import Input from "@/shared/components/Input";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";
import { getExampleTemplates, FORMAT_META, FORMAT_OPTIONS } from "../../exampleTemplates";
import { exampleBodyForModel } from "../../exampleBody";
import { useProviderOptions } from "../../hooks/useProviderOptions";
import { useAvailableModels } from "../../hooks/useAvailableModels";
import type { AdvancedAccordionProps } from "../../types";

/**
 * TestBenchAccordion — Refactor of TestBenchMode wrapped in Collapsible.
 *
 * Preserves 100% functional parity with TestBenchMode.tsx:
 * - 8 scenarios (simple-chat, tool-calling, multi-turn, thinking, system-prompt,
 *   streaming, vision, schema-coercion)
 * - runScenario: translate + send per scenario
 * - runAll: sequential execution of all 8
 * - per-scenario re-run
 * - pass/fail/running badges
 * - compatibility % report
 *
 * Wrapped in Collapsible with lazy-render guard (D7).
 * Reuses useProviderOptions("openai") + useAvailableModels() (D12).
 */

/**
 * Strips upstream stack traces, API keys, and Bearer tokens from error messages
 * before they are displayed in the UI (Hard Rule #12).
 */
function sanitizeError(raw: unknown): string {
  const msg = raw instanceof Error ? raw.message : String(raw ?? "");
  return msg
    .replace(/\s+at\s+\/[^\s]+/g, "")
    .replace(/\bsk-[A-Za-z0-9_-]{16,}\b/g, "[REDACTED]")
    .replace(/\bBearer\s+[A-Za-z0-9_.-]+/gi, "Bearer [REDACTED]");
}

const SCENARIOS = [
  { id: "simple-chat", icon: "chat", templateId: "simple-chat" },
  { id: "tool-calling", icon: "build", templateId: "tool-calling" },
  { id: "multi-turn", icon: "forum", templateId: "multi-turn" },
  { id: "thinking", icon: "psychology", templateId: "thinking" },
  { id: "system-prompt", icon: "settings", templateId: "system-prompt" },
  { id: "streaming", icon: "stream", templateId: "streaming" },
  { id: "vision", icon: "image", templateId: "vision" },
  { id: "schema-coercion", icon: "schema", templateId: "schema-coercion" },
];

interface ScenarioResult {
  status: "running" | "pass" | "error";
  latency?: number;
  chunks?: number;
  error?: string;
  httpStatus?: number;
}

type ResultsMap = Record<string, ScenarioResult>;

interface TestBenchAccordionProps extends Omit<AdvancedAccordionProps, "slug"> {
  forceOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function TestBenchContent() {
  const t = useTranslations("translator");

  const translateOrFallback = (key: string, fallback: string): string => {
    try {
      const translated = t(key);
      return translated === key || translated === `translator.${key}` ? fallback : translated;
    } catch {
      return fallback;
    }
  };

  const scenarioLabels: Record<string, string> = {
    "simple-chat": t("scenarioSimpleChat"),
    "tool-calling": t("scenarioToolCalling"),
    "multi-turn": t("scenarioMultiTurn"),
    thinking: t("scenarioThinking"),
    "system-prompt": t("scenarioSystemPrompt"),
    streaming: t("scenarioStreaming"),
    vision: translateOrFallback("scenarioVision", "Vision"),
    "schema-coercion": translateOrFallback("scenarioSchemaCoercion", "Schema Coercion"),
  };

  const templates = useMemo(() => getExampleTemplates(t), [t]);
  const [sourceFormat, setSourceFormat] = useState("claude");
  const { provider, setProvider, providerOptions } = useProviderOptions("openai");
  const { model, setModel, availableModels, pickModelForFormat } = useAvailableModels();
  const [results, setResults] = useState<ResultsMap>({});
  const [runningAll, setRunningAll] = useState(false);

  // Pick a smart default model when source format changes or models finish loading
  useEffect(() => {
    const picked = pickModelForFormat(sourceFormat);
    if (picked) setModel(picked);
  }, [sourceFormat, pickModelForFormat, setModel]);

  const runScenario = async (scenario: { id: string; icon: string; templateId: string }) => {
    setResults((prev) => ({ ...prev, [scenario.id]: { status: "running" } }));

    const start = Date.now();
    try {
      // Find template
      const template = templates.find((item) => item.id === scenario.templateId);
      const formatKey = sourceFormat as keyof typeof template.formats;
      const body = template?.formats[formatKey] || template?.formats.openai;

      if (!body) {
        setResults((prev) => ({
          ...prev,
          [scenario.id]: {
            status: "error",
            error: t("noTemplateForFormat"),
            latency: 0,
          },
        }));
        return;
      }

      // Override model in template body with user-selected model
      const bodyWithModel = exampleBodyForModel(body, model);
      // For Gemini format that uses 'contents' instead of 'messages'
      if ((body as Record<string, unknown>).contents) bodyWithModel.model = model;

      // Step 1: Translate
      const translateRes = await fetch("/api/translator/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step: "direct", sourceFormat, provider, body: bodyWithModel }),
      });
      const translateData = (await translateRes.json()) as {
        success: boolean;
        result?: Record<string, unknown>;
        error?: string;
      };

      if (!translateData.success) {
        setResults((prev) => ({
          ...prev,
          [scenario.id]: {
            status: "error",
            error: t("translationFailed", { error: extractApiErrorMessage(translateData, "") }),
            latency: Date.now() - start,
          },
        }));
        return;
      }

      // Step 2: Send to provider
      const sendRes = await fetch("/api/translator/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, body: translateData.result, sourceFormat }),
      });

      const latency = Date.now() - start;

      if (!sendRes.ok) {
        const errData = (await sendRes.json().catch(() => ({}))) as { error?: string };
        setResults((prev) => ({
          ...prev,
          [scenario.id]: {
            status: "error",
            error: extractApiErrorMessage(
              errData,
              t("errorMessage", { message: `HTTP ${sendRes.status}` })
            ),
            latency,
            httpStatus: sendRes.status,
          },
        }));
        return;
      }

      // Read response to consume stream
      const reader = sendRes.body?.getReader();
      let chunks = 0;
      if (reader) {
        while (true) {
          const { done } = await reader.read();
          if (done) break;
          chunks++;
        }
      }

      setResults((prev) => ({
        ...prev,
        [scenario.id]: { status: "pass", latency: Date.now() - start, chunks },
      }));
    } catch (err) {
      const errorMessage = sanitizeError(err);
      setResults((prev) => ({
        ...prev,
        [scenario.id]: { status: "error", error: errorMessage, latency: Date.now() - start },
      }));
    }
  };

  const handleRunAll = async () => {
    setRunningAll(true);
    setResults({});
    for (const scenario of SCENARIOS) {
      await runScenario(scenario);
    }
    setRunningAll(false);
  };

  const passCount = Object.values(results).filter((r) => r.status === "pass").length;
  const failCount = Object.values(results).filter((r) => r.status === "error").length;
  const totalRun = passCount + failCount;
  const compatibility = totalRun > 0 ? Math.round((passCount / totalRun) * 100) : 0;
  const srcMeta = FORMAT_META[sourceFormat as keyof typeof FORMAT_META] || FORMAT_META.openai;

  return (
    <div className="space-y-5 min-w-0">
      {/* Info Banner */}
      <Alert
        variant="info"
        dismissible={false}
        icon={<Icon name="info" size={18} />}
        title={t("compatibilityTester")}
        description={t("testBenchDescription")}
      />

      {/* Controls */}
      <Card>
        <div className="p-4 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-end gap-4 min-w-0">
            <div className="flex-1 w-full">
              <Select
                label={t("source")}
                value={sourceFormat}
                onChange={(e) => {
                  setSourceFormat(e.target.value);
                  setResults({});
                }}
                options={FORMAT_OPTIONS}
              />
            </div>
            <div className="flex items-center justify-center px-2">
              <Icon name="arrow_forward" size={22} className="text-text-muted" />
            </div>
            <div className="flex-1 w-full">
              <Select
                label={t("targetProvider")}
                value={provider}
                onChange={(e) => {
                  setProvider(e.target.value);
                  setResults({});
                }}
                options={providerOptions}
              />
            </div>
            <Button
              icon="play_arrow"
              onClick={handleRunAll}
              loading={runningAll}
              disabled={runningAll}
              className="w-full sm:w-auto"
            >
              {t("runAllTests")}
            </Button>
          </div>
          <div>
            <div className="relative">
              <Input
                type="text"
                label={t("model")}
                value={model}
                onChange={(e) => setModel(e.target.value)}
                list="testbench-acc-model-suggestions"
                placeholder={t("modelPlaceholder")}
              />
              <datalist id="testbench-acc-model-suggestions">
                {availableModels.map((m) => (
                  <option key={m} value={m} />
                ))}
              </datalist>
            </div>
          </div>
        </div>
      </Card>

      {/* Results summary bar */}
      {totalRun > 0 && (
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <h3 className="ci-heading" data-size="sm">
                  {t("compatibilityReport")}
                </h3>
                <Badge
                  variant={
                    compatibility >= 80 ? "success" : compatibility >= 50 ? "warning" : "error"
                  }
                  size="lg"
                >
                  {compatibility}%
                </Badge>
              </div>
              <div className="flex items-center gap-3 text-xs text-text-muted">
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-success" /> {passCount} {t("passed")}
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-error" /> {failCount} {t("failed")}
                </span>
              </div>
            </div>
            <Progress
              aria-label={t("compatibilityReport")}
              aria-valuetext={`${compatibility}%`}
              value={compatibility}
              tone="success"
              animate={false}
            />
          </div>
        </Card>
      )}

      {/* Scenario cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SCENARIOS.map((scenario) => {
          const result = results[scenario.id];
          const isRunning = result?.status === "running";

          return (
            <Card
              key={scenario.id}
              className={`transition-all ${
                result?.status === "pass"
                  ? "border-success/30"
                  : result?.status === "error"
                    ? "border-error/30"
                    : ""
              }`}
            >
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex items-center justify-center w-9 h-9 rounded-lg ${
                        result?.status === "pass"
                          ? "bg-success/10 text-success"
                          : result?.status === "error"
                            ? "bg-error/10 text-error"
                            : "bg-bg-subtle text-text-muted"
                      }`}
                    >
                      <Icon
                        name={
                          isRunning
                            ? "progress_activity"
                            : result?.status === "pass"
                              ? "check_circle"
                              : result?.status === "error"
                                ? "error"
                                : scenario.icon
                        }
                        size={20}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-main">
                        {scenarioLabels[scenario.id] || scenario.id}
                      </p>
                      <p className="ci-eyebrow" data-size="3xs">
                        {srcMeta.label} →{" "}
                        {providerOptions.find((o) => o.value === provider)?.label || provider}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Result details */}
                {result && result.status !== "running" && (
                  <div
                    className={`rounded-lg p-2 text-xs ${
                      result.status === "pass"
                        ? "bg-success/5 text-success"
                        : "bg-error/5 text-error"
                    }`}
                  >
                    {result.status === "pass" ? (
                      <div className="flex items-center justify-between">
                        <span>{t("passedIconLabel")}</span>
                        <span className="text-text-muted">
                          {result.latency}ms • {result.chunks} {t("chunks")}
                        </span>
                      </div>
                    ) : (
                      <div>
                        <p>❌ {result.error}</p>
                        <p className="text-text-muted mt-0.5">{result.latency}ms</p>
                      </div>
                    )}
                  </div>
                )}

                <Button
                  size="sm"
                  variant={result?.status === "pass" ? "ghost" : "outline"}
                  icon={isRunning ? "progress_activity" : "play_arrow"}
                  onClick={() => runScenario(scenario)}
                  disabled={isRunning || runningAll}
                  className="w-full"
                  aria-label={`${isRunning ? t("running") : result ? t("reRun") : t("runTest")} ${scenarioLabels[scenario.id] || scenario.id}`}
                >
                  {isRunning ? t("running") : result ? t("reRun") : t("runTest")}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default function TestBenchAccordion({ forceOpen, onOpenChange }: TestBenchAccordionProps) {
  const t = useTranslations("translator");

  const translateOrFallback = (key: string, fallback: string): string => {
    try {
      const translated = t(key);
      return translated === key || translated === `translator.${key}` ? fallback : translated;
    } catch {
      return fallback;
    }
  };

  /**
   * Lazy-render guard (D7): Collapsible already gates children behind `open && ...`
   * so children are not rendered when closed. But once the user opens it the first
   * time, we want to keep TestBenchContent mounted even after re-closing (so state
   * like results/runningAll is preserved across open/close cycles).
   *
   * Strategy:
   * - `hasOpened` starts as `forceOpen ?? false`.
   * - We pass a sentinel as children when `!hasOpened`. Because Collapsible only
   *   renders children when open=true, the sentinel mounts on first open → fires
   *   onFirstOpen → `hasOpened` flips to true → TestBenchContent mounts and stays.
   * - When `hasOpened` is true, TestBenchContent renders inside Collapsible.
   *   Collapsible hides it via CSS (via `open &&`) on close, but since hasOpened
   *   is true, it will re-mount on next open with preserved state.
   *
   * Note: Collapsible does not expose onOpenChange, so we call `onOpenChange` prop
   * from the sentinel's mount (first open) and rely on it being optional.
   */
  const [hasOpened, setHasOpened] = useState(forceOpen ?? false);

  return (
    <Collapsible
      title={translateOrFallback("advancedTestBenchTitle", "Test Bench (8 scenarios)")}
      subtitle={translateOrFallback(
        "advancedTestBenchSubtitle",
        "Runs every scenario and reports pass/fail plus compatibility percentage."
      )}
      icon="science"
      defaultOpen={forceOpen ?? false}
      className="w-full"
    >
      {hasOpened ? (
        <TestBenchContent />
      ) : (
        // Sentinel: Collapsible only renders children when open=true.
        // Mounting this means we just opened for the first time.
        <TestBenchAccordionLazyMount
          onFirstOpen={() => {
            setHasOpened(true);
            onOpenChange?.(true);
          }}
        />
      )}
    </Collapsible>
  );
}

/**
 * Sentinel component for the lazy-render guard (D7).
 * Because Collapsible only renders children when open=true, mounting this
 * component signals the first open event. Calls onFirstOpen once on mount.
 */
function TestBenchAccordionLazyMount({ onFirstOpen }: { onFirstOpen: () => void }) {
  useEffect(() => {
    onFirstOpen();
    // Intentionally run only once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
