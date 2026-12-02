"use client";

import Icon from "@/shared/components/Icon";
import { Spinner } from "@/shared/components/Loading";
/**
 * ModelRow — Issue #3501 Phase 1e
 *
 * Extracted from ProviderDetailPageClient.tsx. Contains:
 *   - ModelSourceBadge (tiny utility)
 *   - ModelVisibilityToolbar (filter/test toolbar)
 *   - ModelRow (catalog model row with compat controls)
 *
 * Leaf component: imports from shared, leaf helpers, and sibling components.
 * Never imports from ProviderDetailPageClient.
 */
import React, { useState, useRef, useEffect } from "react";
import {
  getModelCatalogSourceLabel,
  normalizeModelCatalogSource,
} from "@/shared/utils/modelCatalogSearch";
import { providerText } from "../providerPageHelpers";
import { Input as KitInput } from "@omniroute/ui-kit/input";
import { Badge, Button, Checkbox, FilterPills } from "@/shared/components";
import ModelComboBadge from "./ModelComboBadge";
import ModelCompatPopover from "./ModelCompatPopover";
import {
  ContextWindowOverrideEditButton,
  ContextWindowOverrideField,
  useContextWindowOverrideEditor,
} from "./ContextWindowOverrideEditor";
import ModelEndpointTagsEditor, { type ModelEndpointEditorInfo } from "./ModelEndpointTagsEditor";

// ---------------------------------------------------------------------------
// Shared prop types
// ---------------------------------------------------------------------------

/** PATCH fields for provider model compat (matches API + `ModelCompatPerProtocol` shape). */
export type ModelCompatSavePatch = {
  normalizeToolCallId?: boolean;
  preserveOpenAIDeveloperRole?: boolean;
  upstreamHeaders?: Record<string, string>;
  compatByProtocol?: Record<
    string,
    {
      normalizeToolCallId?: boolean;
      preserveOpenAIDeveloperRole?: boolean;
      upstreamHeaders?: Record<string, string>;
    }
  >;
  isHidden?: boolean;
};

// ---------------------------------------------------------------------------
// ModelSourceBadge
// ---------------------------------------------------------------------------

type ModelSourceBadgeTone = {
  variant?: "default" | "info" | "success" | "warning";
  tone?: "chart-3";
};

function getModelSourceBadgeTone(source?: string): ModelSourceBadgeTone {
  switch (normalizeModelCatalogSource(source)) {
    case "imported":
      return { variant: "info" };
    case "custom":
      return { variant: "success" };
    case "fallback":
      return { variant: "warning" };
    case "alias":
      return { tone: "chart-3" };
    case "system":
    default:
      return { variant: "default" };
  }
}

export function ModelSourceBadge({ source }: { source?: string }) {
  return (
    <Badge
      size="sm"
      {...getModelSourceBadgeTone(source)}
      className="shrink-0 whitespace-nowrap uppercase"
    >
      {getModelCatalogSourceLabel(source)}
    </Badge>
  );
}

// ---------------------------------------------------------------------------
// ModelVisibilityToolbar
// ---------------------------------------------------------------------------

export type ModelModalityFilter = "all" | "images" | "videos" | "audio" | "others";
export type ModelSourceFilter = "all" | "mcp" | "api";

export interface ModelVisibilityToolbarProps {
  t: ((key: string, values?: Record<string, unknown>) => string) & {
    has?: (key: string) => boolean;
  };
  filterValue: string;
  onFilterChange: (value: string) => void;
  activeCount: number;
  totalCount: number;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  selectAllDisabled?: boolean;
  deselectAllDisabled?: boolean;
  onTestAll?: () => void;
  testingAll?: boolean;
  testProgress?: { done: number; total: number } | null;
  visibilityFilter?: "all" | "visible" | "hidden";
  onVisibilityFilterChange?: (filter: "all" | "visible" | "hidden") => void;
  autoHideFailed?: boolean;
  onAutoHideFailedChange?: (v: boolean) => void;
  freeFilter?: "all" | "free" | "paid";
  onFreeFilterChange?: (filter: "all" | "free" | "paid") => void;
  sortFreeFirst?: boolean;
  onSortFreeFirstChange?: (v: boolean) => void;
  /** Media modality pills (Higgsfield dual-auth / media catalogs). */
  modalityFilter?: ModelModalityFilter;
  onModalityFilterChange?: (filter: ModelModalityFilter) => void;
  /** Dual-auth source pills: MCP vs API routing prefixes. */
  sourceFilter?: ModelSourceFilter;
  onSourceFilterChange?: (filter: ModelSourceFilter) => void;
}

function ToolbarFilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
      <span className="shrink-0 text-3xs font-medium uppercase tracking-wide text-text-muted">
        {label}
      </span>
      {children}
    </div>
  );
}

export function ModelVisibilityToolbar({
  t,
  filterValue,
  onFilterChange,
  activeCount,
  totalCount,
  onSelectAll,
  onDeselectAll,
  selectAllDisabled,
  deselectAllDisabled,
  onTestAll,
  testingAll,
  testProgress,
  visibilityFilter,
  onVisibilityFilterChange,
  autoHideFailed,
  onAutoHideFailedChange,
  freeFilter,
  onFreeFilterChange,
  sortFreeFirst,
  onSortFreeFirstChange,
  modalityFilter,
  onModalityFilterChange,
  sourceFilter,
  onSourceFilterChange,
}: ModelVisibilityToolbarProps) {
  const showModality = modalityFilter !== undefined && !!onModalityFilterChange;
  const showSource = sourceFilter !== undefined && !!onSourceFilterChange;

  const bulkActions = (
    <div className="flex flex-wrap items-center gap-1.5">
      {onTestAll && (
        <Button
          size="sm"
          variant="outline"
          icon="science"
          loading={!!testingAll}
          onClick={onTestAll}
          disabled={testingAll}
          title={providerText(t, "testAllModels", "Test all")}
        >
          <span>
            {testingAll && testProgress
              ? providerText(t, "testingAllModels", "Testing {done}/{total}", testProgress)
              : providerText(t, "testAllModels", "Test all")}
          </span>
        </Button>
      )}
      <Button
        size="sm"
        variant="outline"
        icon="visibility"
        onClick={onSelectAll}
        disabled={selectAllDisabled}
        title={providerText(t, "showAllModelsAction", "Show all")}
      >
        <span>{providerText(t, "showAllModelsAction", "Show all")}</span>
      </Button>
      <Button
        size="sm"
        variant="outline"
        icon="visibility_off"
        onClick={onDeselectAll}
        disabled={deselectAllDisabled}
        title={providerText(t, "hideAllModels", "Hide all")}
      >
        <span>{providerText(t, "hideAllModels", "Hide all")}</span>
      </Button>
      <span className="ml-auto whitespace-nowrap text-xs text-text-muted sm:ml-0">
        {providerText(t, "modelsActiveCount", "{active}/{total} active", {
          active: activeCount,
          total: totalCount,
        })}
      </span>
    </div>
  );

  return (
    <div className="mb-3 flex flex-col gap-1.5">
      {/* Row 1: search + visibility/pricing + sort toggles */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <div className="w-full min-w-0 flex-1 sm:w-auto sm:min-w-[200px] sm:max-w-xs">
          <KitInput
            type="text"
            size="sm"
            value={filterValue}
            onChange={(e) => onFilterChange(e.target.value)}
            placeholder={providerText(t, "filterModels", "Filter models…")}
            aria-label={providerText(t, "filterModels", "Filter models…")}
            leadingIcon={<Icon name="search" size={15} />}
            className="text-xs"
          />
        </div>
        {visibilityFilter !== undefined && onVisibilityFilterChange && (
          <ToolbarFilterGroup label={providerText(t, "visibilityFilterShort", "Visibility")}>
            <FilterPills
              className="w-auto"
              aria-label={providerText(t, "visibilityFilterLabel", "Filter by visibility")}
              options={[
                { value: "all", label: providerText(t, "showAllModels", "All") },
                { value: "visible", label: providerText(t, "showVisibleOnly", "Visible") },
                { value: "hidden", label: providerText(t, "showHiddenOnly", "Hidden") },
              ]}
              value={visibilityFilter}
              onChange={(v) => onVisibilityFilterChange(v as "all" | "visible" | "hidden")}
            />
          </ToolbarFilterGroup>
        )}
        {freeFilter !== undefined && onFreeFilterChange && (
          <ToolbarFilterGroup label={providerText(t, "freeFilterShort", "Pricing")}>
            <FilterPills
              className="w-auto"
              aria-label={providerText(t, "freeFilterLabel", "Filter by pricing")}
              options={[
                { value: "all", label: providerText(t, "freeFilterAll", "All") },
                { value: "free", label: providerText(t, "freeFilterFreeOnly", "Free") },
                { value: "paid", label: providerText(t, "freeFilterPaidOnly", "Paid") },
              ]}
              value={freeFilter}
              onChange={(v) => onFreeFilterChange(v as "all" | "free" | "paid")}
            />
          </ToolbarFilterGroup>
        )}
        {(onSortFreeFirstChange || onAutoHideFailedChange) && (
          <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto">
            {onSortFreeFirstChange && (
              <Button
                size="sm"
                variant={sortFreeFirst ? "secondary" : "outline"}
                icon="sort"
                onClick={() => onSortFreeFirstChange(!sortFreeFirst)}
                aria-pressed={!!sortFreeFirst}
                title={providerText(t, "sortFreeFirst", "Free first")}
              >
                <span>{providerText(t, "sortFreeFirst", "Free first")}</span>
              </Button>
            )}
            {onAutoHideFailedChange && (
              <span
                className="inline-flex"
                title={providerText(
                  t,
                  "autoHideFailedHint",
                  "When enabled, Test all hides non-transient failures from public catalogs such as /v1/models. Single-model tests never auto-hide."
                )}
              >
                <Checkbox
                  checked={autoHideFailed ?? false}
                  onChange={(e) => onAutoHideFailedChange(e.target.checked)}
                  label={
                    <span className="text-xs text-text-muted">
                      {providerText(t, "hideFailedAuto", "Auto-hide failed")}
                    </span>
                  }
                />
              </span>
            )}
          </div>
        )}
      </div>

      {/* Row 2: modality/source (dual-auth) + bulk actions — one scannable strip */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        {showModality && (
          <ToolbarFilterGroup label={providerText(t, "modalityFilterShort", "Modality")}>
            <FilterPills
              className="w-auto"
              aria-label={providerText(t, "modalityFilterLabel", "Filter by modality")}
              options={[
                { value: "all", label: providerText(t, "modalityFilterAll", "All") },
                { value: "images", label: providerText(t, "modalityFilterImages", "Images") },
                { value: "videos", label: providerText(t, "modalityFilterVideos", "Videos") },
                { value: "audio", label: providerText(t, "modalityFilterAudio", "Audio") },
                { value: "others", label: providerText(t, "modalityFilterOthers", "Others") },
              ]}
              value={modalityFilter}
              onChange={(v) => onModalityFilterChange(v as ModelModalityFilter)}
            />
          </ToolbarFilterGroup>
        )}
        {showModality && showSource && (
          <span className="hidden h-4 w-px bg-border sm:block" aria-hidden />
        )}
        {showSource && (
          <ToolbarFilterGroup label={providerText(t, "sourceFilterShort", "Source")}>
            <FilterPills
              className="w-auto"
              aria-label={providerText(t, "sourceFilterLabel", "Filter by source")}
              options={[
                { value: "all", label: providerText(t, "sourceFilterAll", "All") },
                {
                  value: "mcp",
                  label: providerText(t, "sourceFilterMcp", "MCP"),
                  tone: "info",
                },
                {
                  value: "api",
                  label: providerText(t, "sourceFilterApi", "API"),
                },
              ]}
              value={sourceFilter}
              onChange={(v) => onSourceFilterChange(v as ModelSourceFilter)}
            />
          </ToolbarFilterGroup>
        )}
        <div className={showModality || showSource ? "ml-auto" : undefined}>{bulkActions}</div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ModelRow
// ---------------------------------------------------------------------------

export interface ModelRowProps {
  model: { id: string; name?: string; source?: string; isHidden?: boolean };
  fullModel: string;
  provider: string;
  alias?: string;
  /** Combo names that reference this model, for the "used in combo" badge. */
  combos?: string[];
  copied?: string;
  onCopy: (text: string, key: string) => void;
  onSetAlias?: (alias: string) => void;
  onDeleteAlias?: () => void;
  t: (key: string, values?: Record<string, unknown>) => string;
  showDeveloperToggle?: boolean;
  effectiveModelNormalize: (modelId: string, protocol?: string) => boolean;
  effectiveModelPreserveDeveloper: (modelId: string, protocol?: string) => boolean;
  saveModelCompatFlags: (modelId: string, patch: ModelCompatSavePatch) => void;
  getUpstreamHeadersRecord: (protocol: string) => Record<string, string>;
  compatDisabled?: boolean;
  onToggleHidden?: (modelId: string, hidden: boolean) => Promise<void>;
  togglingHidden?: boolean;
  onTestModel?: (modelId: string, fullModel: string) => Promise<void>;
  testStatus?: "ok" | "error" | "quota" | null;
  testingModel?: boolean;
  // Manual context-window override for catalog models. Opt-in: without the
  // callback the row renders exactly as before (no badge, no editor).
  contextWindowOverride?: number | null;
  onSaveContextWindowOverride?: (modelId: string, value: number | null) => Promise<void>;
  savingContextOverride?: boolean;
  endpointInfo?: ModelEndpointEditorInfo;
}

export default function ModelRow({
  model,
  fullModel,
  provider,
  alias,
  combos,
  copied,
  onCopy,
  onSetAlias,
  onDeleteAlias,
  t,
  showDeveloperToggle = true,
  effectiveModelNormalize,
  effectiveModelPreserveDeveloper,
  getUpstreamHeadersRecord,
  saveModelCompatFlags,
  compatDisabled,
  onToggleHidden,
  togglingHidden,
  onTestModel,
  testStatus,
  testingModel,
  contextWindowOverride,
  onSaveContextWindowOverride,
  savingContextOverride,
  endpointInfo,
}: ModelRowProps) {
  const isHidden = Boolean(model.isHidden);
  const contextEditor = useContextWindowOverrideEditor({
    modelId: model.id,
    override: contextWindowOverride,
    onSave: onSaveContextWindowOverride,
  });
  const [editing, setEditing] = useState(false);
  const [aliasValue, setAliasValue] = useState(alias || "");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const startEditing = () => {
    setAliasValue(alias || "");
    setEditing(true);
  };

  const handleAliasSubmit = () => {
    const trimmed = aliasValue.trim();
    if (trimmed && trimmed !== alias) {
      onSetAlias?.(trimmed);
    } else if (!trimmed && alias) {
      onDeleteAlias?.();
    }
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAliasSubmit();
    }
    if (e.key === "Escape") {
      setAliasValue(alias || "");
      setEditing(false);
    }
  };

  return (
    <div
      className={`relative flex h-full w-full min-w-0 flex-col gap-1.5 rounded-lg border border-border px-3 py-2 hover:bg-sidebar/50 transition-opacity ${
        isHidden ? "opacity-50" : ""
      }`}
    >
      {/* Line 1: icon + full model name (wraps, never cut); copy pinned to the top-right corner. */}
      <div className="flex min-w-0 items-start gap-2 pr-7">
        <Icon
          name="smart_toy"
          size={16}
          className={isHidden ? "mt-0.5 text-text-muted" : "mt-0.5"}
        />
        <code className="min-w-0 break-all pt-px font-mono text-xs leading-5 text-text-main">
          {fullModel}
        </code>
      </div>
      <Button
        variant="ghost"
        size="icon-2xs"
        tone="muted"
        icon={copied === `model-${model.id}` ? "check" : "content_copy"}
        onClick={() => onCopy(fullModel, `model-${model.id}`)}
        className="absolute right-2 top-2"
        title={t("copyModel")}
        aria-label={t("copyModel")}
      />
      {/* Line 2: source, alias (truncates) and the actions, in the name's column. It wraps
          (the actions drop to their own row) instead of spilling into the next card (#19543). */}
      <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 pl-6">
        <ModelSourceBadge source={model.source} />
        {onSaveContextWindowOverride && (
          <ContextWindowOverrideField
            editor={contextEditor}
            override={contextWindowOverride}
            saving={savingContextOverride}
            t={t}
          />
        )}
        {onSetAlias && (
          <span className="flex min-w-0 flex-1 basis-16 items-center text-3xs gap-1">
            {editing ? (
              <KitInput
                ref={inputRef}
                type="text"
                size="sm"
                value={aliasValue}
                onChange={(e) => setAliasValue(e.target.value)}
                onBlur={handleAliasSubmit}
                onKeyDown={handleKeyDown}
                placeholder={providerText(t, "aliasInputPlaceholder", "alias name")}
                aria-label={providerText(t, "aliasInputPlaceholder", "alias name")}
                className="h-5 min-h-0 w-24 px-1 text-3xs"
              />
            ) : (
              <span
                className={`min-w-0 truncate text-3xs italic cursor-pointer hover:text-primary transition-colors ${alias ? "text-primary/80" : "text-text-muted/70"}`}
                onClick={startEditing}
                title={
                  alias
                    ? providerText(t, "clickToEditAlias", "Alias: {alias} (click to edit)", {
                        alias,
                      })
                    : providerText(t, "clickToSetAlias", "Click to set alias")
                }
              >
                {alias || model.name || providerText(t, "clickToSetAlias", "Click to set alias")}
              </span>
            )}
          </span>
        )}
        <div className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-1">
          {onToggleHidden && testStatus === "error" && (
            <Button
              variant="ghost"
              size="2xs"
              icon="block"
              loading={!!togglingHidden}
              onClick={() => onToggleHidden(model.id, true)}
              disabled={togglingHidden}
              className="text-error"
              title={providerText(
                t,
                "blacklistModelTooltip",
                "Blacklist this model — hide it from the catalog"
              )}
            >
              <span>{providerText(t, "blacklistModel", "Blacklist")}</span>
            </Button>
          )}
          {onSaveContextWindowOverride && (
            <ContextWindowOverrideEditButton editor={contextEditor} t={t} />
          )}
          {onTestModel && (
            <Button
              variant="ghost"
              size="icon-2xs"
              tone="muted"
              onClick={() => onTestModel(model.id, fullModel)}
              disabled={testingModel}
              className={
                testStatus === "ok"
                  ? "text-success"
                  : testStatus === "quota"
                    ? "text-warning"
                    : testStatus === "error"
                      ? "text-error"
                      : undefined
              }
              title={
                testingModel
                  ? t("testingModel")
                  : testStatus === "ok"
                    ? "OK"
                    : testStatus === "quota"
                      ? t("modelTestQuotaTooltip")
                      : testStatus === "error"
                        ? providerText(t, "errorShort", "Error")
                        : t("testModel")
              }
              aria-label={
                testingModel
                  ? t("testingModel")
                  : testStatus === "ok"
                    ? "OK"
                    : testStatus === "quota"
                      ? t("modelTestQuotaTooltip")
                      : testStatus === "error"
                        ? providerText(t, "errorShort", "Error")
                        : t("testModel")
              }
            >
              {testingModel ? (
                <Spinner decorative size="xs" />
              ) : testStatus === "ok" ? (
                <Icon name="check_circle" size={14} />
              ) : testStatus === "quota" ? (
                <Icon name="warning" size={14} />
              ) : testStatus === "error" ? (
                <Icon name="error" size={14} />
              ) : (
                <Icon name="play_circle" size={14} />
              )}
            </Button>
          )}
          {onToggleHidden && (
            <Button
              variant="ghost"
              size="icon-2xs"
              tone="muted"
              icon={isHidden ? "visibility_off" : "visibility"}
              onClick={() => onToggleHidden(model.id, !isHidden)}
              disabled={togglingHidden}
              title={
                isHidden
                  ? providerText(t, "showModel", "Show model")
                  : providerText(t, "hideModel", "Hide model")
              }
              aria-label={
                isHidden
                  ? providerText(t, "showModel", "Show model")
                  : providerText(t, "hideModel", "Hide model")
              }
            ></Button>
          )}
          <ModelCompatPopover
            t={t}
            providerId={provider}
            modelId={model.id}
            effectiveModelNormalize={(p) => effectiveModelNormalize(model.id, p)}
            effectiveModelPreserveDeveloper={(p) => effectiveModelPreserveDeveloper(model.id, p)}
            getUpstreamHeadersRecord={getUpstreamHeadersRecord}
            onCompatPatch={(protocol, payload) =>
              saveModelCompatFlags(model.id, { compatByProtocol: { [protocol]: payload } })
            }
            showDeveloperToggle={showDeveloperToggle}
            disabled={compatDisabled}
          />
        </div>
      </div>
      {/* Combo badges get their own line: several of them never fit beside the actions (#19543). */}
      {combos && combos.length > 0 && (
        <div className="min-w-0 pl-6">
          <ModelComboBadge combos={combos} t={t} />
        </div>
      )}
      {/* Line 3: endpoint capability tags (#16929) wrap freely. */}
      {endpointInfo && (
        <div className="min-w-0 pl-6">
          <ModelEndpointTagsEditor provider={provider} modelId={model.id} t={t} {...endpointInfo} />
        </div>
      )}
    </div>
  );
}
