"use client";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Badge from "@/shared/components/Badge";
import Button from "@/shared/components/Button";
import Checkbox from "@/shared/components/Checkbox";
import EmptyState from "@/shared/components/EmptyState";
import Input from "@/shared/components/Input";
import Modal from "@/shared/components/Modal";
import Notice from "@/shared/components/Notice";
import Select from "@/shared/components/Select";
import EffectiveBudgetCard from "./EffectiveBudgetCard";
import PersonBudgetForm from "./PersonBudgetForm";
import UsageBar from "./UsageBar";
import { budgetApi, usePeople, useWrite } from "./useBudgetRules";
import {
  FILTERS,
  SEARCH_DEBOUNCE_MS,
  money,
  personName,
  statusKey,
  statusVariant,
  usagePercent,
  type PeopleFilter,
  type PersonRow,
} from "./helpers";

const PAGE_SIZE = 25;
const FILTER_KEY: Record<PeopleFilter, string> = {
  all: "filterAll",
  override: "filterOverride",
  expiring: "filterExpiring",
  near: "filterNear",
  blocked: "filterBlocked",
};

export default function PeopleTab() {
  const t = useTranslations("budgetRules");
  const locale = useLocale();
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<PeopleFilter>("all");
  const [page, setPage] = useState(1);
  const { rows, total, loading, error, reload } = usePeople({
    search,
    status,
    page,
    pageSize: PAGE_SIZE,
  });
  const [selected, setSelected] = useState<Record<string, PersonRow>>({});
  const [editing, setEditing] = useState<PersonRow[] | null>(null);
  const [viewing, setViewing] = useState<PersonRow | null>(null);
  const [notice, setNotice] = useState("");
  const write = useWrite();
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const chosen = Object.values(selected);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchText.trim());
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchText]);

  const toggle = (row: PersonRow) =>
    setSelected((cur) => {
      const next = { ...cur };
      if (next[row.keyId]) delete next[row.keyId];
      else next[row.keyId] = row;
      return next;
    });
  const allOnPage = rows.length > 0 && rows.every((r) => selected[r.keyId]);
  const togglePage = () =>
    setSelected((cur) => {
      const next = { ...cur };
      for (const r of rows) {
        if (allOnPage) delete next[r.keyId];
        else next[r.keyId] = r;
      }
      return next;
    });
  const label = (rs: PersonRow[]) =>
    rs.length === 1 ? personName(rs[0]) : t("bulkSelected", { count: rs.length });

  async function remove(rs: PersonRow[]) {
    const ruleIds = rs.flatMap((r) => r.overrideIds);
    if (ruleIds.length === 0) return;
    const done = await write.run(() => budgetApi.removeOverrides(ruleIds));
    if (!done) return;
    await reload();
    setSelected({});
    setNotice(t("removed"));
  }
  async function applied(message: string) {
    await reload();
    setEditing(null);
    setSelected({});
    setNotice(message);
  }

  return (
    <section className="flex flex-col gap-3">
      <p className="text-sm text-text-muted">{t("peopleIntro")}</p>
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-56 flex-1">
          <Input
            label={t("search")}
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        <div className="w-56">
          <Select
            label={t("filterLabel")}
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as PeopleFilter);
              setPage(1);
            }}
          >
            {FILTERS.map((f) => (
              <option key={f} value={f}>
                {t(FILTER_KEY[f])}
              </option>
            ))}
          </Select>
        </div>
      </div>
      {notice && (
        <Notice variant="success" icon="check_circle">
          {notice}
        </Notice>
      )}
      {(error || write.error) && (
        <Notice variant="critical" icon="error">
          {t(`error${error || write.error}`)}{" "}
          {error && (
            <Button size="2xs" variant="outline" onClick={() => void reload()}>
              {t("retry")}
            </Button>
          )}
        </Notice>
      )}
      {chosen.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded border border-border p-2">
          <span className="text-sm">{t("bulkSelected", { count: chosen.length })}</span>
          <Button size="sm" onClick={() => setEditing(chosen)}>
            {t("bulkSet")}
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={write.pending || !chosen.some((r) => r.overrideIds.length > 0)}
            onClick={() => void remove(chosen)}
          >
            {t("removeBudget")}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setSelected({})}>
            {t("bulkClear")}
          </Button>
        </div>
      )}
      {loading && rows.length === 0 && !error ? (
        <p role="status" className="text-sm text-text-muted">
          {t("loading")}
        </p>
      ) : rows.length === 0 && !error ? (
        <EmptyState
          layout="inline"
          border="dashed"
          title={t(
            search ? "peopleEmpty" : status !== "all" ? "peopleEmptyFilter" : "peopleEmptyNone"
          )}
        />
      ) : (
        rows.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-text-muted">
                  <th className="w-8 py-2 pr-2">
                    <Checkbox
                      aria-label={t("selectAll")}
                      checked={allOnPage}
                      onChange={togglePage}
                    />
                  </th>
                  <th className="py-2 pr-3">{t("colPerson")}</th>
                  <th className="min-w-48 py-2 pr-3">{t("colUsage")}</th>
                  <th className="py-2 pr-3">{t("colBudget")}</th>
                  <th className="py-2 pr-3">{t("colStatus")}</th>
                  <th className="py-2">
                    <span className="sr-only">{t("colActions")}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <PersonRowView
                    key={row.keyId}
                    row={row}
                    locale={locale}
                    checked={Boolean(selected[row.keyId])}
                    onToggle={() => toggle(row)}
                    onOpen={() => setViewing(row)}
                    onEdit={() => setEditing([row])}
                    onRemove={() => void remove([row])}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
      {total > PAGE_SIZE && (
        <div className="flex items-center justify-end gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            {t("prev")}
          </Button>
          <span className="text-sm">{t("pageOf", { page, pages })}</span>
          <Button
            size="sm"
            variant="outline"
            disabled={page >= pages}
            onClick={() => setPage(page + 1)}
          >
            {t("next")}
          </Button>
        </div>
      )}
      {editing && (
        <PersonBudgetForm
          keyIds={editing.map((r) => r.keyId)}
          name={label(editing)}
          onClose={() => setEditing(null)}
          onDone={(m) => void applied(m)}
        />
      )}
      {viewing && (
        <Modal isOpen title={personName(viewing)} onClose={() => setViewing(null)}>
          <EffectiveBudgetCard keyId={viewing.keyId} name={personName(viewing)} />
        </Modal>
      )}
    </section>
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
    <tr className="border-t border-border">
      <td className="py-2 pr-2">
        <Checkbox aria-label={t("selectPerson", { name })} checked={checked} onChange={onToggle} />
      </td>
      <td className="py-2 pr-3">
        <button
          type="button"
          className="text-left font-medium underline-offset-2 hover:underline"
          onClick={onOpen}
        >
          {name}
        </button>
        {row.upn && <div className="text-xs text-text-muted">{row.upn}</div>}
      </td>
      <td className="py-2 pr-3">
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
      </td>
      <td className="py-2 pr-3">
        {a ? (
          <>
            {a.label}
            {row.override && (
              <Badge size="sm" variant="info" className="ml-1">
                {t("personal")}
              </Badge>
            )}
          </>
        ) : (
          <span className="text-text-muted">{t("noBudget")}</span>
        )}
      </td>
      <td className="py-2 pr-3">
        <Badge size="sm" variant={statusVariant(row.status)}>
          {t(statusKey(row.status))}
        </Badge>
      </td>
      <td className="py-2 text-right whitespace-nowrap">
        <Button size="2xs" variant="ghost" onClick={onEdit}>
          {t("setBudget")}
        </Button>
        {row.overrideIds.length > 0 && (
          <Button size="2xs" variant="destructive-ghost" onClick={onRemove}>
            {t("removeBudget")}
          </Button>
        )}
      </td>
    </tr>
  );
}
