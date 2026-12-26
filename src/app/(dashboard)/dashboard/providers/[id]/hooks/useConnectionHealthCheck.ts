"use client";

import { useCallback, type Dispatch, type SetStateAction } from "react";

import type { ConnectionRowConnection } from "../components/ConnectionRow";
import type { ProviderMessageTranslator } from "../providerPageHelpers";
import { updateConnectionToggle, type NotificationStore } from "./connectionToggle";

/**
 * #11777: per-connection opt-in for the scheduled model health check
 * (`providerSpecificData.autoHealthCheck`). Mirrors useConnectionAutoSync.
 */
export function useConnectionHealthCheck(
  setConnections: Dispatch<SetStateAction<ConnectionRowConnection[]>>,
  notify: NotificationStore,
  t: ProviderMessageTranslator
) {
  return useCallback(
    async (connectionId: string, enabled: boolean) => {
      try {
        const response = await fetch(`/api/providers/${connectionId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            // Partial update: the PUT handler merges this over the stored value, so sending only
            // the toggled key cannot overwrite sibling keys with a stale snapshot.
            providerSpecificData: { autoHealthCheck: enabled },
          }),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        setConnections((previous) =>
          updateConnectionToggle(previous, connectionId, "autoHealthCheck", enabled)
        );
        notify[enabled ? "success" : "info"](
          enabled ? t("healthCheckEnabled") : t("healthCheckDisabled")
        );
      } catch (error) {
        console.error("Error toggling connection health check:", error);
        notify.error(t("healthCheckToggleFailed"));
      }
    },
    [notify, setConnections, t]
  );
}
