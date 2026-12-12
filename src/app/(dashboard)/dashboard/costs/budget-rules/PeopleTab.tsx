"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import PeopleDialogs from "./PeopleDialogs";
import PeopleTable from "./PeopleTable";
import { BulkBar, FilterBar, PeopleNotices, Pager } from "./PeopleControls";
import { usePeopleDialogs } from "./usePeopleDialogs";
import { useRowSelection } from "./useRowSelection";
import { usePeople, useWrite } from "./useBudgetRules";
import { SEARCH_DEBOUNCE_MS, type PeopleFilter } from "./helpers";

const PAGE_SIZE = 25;

export default function PeopleTab() {
  const t = useTranslations("budgetRules");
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
  const [notice, setNotice] = useState("");
  const write = useWrite();
  const { selected, setSelected, toggle, allOnPage, togglePage } = useRowSelection(rows);
  const clearSelection = () => setSelected({});
  const dlg = usePeopleDialogs({ write, reload, clearSelection, setNotice });
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const chosen = Object.values(selected);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchText.trim());
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchText]);

  return (
    <section className="flex flex-col gap-3">
      <p className="text-sm text-text-muted">{t("peopleIntro")}</p>
      <FilterBar
        searchText={searchText}
        status={status}
        onSearch={(value) => {
          setSearchText(value);
          // A selection is only meaningful for the rows it was made on.
          setSelected({});
        }}
        onStatus={(value) => {
          setStatus(value);
          setPage(1);
          setSelected({});
        }}
      />
      <PeopleNotices
        notice={notice}
        error={error}
        writeError={write.error}
        onRetry={() => void reload()}
      />
      {chosen.length > 0 && (
        <BulkBar
          count={chosen.length}
          canRemove={chosen.some((r) => r.overrideIds.length > 0)}
          removeDisabled={write.pending}
          onSet={() => dlg.setEditing(chosen)}
          onRemove={() => dlg.askRemove(chosen)}
          onClear={clearSelection}
        />
      )}
      <PeopleTable
        rows={rows}
        loading={loading}
        error={error}
        search={search}
        status={status}
        selected={selected}
        allOnPage={allOnPage}
        onTogglePage={togglePage}
        onToggle={toggle}
        onOpen={dlg.setViewing}
        onEdit={(row) => dlg.setEditing([row])}
        onRemove={(row) => dlg.askRemove([row])}
      />
      {total > PAGE_SIZE && <Pager page={page} pages={pages} onPage={setPage} />}
      <PeopleDialogs dlg={dlg} write={write} />
    </section>
  );
}
