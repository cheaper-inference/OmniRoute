"use client";

import { useState } from "react";
import type { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Checkbox from "@/shared/components/Checkbox";
import Pager from "@/shared/components/Pager";
import Input from "@/shared/components/Input";
import Select from "@/shared/components/Select";
import { getI18nOrFallback } from "./comboPageHelpers";
import { BULK_STRATEGY_LABELS, type BulkComboStrategy } from "./useComboBulkActions";

type Translator = ReturnType<typeof useTranslations>;

type ComboBulkControlsProps = {
  t: Translator;
  total: number;
  count: number;
  busy: "strategy" | "delete" | null;
  onToggleAll: () => void;
  onApply: (strategy: BulkComboStrategy) => void;
  onDelete: () => void;
};

function ComboBulkControls({
  t,
  total,
  count,
  busy,
  onToggleAll,
  onApply,
  onDelete,
}: ComboBulkControlsProps) {
  const [strategy, setStrategy] = useState<BulkComboStrategy | "">("");

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Checkbox
        label={t("bulkSelectAll")}
        checked={count === total}
        indeterminate={count > 0 && count < total}
        disabled={busy !== null}
        onChange={onToggleAll}
      />
      {count > 0 && (
        <>
          <span className="text-xs text-text-muted" aria-live="polite">
            {t("bulkSelectedCount", { count })}
          </span>
          <Select
            native
            nativeSize="sm"
            aria-label={t("bulkStrategyLabel")}
            placeholder={t("routingStrategy")}
            options={Object.entries(BULK_STRATEGY_LABELS).map(([value, key]) => ({
              value,
              label: t(key),
            }))}
            value={strategy}
            onChange={(event) => setStrategy(event.target.value as BulkComboStrategy)}
            disabled={busy !== null}
          />
          <Button
            size="sm"
            variant="secondary"
            disabled={!strategy || busy !== null}
            loading={busy === "strategy"}
            onClick={() => strategy && onApply(strategy)}
          >
            {t("bulkSetStrategy")}
          </Button>
          <Button
            size="sm"
            variant="danger"
            disabled={busy !== null}
            loading={busy === "delete"}
            onClick={onDelete}
          >
            {t("bulkDeleteSelected")}
          </Button>
        </>
      )}
    </div>
  );
}

type ComboListToolbarProps = {
  t: Translator;
  comboCount: number;
  filteredCount: number;
  pageStart: number;
  pageEnd: number;
  reordering: boolean;
  savingOrder: boolean;
  onToggleReorder: () => void;
  /** Search box above the list. Shown only when `onSearchChange` is given. */
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  bulk: Omit<ComboBulkControlsProps, "t" | "total">;
};

/** Page summary + the "Reorder all" switch above the combo inventory. */
export function ComboListToolbar({
  t,
  comboCount,
  filteredCount,
  pageStart,
  pageEnd,
  reordering,
  savingOrder,
  onToggleReorder,
  searchQuery = "",
  onSearchChange,
  bulk,
}: ComboListToolbarProps) {
  const summary = reordering
    ? getI18nOrFallback(
        t,
        "reorderAllDescription",
        `Reordering all ${comboCount} combos. Drag handles are enabled.`,
        { count: comboCount }
      )
    : getI18nOrFallback(
        t,
        "paginationSummary",
        `Showing ${pageStart}-${pageEnd} of ${filteredCount} combos`,
        { start: pageStart, end: pageEnd, total: filteredCount }
      );

  return (
    <div
      className="flex flex-col gap-2 rounded-xl border border-border bg-bg-subtle p-3 sm:flex-row sm:items-center sm:justify-between"
      data-testid="combo-list-toolbar"
    >
      <div className="flex min-w-0 flex-col gap-2">
        <p className="text-xs text-text-muted" aria-live="polite">
          {summary}
        </p>
        {!reordering && filteredCount > 0 && (
          <ComboBulkControls t={t} total={filteredCount} {...bulk} />
        )}
      </div>
      {onSearchChange && (
        <Input
          type="search"
          size="sm"
          icon="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={getI18nOrFallback(t, "searchCombos", "Search combos by name or model")}
          aria-label={getI18nOrFallback(t, "searchCombos", "Search combos by name or model")}
          className="w-full sm:max-w-xs"
          data-testid="combo-list-search"
        />
      )}
      {comboCount > 1 && (
        <Button
          size="sm"
          variant={reordering ? "primary" : "secondary"}
          icon={reordering ? "check" : "swap_vert"}
          onClick={onToggleReorder}
          disabled={savingOrder || bulk.busy !== null}
          aria-pressed={reordering}
          data-testid="combo-reorder-all-toggle"
        >
          {reordering
            ? getI18nOrFallback(t, "finishReorder", "Done reordering")
            : getI18nOrFallback(t, "reorderAll", "Reorder all")}
        </Button>
      )}
    </div>
  );
}

type ComboPaginationNavProps = {
  t: Translator;
  tc: Translator;
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
};

/** Previous / next controls shown below the combo cards when there is more than one page. */
export function ComboPaginationNav({
  t,
  tc,
  page,
  pageCount,
  onPageChange,
}: ComboPaginationNavProps) {
  return (
    <Pager
      variant="summary"
      className="pt-2"
      data-testid="combo-pagination"
      page={page}
      pageCount={pageCount}
      onPageChange={onPageChange}
      labels={{
        navigation: getI18nOrFallback(t, "paginationLabel", "Combo pages"),
        previous: getI18nOrFallback(tc, "previous", "Previous"),
        next: getI18nOrFallback(tc, "next", "Next"),
        previousPage: getI18nOrFallback(t, "previousPage", "Previous combo page"),
        nextPage: getI18nOrFallback(t, "nextPage", "Next combo page"),
        summary: (current, count) =>
          getI18nOrFallback(t, "paginationPage", `Page ${current} of ${count}`, {
            page: current,
            totalPages: count,
          }),
      }}
    />
  );
}
