"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  CALL_LOG_HIDEABLE_CATEGORIES,
  type CallLogCategory,
} from "@/shared/utils/callLogCategories";
import {
  DEFAULT_LOG_FILTER_PREFERENCES,
  sanitizeLogFilterPreferences,
  type LogFilterPreferences,
} from "./requestLoggerPreferences";

const PILL_BASE_CLASS =
  "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-all";
const PILL_ACTIVE_CLASS = "bg-primary/15 text-primary border-primary/40";
const PILL_INACTIVE_CLASS = "bg-bg-subtle border-border text-text-muted hover:border-text-muted";

const CATEGORY_LABEL_KEYS: Record<CallLogCategory, string> = {
  embeddings: "categoryEmbeddings",
  rerank: "categoryRerank",
  search: "categorySearch",
  images: "categoryImages",
  videos: "categoryVideos",
  music: "categoryMusic",
  chat: "categoryChat",
  responses: "categoryResponses",
  messages: "categoryMessages",
  completions: "categoryCompletions",
  classify: "categoryClassify",
};

function pillClass(active: boolean): string {
  return `${PILL_BASE_CLASS} ${active ? PILL_ACTIVE_CLASS : PILL_INACTIVE_CLASS}`;
}

function toggleCategory(
  prefs: LogFilterPreferences,
  category: CallLogCategory
): LogFilterPreferences {
  const hidden = prefs.excludedCategories.includes(category);
  const next = hidden
    ? prefs.excludedCategories.filter((value) => value !== category)
    : [...prefs.excludedCategories, category];
  // sanitize keeps canonical order so the query string is stable.
  return sanitizeLogFilterPreferences({ ...prefs, excludedCategories: next });
}

/** Closes the popover on outside `mousedown` or `Escape` (no @radix-ui dependency). */
function useDismissablePopover(open: boolean, close: () => void) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!open) return;
    const onMouseDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);
  return containerRef;
}

type CategoriesPopoverProps = {
  prefs: LogFilterPreferences;
  onChange: (next: LogFilterPreferences) => void;
};

function CategoriesPopover({ prefs, onChange }: CategoriesPopoverProps) {
  const t = useTranslations("requestLogger");
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const containerRef = useDismissablePopover(open, close);
  const hiddenCount = prefs.excludedCategories.length;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="dialog"
        title={t("hideCategoriesTitle")}
        className={pillClass(hiddenCount > 0)}
      >
        <span className="material-symbols-outlined text-[14px]">
          {hiddenCount > 0 ? "filter_alt" : "add"}
        </span>
        {t("hideCategories")}
        {hiddenCount > 0 && (
          <span
            data-testid="log-filter-categories-count"
            className="ml-0.5 min-w-[16px] px-1 rounded-full bg-primary text-white text-[10px] leading-4 text-center"
          >
            {hiddenCount}
          </span>
        )}
      </button>
      {open && <CategoriesPanel prefs={prefs} onChange={onChange} />}
    </div>
  );
}

function CategoriesPanel({ prefs, onChange }: CategoriesPopoverProps) {
  const t = useTranslations("requestLogger");
  return (
    <div
      role="dialog"
      aria-label={t("hideCategoriesTitle")}
      className="absolute left-0 top-full mt-1 z-30 min-w-[220px] rounded-lg border border-border bg-surface p-3 shadow-lg"
    >
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-text-muted">
        {t("hideCategoriesTitle")}
      </p>
      <div className="flex flex-col gap-1">
        {CALL_LOG_HIDEABLE_CATEGORIES.map((category) => (
          <label
            key={category}
            className="flex cursor-pointer items-center gap-2 rounded px-1 py-0.5 text-xs text-text-primary hover:bg-bg-subtle"
          >
            <input
              type="checkbox"
              checked={prefs.excludedCategories.includes(category)}
              onChange={() => onChange(toggleCategory(prefs, category))}
              data-category={category}
            />
            {t(CATEGORY_LABEL_KEYS[category])}
          </label>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2">
        <button
          type="button"
          onClick={() => onChange({ hideInternal: false, excludedCategories: [] })}
          className="text-xs text-text-muted hover:text-text-primary"
        >
          {t("hideCategoriesShowAll")}
        </button>
        <button
          type="button"
          onClick={() => onChange({ ...DEFAULT_LOG_FILTER_PREFERENCES, excludedCategories: [] })}
          className="text-xs font-medium text-primary hover:underline"
        >
          {t("hideCategoriesResetDefaults")}
        </button>
      </div>
    </div>
  );
}

export type RequestLoggerFilterLayerProps = {
  prefs: LogFilterPreferences;
  onChange: (next: LogFilterPreferences) => void;
};

/**
 * Row 2 persistent visibility filters for /dashboard/logs: "Hide internal",
 * "Hide embeddings" and the "Categories" popover. Stateless apart from popover
 * visibility — RequestLoggerV2 owns the preferences and their persistence.
 */
export default function RequestLoggerFilterLayer({
  prefs,
  onChange,
}: RequestLoggerFilterLayerProps) {
  const t = useTranslations("requestLogger");
  const embeddingsHidden = prefs.excludedCategories.includes("embeddings");

  return (
    <>
      <button
        type="button"
        onClick={() => onChange({ ...prefs, hideInternal: !prefs.hideInternal })}
        aria-pressed={prefs.hideInternal}
        title={t("hideInternalTooltip")}
        className={pillClass(prefs.hideInternal)}
      >
        <span className="material-symbols-outlined text-[14px]">
          {prefs.hideInternal ? "visibility_off" : "visibility"}
        </span>
        {t("hideInternal")}
      </button>
      <button
        type="button"
        onClick={() => onChange(toggleCategory(prefs, "embeddings"))}
        aria-pressed={embeddingsHidden}
        title={t("hideEmbeddingsTooltip")}
        className={pillClass(embeddingsHidden)}
      >
        <span className="material-symbols-outlined text-[14px]">
          {embeddingsHidden ? "visibility_off" : "visibility"}
        </span>
        {t("hideEmbeddings")}
      </button>
      <CategoriesPopover prefs={prefs} onChange={onChange} />
    </>
  );
}
