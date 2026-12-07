"use client";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import Input from "@/shared/components/Input";
import Modal from "@/shared/components/Modal";
import Notice from "@/shared/components/Notice";
import Select from "@/shared/components/Select";
import { FILTERS, type PeopleFilter } from "./helpers";

const FILTER_KEY: Record<PeopleFilter, string> = {
  all: "filterAll",
  override: "filterOverride",
  expiring: "filterExpiring",
  near: "filterNear",
  blocked: "filterBlocked",
};

export function FilterBar({
  searchText,
  status,
  onSearch,
  onStatus,
}: {
  searchText: string;
  status: PeopleFilter;
  onSearch: (value: string) => void;
  onStatus: (value: PeopleFilter) => void;
}) {
  const t = useTranslations("budgetRules");
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-56 flex-1">
        <Input
          label={t("search")}
          type="search"
          value={searchText}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <div className="w-56">
        <Select
          label={t("filterLabel")}
          value={status}
          onChange={(e) => onStatus(e.target.value as PeopleFilter)}
        >
          {FILTERS.map((f) => (
            <option key={f} value={f}>
              {t(FILTER_KEY[f])}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}

export function BulkBar({
  count,
  canRemove,
  removeDisabled,
  onSet,
  onRemove,
  onClear,
}: {
  count: number;
  canRemove: boolean;
  removeDisabled: boolean;
  onSet: () => void;
  onRemove: () => void;
  onClear: () => void;
}) {
  const t = useTranslations("budgetRules");
  return (
    <Card.Section className="flex flex-wrap items-center gap-2">
      <span className="text-sm">{t("bulkSelected", { count })}</span>
      <Button size="sm" onClick={onSet}>
        {t("bulkSet")}
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled={removeDisabled || !canRemove}
        onClick={onRemove}
      >
        {t("removeBudget")}
      </Button>
      <Button size="sm" variant="ghost" onClick={onClear}>
        {t("bulkClear")}
      </Button>
    </Card.Section>
  );
}

export function Pager({
  page,
  pages,
  onPage,
}: {
  page: number;
  pages: number;
  onPage: (page: number) => void;
}) {
  const t = useTranslations("budgetRules");
  return (
    <div className="flex items-center justify-end gap-2">
      <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => onPage(page - 1)}>
        {t("prev")}
      </Button>
      <span className="text-sm">{t("pageOf", { page, pages })}</span>
      <Button size="sm" variant="outline" disabled={page >= pages} onClick={() => onPage(page + 1)}>
        {t("next")}
      </Button>
    </div>
  );
}

export function RemoveModal({
  count,
  pending,
  error,
  onClose,
  onConfirm,
}: {
  count: number;
  pending: boolean;
  error: string;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const t = useTranslations("budgetRules");
  return (
    <Modal isOpen title={t("removeTitle")} onClose={() => !pending && onClose()}>
      <p className="mb-4 text-sm">{t("removeBody", { count })}</p>
      {error && (
        <p role="alert" className="mb-2 text-sm text-error">
          {t(`error${error}`)}
        </p>
      )}
      <div className="flex justify-end gap-2">
        <Button variant="ghost" disabled={pending} onClick={onClose}>
          {t("cancel")}
        </Button>
        <Button variant="danger" loading={pending} onClick={onConfirm}>
          {t("removeBudget")}
        </Button>
      </div>
    </Modal>
  );
}

export function PeopleNotices({
  notice,
  error,
  writeError,
  onRetry,
}: {
  notice: string;
  error: string;
  writeError: string;
  onRetry: () => void;
}) {
  const t = useTranslations("budgetRules");
  return (
    <>
      {notice && (
        <Notice variant="success" icon="check_circle">
          {notice}
        </Notice>
      )}
      {(error || writeError) && (
        <Notice variant="critical" icon="error">
          {t(`error${error || writeError}`)}{" "}
          {error && (
            <Button size="2xs" variant="outline" onClick={onRetry}>
              {t("retry")}
            </Button>
          )}
        </Notice>
      )}
    </>
  );
}
