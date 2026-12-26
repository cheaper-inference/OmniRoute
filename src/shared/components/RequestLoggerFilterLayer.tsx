"use client";

import { useTranslations } from "next-intl";
import { Popover, PopoverContent, PopoverTrigger } from "@omniroute/ui-kit/popover";
import { cn } from "@/shared/utils/cn";
import {
  CALL_LOG_HIDEABLE_CATEGORIES,
  type CallLogCategory,
} from "@/shared/utils/callLogCategories";
import Button from "./Button";
import Checkbox from "./Checkbox";
import {
  DEFAULT_LOG_FILTER_PREFERENCES,
  sanitizeLogFilterPreferences,
  type LogFilterPreferences,
} from "./requestLoggerPreferences";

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

/** Same pill geometry as the status quick filters next to it in RequestLoggerV2. */
function pillClass(active: boolean): string {
  return cn(
    "h-7 min-h-7 rounded-full px-3 text-xs",
    active ? "bg-primary/15 text-primary border-primary/40" : "text-text-muted"
  );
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

type CategoriesPopoverProps = {
  prefs: LogFilterPreferences;
  onChange: (next: LogFilterPreferences) => void;
};

function CategoriesPopover({ prefs, onChange }: CategoriesPopoverProps) {
  const t = useTranslations("requestLogger");
  const hiddenCount = prefs.excludedCategories.length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          icon={hiddenCount > 0 ? "filter_alt" : "add"}
          title={t("hideCategoriesTitle")}
          className={pillClass(hiddenCount > 0)}
        >
          {t("hideCategories")}
          {hiddenCount > 0 && (
            <span
              data-testid="log-filter-categories-count"
              className="min-w-4 rounded-full bg-primary px-1 text-center text-[10px] leading-4 text-accent-foreground"
            >
              {hiddenCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent aria-label={t("hideCategoriesTitle")} className="w-60 p-3">
        <p className="mb-2 text-xs font-semibold text-text-muted">{t("hideCategoriesTitle")}</p>
        <div className="flex flex-col gap-2">
          {CALL_LOG_HIDEABLE_CATEGORIES.map((category) => (
            <Checkbox
              key={category}
              label={t(CATEGORY_LABEL_KEYS[category])}
              checked={prefs.excludedCategories.includes(category)}
              onChange={() => onChange(toggleCategory(prefs, category))}
              data-category={category}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2">
          <Button
            variant="ghost"
            tone="muted"
            size="2xs"
            onClick={() => onChange({ hideInternal: false, excludedCategories: [] })}
          >
            {t("hideCategoriesShowAll")}
          </Button>
          <Button
            variant="ghost"
            size="2xs"
            onClick={() => onChange({ ...DEFAULT_LOG_FILTER_PREFERENCES, excludedCategories: [] })}
          >
            {t("hideCategoriesResetDefaults")}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export type RequestLoggerFilterLayerProps = {
  prefs: LogFilterPreferences;
  onChange: (next: LogFilterPreferences) => void;
};

/**
 * Row 2 persistent visibility filters for /dashboard/logs: "Hide internal",
 * "Hide embeddings" and the "Categories" popover. Stateless — RequestLoggerV2 owns the
 * preferences and their persistence.
 */
export default function RequestLoggerFilterLayer({
  prefs,
  onChange,
}: RequestLoggerFilterLayerProps) {
  const t = useTranslations("requestLogger");
  const embeddingsHidden = prefs.excludedCategories.includes("embeddings");

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        icon={prefs.hideInternal ? "visibility_off" : "visibility"}
        onClick={() => onChange({ ...prefs, hideInternal: !prefs.hideInternal })}
        aria-pressed={prefs.hideInternal}
        title={t("hideInternalTooltip")}
        className={pillClass(prefs.hideInternal)}
      >
        {t("hideInternal")}
      </Button>
      <Button
        variant="outline"
        size="sm"
        icon={embeddingsHidden ? "visibility_off" : "visibility"}
        onClick={() => onChange(toggleCategory(prefs, "embeddings"))}
        aria-pressed={embeddingsHidden}
        title={t("hideEmbeddingsTooltip")}
        className={pillClass(embeddingsHidden)}
      >
        {t("hideEmbeddings")}
      </Button>
      <CategoriesPopover prefs={prefs} onChange={onChange} />
    </>
  );
}
