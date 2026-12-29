"use client";
import { formatUsageCounter } from "@/shared/utils/usageDisplay";

import { classifyHttpLog, isHttpLogError, parseUpstreamHttp } from "@/shared/utils/upstreamHttp";
import { sortRelatedLogs } from "./requestLoggerGroups";

import { useState, useEffect, useMemo, useRef, type ComponentProps } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";
import { Sheet, SheetContent, SheetTitle } from "@omniroute/ui-kit/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@omniroute/ui-kit/tabs";
import JsonTree from "@/shared/components/JsonTree";
import { PROVIDER_COLORS, getProtocolColor, neutralBadge } from "@/shared/constants/colors";
import {
  formatDuration,
  formatApiKeyLabel,
  maskAccount,
  stableAccountSuffix,
  formatBytes,
} from "@/shared/utils/formatting";
import { formatErrorForDisplay, formatReasoningStat } from "@/shared/utils/formatting";
import { useTimestampTitles } from "@/shared/hooks/useTimestampTitles";
import { JsonTreeExpandControls } from "@/shared/components/JsonTreeExpandControls";
import { CallContentProvenanceBadges } from "@/shared/components/CallContentProvenanceBadges";
import { useJsonTreeExpandLevel } from "@/store/jsonTreeExpandStore";
import {
  PayloadSection,
  ConversationContextSection,
  buildPipelinePayloadSections,
  hasConversationTurns,
  isBodySizeLimitOmission,
  useTransientFlag,
} from "@/shared/components/RequestLoggerDetail.sections";
import { getResilienceBadges } from "@/shared/components/requestLoggerResilience";
import { getQuotaBadge } from "@/shared/components/requestLoggerQuota";
import { cn } from "@/shared/utils/cn";
import { computeLogTps, formatLogRate } from "@/shared/utils/logTps";
import Badge from "./Badge";
import Button from "./Button";
import Icon from "./Icon";
import { computeBarRange, type TimelineLog } from "./RequestTimeline.utils";

// HTTP status → kit Badge tone (2xx success, 4xx warning, 5xx error).
function httpStatusTone(status: number) {
  if (status >= 200 && status < 300) return "success" as const;
  if (status >= 400 && status < 500) return "warning" as const;
  if (status >= 500) return "error" as const;
  if (status === 0) return "info" as const;
  return "default" as const;
}

// ─── Copy-all composition ────────────────────────────────────────────────────
// Compose every visible payload section + stream chunk into a single block so
// users can copy the whole request/response transcript with one click instead
// of copying each section individually. Pure function, exported for tests.
type CopyAllSection = { title: string; json: string };
type CopyAllInput = {
  sections: CopyAllSection[];
  streamChunks?: Record<string, string | string[]>;
  legacyResponse?: string | null;
  legacyRequest?: string | null;
  legacyResponseTitle?: string;
  legacyRequestTitle?: string;
};

export function buildCopyAllText({
  sections,
  streamChunks,
  legacyResponse,
  legacyRequest,
  legacyResponseTitle = "Response",
  legacyRequestTitle = "Request",
}: CopyAllInput): string {
  const parts: string[] = [];
  const streamNames: Array<[string, string | string[] | undefined]> = [
    ["provider", streamChunks?.provider],
    ["client", streamChunks?.client],
    ["openai", streamChunks?.openai],
  ];

  for (const [name, value] of streamNames) {
    if (value == null) continue;
    const body = Array.isArray(value) ? value.join("") : String(value);
    if (!body) continue;
    parts.push(`### ${name.toUpperCase()} STREAM\n${body}`);
  }

  for (const section of sections) {
    parts.push(`### ${section.title}\n${section.json}`);
  }

  if (sections.length === 0 && legacyResponse) {
    parts.push(`### ${legacyResponseTitle}\n${legacyResponse}`);
  }
  if (sections.length === 0 && legacyRequest) {
    parts.push(`### ${legacyRequestTitle}\n${legacyRequest}`);
  }

  return parts.join("\n\n---\n\n");
}

// ─── Stream section + Detail Modal ───────────────────────────────────────────────────────────

// Raw stream chunks are captured at the network level (see streamChunks
// capture) with a `[HH:MM:SS.mmm] ` prefix inserted per chunk boundary, which
// can land mid-token inside an SSE event's JSON payload once chunks are
// joined. Strip those markers first so a `data:` line isn't interrupted.
const STREAM_TIMESTAMP_PREFIX = /\[\d{2}:\d{2}:\d{2}\.\d{3}\] /g;

type StreamSegment =
  { type: "text"; value: string } | { type: "json"; value: unknown; raw: string };

// Gemini's own stream-chunk capture concatenates multiple complete JSON
// objects back-to-back with no separator between them ("}{"), unlike the
// SSE blank-line-per-event framing every other provider's capture uses
// here. A `data:` payload can therefore hold several complete top-level
// JSON values, not one -- JSON.parse correctly rejects the whole thing
// ("Unexpected non-whitespace character after JSON") and used to make the
// entire payload fall back to plain text. Recover by scanning bracket/
// string depth to split the payload into individual JSON values instead of
// assuming exactly one JSON.parse per payload; each recovered value renders
// as its own collapsible node.
export function splitConcatenatedJsonValues(payload: string): unknown[] | null {
  const values: unknown[] = [];
  let i = 0;
  const len = payload.length;
  while (i < len) {
    while (i < len && /\s/.test(payload[i])) i++;
    if (i >= len) break;
    const start = i;
    if (payload[i] !== "{" && payload[i] !== "[") return null; // not a bare-value stream
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (; i < len; i++) {
      const ch = payload[i];
      if (inString) {
        if (escaped) escaped = false;
        else if (ch === "\\") escaped = true;
        else if (ch === '"') inString = false;
        continue;
      }
      if (ch === '"') inString = true;
      else if (ch === "{" || ch === "[") depth++;
      else if (ch === "}" || ch === "]") {
        depth--;
        if (depth === 0) {
          i++;
          break;
        }
      }
    }
    if (depth !== 0) return null; // unterminated -- a genuinely incomplete capture, not this case
    try {
      values.push(JSON.parse(payload.slice(start, i)));
    } catch {
      return null;
    }
  }
  return values.length > 1 ? values : null;
}

// Splits a raw joined SSE capture into renderable segments: each `data:`
// line that parses as JSON becomes its own segment (rendered as a
// collapsible tree), everything else (comments, keep-alives, [DONE],
// non-JSON payloads) stays as plain text, byte-identical to the raw capture.
export function parseStreamIntoSegments(joined: string): StreamSegment[] {
  const text = joined.replace(STREAM_TIMESTAMP_PREFIX, "");
  const events = text.split(/(?<=\n\n)/); // keep event boundaries, preserve exact text
  const segments: StreamSegment[] = [];
  for (const event of events) {
    if (!event) continue;
    const dataLines = event
      .split("\n")
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trim());
    const payload = dataLines.join("");
    if (dataLines.length === 0 || !payload || payload === "[DONE]") {
      segments.push({ type: "text", value: event });
      continue;
    }
    try {
      segments.push({ type: "json", value: JSON.parse(payload), raw: event });
    } catch {
      const values = splitConcatenatedJsonValues(payload);
      if (values) {
        for (const value of values) segments.push({ type: "json", value, raw: event });
      } else {
        segments.push({ type: "text", value: event });
      }
    }
  }
  return segments;
}

function StreamSection({ title, sectionId, json, onCopy }) {
  const t = useTranslations("requestLogger.detail");
  const [copied, flashCopied] = useTransientFlag();
  const [open, setOpen] = useState(true);
  const [autoscroll, setAutoscroll] = useState(() => {
    try {
      const v = localStorage.getItem("pref:stream:autoscroll");
      return v == null ? true : v === "1";
    } catch {
      return true;
    }
  });
  // Default to the rendered/parsed view (segments below) -- raw is an
  // explicit opt-in for inspecting exactly what was captured on the wire,
  // timestamp markers and all, when the rendered tree hides something the
  // parser got wrong (e.g. a chunk-boundary split like this PR fixes).
  const [showRaw, setShowRaw] = useState(() => {
    try {
      return localStorage.getItem("pref:stream:raw") === "1";
    } catch {
      return false;
    }
  });
  const ref = useRef(null);
  const resolvedSectionId = sectionId || title;
  const expandLevel = useJsonTreeExpandLevel(resolvedSectionId);
  const segments = useMemo(() => parseStreamIntoSegments(json), [json]);

  const handleCopy = async () => {
    const success = await onCopy();
    if (success !== false) flashCopied();
  };

  useEffect(() => {
    if (!autoscroll || !open) return;
    const el = ref.current;
    if (!el) return;
    // scroll on next animation frame to avoid layout thrash
    requestAnimationFrame(() => {
      try {
        el.scrollTop = el.scrollHeight;
      } catch {}
    });
  }, [json, autoscroll, open]);

  const toggleAutoscroll = () => {
    const next = !autoscroll;
    setAutoscroll(next);
    try {
      localStorage.setItem("pref:stream:autoscroll", next ? "1" : "0");
    } catch {}
  };

  const toggleRaw = () => {
    const next = !showRaw;
    setShowRaw(next);
    try {
      localStorage.setItem("pref:stream:raw", next ? "1" : "0");
    } catch {}
  };

  useTimestampTitles(ref, open);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <h3 className="text-2xs text-text-muted uppercase">{title}</h3>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setOpen((v) => !v)}
            className="size-6 min-h-6 text-text-muted"
            aria-expanded={open}
            aria-label={open ? t("collapse", { title }) : t("expand", { title })}
          >
            <Icon name={open ? "expand_less" : "expand_more"} size={16} />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={toggleRaw}
            title={showRaw ? t("rawViewOn") : t("rawViewOff")}
            aria-label={showRaw ? t("rawViewOn") : t("rawViewOff")}
            className={cn("size-7 min-h-7", showRaw ? "text-primary" : "text-text-muted")}
            aria-pressed={showRaw}
          >
            <Icon name="code" size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={toggleAutoscroll}
            title={autoscroll ? t("autoscrollOn") : t("autoscrollOff")}
            aria-label={autoscroll ? t("autoscrollOn") : t("autoscrollOff")}
            className={cn("size-7 min-h-7", autoscroll ? "text-primary" : "text-text-muted")}
            aria-pressed={autoscroll}
          >
            <Icon name="vertical_align_bottom" size={18} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="h-7 min-h-7 px-2 text-xs text-text-muted"
            aria-label={t("copyTitle", { title })}
          >
            <Icon name={copied ? "check" : "content_copy"} size={14} />
            {copied ? t("copied") : t("copy")}
          </Button>
          {!showRaw && segments.some((s) => s.type === "json") && (
            <JsonTreeExpandControls sectionId={resolvedSectionId} />
          )}
        </div>
      </div>
      {open && (
        <div
          ref={ref}
          className="max-h-150 overflow-x-auto overflow-y-auto rounded-xl border border-border bg-surface-2 p-4 font-mono text-xs leading-relaxed text-text-main"
        >
          {showRaw ? (
            <pre className="whitespace-pre-wrap break-words">{json}</pre>
          ) : (
            segments.map((segment, i) =>
              segment.type === "json" ? (
                <div key={i} className="my-1">
                  <JsonTree
                    value={segment.value}
                    expandDepth={expandLevel}
                    showControls={false}
                    aria-label={title}
                  />
                </div>
              ) : (
                <span key={i} className="whitespace-pre-wrap break-words">
                  {segment.value}
                </span>
              )
            )
          )}
        </div>
      )}
    </div>
  );
}

// ─── Detail Sheet ───────────────────────────────────────────────────────────

type DetailTab = "overview" | "conversation" | "events" | "payloads";

// Each panel scrolls on its own, so the header and the tab strip stay in view and a tab always
// opens at its top.
const TAB_PANEL_CLASS =
  "flex min-h-0 flex-1 flex-col gap-6 overflow-x-hidden overflow-y-auto p-4 sm:p-6";

type StreamChunks = Record<string, string | string[]>;

function getCodexAccountRotation(detail) {
  const sources = [detail?.requestBody, detail?.responseBody];

  for (const source of sources) {
    const meta = source?._omniroute;
    const rotation = meta?.codexAccountRotation;
    if (
      rotation &&
      typeof rotation.initialConnectionId === "string" &&
      typeof rotation.finalConnectionId === "string" &&
      rotation.initialConnectionId !== rotation.finalConnectionId
    ) {
      return rotation;
    }
  }

  return null;
}

function formatConnectionId(value) {
  if (typeof value !== "string" || value.length === 0) return "-";
  return value.length > 8 ? `${value.slice(0, 8)}...` : value;
}

function formatLogAccount(
  account: string | null | undefined,
  connectionId: string | null | undefined,
  emailsVisible: boolean
) {
  if (connectionId && (!account || account === connectionId)) {
    return `#${stableAccountSuffix(connectionId)}`;
  }
  return maskAccount(account, emailsVisible);
}

function getRequestTimeRange(log: TimelineLog & { detailState?: string }) {
  return computeBarRange(
    {
      ...log,
      timestamp: log.timestamp ?? "",
      // Fetched detail state takes precedence over a preview flag retained by the modal merge.
      completed: log.detailState ? log.detailState === "in-memory" : log.completed,
    },
    Date.now()
  );
}

function RequestLogGenerationMetrics({
  generationMs,
  maxOutputGapMs,
  tokens,
}: {
  generationMs?: number | null;
  maxOutputGapMs?: number | null;
  tokens?: { out?: number | null; reasoning?: number | null };
}) {
  const t = useTranslations("requestLogger.detail");
  if (generationMs == null || generationMs <= 0) return null;
  const rate = computeLogTps(tokens?.out, tokens?.reasoning, null, null, generationMs);
  const metrics = [
    { label: t("generationWindow"), value: formatDuration(generationMs) },
    {
      label: t("maxOutputGap"),
      value: maxOutputGapMs == null ? null : formatDuration(maxOutputGapMs),
    },
    {
      label: t("outputRate"),
      value: rate > 0 ? t("outputRateValue", { value: formatLogRate(rate) }) : null,
    },
  ];
  return metrics.map(({ label, value }) =>
    value == null ? null : (
      <div key={label}>
        <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">{label}</div>
        <div className="text-sm font-medium">{value}</div>
      </div>
    )
  );
}

function RelatedAttemptAccount({
  log,
  endMs,
  emailsVisible,
}: {
  log: TimelineLog & { connectionId?: string | null };
  endMs: number;
  emailsVisible: boolean;
}) {
  const locale = useLocale();
  const t = useTranslations("requestLogger.detail");
  const account = formatLogAccount(log.account, log.connectionId, emailsVisible);
  const endedAt = new Date(endMs);
  return (
    <>
      {account !== "-" && <span className="break-all">{account}</span>}
      {isHttpLogError(log) && Number.isFinite(endedAt.getTime()) && (
        <time className="text-text-muted text-3xs" dateTime={endedAt.toISOString()}>
          {t("attemptFailedAt", { time: endedAt.toLocaleTimeString(locale, { hour12: false }) })}
        </time>
      )}
    </>
  );
}

export function RequestLoggerDetailPanel({
  log,
  detail,
  loading,
  debugEnabled,
  emailsVisible = false,
  onClose,
  onCopy,
  onPrevious,
  onNext,
  relatedLogs = [],
  onSelectRelated,
  initialTab = "overview" as DetailTab,
}) {
  const t = useTranslations("requestLogger.detail");
  // #13130: the grid's TTFT column label doubles as the detail-tile label
  // (the key already ships in every locale under requestLogger.columns).
  const tColumns = useTranslations("requestLogger.columns");
  const tEvidence = useTranslations("common.usageEvidence");
  const locale = useLocale();
  const timeZone = useDisplayTimeZone();
  const [selectedTab, setSelectedTab] = useState<DetailTab>(initialTab);
  const timingLog = { ...log, ...detail };
  const { startMs, endMs } = getRequestTimeRange(timingLog);
  const protocolKey = log.sourceFormat || log.provider;
  const protocol = getProtocolColor(protocolKey, log.provider);
  const providerColor =
    PROVIDER_COLORS[log.provider] || neutralBadge((log.provider || "-").toUpperCase());
  const providerLabel = log.providerDisplay || providerColor.label;

  const [unblocking, setUnblocking] = useState(false);
  const [cleared, setCleared] = useState(false);
  const [copiedAll, flashCopiedAll] = useTransientFlag();

  // #7920 gave this component formatErrorForDisplay for structured error objects, but the
  // #8213 combo/cooldown checks below went straight to the raw field and call
  // .toLowerCase() on it — which throws the moment `error` is an object. Same helper,
  // same normalization, one source of truth.
  const errorText = formatErrorForDisplay(detail?.error || log.error) ?? "";
  const isCombo503 =
    log.status === 503 && errorText.toLowerCase().includes("all targets exhausted");
  const isModelCooldown = !isCombo503 && errorText.toLowerCase().includes("cooling down");

  const [unblockAllBusy, setUnblockAllBusy] = useState(false);

  const handleUnblockModel = async () => {
    if (!log.provider || !log.model) return;
    setUnblocking(true);
    try {
      const res = await fetch("/api/resilience/model-cooldowns", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: log.provider, model: log.model }),
      });
      if (res.ok) setCleared(true);
    } catch {
      /* ignore */
    } finally {
      setUnblocking(false);
    }
  };

  const handleUnblockAll = async () => {
    setUnblockAllBusy(true);
    try {
      const res = await fetch("/api/resilience/model-cooldowns", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ all: true }),
      });
      if (res.ok) setCleared(true);
    } catch {
      /* ignore */
    } finally {
      setUnblockAllBusy(false);
    }
  };

  const upstreamHttp = parseUpstreamHttp(detail?.upstreamHttp ?? log.upstreamHttp);
  const providerStatus =
    upstreamHttp?.send?.status ?? detail?.pipelinePayloads?.providerResponse?.status;
  const hasStatusDiscrepancy = providerStatus && providerStatus !== log.status;

  const formatDate = (iso) => {
    if (iso == null) return "\u2014";
    try {
      const d = new Date(iso);
      if (!Number.isFinite(d.getTime())) return "\u2014";
      return d.toLocaleString(locale, {
        timeZone,
        dateStyle: "short",
        timeStyle: "medium",
        hour12: false,
      });
    } catch {
      return "\u2014";
    }
  };

  const toPrettyJson = (payload) => {
    if (payload === null || payload === undefined) return null;
    try {
      return JSON.stringify(payload, null, 2);
    } catch {
      return String(payload);
    }
  };

  const pipelinePayloads = detail?.pipelinePayloads || null;
  const payloadSections = pipelinePayloads
    ? buildPipelinePayloadSections(
        [
          ["clientRawRequest", t("payload.clientRawRequest")],
          ["clientRequest", t("payload.clientRequest")],
          ["openaiRequest", t("payload.openaiRequest")],
          ["providerRequest", t("payload.providerRequest")],
          ["providerResponse", t("payload.providerResponse")],
          ["clientResponse", t("payload.clientResponse")],
          ["error", t("payload.pipelineError")],
        ],
        pipelinePayloads
      )
    : [];
  const requestBodyOmitted = isBodySizeLimitOmission(detail?.requestBody);
  const responseBodyOmitted = isBodySizeLimitOmission(detail?.responseBody);
  const requestJson = detail?.requestBody ? toPrettyJson(detail.requestBody) : null;
  const responseJson = detail?.responseBody ? toPrettyJson(detail.responseBody) : null;
  const streamChunks = (() => {
    if (!debugEnabled || !detail?.pipelinePayloads?.streamChunks) return null;
    let chunks: StreamChunks = detail.pipelinePayloads.streamChunks;
    if (typeof chunks === "string") {
      try {
        chunks = JSON.parse(chunks);
      } catch {
        return null;
      }
    }
    if (chunks && typeof chunks === "object") return chunks;
    return null;
  })();

  // Compose every visible payload section + stream chunk into a single block so
  // users can copy the whole request/response transcript with one click instead
  // of copying each section individually.
  const handleCopyAll = async () => {
    const text = buildCopyAllText({
      sections: payloadSections,
      streamChunks: streamChunks || undefined,
      legacyResponse: payloadSections.length === 0 ? responseJson : null,
      legacyRequest: payloadSections.length === 0 ? requestJson : null,
      legacyResponseTitle: t("responsePayloadLegacy"),
      legacyRequestTitle: t("requestPayloadLegacy"),
    });
    if (!text) return;
    const success = await onCopy(text);
    if (success !== false) flashCopiedAll();
  };
  const detailIssue =
    detail?.detailState === "missing"
      ? t("payloadMissing")
      : detail?.detailState === "corrupt"
        ? t("payloadCorrupt")
        : null;
  const evidence = detail?.usageEvidence ?? log.usageEvidence;
  const tokenStats = {
    totalIn: detail?.tokens?.in ?? log.tokens?.in ?? null,
    totalOut: detail?.tokens?.out ?? log.tokens?.out ?? null,
    cacheRead: detail?.tokens?.cacheRead ?? log.tokens?.cacheRead,
    cacheWrite: detail?.tokens?.cacheWrite ?? log.tokens?.cacheWrite,
    reasoning: detail?.tokens?.reasoning ?? log.tokens?.reasoning,
    reasoningChars: detail?.reasoningChars ?? log.reasoningChars,
    compressed: detail?.tokens?.compressed ?? log.tokens?.compressed,
  };

  const cacheSource = detail?.cacheSource || log.cacheSource || "upstream";
  const cacheSourceLabel = cacheSource === "semantic" ? t("semanticCache") : t("upstreamCache");
  const cacheSourceClassName =
    cacheSource === "semantic"
      ? "bg-success/20 text-success border-success/30"
      : "bg-info/20 text-info border-info/30";
  // resilience badges (flag alone decides, whatever the status).
  const resilienceBadges = getResilienceBadges(
    log.resilienceActions || detail?.resilienceActions || null,
    (key, values) => t(key as never, values as never)
  );
  // #21831: the provider-reported quota window of a rate-limited attempt.
  const quotaBadge = getQuotaBadge(log.quota ?? detail?.quota ?? null, (key, values) =>
    t(key as never, values as never)
  );
  const accountLabel = formatLogAccount(
    detail?.account || log.account,
    detail?.connectionId ?? log.connectionId,
    emailsVisible
  );
  const codexAccountRotation = getCodexAccountRotation(detail);
  // A tab shows only when its section has something to show. While the next request loads its
  // sections are unknown, so the open tab stays put instead of jumping to the overview and back.
  const hasConversation = useMemo(() => hasConversationTurns(detail), [detail]);
  const hasEvents = Boolean(
    streamChunks && (streamChunks.provider || streamChunks.client || streamChunks.openai)
  );
  const tabs: Array<{ value: DetailTab; label: string }> = [
    { value: "overview", label: t("tabOverview") },
    ...(hasConversation || (loading && selectedTab === "conversation")
      ? [{ value: "conversation" as const, label: tColumns("conversation") }]
      : []),
    ...(hasEvents || (loading && selectedTab === "events")
      ? [{ value: "events" as const, label: t("eventStream") }]
      : []),
    { value: "payloads", label: t("tabPayloads") },
  ];
  const activeTab = tabs.some((tab) => tab.value === selectedTab) ? selectedTab : "overview";
  const loadingNotice = (
    <div className="p-8 text-center text-text-muted animate-pulse">{t("loadingDetails")}</div>
  );
  return (
    <Tabs
      value={activeTab}
      onValueChange={(value) => setSelectedTab(value as DetailTab)}
      variant="underline"
      className="min-h-0 flex-1 gap-0"
    >
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 border-b border-border sm:px-6 sm:py-4">
        <div className="flex flex-wrap items-center gap-2 min-w-0 sm:gap-3">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              {timingLog.active ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold bg-warning/20 text-warning border border-warning/30">
                  <span className="inline-block h-3 w-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
                </span>
              ) : classifyHttpLog(log) === "transport_error" ||
                classifyHttpLog(log) === "no_response" ? (
                <Badge variant={classifyHttpLog(log) === "transport_error" ? "error" : "info"}>
                  {t(
                    classifyHttpLog(log) === "transport_error" ? "transportError" : "noHttpResponse"
                  )}
                </Badge>
              ) : log.status === 0 ? (
                <span className="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-success/20 text-success border border-success/30">
                  {t("completed")}
                </span>
              ) : (
                <Badge variant={httpStatusTone(log.status)} className="font-semibold">
                  {log.status}
                </Badge>
              )}
              {hasStatusDiscrepancy && (
                <span className="text-3xs font-semibold px-2 py-0.5 rounded bg-bg-subtle border border-border text-text-muted">
                  {t("upstreamStatus", { status: providerStatus })}
                </span>
              )}
              {upstreamHttp?.role === "logical" && upstreamHttp.omitted > 0 && (
                <Badge variant="info">
                  {t("omittedHttpAttempts", { count: upstreamHttp.omitted })}
                </Badge>
              )}
              {log.method && <span className="font-semibold text-lg">{log.method}</span>}
            </div>
            {hasStatusDiscrepancy && (
              <span className="text-3xs text-warning font-medium mt-0.5">
                {t("statusDiscrepancy", { status: log.status, provider: providerStatus })}
              </span>
            )}
          </div>
          <span className="min-w-0 break-all text-text-muted font-mono text-sm self-center ml-2">
            {log.path}
          </span>
          {log.id && (
            <span className="min-w-0 break-all text-3xs text-text-muted/50 font-mono self-center ml-2 px-1.5 py-0.5 rounded bg-bg-subtle border border-border/40 select-all">
              {log.id}
            </span>
          )}
          {log.correlationId && (
            <span
              className="min-w-0 break-all text-3xs text-text-muted/50 font-mono self-center ml-2 px-1.5 py-0.5 rounded bg-bg-subtle border border-border/40 select-all"
              title={t("correlationId")}
            >
              {t("correlationIdValue", { id: log.correlationId })}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopyAll}
            className="text-text-muted"
            aria-label={t("copyAll")}
            title={t("copyAll")}
          >
            <Icon name={copiedAll ? "check" : "content_copy"} size={16} />
            <span className="text-xs font-medium">{copiedAll ? t("copiedAll") : t("copyAll")}</span>
          </Button>
          {/* Only rendered when a caller actually wires up navigation (RequestLoggerV2's
              list view) — a caller with no ordered-list context to navigate through
              (conversations page, RequestTimeline) passes neither, so there's nothing
              to show instead of a permanently-disabled dead button. */}
          {(onPrevious || onNext) && (
            <>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={onPrevious}
                disabled={!onPrevious}
                className="text-text-muted"
                aria-label={t("previousRequest")}
              >
                <Icon name="chevron_left" size={18} />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={onNext}
                disabled={!onNext}
                className="text-text-muted"
                aria-label={t("nextRequest")}
              >
                <Icon name="chevron_right" size={18} />
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            className="text-text-muted"
            aria-label={t("close")}
          >
            <Icon name="close" />
          </Button>
        </div>
      </div>
      <TabsList
        aria-label={t("ariaLabel")}
        className="w-full shrink-0 overflow-x-auto px-2 pb-px sm:px-4"
      >
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="overview" className={TAB_PANEL_CLASS}>
        {/* Metadata Grid */}
        {timingLog.active ? (
          <div className="flex flex-wrap gap-4 p-4 bg-bg-subtle rounded-xl border border-border">
            <div className="min-w-[140px] flex-1">
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("startedAt")}
              </div>
              <div className="text-sm font-medium">{formatDate(startMs)}</div>
            </div>
            <div className="min-w-[100px] flex-1">
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("duration")}
              </div>
              <div className="text-sm font-medium">{formatDuration(timingLog.duration)}</div>
            </div>
            <div className="min-w-[100px] flex-1">
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("addedWait")}
              </div>
              <div className="text-sm font-medium">
                {typeof log.addedWaitMs === "number" && log.addedWaitMs > 0
                  ? `${formatDuration(log.addedWaitMs)}${log.addedWaitCause ? ` (${log.addedWaitCause})` : ""}`
                  : "—"}
              </div>
            </div>
            <div className="min-w-[140px] flex-1">
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("model")}
              </div>
              <div className="text-sm font-medium text-primary font-mono">{log.model}</div>
            </div>
            <div className="min-w-[120px] flex-1">
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("provider")}
              </div>
              <span
                className="inline-block px-2.5 py-1 rounded text-3xs font-semibold uppercase"
                style={{ backgroundColor: providerColor.bg, color: providerColor.text }}
              >
                {providerLabel}
              </span>
            </div>
            <div className="min-w-[120px] flex-1">
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("account")}
              </div>
              <div className="text-sm font-medium">{accountLabel}</div>
            </div>
          </div>
        ) : (
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-bg-subtle rounded-xl border border-border"
            data-testid="request-log-metadata-grid"
          >
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("startedAt")}
              </div>
              <div className="text-sm font-medium">{formatDate(startMs)}</div>
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("endedAt")}
              </div>
              <div className="text-sm font-medium">{formatDate(endMs)}</div>
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("duration")}
              </div>
              <div className="text-sm font-medium">{formatDuration(timingLog.duration)}</div>
            </div>
            {typeof (detail?.artifactSizeBytes ?? log.artifactSizeBytes) === "number" && (
              <div className="min-w-0">
                <div
                  className="text-3xs text-text-muted uppercase tracking-wider mb-1 truncate"
                  title={t("artifactSize")}
                >
                  {t("artifactSize")}
                </div>
                <div className="text-sm font-medium font-mono text-primary truncate">
                  {formatBytes(detail?.artifactSizeBytes ?? log.artifactSizeBytes)}
                </div>
              </div>
            )}
            {typeof log.ttft === "number" && log.ttft > 0 && (
              <div>
                <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                  {tColumns("ttft")}
                </div>
                <div className="text-sm font-medium">{formatDuration(log.ttft)}</div>
              </div>
            )}
            <RequestLogGenerationMetrics
              generationMs={timingLog.generationMs}
              maxOutputGapMs={timingLog.maxOutputGapMs}
              tokens={timingLog.tokens}
            />
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("input")}
              </div>
              <div className="flex flex-wrap items-center gap-1.5" data-testid="token-group-input">
                <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-xs font-semibold">
                  {t("totalIn", {
                    value: formatUsageCounter(tokenStats.totalIn, evidence?.input, tEvidence),
                  })}
                </span>
                <span className="px-2 py-0.5 rounded bg-info/20 text-info text-xs font-semibold">
                  {t("cacheRead", {
                    value: formatUsageCounter(tokenStats.cacheRead, evidence?.cacheRead, tEvidence),
                  })}
                </span>
                <span className="px-2 py-0.5 rounded bg-warning/20 text-warning text-xs font-semibold">
                  {t("cacheWrite", {
                    value: formatUsageCounter(
                      tokenStats.cacheWrite,
                      evidence?.cacheCreation,
                      tEvidence
                    ),
                  })}
                </span>
                {tokenStats.compressed != null &&
                  tokenStats.compressed > 0 &&
                  (() => {
                    const fromTokens = tokenStats.compressed + Math.max(0, tokenStats.totalIn);
                    const saved = Math.min(tokenStats.compressed, fromTokens);
                    const pct =
                      fromTokens > 0
                        ? Math.max(0, Math.min(100, Math.round((saved / fromTokens) * 100)))
                        : 100;
                    return (
                      <span className="px-2 py-0.5 rounded bg-chart-3/20 text-chart-3-ink text-xs font-semibold">
                        {t("compressed", {
                          from: fromTokens.toLocaleString(),
                          to: Math.max(0, tokenStats.totalIn).toLocaleString(),
                          percent: pct,
                        })}
                      </span>
                    );
                  })()}
              </div>
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("output")}
              </div>
              <div className="flex flex-wrap items-center gap-1.5" data-testid="token-group-output">
                <span className="px-2 py-0.5 rounded bg-success/20 text-success text-xs font-semibold">
                  {t("totalOut", {
                    value: formatUsageCounter(tokenStats.totalOut, evidence?.output, tEvidence),
                  })}
                </span>
                <span className="px-2 py-0.5 rounded bg-chart-3/20 text-chart-3-ink text-xs font-semibold">
                  {t("reasoning", { value: formatReasoningStat(tokenStats, t) })}
                </span>
              </div>
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("model")}
              </div>
              <div className="text-sm font-medium text-primary font-mono">{log.model}</div>
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("requestedModel")}
              </div>
              <div
                className={`text-sm font-medium font-mono ${
                  (detail?.requestedModel || log.requestedModel) &&
                  (detail?.requestedModel || log.requestedModel) !== log.model
                    ? "text-warning"
                    : "text-text-muted"
                }`}
              >
                {detail?.requestedModel || log.requestedModel || "\u2014"}
              </div>
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("provider")}
              </div>
              <span
                className="inline-block px-2.5 py-1 rounded text-3xs font-semibold uppercase"
                style={{ backgroundColor: providerColor.bg, color: providerColor.text }}
              >
                {providerLabel}
              </span>
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("requestProtocol")}
              </div>
              <span
                className="inline-block px-2.5 py-1 rounded text-3xs font-semibold uppercase"
                style={{ backgroundColor: protocol.bg, color: protocol.text }}
              >
                {protocol.label}
              </span>
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("cacheSource")}
              </div>
              <span
                className={`inline-block px-2.5 py-1 rounded text-3xs font-semibold border ${cacheSourceClassName}`}
              >
                {cacheSourceLabel}
              </span>
              {resilienceBadges.map((badge) => (
                <span key={badge.key} title={badge.title}>
                  {badge.label}
                </span>
              ))}
              {quotaBadge && (
                <span key={quotaBadge.key} title={quotaBadge.title}>
                  {quotaBadge.label}
                </span>
              )}
            </div>
            <CallContentProvenanceBadges
              hasContent={detail?.hasContent ?? log.hasContent}
              usageProvenance={detail?.usageProvenance ?? log.usageProvenance}
            />
            {(detail?.modelPinned || log.modelPinned) && (
              <div>
                <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                  {t("modelPinning")}
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-3xs font-semibold bg-chart-3/15 text-chart-3-ink border border-chart-3/25">
                  <Icon name="push_pin" size={12} />
                  {t("activeModelPinning")}
                </span>
              </div>
            )}
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("account")}
              </div>
              <div className="text-sm font-medium">{accountLabel}</div>
              {codexAccountRotation && (
                <div className="mt-1 text-3xs text-warning font-mono">
                  {t("rotated", {
                    initial: formatConnectionId(codexAccountRotation.initialConnectionId),
                    final: formatConnectionId(codexAccountRotation.finalConnectionId),
                  })}
                </div>
              )}
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("apiKey")}
              </div>
              <div
                className="text-sm font-medium"
                title={
                  detail?.apiKeyName ||
                  detail?.apiKeyId ||
                  log.apiKeyName ||
                  log.apiKeyId ||
                  t("noApiKey")
                }
              >
                {formatApiKeyLabel(
                  detail?.apiKeyName || log.apiKeyName,
                  detail?.apiKeyId || log.apiKeyId
                )}
              </div>
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {t("combo")}
              </div>
              {detail?.comboName || log.comboName ? (
                <span className="inline-block px-2.5 py-1 rounded-full text-3xs font-semibold bg-chart-3/20 text-chart-3-ink border border-chart-3/30">
                  {detail?.comboName || log.comboName}
                </span>
              ) : (
                <div className="text-sm text-text-muted">{"\u2014"}</div>
              )}
            </div>
            <div>
              <div className="text-3xs text-text-muted uppercase tracking-wider mb-1">
                {tColumns("conversation")}
              </div>
              {detail?.sessionTag || log.sessionTag ? (
                <div
                  className="text-sm font-mono select-all"
                  title={detail?.sessionTag || log.sessionTag}
                >
                  {(detail?.sessionTag || log.sessionTag).slice(0, 20)}
                  {"\u2026"}
                </div>
              ) : (
                <div className="text-sm text-text-muted">{"\u2014"}</div>
              )}
            </div>
          </div>
        )}

        {/* Error Message */}
        {(detail?.error || log.error) && (
          <div className="p-4 rounded-xl bg-error/10 border border-error/30">
            <div className="flex items-center justify-between mb-1">
              <div className="text-3xs text-error uppercase tracking-wider font-semibold">
                {t("error")}
              </div>
              {isCombo503 && !cleared && (
                <Button
                  variant="warning"
                  size="sm"
                  onClick={handleUnblockAll}
                  disabled={unblockAllBusy}
                  className="h-7 min-h-7 px-2.5 text-3xs"
                >
                  <Icon name="lock_open" size={12} />
                  {unblockAllBusy ? "..." : t("unblockAll")}
                </Button>
              )}
              {isCombo503 && cleared && (
                <span className="flex items-center gap-1 px-2.5 py-1 text-3xs font-medium rounded-lg bg-success/10 border border-success/30 text-success">
                  <Icon name="check" size={10} />
                  {t("cleared")}
                </span>
              )}
              {isModelCooldown && !cleared && (
                <Button
                  variant="warning"
                  size="sm"
                  onClick={handleUnblockModel}
                  disabled={unblocking}
                  className="h-7 min-h-7 px-2.5 text-3xs"
                >
                  <Icon name="lock_open" size={12} />
                  {unblocking ? "..." : t("unblock")}
                </Button>
              )}
              {isModelCooldown && cleared && (
                <span className="flex items-center gap-1 px-2.5 py-1 text-3xs font-medium rounded-lg bg-success/10 border border-success/30 text-success">
                  <Icon name="check" size={10} />
                  {t("cleared")}
                </span>
              )}
            </div>
            <div className="text-sm text-error font-mono whitespace-pre-wrap break-words">
              {formatErrorForDisplay(detail?.error || log.error)}
            </div>
          </div>
        )}

        {/* Related Requests (same correlation ID) */}
        {relatedLogs.length > 1 && (
          <div className="p-4 rounded-xl bg-bg-subtle border border-border">
            <div className="text-3xs text-text-muted uppercase tracking-wider mb-2 font-semibold">
              {t("relatedRequests", { count: relatedLogs.length })}
            </div>
            <div className="flex flex-col gap-1">
              {sortRelatedLogs(relatedLogs, (row) => getRequestTimeRange(row).startMs).map((r) => {
                const isCurrent = r.id === log.id;
                const { startMs, endMs } = getRequestTimeRange(r);
                return (
                  <Button
                    key={r.id}
                    variant="ghost"
                    size="sm"
                    onClick={() => !isCurrent && onSelectRelated?.(r)}
                    disabled={isCurrent}
                    aria-current={isCurrent ? "true" : undefined}
                    className={cn(
                      "h-auto w-full flex-wrap justify-start gap-2 whitespace-normal px-2 py-1.5 text-left text-xs",
                      isCurrent && "border border-primary/30 bg-primary/10 disabled:opacity-100"
                    )}
                  >
                    <Badge
                      size="sm"
                      variant={
                        r.active
                          ? "default"
                          : classifyHttpLog(r) === "transport_error"
                            ? "error"
                            : httpStatusTone(r.status)
                      }
                      className="min-w-[28px] justify-center text-3xs font-semibold"
                    >
                      {classifyHttpLog(r) === "transport_error"
                        ? t("transportError")
                        : classifyHttpLog(r) === "no_response"
                          ? t("noHttpResponse")
                          : r.status || "..."}
                    </Badge>
                    <span className="break-all font-mono text-text-muted">{r.id}</span>
                    <span className="text-text-muted">{r.model}</span>
                    <RelatedAttemptAccount log={r} endMs={endMs} emailsVisible={emailsVisible} />
                    <span className="text-text-muted text-3xs">
                      {Number.isFinite(startMs)
                        ? new Date(startMs).toLocaleTimeString(locale, { hour12: false, timeZone })
                        : "—"}
                    </span>
                    <span className="text-text-muted ml-auto">{formatDuration(r.duration)}</span>
                    {isCurrent && (
                      <span className="text-3xs text-primary font-semibold ml-1">
                        {t("current")}
                      </span>
                    )}
                  </Button>
                );
              })}
            </div>
          </div>
        )}

        {detailIssue && (
          <div className="p-4 rounded-xl bg-warning/10 border border-warning/30">
            <div className="text-3xs text-warning uppercase tracking-wider mb-1 font-semibold">
              {t("detailStatus")}
            </div>
            <div className="text-sm text-warning">{detailIssue}</div>
          </div>
        )}

        {loading && loadingNotice}
      </TabsContent>

      <TabsContent value="conversation" className={TAB_PANEL_CLASS}>
        {loading ? (
          loadingNotice
        ) : (
          <ConversationContextSection key={log.id} log={log} detail={detail} />
        )}
      </TabsContent>

      <TabsContent value="events" className={TAB_PANEL_CLASS}>
        {loading ? (
          loadingNotice
        ) : (
          <>
            {streamChunks && streamChunks.provider && (
              <StreamSection
                title={t("providerEventStream")}
                sectionId="providerEventStream"
                json={
                  Array.isArray(streamChunks.provider)
                    ? streamChunks.provider.join("")
                    : String(streamChunks.provider)
                }
                onCopy={() =>
                  onCopy(
                    Array.isArray(streamChunks.provider)
                      ? streamChunks.provider.join("")
                      : String(streamChunks.provider)
                  )
                }
              />
            )}

            {streamChunks && streamChunks.client && (
              <StreamSection
                title={t("clientEventStream")}
                sectionId="clientEventStream"
                json={
                  Array.isArray(streamChunks.client)
                    ? streamChunks.client.join("")
                    : String(streamChunks.client)
                }
                onCopy={() =>
                  onCopy(
                    Array.isArray(streamChunks.client)
                      ? streamChunks.client.join("")
                      : String(streamChunks.client)
                  )
                }
              />
            )}

            {streamChunks &&
              streamChunks.openai &&
              !streamChunks.provider &&
              !streamChunks.client && (
                <StreamSection
                  title={t("eventStream")}
                  sectionId="eventStream"
                  json={
                    Array.isArray(streamChunks.openai)
                      ? streamChunks.openai.join("")
                      : String(streamChunks.openai)
                  }
                  onCopy={() =>
                    onCopy(
                      Array.isArray(streamChunks.openai)
                        ? streamChunks.openai.join("")
                        : String(streamChunks.openai)
                    )
                  }
                />
              )}
          </>
        )}
      </TabsContent>

      <TabsContent value="payloads" className={TAB_PANEL_CLASS}>
        {loading ? (
          loadingNotice
        ) : (
          <>
            {payloadSections.length > 0 &&
              payloadSections.map((section) => (
                <PayloadSection
                  key={section.key}
                  title={section.title}
                  sectionId={section.key}
                  json={section.json}
                  notice={section.notice}
                  onCopy={() => onCopy(section.json)}
                />
              ))}

            {payloadSections.length === 0 && responseJson && (
              <PayloadSection
                title={t("responsePayloadLegacy")}
                sectionId="responsePayloadLegacy"
                json={responseJson}
                notice={responseBodyOmitted}
                onCopy={() => onCopy(responseJson)}
              />
            )}

            {payloadSections.length === 0 && requestJson && (
              <PayloadSection
                title={t("requestPayloadLegacy")}
                sectionId="requestPayloadLegacy"
                json={requestJson}
                notice={requestBodyOmitted}
                onCopy={() => onCopy(requestJson)}
              />
            )}

            {payloadSections.length === 0 && !requestJson && !responseJson && !loading && (
              <div className="p-6 text-center text-text-muted">
                <Icon name="info" size={32} className="mb-2 block opacity-40" />
                <p className="text-sm">{t("noPayload")}</p>
                <p className="text-xs mt-1">{t("detailedPayloadInfo")}</p>
              </div>
            )}
          </>
        )}
      </TabsContent>
    </Tabs>
  );
}

/**
 * The request detail on the kit Sheet. Escape, the click outside, the focus trap and the body
 * scroll lock are Radix Dialog's; the parent mounts this only while a request is selected.
 */
export default function RequestLoggerDetail(
  props: ComponentProps<typeof RequestLoggerDetailPanel>
) {
  const { onClose } = props;
  const t = useTranslations("requestLogger.detail");
  // Radix only refocuses its own SheetTrigger, which this controlled panel never has. Return to
  // the row without scrolling: closing must not move the list underneath (#9154).
  const openerRef = useRef<HTMLElement | null>(null);

  return (
    <Sheet
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <SheetContent
        side="right"
        showClose={false}
        aria-describedby={undefined}
        className="w-full max-w-225"
        onOpenAutoFocus={() => {
          const active = document.activeElement;
          openerRef.current = active instanceof HTMLElement ? active : null;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          const opener = openerRef.current;
          openerRef.current = null;
          if (opener?.isConnected) opener.focus({ preventScroll: true });
        }}
      >
        <SheetTitle className="ci-sr-only">{t("ariaLabel")}</SheetTitle>
        <RequestLoggerDetailPanel {...props} />
      </SheetContent>
    </Sheet>
  );
}
