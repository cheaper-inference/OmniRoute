// Phase 1t.4 extraction — Issue #3501
// Encapsulates handleUpdateNode and handleUpdateConnection async handlers.
import type { z } from "zod";
import type {
  updateProviderNodeSchema,
  updateProviderConnectionSchema,
} from "@/shared/validation/schemas/provider";
import { readFetchErrorMessage } from "@/shared/utils/fetchError";
import type { ProviderMessageTranslator } from "../providerPageHelpers";

interface UseProviderNodeActionsParams {
  providerId: string;
  fetchConnections: () => Promise<void>;
  selectedConnection: { id: string } | null;
  setProviderNode: (node: Record<string, unknown> | null) => void;
  setShowEditNodeModal: (open: boolean) => void;
  setShowEditModal: (open: boolean) => void;
  t: ProviderMessageTranslator;
}

export function useProviderNodeActions({
  providerId,
  fetchConnections,
  selectedConnection,
  setProviderNode,
  setShowEditNodeModal,
  setShowEditModal,
  t,
}: UseProviderNodeActionsParams) {
  const handleUpdateNode = async (formData: Partial<z.input<typeof updateProviderNodeSchema>>) => {
    const res = await fetch(`/api/provider-nodes/${providerId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (!res.ok) {
      throw new Error(await readFetchErrorMessage(res, t("errorOccurred")));
    }

    const data = await res.json();
    setProviderNode(data.node);
    setShowEditNodeModal(false);
    try {
      await fetchConnections();
    } catch (error) {
      console.log("Provider node updated, but connections refresh failed:", error);
    }
  };

  const handleUpdateConnection = async (
    formData: z.input<typeof updateProviderConnectionSchema>
  ) => {
    try {
      const res = await fetch(`/api/providers/${selectedConnection?.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        await fetchConnections();
        setShowEditModal(false);
        return null;
      }
      const data = await res.json().catch(() => ({}));
      return data.error?.message || data.error || t("failedSaveConnection");
    } catch (error) {
      console.log("Error updating connection:", error);
      return t("failedSaveConnectionRetry");
    }
  };

  return { handleUpdateNode, handleUpdateConnection };
}
