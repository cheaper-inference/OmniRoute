"use client";
import { useTranslations } from "next-intl";
import Modal from "@/shared/components/Modal";
import EffectiveBudgetCard from "./EffectiveBudgetCard";
import PersonBudgetForm from "./PersonBudgetForm";
import { RemoveModal } from "./PeopleControls";
import type { usePeopleDialogs } from "./usePeopleDialogs";
import type { useWrite } from "./useBudgetRules";
import { personName, type PersonRow } from "./helpers";

/** The edit, remove and detail dialogs of the People tab. */
export default function PeopleDialogs({
  dlg,
  write,
}: {
  dlg: ReturnType<typeof usePeopleDialogs>;
  write: ReturnType<typeof useWrite>;
}) {
  const t = useTranslations("budgetRules");
  const label = (rs: PersonRow[]) =>
    rs.length === 1 ? personName(rs[0]) : t("bulkSelected", { count: rs.length });
  return (
    <>
      {dlg.editing && (
        <PersonBudgetForm
          keyIds={dlg.editing.map((r) => r.keyId)}
          name={label(dlg.editing)}
          onClose={() => dlg.setEditing(null)}
          onDone={(m) => void dlg.applied(m)}
        />
      )}
      {dlg.removing && (
        <RemoveModal
          count={dlg.removing.length}
          pending={write.pending}
          error={write.error}
          onClose={() => dlg.setRemoving(null)}
          onConfirm={() => void dlg.confirmRemove()}
        />
      )}
      {dlg.viewing && (
        <Modal isOpen title={personName(dlg.viewing)} onClose={() => dlg.setViewing(null)}>
          <EffectiveBudgetCard keyId={dlg.viewing.keyId} name={personName(dlg.viewing)} />
        </Modal>
      )}
    </>
  );
}
