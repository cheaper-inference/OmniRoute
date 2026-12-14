"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/shared/components";
import type { ProxyBatchAction } from "./useProxyBatchOperations";

interface ProxyBatchActionsProps {
  selectedCount: number;
  autoTesting: boolean;
  testingOne?: boolean;
  batchAction: ProxyBatchAction | null;
  onBatchAction: (action: ProxyBatchAction) => void;
  onAutoTestAll: () => void;
}

export function ProxyBatchActions({
  selectedCount,
  autoTesting,
  testingOne,
  batchAction,
  onBatchAction,
  onAutoTestAll,
}: ProxyBatchActionsProps) {
  const t = useTranslations("proxyRegistry");

  return (
    <>
      {selectedCount > 0 && (
        <>
          <span className="text-xs text-text-muted" role="status">
            {t("batchSelectedCount", { count: selectedCount })}
          </span>
          <Button
            size="sm"
            variant="secondary"
            icon="check_circle"
            onClick={() => onBatchAction("active")}
            disabled={batchAction !== null}
            loading={batchAction === "active"}
            data-testid="proxy-registry-batch-activate"
          >
            {t("batchActivateSelected", { count: selectedCount })}
          </Button>
          <Button
            size="sm"
            variant="secondary"
            icon="block"
            onClick={() => onBatchAction("inactive")}
            disabled={batchAction !== null}
            loading={batchAction === "inactive"}
            data-testid="proxy-registry-batch-deactivate"
          >
            {t("batchDeactivateSelected", { count: selectedCount })}
          </Button>
          <Button
            size="sm"
            variant="danger"
            icon="delete"
            onClick={() => onBatchAction("delete")}
            disabled={batchAction !== null}
            loading={batchAction === "delete"}
            data-testid="proxy-registry-batch-delete"
          >
            {t("batchDeleteSelected", { count: selectedCount })}
          </Button>
        </>
      )}
      <Button
        size="sm"
        variant="secondary"
        icon="network_check"
        onClick={onAutoTestAll}
        loading={autoTesting}
        disabled={testingOne}
        data-testid="proxy-registry-test-all"
      >
        {t("testAll")}
      </Button>
    </>
  );
}
