"use client";
import { useLocale, useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omniroute/ui-kit/table";
import Badge from "@/shared/components/Badge";
import Button from "@/shared/components/Button";
import Checkbox from "@/shared/components/Checkbox";
import EmptyState from "@/shared/components/EmptyState";
import UsageBar from "./UsageBar";
import {
  money,
  personName,
  statusKey,
  statusVariant,
  usagePercent,
  type PeopleFilter,
  type PersonRow,
} from "./helpers";

function emptyTitleKey(search: string, status: PeopleFilter): string {
  if (search) return "peopleEmpty";
  return status !== "all" ? "peopleEmptyFilter" : "peopleEmptyNone";
}

/** Loading, empty or populated state of the people list. */
export default function PeopleTable({
  rows,
  loading,
  error,
  search,
  status,
  selected,
  allOnPage,
  onTogglePage,
  onToggle,
  onOpen,
  onEdit,
  onRemove,
}: {
  rows: PersonRow[];
  loading: boolean;
  error: string;
  search: string;
  status: PeopleFilter;
  selected: Record<string, PersonRow>;
  allOnPage: boolean;
  onTogglePage: () => void;
  onToggle: (row: PersonRow) => void;
  onOpen: (row: PersonRow) => void;
  onEdit: (row: PersonRow) => void;
  onRemove: (row: PersonRow) => void;
}) {
  const t = useTranslations("budgetRules");
  const locale = useLocale();
  if (loading && rows.length === 0 && !error) {
    return (
      <p role="status" className="text-sm text-text-muted">
        {t("loading")}
      </p>
    );
  }
  if (rows.length === 0) {
    if (error) return null;
    return <EmptyState layout="inline" border="dashed" title={t(emptyTitleKey(search, status))} />;
  }
  return (
    <Table scrollLabel={t("tabPeople")} scrollbarLabel={t("tabPeople")}>
      <TableHeader>
        <TableRow>
          <TableHead className="w-8">
            <Checkbox aria-label={t("selectAll")} checked={allOnPage} onChange={onTogglePage} />
          </TableHead>
          <TableHead>{t("colPerson")}</TableHead>
          <TableHead className="min-w-48">{t("colUsage")}</TableHead>
          <TableHead>{t("colBudget")}</TableHead>
          <TableHead>{t("colStatus")}</TableHead>
          <TableHead align="end">
            <span className="sr-only">{t("colActions")}</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <PersonRowView
            key={row.keyId}
            row={row}
            locale={locale}
            checked={Boolean(selected[row.keyId])}
            onToggle={() => onToggle(row)}
            onOpen={() => onOpen(row)}
            onEdit={() => onEdit(row)}
            onRemove={() => onRemove(row)}
          />
        ))}
      </TableBody>
    </Table>
  );
}

function PersonRowView({
  row,
  locale,
  checked,
  onToggle,
  onOpen,
  onEdit,
  onRemove,
}: {
  row: PersonRow;
  locale: string;
  checked: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onEdit: () => void;
  onRemove: () => void;
}) {
  const t = useTranslations("budgetRules");
  const a = row.allowance;
  const name = personName(row) || t("unnamed");
  return (
    <TableRow>
      <TableCell>
        <Checkbox aria-label={t("selectPerson", { name })} checked={checked} onChange={onToggle} />
      </TableCell>
      <TableCell>
        <Button size="2xs" variant="ghost" onClick={onOpen}>
          {name}
        </Button>
        {row.upn && <div className="text-xs text-text-muted">{row.upn}</div>}
      </TableCell>
      <TableCell>
        {a && a.amountUsd !== null ? (
          <>
            <UsageBar percent={usagePercent(a.spentUsd, a.amountUsd)} label={name} />
            <div className="text-xs text-text-muted">
              {money(a.spentUsd, locale)} / {money(a.amountUsd, locale)} · {t(`resets_${a.period}`)}
            </div>
          </>
        ) : (
          <span className="text-text-muted">—</span>
        )}
      </TableCell>
      <TableCell>
        {a ? (
          <>
            {!row.override && a.label}
            {row.override && (
              <Badge size="sm" variant="info" className="ml-1">
                {t("personal")}
              </Badge>
            )}
          </>
        ) : (
          <span className="text-text-muted">{t("noBudget")}</span>
        )}
      </TableCell>
      <TableCell>
        <Badge size="sm" variant={statusVariant(row.status)}>
          {t(statusKey(row.status))}
        </Badge>
      </TableCell>
      <TableCell align="end" className="whitespace-nowrap">
        <Button size="2xs" variant="ghost" onClick={onEdit}>
          {t("setBudget")}
        </Button>
        {row.overrideIds.length > 0 && (
          <Button size="2xs" variant="destructive-ghost" onClick={onRemove}>
            {t("removeBudget")}
          </Button>
        )}
      </TableCell>
    </TableRow>
  );
}
