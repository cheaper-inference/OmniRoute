"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button, Input, Select } from "@/shared/components";
import { parseNonNegativeInt } from "./catalogUrlState";

// Shared building blocks of the model and combo filter panels (kit Field + Input/Select
// adapters: the label is a <label htmlFor> above the control).

function humanize(value: string): string {
  return value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replaceAll(/[_-]+/g, " ")
    .replace(/^\w/, (first) => first.toUpperCase());
}

export type CatalogSearchProps = {
  totalCount: number;
  hasActiveFilters: boolean;
  onClear: () => void;
};

/** Search box, result count and the "clear filters" action above the filter grid. */
export function FilterSearchRow({
  catalog,
  query,
  onQueryChange,
  totalCount,
  hasActiveFilters,
  onClear,
}: CatalogSearchProps & {
  catalog: "model" | "combo";
  query: string;
  onQueryChange: (query: string) => void;
}) {
  const t = useTranslations("modelCatalog");

  const models = catalog === "model";
  const countLabel = totalCount === 1 ? t(`${catalog}CountSingle`) : t(`${catalog}CountPlural`);

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
      <Input
        label={models ? t("searchModels") : t("searchCombos")}
        icon="search"
        placeholder={models ? t("searchModelsPlaceholder") : t("searchCombosPlaceholder")}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        className="min-w-0 flex-1"
      />

      <div className="flex items-center gap-3">
        <span className="text-sm text-text-muted">
          {totalCount} {countLabel}
        </span>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClear}>
            {t("clearFilters")}
          </Button>
        )}
      </div>
    </div>
  );
}

export function FilterSelect({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <Select label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      {children}
    </Select>
  );
}

/** One option per value, labelled with the humanized value. */
export function HumanizedOptions({ values }: { values: string[] }) {
  return (
    <>
      {values.map((value) => (
        <option key={value} value={value}>
          {humanize(value)}
        </option>
      ))}
    </>
  );
}

/** The health-test result choices shared by the model and combo filters. */
export function TestResultOptions() {
  const t = useTranslations("modelCatalog");

  return (
    <>
      <option value="all">{t("allResults")}</option>
      <option value="untested">{t("untested")}</option>
      <option value="ok">{t("statusOk")}</option>
      <option value="slow">{t("statusSlow")}</option>
      <option value="error">{t("statusError")}</option>
    </>
  );
}

/** A numeric filter: empty or invalid input clears it (see `parseNonNegativeInt`). */
export function FilterNumberInput({
  label,
  min,
  step,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  min: number;
  step?: number;
  placeholder: string;
  value: number | undefined;
  onChange: (value: number | undefined) => void;
}) {
  return (
    <Input
      type="number"
      label={label}
      min={min}
      step={step}
      placeholder={placeholder}
      value={value ?? ""}
      onChange={(e) => onChange(parseNonNegativeInt(e.target.value))}
    />
  );
}
