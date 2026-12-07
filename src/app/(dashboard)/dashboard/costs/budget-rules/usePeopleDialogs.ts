import { useState } from "react";
import { useTranslations } from "next-intl";
import { budgetApi, type useWrite } from "./useBudgetRules";
import type { PersonRow } from "./helpers";

/** State and actions of the edit, remove and detail dialogs of the People tab. */
export function usePeopleDialogs({
  write,
  reload,
  clearSelection,
  setNotice,
}: {
  write: ReturnType<typeof useWrite>;
  reload: () => Promise<unknown>;
  clearSelection: () => void;
  setNotice: (message: string) => void;
}) {
  const t = useTranslations("budgetRules");
  const [editing, setEditing] = useState<PersonRow[] | null>(null);
  const [viewing, setViewing] = useState<PersonRow | null>(null);
  const [removing, setRemoving] = useState<PersonRow[] | null>(null);

  /** Opens the confirmation for the people of `rs` who have a personal budget. */
  function askRemove(rs: PersonRow[]) {
    const withBudget = rs.filter((r) => r.overrideIds.length > 0);
    if (withBudget.length === 0) return;
    write.setError("");
    setRemoving(withBudget);
  }
  async function confirmRemove() {
    if (!removing) return;
    const ruleIds = removing.flatMap((r) => r.overrideIds);
    const done = await write.run(() => budgetApi.removeOverrides(ruleIds));
    if (!done) return;
    setRemoving(null);
    clearSelection();
    setNotice(t("removed"));
    await reload();
  }
  async function applied(message: string) {
    setEditing(null);
    clearSelection();
    setNotice(message);
    await reload();
  }
  return {
    editing,
    setEditing,
    viewing,
    setViewing,
    removing,
    setRemoving,
    askRemove,
    confirmRemove,
    applied,
  };
}
