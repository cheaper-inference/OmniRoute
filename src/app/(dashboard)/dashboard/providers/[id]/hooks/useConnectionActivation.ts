import { useLayoutEffect, useRef, useState } from "react";
import type { useTranslations } from "next-intl";
import { z } from "zod";
import type { useNotificationStore } from "@/store/notificationStore";
import { providerText } from "../providerPageHelpers";

// Max connection ids accepted per bulk request — mirrors API-side cap.
export const MAX_BULK_IDS = 100;

type Translate = ReturnType<typeof useTranslations>;
type Notifier = ReturnType<typeof useNotificationStore>;

interface BatchOutcome {
  completed: number;
  updated: number;
  notFound: number;
  blocked: number;
  failure: string | null;
}

const batchActivationReceipt = z.object({
  updated: z.number().int().nonnegative(),
  notFound: z.array(z.string()).optional(),
  blocked: z.array(z.string()).optional(),
});

function batchFailureMessage(
  data: { error?: { message?: unknown } | string } | null,
  t: Translate
) {
  const error = data?.error;
  const detail = (error as { message?: unknown } | undefined)?.message ?? error;
  return typeof detail === "string" && detail
    ? detail
    : providerText(t, "batchUpdateFailed", "Batch update failed");
}

/** Keep acknowledged outcomes when a later request or its response fails. */
async function patchActivationChunks(
  ids: string[],
  isActive: boolean,
  t: Translate,
  isCurrent: () => boolean
): Promise<BatchOutcome | null> {
  const progress = { completed: 0, updated: 0, notFound: 0, blocked: 0 };
  for (let i = 0; i < ids.length; i += MAX_BULK_IDS) {
    if (!isCurrent()) return null;
    try {
      const res = await fetch("/api/providers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: ids.slice(i, i + MAX_BULK_IDS), isActive }),
      });
      const data = await res.json().catch(() => null);
      const receipt = res.ok ? batchActivationReceipt.safeParse(data) : null;
      if (!receipt?.success) {
        return { ...progress, failure: batchFailureMessage(data, t) };
      }
      progress.completed++;
      progress.updated += receipt.data.updated;
      progress.notFound += receipt.data.notFound?.length ?? 0;
      progress.blocked += receipt.data.blocked?.length ?? 0;
    } catch {
      return {
        ...progress,
        failure: providerText(t, "batchUpdateNetworkError", "Network error during batch update"),
      };
    }
  }
  return { ...progress, failure: null };
}
const activationReceipt = z.object({ connection: z.object({ isActive: z.boolean() }) });

async function putActivation(
  id: string,
  isActive: boolean,
  isCurrent: () => boolean,
  applyActivation: (id: string, isActive: boolean) => void,
  notify: Notifier,
  t: Translate
) {
  try {
    const res = await fetch(`/api/providers/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive }),
    });
    if (!res.ok) return;
    const result = activationReceipt.safeParse(await res.json().catch(() => null));
    if (!isCurrent()) return;
    if (!result.success) {
      notify.error(t("failedSaveConnectionRetry"));
      return;
    }
    const appliedIsActive = result.data.connection.isActive;
    applyActivation(id, appliedIsActive);
    if (appliedIsActive !== isActive) {
      notify.warning(
        providerText(
          t,
          "connectionActivationBlocked",
          "Connection remains disabled because activation was blocked."
        )
      );
    }
  } catch (error) {
    console.log("Error updating connection status:", error);
  }
}

function reportInterruptedBatch(
  { completed, updated, blocked, notFound }: BatchOutcome,
  failure: string,
  unconfirmed: string,
  notify: Notifier,
  t: Translate
) {
  const stopped =
    completed > 0
      ? providerText(
          t,
          "batchUpdateInterrupted",
          "Batch stopped: {count} updated, {blocked} blocked, {missing} no longer exist in confirmed batches. {reason}",
          { count: updated, blocked, missing: notFound, reason: failure }
        )
      : failure;
  const message = [stopped, unconfirmed].filter(Boolean).join(" ");
  if (completed > 0) notify.warning(message);
  else notify.error(message);
}

function reportBatchOutcome(
  outcome: BatchOutcome,
  refreshed: boolean,
  isActive: boolean,
  notify: Notifier,
  t: Translate
) {
  const { updated, notFound, blocked, failure } = outcome;
  const unconfirmed = refreshed
    ? ""
    : providerText(
        t,
        "batchUpdateStatusUnconfirmed",
        "Connection status is not confirmed because refresh failed."
      );
  if (failure !== null) {
    reportInterruptedBatch(outcome, failure, unconfirmed, notify, t);
    return;
  }
  if (unconfirmed) {
    notify.warning(unconfirmed);
    return;
  }
  if (blocked > 0) {
    notify.warning(
      providerText(
        t,
        "batchUpdateBlocked",
        "{count} updated, {blocked} blocked, {missing} no longer exist.",
        { count: updated, blocked, missing: notFound }
      )
    );
  } else if (updated === 0) {
    notify.warning(t("batchUpdateNone"));
  } else if (notFound > 0) {
    notify.warning(t("batchUpdatePartial", { count: updated, skipped: notFound }));
  } else {
    notify.success(
      isActive
        ? t("batchActivateSuccess", { count: updated })
        : t("batchDeactivateSuccess", { count: updated })
    );
  }
}

interface Options {
  providerId: string;
  selectedIds: ReadonlySet<string>;
  fetchConnections: () => Promise<boolean>;
  applyActivation: (id: string, isActive: boolean) => void;
  notify: Notifier;
  t: Translate;
}

export function useConnectionActivation({
  providerId,
  selectedIds,
  fetchConnections,
  applyActivation,
  notify,
  t,
}: Options) {
  // Serialize writes, not refreshes. A new page must never send work queued
  // by a previous lifetime, and an interrupted batch must not send more chunks.
  const activationQueue = useRef<Promise<unknown>>(Promise.resolve());
  const activationLifetime = useRef<{ providerId: string } | null>(null);
  const bulkActivationPending = useRef<(() => boolean) | null>(null);
  useLayoutEffect(() => {
    activationLifetime.current = { providerId };
    return () => {
      activationLifetime.current = null;
    };
  }, [providerId]);
  const activationGuard = () => {
    const lifetime = activationLifetime.current;
    return () => lifetime?.providerId === providerId && activationLifetime.current === lifetime;
  };
  const enqueueActivation = <T>(isCurrent: () => boolean, write: () => Promise<T>) => {
    const next = activationQueue.current.then(() => (isCurrent() ? write() : undefined));
    activationQueue.current = next.catch(() => {});
    return next;
  };

  const [batchUpdating, setBatchUpdating] = useState<"activate" | "deactivate" | null>(null);

  const handleUpdateConnectionStatus = async (id: string, isActive: boolean) => {
    const isCurrent = activationGuard();
    await enqueueActivation(isCurrent, () =>
      putActivation(id, isActive, isCurrent, applyActivation, notify, t)
    );
  };

  const handleBatchSetActive = async (isActive: boolean) => {
    const isCurrent = activationGuard();
    if (!isCurrent() || selectedIds.size === 0 || bulkActivationPending.current?.()) return;
    bulkActivationPending.current = isCurrent;
    const ids = Array.from(selectedIds);
    setBatchUpdating(isActive ? "activate" : "deactivate");
    try {
      const progress = await enqueueActivation(isCurrent, () =>
        patchActivationChunks(ids, isActive, t, isCurrent)
      );
      if (!progress || !isCurrent()) return;
      // The failed request may have committed before its response was lost.
      // Reconcile without holding up subsequent writes, and never retry the chunk.
      const refreshed = await fetchConnections().catch(() => false);
      if (isCurrent()) reportBatchOutcome(progress, refreshed, isActive, notify, t);
    } catch (error: unknown) {
      if (isCurrent()) {
        notify.error(
          (error instanceof Error && error.message) ||
            providerText(t, "batchUpdateNetworkError", "Network error during batch update")
        );
      }
    } finally {
      if (bulkActivationPending.current === isCurrent) {
        bulkActivationPending.current = null;
        if (isCurrent()) setBatchUpdating(null);
      }
    }
  };

  return { batchUpdating, handleBatchSetActive, handleUpdateConnectionStatus };
}
