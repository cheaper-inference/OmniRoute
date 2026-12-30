"use client";

import { useMemo, useState } from "react";
import Card from "@/shared/components/Card";
import ChatGptLocalUsage from "@/shared/components/ChatGptLocalUsage";
import { hasChatGptUsageLimit } from "@/shared/utils/chatgptPlanUi";
import {
  isProviderBillingProvider,
  type ProviderBillingStatus,
} from "@/shared/utils/providerBilling";
import { pickDisplayValue } from "@/shared/utils/maskEmail";
import {
  normalizePlanTier,
  resolvePlanValue,
  worstStatus,
  filterQuotasByVisibility,
  getHiddenQuotaRows,
  computeCanEditCutoff,
  computeCanRedeemResetCredit,
  hasQuotaCutoffOverrides,
  type CardStatus,
} from "./utils";
import QuotaCardHeader from "./parts/QuotaCardHeader";
import QuotaCardExpanded from "./parts/QuotaCardExpanded";
import ProviderUsdCostModal from "./ProviderUsdCostModal";
import type { CodexPaidCredits } from "@/lib/providers/codexPaidCredits";
import {
  antigravityGroupVisibilityRow,
  antigravityQuotaBelongsToGroup,
  resolveAntigravityQuotaGroups,
} from "./AntigravityQuotaGroups";
import { getQuotaCheckOptOutState } from "@/lib/providers/quotaPreflightOptOut";

const STATUS_BORDER: Record<CardStatus, string> = {
  critical: "var(--color-error)",
  alert: "var(--color-warning)",
  ok: "var(--color-success)",
  empty: "transparent",
};

const EMPTY_QUOTAS: any[] = [];

interface QuotaCardProps {
  connection: any;
  quota:
    | {
        quotas?: any[];
        plan?: string | null;
        message?: string | null;
        billing?: ProviderBillingStatus | null;
        raw?: {
          billing?: ProviderBillingStatus | null;
          bankedResetCredits?: number;
          quotaGroups?: Array<Record<string, unknown>>;
          paidCredits?: CodexPaidCredits;
          speed?: unknown;
          modelUsage?: unknown;
        };
        stale?: { since?: string; reason?: string } | null;
      }
    | undefined;
  loading: boolean;
  error: string | null;
  refreshedAt?: string;
  emailsVisible: boolean;
  providerLabel: string;
  providerIconUrl?: string;
  /** Shared page clock (epoch ms); the page advances it on every manual refresh. */
  now: number;
  onRefresh: () => void;
  onOpenCutoff: () => void;
  onOpenResetCredits?: () => void;
  onToggleActive: (nextActive: boolean) => void;
  togglingActive: boolean;
  redeemingResetCredit?: boolean;
  loadingResetCredits?: boolean;
  /** Per-operator quota row visibility (upstream 9router#2371 port). */
  quotaVisibility?: Record<string, { hidden?: string[] }>;
  onHideQuota?: (quota: any) => void;
  onShowQuota?: (quota: any) => void;
}

export default function QuotaCard({
  connection,
  quota,
  loading,
  error,
  refreshedAt,
  emailsVisible,
  providerLabel,
  providerIconUrl,
  now,
  onRefresh,
  onOpenCutoff,
  onOpenResetCredits,
  onToggleActive,
  togglingActive,
  redeemingResetCredit = false,
  loadingResetCredits = false,
  quotaVisibility,
  onHideQuota,
  onShowQuota,
}: QuotaCardProps) {
  const isActive = connection.isActive ?? true;
  const [costModalOpen, setCostModalOpen] = useState(false);
  const rawQuotas = quota?.quotas ?? EMPTY_QUOTAS;
  // Per-account visibility (9router#4767); provider entry is a legacy fallback.
  const visibilityScope = useMemo(
    () => ({ connectionId: connection.id, provider: connection.provider }),
    [connection.id, connection.provider]
  );
  const quotas = useMemo(
    () => filterQuotasByVisibility(visibilityScope, rawQuotas, quotaVisibility),
    [visibilityScope, rawQuotas, quotaVisibility]
  );
  const hiddenQuotaRows = useMemo(() => {
    const groupRows =
      connection.provider === "antigravity" || connection.provider === "agy"
        ? resolveAntigravityQuotaGroups(quota?.raw?.quotaGroups, rawQuotas).map(
            antigravityGroupVisibilityRow
          )
        : [];
    return getHiddenQuotaRows(visibilityScope, [...rawQuotas, ...groupRows], quotaVisibility);
  }, [visibilityScope, rawQuotas, quotaVisibility, connection.provider, quota?.raw?.quotaGroups]);
  const cardStatus = useMemo<CardStatus>(() => {
    if (connection.provider !== "antigravity" && connection.provider !== "agy")
      return worstStatus(quotas);
    const hiddenGroups = resolveAntigravityQuotaGroups(quota?.raw?.quotaGroups, rawQuotas).filter(
      (group) =>
        hiddenQuotaRows.some(
          (row) => row.modelKey === antigravityGroupVisibilityRow(group).modelKey
        )
    );
    return worstStatus(
      quotas.filter(
        (row) => !hiddenGroups.some((group) => antigravityQuotaBelongsToGroup(row, group))
      )
    );
  }, [quotas, hiddenQuotaRows, connection.provider, quota?.raw?.quotaGroups, rawQuotas]);
  const tierMeta = useMemo(
    () =>
      normalizePlanTier(
        resolvePlanValue(
          quota?.plan ?? null,
          connection.providerSpecificData ?? null,
          connection.provider
        ),
        connection.provider
      ),
    [quota?.plan, connection.providerSpecificData, connection.provider]
  );
  const resolvedPlan = useMemo(
    () =>
      resolvePlanValue(
        quota?.plan ?? null,
        connection.providerSpecificData ?? null,
        connection.provider
      ),
    [quota?.plan, connection.providerSpecificData, connection.provider]
  );
  const accountLabel = useMemo(
    () =>
      pickDisplayValue(
        [connection.name, connection.displayName, connection.email],
        emailsVisible,
        connection.provider
      ) ||
      connection.id ||
      connection.provider,
    [connection, emailsVisible]
  );

  const hasOverrides = hasQuotaCutoffOverrides(connection);
  const quotaOptOut = useMemo(
    () => getQuotaCheckOptOutState(connection.providerSpecificData),
    [connection.providerSpecificData]
  );
  const hasStaleData = !!quota?.stale;
  const displayRefreshedAt = quota?.stale?.since || refreshedAt;
  const canEditCutoff = computeCanEditCutoff(quotas) || quotaOptOut.hasAnyOptOut;
  const canRedeemResetCredit = computeCanRedeemResetCredit(connection.provider, quotas, {
    raw: quota?.raw,
    authType: connection.authType,
  });

  return (
    <Card
      padding="none"
      className={`flex flex-col overflow-hidden transition-opacity ${isActive ? "" : "opacity-60"}`}
      style={{ borderLeft: `3px solid ${STATUS_BORDER[cardStatus]}` }}
    >
      <QuotaCardHeader
        connection={connection}
        providerLabel={providerLabel}
        providerIconUrl={providerIconUrl}
        cardStatus={cardStatus}
        tierMeta={tierMeta}
        resolvedPlan={resolvedPlan}
        emailsVisible={emailsVisible}
        hasStaleData={hasStaleData}
        onToggleActive={onToggleActive}
        togglingActive={togglingActive}
        onTestSent={onRefresh}
        now={now}
      />
      {connection.provider === "chatgpt" && (
        <ChatGptLocalUsage
          connectionId={connection.id}
          limitReached={hasChatGptUsageLimit(connection)}
        />
      )}
      {connection.provider !== "chatgpt" && (
        <QuotaCardExpanded
          quotas={quotas}
          quotaGroups={quota?.raw?.quotaGroups}
          paidCredits={quota?.raw?.paidCredits}
          speed={quota?.raw?.speed}
          now={now}
          cursorModelUsage={connection.provider === "cursor" ? quota?.raw?.modelUsage : undefined}
          providerId={connection.provider}
          authType={connection.authType}
          loading={loading}
          error={error}
          message={quota?.message ?? null}
          billing={
            isProviderBillingProvider(connection.provider)
              ? (quota?.billing ?? quota?.raw?.billing)
              : null
          }
          refreshedAt={displayRefreshedAt}
          hasStaleData={hasStaleData}
          onRefresh={onRefresh}
          onOpenCutoff={onOpenCutoff}
          onOpenCost={() => setCostModalOpen(true)}
          onOpenResetCredits={canRedeemResetCredit ? onOpenResetCredits : undefined}
          hiddenQuotaRows={hiddenQuotaRows}
          onHideQuota={onHideQuota}
          onShowQuota={onShowQuota}
          canEditCutoff={canEditCutoff}
          hasCutoffOverrides={hasOverrides}
          quotaPreflightDisabled={quotaOptOut.quotaPreflightDisabled}
          limitPolicyDisabled={quotaOptOut.limitPolicyDisabled}
          canRedeemResetCredit={canRedeemResetCredit}
          redeemingResetCredit={redeemingResetCredit}
          loadingResetCredits={loadingResetCredits}
        />
      )}
      <ProviderUsdCostModal
        isOpen={costModalOpen}
        onClose={() => setCostModalOpen(false)}
        connection={connection}
        providerLabel={providerLabel}
        accountLabel={accountLabel}
      />
    </Card>
  );
}
