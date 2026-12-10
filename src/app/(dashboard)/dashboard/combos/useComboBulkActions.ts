"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { resolveServerErrorMessage } from "@/lib/api/serverErrorMessage";
import { useNotificationStore } from "@/store/notificationStore";

export const BULK_STRATEGY_LABELS = {
  priority: "fallback",
  "round-robin": "roundRobin",
  fusion: "fusion",
} as const;

export type BulkComboStrategy = keyof typeof BULK_STRATEGY_LABELS;
type ComboListItem = { id: string; name: string };
type BulkChange = { kind: "delete" } | { kind: "strategy"; strategy: BulkComboStrategy };
type BulkFailure = { combo: ComboListItem; referenced: boolean; message: string };

async function changeCombo(
  combo: ComboListItem,
  change: BulkChange,
  fallback: string
): Promise<BulkFailure | null> {
  const url = `/api/combos/${encodeURIComponent(combo.id)}`;
  try {
    const response =
      change.kind === "delete"
        ? await fetch(`${url}?preserveReferences=true`, { method: "DELETE" })
        : await fetch(url, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ strategy: change.strategy }),
          });
    if (response.ok) return null;

    const body = await response.json().catch(() => null);
    return {
      combo,
      referenced: change.kind === "delete" && body?.error?.code === "COMBO_009",
      message: resolveServerErrorMessage(body, fallback),
    };
  } catch {
    return { combo, referenced: false, message: fallback };
  }
}

async function changeCombos(selected: ComboListItem[], change: BulkChange, fallback: string) {
  const completed = new Set<string>();
  const failures: BulkFailure[] = [];
  let pending = selected;
  while (pending.length > 0) {
    const retry: BulkFailure[] = [];
    const previousCount = completed.size;
    for (const combo of pending) {
      const failure = await changeCombo(combo, change, fallback);
      if (!failure) completed.add(combo.id);
      else if (failure.referenced) retry.push(failure);
      else failures.push(failure);
    }
    // A selected parent may have been deleted later in this pass, freeing its children.
    if (completed.size === previousCount) {
      failures.push(...retry);
      break;
    }
    pending = retry.map(({ combo }) => combo);
  }
  return { completed, failures };
}

export function useComboBulkActions(
  combos: ComboListItem[],
  confirmDelete: (count: number) => Promise<boolean>,
  refresh: () => Promise<unknown>
) {
  const t = useTranslations("combos");
  const notify = useNotificationStore();
  const [selection, setSelection] = useState<Set<string>>(() => new Set());
  const [busy, setBusy] = useState<BulkChange["kind"] | null>(null);
  const selected = combos.filter(({ id }) => selection.has(id));

  const clear = () => setSelection(new Set());
  const toggle = (id: string) =>
    setSelection((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const toggleAll = () =>
    setSelection(new Set(selected.length === combos.length ? [] : combos.map(({ id }) => id)));

  const run = async (change: BulkChange) => {
    if (busy || selected.length === 0) return;
    const deleting = change.kind === "delete";
    setBusy(change.kind);
    try {
      if (deleting && !(await confirmDelete(selected.length))) return;

      const { completed, failures } = await changeCombos(
        selected,
        change,
        t(deleting ? "errorDeleting" : "failedUpdate")
      );
      setSelection((previous) => new Set([...previous].filter((id) => !completed.has(id))));
      await refresh();

      const summary = t(deleting ? "bulkDeletedResult" : "bulkUpdatedResult", {
        completed: completed.size,
        failed: failures.length,
      });
      const details = failures.map(({ combo, message }) =>
        t("bulkComboFailure", { name: combo.name, message })
      );
      if (details.length) notify.warning([summary, ...details].join("\n"));
      else notify.success(summary);
    } finally {
      setBusy(null);
    }
  };

  return { selection, count: selected.length, busy, clear, toggle, toggleAll, run };
}
