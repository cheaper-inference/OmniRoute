"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Badge from "@/shared/components/Badge";
import Button from "@/shared/components/Button";
import Icon from "@/shared/components/Icon";
import { Spinner } from "@/shared/components/Loading";
import { buildGrokBillingCardRows } from "@/shared/utils/grokBilling";
import { buildKimiBillingCardRows } from "@/shared/utils/kimiBilling";
import {
  isKimiBillingStatus,
  isProviderBillingProvider,
  type ProviderBillingStatus,
} from "@/shared/utils/providerBilling";
import {
  formatCountdown,
  formatQuotaLabel,
  getBarColor,
  getQuotaRemainingPercentage,
  getQuotaVisibilityKey,
  shouldShowQuotaUsageCount,
} from "../utils";
import QuotaMiniBar from "../QuotaMiniBar";
import { translateUsageOrFallback, type UsageTranslationValues } from "../i18nFallback";
import {
  findKiloPassQuotaRow,
  isKiloPassDisplayRow,
  hasFixedQuotaOrder,
  hasCanonicalWindowOrder,
  sortQuotasByWindow,
} from "../quotaParsing";
import KiloPassMeter from "./KiloPassMeter";
import QuotaCardSpeed from "./QuotaCardSpeed";
import { hasCodexPaidCredits, type CodexPaidCredits } from "@/lib/providers/codexPaidCredits";
import AntigravityQuotaGroups, {
  antigravityGroupVisibilityRow,
  resolveAntigravityQuotaGroups,
} from "../AntigravityQuotaGroups";
import CursorModelUsageTable from "../CursorModelUsageTable";

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: "$",
  CNY: "¥",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
  KRW: "₩",
  INR: "₹",
};

const DEFAULT_VISIBLE_ROWS = 3;
const CLAUDE_USAGE_SETTINGS_URL = "https://claude.ai/settings/usage";

function ProviderBillingDetails({ billing }: { billing: ProviderBillingStatus }) {
  const t = useTranslations("usage");
  const locale = useLocale();
  const rows = isKimiBillingStatus(billing)
    ? buildKimiBillingCardRows(billing, locale, (key, fallback) =>
        translateUsageOrFallback(t, key, fallback)
      )
    : buildGrokBillingCardRows(billing, locale, (key, fallback) =>
        translateUsageOrFallback(t, key, fallback)
      );

  return (
    <div className="flex flex-col gap-1.5 border-t border-border/40 pt-2 text-2xs text-text-main">
      {rows.map((row) =>
        row.kind === "link" ? (
          <a
            key={`${row.kind}-${row.label}`}
            href={row.href}
            target={row.target}
            rel={row.rel}
            className="inline-flex w-fit items-center gap-1 font-medium text-primary hover:underline"
          >
            {row.label}
            <Icon name="open_in_new" size={12} />
          </a>
        ) : (
          <div
            key={`${row.kind}-${row.label}`}
            className={`flex justify-between gap-2 ${
              row.kind === "status" ? "items-start" : "items-center"
            }`}
          >
            <span>{row.label}</span>
            <span
              className={`font-semibold ${row.kind === "status" ? "text-right" : "tabular-nums"}`}
            >
              {row.value}
            </span>
          </div>
        )
      )}
    </div>
  );
}

/** Pure helper — sorts quotas by remaining percentage, highest first. */
export function sortQuotasByRemaining(quotas: any[]): any[] {
  return [...quotas].sort(
    (a, b) => getQuotaRemainingPercentage(b) - getQuotaRemainingPercentage(a)
  );
}

/**
 * Pure helper — resolves the display order for a provider's quotas.
 * Providers with a deterministic fixed-window order (Codex, GLM family,
 * Kimi Coding — see quotaParsing.ts) keep the order
 * parseQuotaData() already established. Every other provider still gets the
 * remaining-percentage sort. Fixes #6687 (bars re-sorted by % undid the fixed
 * session/weekly order).
 *
 * #7764 residual: providers outside that whitelist which nonetheless report
 * rolling time windows (claude, minimax, zai, command-code, ...) are ordered
 * chronologically via `hasCanonicalWindowOrder`/`sortQuotasByWindow`, so the
 * expanded card agrees with the collapsed card (`topQuotas`) and with sibling
 * accounts of the same provider.
 */
export function resolveQuotaDisplayOrder(providerId: string | undefined, quotas: any[]): any[] {
  if (hasFixedQuotaOrder(providerId)) return [...quotas];
  if (hasCanonicalWindowOrder(quotas)) return sortQuotasByWindow(quotas);
  return sortQuotasByRemaining(quotas);
}

/**
 * Pure helper — slices the sorted quotas down to the visible window.
 * For Kilo Code, the compact USD Balance row (`isCredits`) stays visible
 * alongside the 3 quota-bar slots so a 3-window Coding Plan (5h/1w/1mo) +
 * Balance card does not hide either a window or the wallet balance behind
 * "Show 1 more". All other providers keep the fixed 3-row cutoff.
 */
export function getVisibleQuotas(
  sortedQuotas: any[],
  expanded: boolean,
  providerId?: string
): any[] {
  if (expanded) return sortedQuotas;
  if (String(providerId || "").toLowerCase() !== "kilocode") {
    return sortedQuotas.slice(0, DEFAULT_VISIBLE_ROWS);
  }
  const hasNonCredit = sortedQuotas.some((q) => !q?.isCredits);
  if (!hasNonCredit) return sortedQuotas.slice(0, DEFAULT_VISIBLE_ROWS);
  let nonCreditSeen = 0;
  return sortedQuotas.filter((q) => {
    if (q?.isCredits) return true;
    nonCreditSeen += 1;
    return nonCreditSeen <= DEFAULT_VISIBLE_ROWS;
  });
}

/**
 * Pure helper — the loading placeholder replaces the entire quota section
 * with a spinner. Swapping rows for a spinner mid-refresh collapses the card
 * height, which rebalances the outer CSS multi-column layout (provider groups
 * visibly jump between columns). Only the initial load (nothing to display
 * yet) may show the placeholder; a refresh keeps the stale rows rendered
 * while the refresh button icon spins, and the UI updates once new data
 * arrives.
 */
export function shouldShowLoadingPlaceholder(
  loading: boolean,
  quotaCount: number,
  message?: string | null
): boolean {
  return loading && quotaCount === 0 && !message;
}

interface Props {
  quotas: any[];
  quotaGroups?: Array<Record<string, unknown>>;
  providerId?: string;
  authType?: string;
  loading: boolean;
  error: string | null;
  message?: string | null;
  billing?: ProviderBillingStatus | null;
  paidCredits?: CodexPaidCredits;
  refreshedAt?: string;
  hasStaleData: boolean;
  onRefresh: () => void;
  onOpenCutoff: () => void;
  onOpenCost: () => void;
  onOpenResetCredits?: () => void;
  canEditCutoff: boolean;
  hasCutoffOverrides: boolean;
  quotaPreflightDisabled?: boolean;
  limitPolicyDisabled?: boolean;
  canRedeemResetCredit?: boolean;
  redeemingResetCredit?: boolean;
  loadingResetCredits?: boolean;
  /** Per-operator quota row visibility (upstream 9router#2371 port). */
  hiddenQuotaRows?: any[];
  onHideQuota?: (quota: any) => void;
  onShowQuota?: (quota: any) => void;
  /** Read-time decode-speed stats from the usage API (`speed` payload). */
  speed?: unknown;
  /** Shared card clock (epoch ms) driving every "Resets in" countdown. */
  now?: number;
  /** Cursor only: per-model tokens + billed cost rows (`raw.modelUsage`); absent → no table. */
  cursorModelUsage?: unknown;
}

export function QuotaCreditRow({
  quota,
}: {
  quota: {
    name: string;
    displayName?: string | null;
    remainingPercentage?: number | null;
    currency?: string | null;
    creditCount?: number | null;
    remaining?: number | null;
    monthlySpendReported?: boolean;
  };
}) {
  const t = useTranslations("usage");
  const colors = getBarColor(quota.remainingPercentage ?? 0);
  const currency = quota.currency ?? "";
  const symbol = CURRENCY_SYMBOLS[currency] ?? currency;
  const rawAmount = quota.creditCount ?? quota.remaining ?? 0;
  const sign = rawAmount < 0 ? "-" : "";
  const amount = Math.abs(rawAmount).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const label =
    typeof quota.monthlySpendReported === "boolean"
      ? translateUsageOrFallback(t, "claudeMonthlySpendRemaining", "Monthly spend remaining")
      : quota.displayName || formatQuotaLabel(quota.name) || t("creditsLabel");
  const value =
    quota.monthlySpendReported === false
      ? {
          text: translateUsageOrFallback(t, "claudeMonthlySpendUnavailable", "Not reported"),
          title: translateUsageOrFallback(
            t,
            "claudeMonthlySpendUnavailableReason",
            "Requires a reported monthly cap and amount used."
          ),
        }
      : { text: `${sign}${symbol}${amount}`, style: { color: colors.text } };

  return (
    <div className="flex min-h-[34px] items-center justify-between gap-2 py-1">
      <span className="flex min-w-0 flex-1 items-center gap-1.5 text-[12px] font-medium leading-none text-text-main">
        <span className="inline-flex size-6 shrink-0 items-center justify-center">
          <span style={{ color: colors.text }}>
            <Icon name="paid" size={15} />
          </span>
        </span>
        <span className="truncate leading-none">{label}</span>
      </span>
      <span
        className="inline-flex h-6 shrink-0 items-center text-[12px] font-semibold leading-none tabular-nums"
        style={value.style}
        title={value.title}
      >
        {value.text}
      </span>
    </div>
  );
}

function QuotaDetailRow({
  q,
  kiloPassRow = null,
  onHideQuota,
  onOpenResetCredits,
  loadingResetCredits = false,
  now,
}: {
  q: any;
  /** Collapsed Kilo Pass display row; present only on kilocode provider cards. */
  kiloPassRow?: any | null;
  onHideQuota?: (quota: any) => void;
  onOpenResetCredits?: () => void;
  loadingResetCredits?: boolean;
  /** Shared card clock (epoch ms) so the countdown recomputes on ticks and refreshes. */
  now?: number;
}) {
  const t = useTranslations("usage");
  const canHide = typeof onHideQuota === "function" && !q.isCredits && !q.isResetCredits;
  if (isKiloPassDisplayRow(q)) {
    return (
      <KiloPassMeter
        base={q.kiloPassBase ?? kiloPassRow?.kiloPassBase ?? 0}
        bonus={q.kiloPassBonus ?? kiloPassRow?.kiloPassBonus ?? 0}
        used={q.used}
        total={q.total}
        remaining={q.remaining}
        nextBillingAt={q.resetAt ?? kiloPassRow?.resetAt ?? null}
        balance={q.kiloPassBalance ?? null}
      />
    );
  }

  if (q.isResetCredits) {
    const colors = getBarColor(q.remainingPercentage ?? 100);
    return (
      <div className="flex min-h-[34px] items-center justify-between gap-2 py-1">
        <span className="flex min-w-0 flex-1 items-center gap-1.5 text-[12px] font-medium leading-none text-text-main">
          <span className="inline-flex size-6 shrink-0 items-center justify-center">
            <span style={{ color: colors.text }}>
              <Icon name="restart_alt" size={15} />
            </span>
          </span>
          <span className="truncate leading-none">
            {translateUsageOrFallback(t, "resetCreditsLabel", "Reset credits")}
          </span>
        </span>
        <ResetCreditBalance
          count={Number(q.creditCount ?? q.remaining ?? 0)}
          pending={q.resetCreditRedemptionPending === true}
          color={colors.text}
          onOpen={onOpenResetCredits}
          loading={loadingResetCredits}
        />
      </div>
    );
  }

  if (q.isCredits) return <QuotaCreditRow quota={q} />;

  const pctRaw = getQuotaRemainingPercentage(q);
  const pct = Math.round(pctRaw);
  const colors = getBarColor(pct);
  const cd = formatCountdown(q.resetAt, now);
  const label = q.displayName || formatQuotaLabel(q.name);
  const usedNum = Number(q.used || 0);
  const totalNum = Number(q.total || 0);
  const showUsage = shouldShowQuotaUsageCount(q);

  return (
    <div className="flex flex-col gap-1 py-1" title={q.modelKey || q.name}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-medium text-text-main truncate">{label}</span>
        <span
          className="text-[12px] font-semibold tabular-nums shrink-0"
          style={{ color: colors.text }}
        >
          {q.unlimited ? "∞" : translateUsageOrFallback(t, "percentLeft", `${pct}% left`, { pct })}
        </span>
        {canHide && (
          <Button
            variant="ghost"
            size="icon-2xs"
            tone="muted"
            onClick={(e) => {
              e.stopPropagation();
              onHideQuota?.(q);
            }}
            className="shrink-0"
            title={translateUsageOrFallback(t, "hideQuotaRow", "Hide this quota row")}
            aria-label={translateUsageOrFallback(t, "hideQuotaRow", "Hide this quota row")}
          >
            <Icon name="visibility_off" size={13} className="leading-none" />
          </Button>
        )}
      </div>
      {!q.unlimited && <QuotaMiniBar percent={pct} label={label} size="sm" />}
      <div className="flex items-center justify-between gap-2 text-3xs text-text-muted tabular-nums">
        <span>
          {showUsage ? (
            <>
              {usedNum.toLocaleString()} / {totalNum.toLocaleString()}
            </>
          ) : q.creditsUsed !== undefined ? (
            translateUsageOrFallback(
              t,
              "aiCreditsUsed",
              `${Number(q.creditsUsed).toLocaleString()} AI Credits used`,
              { count: Number(q.creditsUsed).toLocaleString() }
            )
          ) : null}
        </span>
        {q.staleAfterReset ? (
          <span title={t("refreshing")}>⟳</span>
        ) : cd ? (
          <span>
            ⏱ {t("resetsIn")} {cd}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function CodexPaidCreditBalance({ paidCredits }: { paidCredits: CodexPaidCredits }) {
  const t = useTranslations("usage");
  return (
    <div className="flex justify-between gap-2 border-t border-border/40 pt-2 text-2xs text-text-main">
      <span>{t("codexPaidCreditsLabel")}</span>
      <span className="font-semibold">
        {paidCredits.overageLimitReached || !hasCodexPaidCredits(paidCredits)
          ? t("codexPaidCreditsUnavailable")
          : paidCredits.unlimited
            ? t("codexPaidCreditsUnlimited")
            : paidCredits.balance === null
              ? t("codexPaidCreditsAvailable")
              : paidCredits.balance.toLocaleString()}
      </span>
    </div>
  );
}

function ResetCreditBalance({
  count,
  pending,
  color,
  onOpen,
  loading,
}: {
  count: number;
  pending: boolean;
  color: string;
  onOpen?: () => void;
  loading: boolean;
}) {
  const t = useTranslations("usage");
  if (pending) {
    return (
      <span role="status" className="text-[12px] text-text-muted">
        {translateUsageOrFallback(t, "resetCreditsAwaitingRefresh", "Awaiting refresh")}
      </span>
    );
  }
  return (
    <Button
      variant="ghost"
      size="2xs"
      disabled={!onOpen || loading}
      onClick={(event) => {
        event.stopPropagation();
        onOpen?.();
      }}
      aria-label={translateUsageOrFallback(t, "viewResetCredits", "View reset credits")}
      className="shrink-0 tabular-nums"
      style={{ color }}
    >
      {loading && <Spinner decorative size="xs" />}
      {count.toLocaleString(undefined, { maximumFractionDigits: 0 })}
      <Icon name="chevron_right" size={13} />
    </Button>
  );
}

export default function QuotaCardExpanded({
  quotas,
  quotaGroups = [],
  providerId,
  authType,
  loading,
  error,
  message,
  billing,
  paidCredits,
  refreshedAt,
  hasStaleData,
  onRefresh,
  onOpenCutoff,
  onOpenCost,
  onOpenResetCredits,
  canEditCutoff,
  hasCutoffOverrides,
  quotaPreflightDisabled = false,
  limitPolicyDisabled = false,
  canRedeemResetCredit = false,
  redeemingResetCredit = false,
  loadingResetCredits = false,
  hiddenQuotaRows = [],
  onHideQuota,
  onShowQuota,
  speed,
  cursorModelUsage,
  now,
}: Props) {
  const t = useTranslations("usage");
  const tr = (key: string, fallback: string, values?: UsageTranslationValues) =>
    translateUsageOrFallback(t, key, fallback, values);

  const [expanded, setExpanded] = useState(false);
  const resolvedAntigravityGroups = useMemo(
    () =>
      providerId === "antigravity" || providerId === "agy"
        ? resolveAntigravityQuotaGroups(quotaGroups, quotas)
        : [],
    [providerId, quotaGroups, quotas]
  );
  const sortedQuotas = useMemo(
    () => resolveQuotaDisplayOrder(providerId, quotas),
    [quotas, providerId]
  );
  const collapsedQuotas = useMemo(
    () => getVisibleQuotas(sortedQuotas, false, providerId),
    [sortedQuotas, providerId]
  );
  const visibleQuotas = expanded ? sortedQuotas : collapsedQuotas;
  const canToggleExpand = collapsedQuotas.length < sortedQuotas.length;
  const hiddenCount = sortedQuotas.length - visibleQuotas.length;

  // Only Kilo Code cards host the dedicated Kilo Pass meter; the collapsed display row carries
  // the derived meter values while balance/renewal metadata render below it.
  const kiloPassRow = providerId === "kilocode" ? findKiloPassQuotaRow(sortedQuotas) : null;

  const refreshedLabel = refreshedAt
    ? new Date(refreshedAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
    : null;

  return (
    <div className="border-t border-border bg-bg-subtle/30 px-3 py-2.5 flex flex-col gap-1.5">
      {shouldShowLoadingPlaceholder(loading, sortedQuotas.length, message) ? (
        <div role="status" className="text-2xs text-text-muted flex items-center gap-1.5">
          <Spinner decorative size="xs" />
          {t("loadingQuotas")}
        </div>
      ) : error ? (
        <div className="text-2xs text-error flex items-start gap-1.5">
          <Icon name="error" size={13} />
          <span>{error}</span>
        </div>
      ) : (providerId === "antigravity" || providerId === "agy") &&
        resolvedAntigravityGroups.length > 0 ? (
        <AntigravityQuotaGroups
          groups={resolvedAntigravityGroups}
          now={now}
          hiddenKeys={hiddenQuotaRows.map(getQuotaVisibilityKey)}
          hideLabel={tr("hideQuotaRow", "Hide this quota row")}
          onHideGroup={
            onHideQuota ? (group) => onHideQuota(antigravityGroupVisibilityRow(group)) : undefined
          }
        />
      ) : quotas.length === 0 && message ? (
        <div className="text-2xs text-text-muted italic" title={message}>
          {message}
        </div>
      ) : quotas.length === 0 ? (
        <div className="text-2xs text-text-muted italic">{t("noQuotaData")}</div>
      ) : (
        <div className="flex flex-col divide-y divide-border/40">
          {visibleQuotas.map((q, i) => (
            <QuotaDetailRow
              key={`${q.name}-${q.modelKey ?? ""}-${i}`}
              q={q}
              kiloPassRow={kiloPassRow}
              onHideQuota={onHideQuota}
              onOpenResetCredits={q.isResetCredits ? onOpenResetCredits : undefined}
              loadingResetCredits={loadingResetCredits}
              now={now}
            />
          ))}
        </div>
      )}

      {isProviderBillingProvider(providerId) && billing && (
        <ProviderBillingDetails billing={billing} />
      )}
      {providerId === "claude" && authType === "oauth" && (
        <a
          href={CLAUDE_USAGE_SETTINGS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 w-fit items-center gap-1 text-2xs font-medium text-primary hover:underline sm:min-h-7"
        >
          {tr("openClaudeUsageSettings", "Open Claude usage settings")}
          <Icon name="open_in_new" size={12} />
        </a>
      )}
      {providerId === "codex" && paidCredits && (
        <CodexPaidCreditBalance paidCredits={paidCredits} />
      )}
      {providerId === "codex-app-server" && paidCredits && (
        <CodexPaidCreditBalance paidCredits={paidCredits} />
      )}

      {providerId === "cursor" && !error && <CursorModelUsageTable rows={cursorModelUsage} />}

      {!error && <QuotaCardSpeed speed={speed} />}

      {hiddenQuotaRows.length > 0 && (
        <div className="flex flex-wrap items-center gap-1 border-t border-border/40 pt-1.5 text-3xs text-text-muted">
          <Icon name="visibility_off" size={12} />
          <span>{tr("hiddenQuotaRowsLabel", "Hidden:")}</span>
          {hiddenQuotaRows.map((q) => (
            <Button
              key={getQuotaVisibilityKey(q)}
              variant="outline"
              size="2xs"
              onClick={(e) => {
                e.stopPropagation();
                onShowQuota?.(q);
              }}
              title={translateUsageOrFallback(t, "showQuotaRow", "Show this quota row")}
            >
              {q.displayName || formatQuotaLabel(q.name)}
            </Button>
          ))}
        </div>
      )}

      {!error && canToggleExpand && (
        <Button
          variant="outline"
          size="sm"
          aria-expanded={expanded}
          onClick={(e) => {
            e.stopPropagation();
            setExpanded((prev) => !prev);
          }}
          className="h-7 min-h-7 gap-1 px-2 text-2xs"
        >
          <Icon name={expanded ? "expand_less" : "expand_more"} size={12} />
          {expanded
            ? tr("showLessQuotas", "Show less")
            : tr("showMoreQuotas", `Show ${hiddenCount} more`, { count: hiddenCount })}
        </Button>
      )}

      <div className="min-w-0 space-y-1.5 pt-1.5 border-t border-border/40">
        {(quotaPreflightDisabled || limitPolicyDisabled) && (
          <div className="flex min-w-0">
            <Badge
              variant="warning"
              size="sm"
              icon="warning"
              role="status"
              data-quota-optout-badge
              className="max-w-full"
              title={
                quotaPreflightDisabled
                  ? tr(
                      "quotaCutoffsDisabledCardHint",
                      "Preflight cutoffs are disabled (quotaPreflightEnabled: false). Open Edit cutoffs to re-enable."
                    )
                  : tr(
                      "quotaLimitPolicyDisabledCardHint",
                      "Local quota limit policy is disabled (limitPolicy.enabled: false). Open Edit cutoffs to re-enable."
                    )
              }
            >
              <span className="truncate">
                {quotaPreflightDisabled
                  ? tr("quotaCutoffsDisabledBadge", "Quota cutoffs disabled")
                  : tr("quotaLimitPolicyDisabledBadge", "Limit policy disabled")}
              </span>
            </Badge>
          </div>
        )}
        <div className="flex min-w-0 items-center justify-end gap-2">
          {refreshedLabel && (
            <span
              className={`mr-auto text-3xs tabular-nums ${
                hasStaleData ? "text-warning" : "text-text-muted"
              }`}
              title={
                hasStaleData
                  ? t("staleQuotaTooltip")
                  : `${tr("lastRefreshed", "Last refreshed")}: ${refreshedLabel}`
              }
            >
              {tr("updatedShort", "Updated")} {refreshedLabel}
            </span>
          )}
          <Button
            variant="outline"
            size="icon-sm"
            disabled={loading}
            title={tr("forceRefresh", "Refresh now")}
            aria-label={tr("forceRefresh", "Refresh now")}
            onClick={(e) => {
              e.stopPropagation();
              onRefresh();
            }}
            className="inline-flex size-7 shrink-0 min-h-7"
          >
            {loading ? <Spinner decorative size="xs" /> : <Icon name="refresh" size={12} />}
          </Button>
        </div>
        <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,5rem),1fr))] gap-1.5">
          {canRedeemResetCredit && (
            <Button
              variant="outline"
              size="sm"
              disabled={loading || redeemingResetCredit || loadingResetCredits}
              onClick={(e) => {
                e.stopPropagation();
                onOpenResetCredits?.();
              }}
              className="h-auto min-h-0 min-w-0 gap-1 whitespace-normal break-words border-primary/40 px-1.5 py-1.5 text-2xs text-primary"
            >
              {redeemingResetCredit || loadingResetCredits ? (
                <Spinner decorative size="xs" />
              ) : (
                <Icon name="restart_alt" size={12} />
              )}
              <span className="min-w-0">{tr("manageResetCredits", "View credits")}</span>
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            disabled={!canEditCutoff}
            onClick={(e) => {
              e.stopPropagation();
              onOpenCutoff();
            }}
            className={`h-auto min-h-0 min-w-0 gap-1 whitespace-normal break-words px-1.5 py-1.5 text-2xs ${
              quotaPreflightDisabled || limitPolicyDisabled
                ? "border-warning/50 text-warning"
                : hasCutoffOverrides
                  ? "border-primary/40 text-primary"
                  : ""
            }`}
          >
            <Icon name="tune" size={12} />
            <span className="min-w-0">{tr("editCutoffs", "Edit cutoffs")}</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onOpenCost();
            }}
            className="h-auto min-h-0 min-w-0 gap-1 whitespace-normal break-words px-1.5 py-1.5 text-2xs"
          >
            <Icon name="bar_chart" size={12} />
            <span className="min-w-0">{t("usdCost")}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
