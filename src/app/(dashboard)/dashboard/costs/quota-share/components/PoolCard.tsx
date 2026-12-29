"use client";

import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";
import ProviderIcon from "@/shared/components/ProviderIcon";
import useEmailPrivacyStore from "@/store/emailPrivacyStore";
import { maskEmailLikeValue } from "@/shared/utils/maskEmail";
import type { QuotaPool } from "@/lib/quota/dimensions";
import type { PoolUsageSnapshot } from "@/lib/quota/types";
import DimensionBar from "./DimensionBar";
import AllocationTable, { type LendingAllocation } from "./AllocationTable";
import BurnRateChart from "./BurnRateChart";
import StackedAllocationBar from "./StackedAllocationBar";
import AccountQuotaRow from "./AccountQuotaRow";
import PoolSchedulesCard from "./PoolSchedulesCard";
import UsageLogCard from "./UsageLogCard";

export interface PoolCardProps {
  pool: Omit<QuotaPool, "allocations"> & { allocations: LendingAllocation[] };
  usage: PoolUsageSnapshot | null;
  /** Map from apiKeyId to display name */
  keyLabels: Record<string, string>;
  /** Connection display label */
  connectionLabel: string;
  /** Primary provider identifier */
  provider: string;
  /** Optional list of all provider identifiers when pool has multiple connections */
  providers?: string[];
  /** Optional list of all connection IDs in this pool — passed to AccountQuotaRow */
  connectionIds?: string[];
  onEdit: () => void;
  onRemove: () => void;
}

/**
 * Status of the fullest window: one window at its limit is enough for the quota gate to refuse
 * requests, however empty the others are. A window without a configured limit never blocks, so it
 * is skipped here as in enforceQuotaShare. The usage API multiplies each limit by the number of
 * accounts, the unconfigured placeholder (Number.EPSILON) included.
 */
function computeStatus(
  pool: PoolCardProps["pool"],
  usage: PoolUsageSnapshot | null
): "green" | "amber" | "red" {
  const accountCount = pool.connectionIds?.length || 1;
  let fullest = 0;
  for (const { limit, consumedTotal } of usage?.dimensions ?? []) {
    if (!(limit / accountCount > Number.EPSILON)) continue;
    fullest = Math.max(fullest, (consumedTotal / limit) * 100);
  }
  if (fullest > 80) return "red";
  if (fullest > 50) return "amber";
  return "green";
}

const STATUS_ICONS = {
  green: { icon: "check_circle", cls: "text-success" },
  amber: { icon: "warning", cls: "text-warning" },
  red: { icon: "error", cls: "text-error" },
};

export default function PoolCard({
  pool,
  usage,
  keyLabels,
  connectionLabel,
  provider,
  providers,
  connectionIds,
  onEdit,
  onRemove,
}: PoolCardProps) {
  const t = useTranslations("quotaShare");
  const emailsVisible = useEmailPrivacyStore((s) => s.emailsVisible);
  const status = computeStatus(pool, usage);
  const { icon: statusIcon, cls: statusCls } = STATUS_ICONS[status];

  const displayName = emailsVisible ? pool.name : maskEmailLikeValue(pool.name);
  const displayConnectionLabel = emailsVisible
    ? connectionLabel
    : maskEmailLikeValue(connectionLabel);

  // Check for plan dimensions from usage
  const hasDimensions = !!usage?.dimensions?.length;

  return (
    <Card padding="md">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          {/* Provider icon(s): show one per provider when multi-connection, else single icon */}
          {providers && providers.length > 1 ? (
            <div className="flex items-center gap-0.5 shrink-0">
              {providers.slice(0, 3).map((p) => (
                <div
                  key={p}
                  className="w-5 h-5 rounded flex items-center justify-center overflow-hidden bg-bg-subtle"
                >
                  <ProviderIcon providerId={p} size={20} type="color" />
                </div>
              ))}
              {providers.length > 3 && (
                <span className="text-3xs text-text-muted font-semibold ml-0.5">
                  +{providers.length - 3}
                </span>
              )}
            </div>
          ) : (
            <div className="w-7 h-7 rounded-md flex items-center justify-center overflow-hidden shrink-0 bg-bg-subtle">
              <ProviderIcon providerId={provider} size={28} type="color" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Icon name={statusIcon} size={16} className={statusCls} />
              <span className="text-sm font-semibold text-text-main truncate">
                {displayName} · {displayConnectionLabel}
              </span>
            </div>
            <div className="text-2xs text-text-muted">
              {t("allocationsCount", { count: pool.allocations.length })} · ID:{" "}
              {pool.id.slice(0, 12)}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onEdit}
            title={t("editAllocations")}
            aria-label={t("editAllocations")}
            tone="muted"
          >
            <Icon name="edit" size={16} />
          </Button>
          <Button
            variant="destructive-ghost"
            size="icon-sm"
            onClick={onRemove}
            title={t("removePool")}
            aria-label={t("removePool")}
          >
            <Icon name="delete" size={16} />
          </Button>
        </div>
      </div>

      {/* Dimensions side-by-side */}
      {hasDimensions ? (
        <div
          className="grid gap-3 mb-3"
          style={{
            gridTemplateColumns: `repeat(${Math.min(usage?.dimensions?.length ?? 0, 3)}, 1fr)`,
          }}
        >
          {(usage?.dimensions ?? []).map((dim, i) => (
            <DimensionBar
              key={`${dim.unit}-${dim.window}-${i}`}
              dimension={{ unit: dim.unit, window: dim.window, limit: dim.limit }}
              consumedTotal={dim.consumedTotal}
            />
          ))}
        </div>
      ) : (
        <div className="text-xs text-text-muted italic mb-3">
          {t("multiDimensionLabel")} — {t("loading")}
        </div>
      )}

      {/* Stacked allocation bar — per-key slices */}
      <StackedAllocationBar allocations={pool.allocations} usage={usage} keyLabels={keyLabels} />

      {/* Allocation table */}
      <div className="mb-3">
        <h4 className="ci-eyebrow mb-1.5" data-size="3xs" data-weight="medium">
          {t("allocationsHeading")}
        </h4>
        <AllocationTable
          allocations={pool.allocations}
          usage={usage}
          keyLabels={keyLabels}
          consentMode={pool.borrowMode === "consent"}
        />
      </div>

      {/* Account quota row — read-only upstream quota per connection */}
      <AccountQuotaRow provider={provider} providers={providers} connectionIds={connectionIds} />

      {/* Burn rate chart */}
      {usage && (
        <div className="pt-2 border-t border-border">
          <BurnRateChart usage={usage} />
        </div>
      )}

      {/* Time-aware quota windows — collapsible, collapsed by default */}
      <PoolSchedulesCard poolId={pool.id} />

      {/* Usage log — collapsible, collapsed by default */}
      <UsageLogCard poolId={pool.id} keyLabels={keyLabels} />
    </Card>
  );
}
