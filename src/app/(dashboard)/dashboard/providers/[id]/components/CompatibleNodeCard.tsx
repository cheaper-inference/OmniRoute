"use client";

// Phase 1t.2 extraction — Issue #3501
import { useRouter } from "next/navigation";
import { Card, Button, Notice } from "@/shared/components";
import ProviderIcon from "@/shared/components/ProviderIcon";
import { getApiLabel, getApiPath } from "../providerPageHelpers";
import type { ProviderMessageTranslator } from "../providerPageHelpers";
import { useConfirmDialog } from "@/shared/hooks/useConfirmDialog";
import { SYSTEM_ONE_NODE_TYPE } from "@/shared/constants/systemOneProvider";

interface ProviderNode {
  baseUrl?: string;
  apiType?: string;
  chatPath?: string;
  prefix?: string;
  /** Optional operator-supplied remote icon URL (#2166). */
  iconUrl?: string;
  [key: string]: unknown;
}

interface CompatibleNodeCardProps {
  providerId: string;
  providerNode: ProviderNode;
  isCcCompatible: boolean;
  isAnthropicCompatible: boolean;
  isAnthropicProtocolCompatible: boolean;
  gateConnectionFlow: (callback: () => void) => void;
  openApiKeyAddFlow: () => void;
  onOpenEditNodeModal: () => void;
  t: ProviderMessageTranslator;
}

function getProtocolLabels(
  t: ProviderMessageTranslator,
  isSystemOne: boolean,
  isCc: boolean,
  isAnthropic: boolean
) {
  if (isSystemOne) {
    const name = t("systemOneCompatibleName");
    return { name, title: name, icon: "SO" };
  }
  if (isCc) {
    return { name: t("ccCompatibleLabel"), title: t("ccCompatibleDetailsTitle"), icon: "CC" };
  }
  if (isAnthropic) {
    return { name: t("anthropic"), title: t("anthropicCompatibleDetails"), icon: "AC" };
  }
  return { name: t("openai"), title: t("openaiCompatibleDetails"), icon: "OC" };
}

export default function CompatibleNodeCard({
  providerId,
  providerNode,
  isCcCompatible,
  isAnthropicCompatible,
  isAnthropicProtocolCompatible,
  gateConnectionFlow,
  openApiKeyAddFlow,
  onOpenEditNodeModal,
  t,
}: CompatibleNodeCardProps) {
  const { requestConfirm, confirmDialog } = useConfirmDialog();
  const router = useRouter();
  const isSystemOne = providerNode.type === SYSTEM_ONE_NODE_TYPE;
  const protocol = getProtocolLabels(t, isSystemOne, isCcCompatible, isAnthropicCompatible);

  return (
    <Card>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {providerNode.iconUrl && (
            <ProviderIcon
              providerId={providerId}
              src={providerNode.iconUrl}
              size={32}
              className="shrink-0 rounded-lg"
              fallbackText={protocol.icon}
            />
          )}
          <div>
            <h2 className="text-lg">{protocol.title}</h2>
            {isSystemOne ? (
              <p className="text-sm text-text-muted">
                {providerNode.baseUrl} · <code>{providerNode.prefix}/&lt;model&gt;</code>
              </p>
            ) : (
              <p className="text-sm text-text-muted">
                {getApiLabel(t, isAnthropicProtocolCompatible, providerNode?.apiType)} ·{" "}
                {(providerNode.baseUrl || "").replace(/\/$/, "")}/
                {getApiPath(
                  isCcCompatible,
                  isAnthropicCompatible,
                  providerNode?.apiType,
                  providerNode?.chatPath
                )}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" icon="add" onClick={() => gateConnectionFlow(openApiKeyAddFlow)}>
            {t("add")}
          </Button>
          <Button size="sm" variant="secondary" icon="edit" onClick={onOpenEditNodeModal}>
            {t("edit")}
          </Button>
          <Button
            size="sm"
            variant="secondary"
            icon="delete"
            onClick={async () => {
              if (
                !(await requestConfirm(
                  t("deleteCompatibleNodeConfirm", {
                    type: protocol.name,
                  })
                ))
              )
                return;
              try {
                const res = await fetch(`/api/provider-nodes/${providerId}`, {
                  method: "DELETE",
                });
                if (res.ok) {
                  router.push("/dashboard/providers");
                  router.refresh();
                }
              } catch (error) {
                console.error("Error deleting provider node:", error);
              }
            }}
          >
            {t("delete")}
          </Button>
        </div>
      </div>
      {isCcCompatible && (
        <Notice variant="warning" icon="warning" className="mb-4">
          {t("ccCompatibleValidationHint")}
        </Notice>
      )}
      {confirmDialog}
    </Card>
  );
}
