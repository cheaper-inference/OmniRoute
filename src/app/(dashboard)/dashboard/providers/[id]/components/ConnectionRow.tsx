"use client";

import Icon from "@/shared/components/Icon";

import { buttonVariants } from "@omniroute/ui-kit/button";
import {
  ChatGptManageUsageButton,
  ChatGptUsageLimitNotice,
} from "@/shared/components/ChatGptPlanUi";
import { hasChatGptUsageLimit } from "@/shared/utils/chatgptPlanUi";
import ConnectionTestButton from "@/shared/components/ConnectionTestButton";

// Phase 1d extraction — Issue #3501
// ConnectionRow (and its local helpers CooldownTimer, inferErrorType,
// getStatusPresentation) moved out of ProviderDetailPageClient.tsx.

import { readCookieExpiresAt } from "@/shared/utils/webCookieExpiry";
import { useState, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";
import {
  Badge,
  Button,
  Checkbox,
  InlineCode,
  ReorderControl,
  Select,
  Toggle,
} from "@/shared/components";
import { pickDisplayValue } from "@/shared/utils/maskEmail";
import useEmailPrivacyStore from "@/store/emailPrivacyStore";
import { isClaudeExtraUsageBlockEnabled } from "@/lib/providers/claudeExtraUsage";
import { getCodexServiceTierBadge } from "./codexServiceTierBadge";
import { shouldShowConnectionLastError, formatRelativeAge } from "./connectionRowHelpers";
import { resolveAgyAcpTier } from "@omniroute/open-sse/services/agyAcpTier.ts";
import { getGoogleVerificationAction } from "@omniroute/open-sse/services/antigravityVerification.ts";
import type { ConnectionRowProps } from "./connectionRowTypes";
import { getStatusPresentation } from "./connectionRowStatus";
import { getCodexEffectiveServiceTier } from "@/lib/providers/codexFastTier";
import { normalizeCodexLimitPolicy, providerText } from "../providerPageHelpers";
import { formatCodexPlanLabel, getCodexAccountSummary, getCodexPlanLabel } from "../codexPlanLabel";
import CodexAccountDetails from "./CodexAccountDetails";
import ConnectionQuotaPanel from "./ConnectionQuotaPanel";
import ConnectionQuotaRefreshButton from "./ConnectionQuotaRefreshButton";
import ConnectionIdChip from "./ConnectionIdChip";
import {
  isProviderQuotaVisible,
  supportsProviderQuota,
} from "@/shared/utils/providerQuotaVisibility";
import ProviderQuotaVisibilityToggle from "./ProviderQuotaVisibilityToggle";
import CodexPingNowButton from "./CodexPingNowButton";
import { formatApiKeyLast4 } from "@/shared/utils/apiKeyMask";

// ---------------------------------------------------------------------------
// Types (exported so the client can reference them without re-importing)
// ---------------------------------------------------------------------------

export type { ConnectionRowConnection, ConnectionRowProps } from "./connectionRowTypes";

// ---------------------------------------------------------------------------
// CooldownTimerProps (local — only used below)
// ---------------------------------------------------------------------------

interface CooldownTimerProps {
  until: string | number | Date;
}

// ---------------------------------------------------------------------------
// CooldownTimer
// ---------------------------------------------------------------------------

function CooldownTimer({ until }: CooldownTimerProps) {
  const [remaining, setRemaining] = useState("");

  useEffect(() => {
    const updateRemaining = () => {
      const diff = new Date(until).getTime() - Date.now();
      if (diff <= 0) {
        setRemaining("");
        return;
      }
      const secs = Math.floor(diff / 1000);
      if (secs < 60) {
        setRemaining(`${secs}s`);
      } else if (secs < 3600) {
        setRemaining(`${Math.floor(secs / 60)}m ${secs % 60}s`);
      } else {
        const hrs = Math.floor(secs / 3600);
        const mins = Math.floor((secs % 3600) / 60);
        setRemaining(`${hrs}h ${mins}m`);
      }
    };

    updateRemaining();
    const interval = setInterval(updateRemaining, 1000);
    return () => clearInterval(interval);
  }, [until]);

  if (!remaining) return null;

  return <span className="text-xs text-warning font-mono">⏱ {remaining}</span>;
}

function nativeShiftKey(event: { nativeEvent: Event }): boolean {
  return (event.nativeEvent as { shiftKey?: boolean }).shiftKey === true;
}

function ConnectionSelectBox({
  checked,
  onToggleSelect,
}: {
  checked?: boolean;
  onToggleSelect: (action: { checked: boolean; shiftKey: boolean }) => void;
}) {
  const shiftKeyRef = useRef(false);
  // The kit draws a bare Checkbox as a <label>, so the mouse lands on the label, not the
  // input. A shift-click there would first extend the text selection across the rows,
  // and Chromium then skips activating the label: the box would not toggle. Read the
  // shift key here and keep the selection where it is.
  return (
    <span
      className="inline-flex shrink-0"
      onMouseDown={(event) => {
        shiftKeyRef.current = event.shiftKey;
        if (event.shiftKey) event.preventDefault();
      }}
    >
      <Checkbox
        checked={checked}
        onChange={(event) =>
          onToggleSelect({
            checked: event.target.checked,
            shiftKey: nativeShiftKey(event) || shiftKeyRef.current,
          })
        }
      />
    </span>
  );
}

// ---------------------------------------------------------------------------
// ConnectionRow
// ---------------------------------------------------------------------------

export default function ConnectionRow({
  connection,
  isOAuth,
  isClaude,
  isCodex,
  codexGlobalServiceMode,
  isCcCompatible,
  upstreamProxyMode,
  upstreamProxyFallbackBackend,
  onSetUpstreamProxyMode,
  isFirst,
  isLast,
  isSelected,
  onToggleSelect,
  onMoveUp,
  onMoveDown,
  onToggleActive,
  onToggleRateLimit,
  onToggleQuotaVisibility,
  onToggleClaudeExtraUsage,
  onToggleCodexPaidCredits,
  onToggleAutoSync,
  onToggleHealthCheck,
  onToggleCodex5h,
  onToggleCodexWeekly,
  onRetest,
  isRetesting,
  onEdit,
  onDelete,
  onReauth,
  onProxy,
  hasProxy,
  proxySource,
  proxyHost,
  proxyName,
  onRefreshToken,
  isRefreshing,
  onApplyCodexAuthLocal,
  isApplyingCodexAuthLocal,
  onExportCodexAuthFile,
  isExportingCodexAuthFile,
  onApplyClaudeAuthLocal,
  isApplyingClaudeAuthLocal,
  onExportClaudeAuthFile,
  isExportingClaudeAuthFile,
  perKeyProxyEnabled,
  onTogglePerKeyProxyEnabled,
  proxyEnabled,
  onToggleProxyEnabled,
  quotaCache,
  quotaRefreshing,
  quotaRefreshState,
  onRefreshQuota,
}: ConnectionRowProps) {
  const t = useTranslations("providers");
  const isChatGpt = connection.provider === "chatgpt";
  const chatGptRenewsAutomatically = isChatGpt && connection.testStatus === "active";
  const locale = useLocale();
  const timeZone = useDisplayTimeZone();
  const emailsVisible = useEmailPrivacyStore((s) => s.emailsVisible);
  // CLI-owned rows (agy-acp `none`) carry the email as their name without `isOAuth`;
  // pickDisplayValue leaves non-email names untouched.
  const displayName = pickDisplayValue(
    [connection.name, connection.email, connection.displayName],
    emailsVisible,
    isOAuth ? t("oauthAccount") : ""
  );
  const maskedApiKey = !isOAuth && connection.apiKey ? formatApiKeyLast4(connection.apiKey) : null;
  const applyCodexAuthLabel = providerText(t, "applyCodexAuthLocal", "Apply auth");
  const exportCodexAuthLabel = providerText(t, "exportCodexAuthFile", "Export auth");
  const applyClaudeAuthLabel = providerText(t, "applyClaudeAuthLocal", "Apply auth");
  const exportClaudeAuthLabel = providerText(t, "exportClaudeAuthFile", "Export auth");
  // Use useState + useEffect for impure Date.now() to avoid calling during render
  const [isCooldown, setIsCooldown] = useState(false);
  // T12: token expiry status — lazy init avoids calling Date.now() during render;
  // updates every 30s via interval only (no sync setState in effect body).
  // Prefer tokenExpiresAt (updated on each refresh) over expiresAt (original grant date).
  // #11497: cookie rows with a decodable JWT credential carry a persisted
  // cookieExpiresAt — feed it into the same countdown badge OAuth rows use.
  const cookieExpiresAt = readCookieExpiresAt(connection.providerSpecificData);
  const verification = getGoogleVerificationAction(
    connection.providerSpecificData,
    connection.email
  );
  const effectiveExpiresAt = connection.tokenExpiresAt || connection.expiresAt || cookieExpiresAt;
  const hasExpirySource = isOAuth || Boolean(cookieExpiresAt);
  const getTokenMinsLeft = () => {
    if (!hasExpirySource || !effectiveExpiresAt) return null;
    const expiresMs = new Date(effectiveExpiresAt).getTime();
    return Math.floor((expiresMs - Date.now()) / 60000);
  };
  const [tokenMinsLeft, setTokenMinsLeft] = useState<number | null>(getTokenMinsLeft);

  useEffect(() => {
    if (!hasExpirySource || !effectiveExpiresAt) return;
    const update = () => {
      const expiresMs = new Date(effectiveExpiresAt).getTime();
      setTokenMinsLeft(Math.floor((expiresMs - Date.now()) / 60000));
    };
    update();
    const iv = setInterval(update, 30000);
    return () => clearInterval(iv);
  }, [hasExpirySource, effectiveExpiresAt]);

  useEffect(() => {
    const checkCooldown = () => {
      const cooldown =
        connection.rateLimitedUntil && new Date(connection.rateLimitedUntil).getTime() > Date.now();
      setIsCooldown(!!cooldown);
    };

    checkCooldown();
    // Update every second while in cooldown
    const interval = connection.rateLimitedUntil ? setInterval(checkCooldown, 1000) : null;
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [connection.rateLimitedUntil]);

  // Determine effective status (override unavailable if cooldown expired)
  const effectiveStatus =
    connection.testStatus === "unavailable" && !isCooldown
      ? "active" // Cooldown expired → treat as active
      : connection.testStatus;

  const statusPresentation = getStatusPresentation(connection, effectiveStatus, isCooldown, t);
  const rateLimitEnabled = !!connection.rateLimitProtection;
  const rateLimitAutoProtected = connection.rateLimitAutoProtected === true;
  const rateLimitShielded = rateLimitEnabled || rateLimitAutoProtected;
  const quotaVisible = connection.quotaVisible !== false;
  const codexPolicy =
    connection.providerSpecificData &&
    typeof connection.providerSpecificData === "object" &&
    connection.providerSpecificData.codexLimitPolicy &&
    typeof connection.providerSpecificData.codexLimitPolicy === "object"
      ? connection.providerSpecificData.codexLimitPolicy
      : {};
  const normalizedCodexPolicy = normalizeCodexLimitPolicy(codexPolicy);
  const codex5hEnabled = normalizedCodexPolicy.use5h;
  const codexWeeklyEnabled = normalizedCodexPolicy.useWeekly;
  const codexServiceTier = isCodex
    ? getCodexEffectiveServiceTier(
        connection.providerSpecificData,
        codexGlobalServiceMode ?? "none"
      )
    : "default";
  const codexServiceTierIsGlobal =
    isCodex && codexGlobalServiceMode !== undefined && codexGlobalServiceMode !== "none";
  const codexServiceTierBadge = getCodexServiceTierBadge(
    t,
    codexServiceTier,
    codexServiceTierIsGlobal
  );
  const claudeBlockExtraUsageEnabled = isClaude
    ? isClaudeExtraUsageBlockEnabled("claude", connection.providerSpecificData)
    : false;
  const codexPaidCreditsEnabled = connection.providerSpecificData?.allowPaidCredits === true;
  const codexPlanLabel = getCodexPlanLabel(!!isCodex, connection.providerSpecificData);
  const codexAccount = getCodexAccountSummary(!!isCodex, connection.providerSpecificData);
  // Per-account quota strip — gated per connection (not per page) so family
  // aliases and openai-compatible-* nodes with their own quotaEndpoint qualify.
  const quotaPanelSupported =
    supportsProviderQuota(String(connection.provider || ""), connection) &&
    isProviderQuotaVisible(connection);
  const isAcp = connection.provider === "agy-acp";
  const settings = connection.providerSpecificData ?? {};
  // A reconnect keeps the row ID. Ignore the old profile while the quota list catches up.
  const signedIn = isAcp ? Date.parse(String(settings.importedAt ?? "")) : NaN;
  const currentQuota =
    Number.isFinite(signedIn) && !(Date.parse(quotaCache?.fetchedAt ?? "") >= signedIn)
      ? null
      : quotaCache;
  const reportedPlan = typeof currentQuota?.plan === "string" ? currentQuota.plan.trim() : "";
  const plan = isAcp
    ? resolveAgyAcpTier(settings.agyStorage === "file" ? settings : {}, reportedPlan).label
    : reportedPlan;
  const codexRefresh =
    connection.provider === "codex" && onRefreshQuota ? (
      <ConnectionQuotaRefreshButton
        compact={quotaPanelSupported}
        refreshing={quotaRefreshing}
        state={quotaRefreshState}
        onRefresh={onRefreshQuota}
      />
    ) : undefined;
  // Subscription/plan label from the usage cache (claude tier, antigravity
  // tier, grok subscription, …). Codex keeps its dedicated badge above. The
  // badge is quota-derived, so it disappears together with the quota strip
  // when the connection opts out or the provider has no usage API.
  const planLabel = quotaPanelSupported && !codexPlanLabel && plan ? plan : null;
  // #dario: this control is now a full mode selector (native/CLIProxyAPI/
  // Dario/fallback), not a binary toggle — cliproxyapiEnabled/
  // onToggleCliproxyapiMode are kept on the props interface for any other
  // consumer but are no longer read here.
  const effectiveUpstreamProxyMode = upstreamProxyMode ?? "native";
  const autoSyncEnabled = !!(connection.providerSpecificData as Record<string, unknown> | undefined)
    ?.autoSync;
  const healthCheckEnabled =
    (connection.providerSpecificData as Record<string, unknown> | undefined)?.autoHealthCheck ===
    true;
  // One clock for the whole row: the age of the last catalog sync and the age
  // of the last discovery outcome both read from it, so the two never
  // disagree — and the row never calls Date.now() while rendering.
  const [rowClock, setRowClock] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setRowClock(Date.now());
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  const lastSync = connection.syncedModelsAt ? Date.parse(connection.syncedModelsAt) : NaN;
  const validSync = Number.isFinite(lastSync) && lastSync > 0;
  const syncAgeLabel = rowClock === null ? null : formatRelativeAge(lastSync, rowClock, locale);
  // The outcome of the last discovery of this connection. Only a failure is
  // shown: the cause is a technical value next to the label, never a sentence,
  // and the label says nothing about the model list the page displays.
  const discoveryState = connection.discoveryState;
  const discoveryFailed = discoveryState?.status === "degraded";
  const discoveryAt = discoveryState?.at ? Date.parse(discoveryState.at) : NaN;
  const discoveryAgeLabel =
    rowClock === null ? null : formatRelativeAge(discoveryAt, rowClock, locale);
  const discoveryCause = discoveryFailed && discoveryState?.cause ? discoveryState.cause : null;
  const discoveryTitle = discoveryFailed
    ? [
        discoveryState?.at
          ? new Date(discoveryState.at).toLocaleString(locale, { timeZone })
          : null,
        discoveryCause,
      ]
        .filter(Boolean)
        .join(" — ")
    : "";

  return (
    <div
      className={`group flex ${isCodex ? "flex-col items-stretch gap-3" : "flex-wrap items-center justify-between gap-x-3 gap-y-2"} p-3 rounded-lg hover:bg-bg-subtle transition-colors ${connection.isActive === false ? "opacity-60" : ""}`}
    >
      {/* basis-64 lets the action bar drop to its own line on narrow screens instead of
          pushing the row past the viewport (the page clips x-overflow, so buttons vanished).
          Codex rows stack vertically (#16248), where a 16rem basis would become a height. */}
      <div
        className={`flex items-center gap-2 sm:gap-3 flex-1 min-w-0 ${isCodex ? "" : "basis-64"}`}
      >
        {onToggleSelect && (
          <ConnectionSelectBox checked={isSelected} onToggleSelect={onToggleSelect} />
        )}
        <ReorderControl
          onMoveUp={onMoveUp}
          onMoveDown={onMoveDown}
          isFirst={isFirst}
          isLast={isLast}
        />
        <Icon
          name={isOAuth ? "lock" : "key"}
          size={16}
          className="hidden text-text-muted sm:inline-block"
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium break-words sm:truncate flex items-center gap-2 flex-wrap">
            <span>{displayName}</span>
            {maskedApiKey && (
              <InlineCode
                className="text-xs font-normal text-text-muted shrink-0 select-all"
                title={maskedApiKey}
              >
                {maskedApiKey}
              </InlineCode>
            )}
            {codexAccount && (
              <span
                className="font-normal text-text-muted"
                title={
                  codexAccount.role ? t("codexAccountRole", { role: codexAccount.role }) : undefined
                }
              >
                {" · "}
                {t(
                  codexAccount.kind === "business" ? "codexAccountBusiness" : "codexAccountPersonal"
                )}
                {codexAccount.workspaceName ? ` · ${codexAccount.workspaceName}` : ""}
              </span>
            )}
          </p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <Badge variant={statusPresentation.statusVariant as any} size="sm" dot>
              {statusPresentation.statusLabel}
            </Badge>
            {codexPlanLabel && (
              <span title={codexPlanLabel}>
                <Badge variant="primary" size="sm">
                  {formatCodexPlanLabel(codexPlanLabel)}
                </Badge>
              </span>
            )}
            {planLabel && (
              <span title={t("quotaPlanBadge")}>
                <Badge variant="primary" size="sm" className="capitalize">
                  {planLabel}
                </Badge>
              </span>
            )}
            {/* T12: Token expiry status indicator (state-driven, no Date.now in render) */}
            {/* #5836: the red "Token Expired" badge is TERMINAL-only — for OAuth
               refresh-capable providers (Antigravity/Gemini) the access token lapses
               ~hourly but is auto-refreshed, so a lapsed token alone must not paint
               red. Gate it on testStatus === "expired" (continuation of #5326). */}
            {tokenMinsLeft !== null &&
              (tokenMinsLeft < 0 ? (
                connection.testStatus === "expired" ? (
                  <Badge
                    variant="error"
                    size="sm"
                    icon={<Icon name="error" size={11} />}
                    title={t("tokenExpiredTitle", { date: effectiveExpiresAt })}
                  >
                    {t("tokenExpiredBadge")}
                  </Badge>
                ) : null
              ) : tokenMinsLeft < 30 ? (
                <Badge
                  variant={chatGptRenewsAutomatically ? "info" : "warning"}
                  size="sm"
                  icon={
                    <Icon name={chatGptRenewsAutomatically ? "autorenew" : "warning"} size={11} />
                  }
                  title={
                    chatGptRenewsAutomatically
                      ? t("chatgptTokenRenewsTitle", { minutes: tokenMinsLeft })
                      : t("tokenExpiresSoonTitle", { minutes: tokenMinsLeft })
                  }
                >
                  {`~${tokenMinsLeft}m`}
                </Badge>
              ) : null)}
            {isCooldown && connection.isActive !== false && (
              <CooldownTimer until={connection.rateLimitedUntil!} />
            )}
            {statusPresentation.errorBadge && connection.isActive !== false && (
              <Badge variant={statusPresentation.errorBadge.variant} size="sm">
                {t(statusPresentation.errorBadge.labelKey)}
              </Badge>
            )}
            {connection.prefixShadowed && connection.isActive !== false && (
              <span
                className="text-xs text-warning truncate max-w-[300px]"
                title={connection.prefixShadowed.message}
              >
                {connection.prefixShadowed.code}: {connection.prefixShadowed.message}
              </span>
            )}
            {shouldShowConnectionLastError(connection) && (
              <span
                className={`text-xs truncate max-w-[300px] ${statusPresentation.errorTextClass}`}
                title={connection.lastError}
              >
                {connection.lastError}
              </span>
            )}
            <span className="text-xs text-text-muted">#{connection.priority}</span>
            <ConnectionIdChip connectionId={connection.id} />
            {connection.globalPriority && (
              <span className="text-xs text-text-muted">
                {t("autoPriority", { priority: connection.globalPriority })}
              </span>
            )}
            {connection.maxConcurrent === -1 && (
              <Badge variant="default" size="sm" icon={<Icon name="dynamic_feed" size={11} />}>
                -1 (429 ↓ / 2xx ↑)
              </Badge>
            )}
            {connection.maxConcurrent != null && connection.maxConcurrent > 0 && (
              <Badge
                variant="default"
                size="sm"
                icon={<Icon name="dynamic_feed" size={11} />}
                title={t("accountConcurrencyCapLabel")}
              >
                {connection.maxConcurrent}
              </Badge>
            )}
            {/* Rate Limit Protection — inline toggle with label */}
            <span className="hidden text-text-muted/30 select-none sm:inline">|</span>
            <Button
              variant="ghost"
              size="2xs"
              icon="shield"
              onClick={() => onToggleRateLimit(!rateLimitEnabled)}
              className={
                rateLimitShielded
                  ? "bg-success/15 text-success hover:bg-success/25"
                  : "bg-bg-subtle text-text-muted/50 hover:text-text-muted hover:bg-bg-subtle"
              }
              title={
                rateLimitEnabled ? t("disableRateLimitProtection") : t("enableRateLimitProtection")
              }
            >
              {rateLimitShielded ? t("rateLimitProtected") : t("rateLimitUnprotected")}
            </Button>
            {onToggleQuotaVisibility && (
              <ProviderQuotaVisibilityToggle
                visible={quotaVisible}
                onToggle={onToggleQuotaVisibility}
              />
            )}
            {!quotaPanelSupported && codexRefresh}
            {onToggleAutoSync && (
              <>
                <span className="hidden text-text-muted/30 select-none sm:inline">|</span>
                <Button
                  variant="ghost"
                  size="2xs"
                  icon="sync"
                  onClick={() => onToggleAutoSync?.(!autoSyncEnabled)}
                  disabled={connection.isActive === false}
                  className={`aria-disabled:opacity-40 ${
                    autoSyncEnabled
                      ? "bg-success/15 text-success hover:bg-success/25"
                      : "bg-bg-subtle text-text-muted/50 hover:text-text-muted hover:bg-bg-subtle"
                  }`}
                  title={t("autoSyncTooltip")}
                >
                  {t("autoSyncShort")}
                </Button>
                <span
                  className="text-xs text-text-muted"
                  title={
                    validSync
                      ? new Date(lastSync).toLocaleString(locale, { timeZone })
                      : t("autoSyncNeverSynced")
                  }
                  data-testid="connection-last-model-sync"
                >
                  {validSync && syncAgeLabel
                    ? t("autoSyncLastSynced", { time: syncAgeLabel })
                    : t("autoSyncNeverSynced")}
                </span>
              </>
            )}
            {onToggleHealthCheck && (
              <Button
                variant="ghost"
                size="2xs"
                icon="health_and_safety"
                onClick={() => onToggleHealthCheck?.(!healthCheckEnabled)}
                disabled={connection.isActive === false}
                aria-pressed={healthCheckEnabled}
                data-testid="connection-health-check-toggle"
                className={`aria-disabled:opacity-40 ${
                  healthCheckEnabled
                    ? "bg-success/15 text-success hover:bg-success/25"
                    : "bg-bg-subtle text-text-muted/50 hover:text-text-muted hover:bg-bg-subtle"
                }`}
                title={t("healthCheckTooltip")}
              >
                {t("healthCheckShort")}
              </Button>
            )}
            {discoveryFailed && discoveryAgeLabel && (
              <Badge
                variant="warning"
                size="sm"
                icon={<Icon name="warning" size={11} />}
                title={discoveryTitle}
                data-testid="connection-discovery-state"
              >
                {t("discoveryDegradedStatus", { time: discoveryAgeLabel })}
                {discoveryCause && (
                  <span className="font-mono opacity-80" data-testid="connection-discovery-cause">
                    {discoveryCause}
                  </span>
                )}
              </Badge>
            )}
            {isClaude && (
              <>
                <span className="hidden text-text-muted/30 select-none sm:inline">|</span>
                <Button
                  variant="ghost"
                  size="2xs"
                  icon="payments"
                  onClick={() => onToggleClaudeExtraUsage?.(!claudeBlockExtraUsageEnabled)}
                  className={
                    !claudeBlockExtraUsageEnabled
                      ? "bg-warning/15 text-warning hover:bg-warning/25"
                      : "bg-bg-subtle text-text-muted/50 hover:text-text-muted hover:bg-bg-subtle"
                  }
                  title={t("claudeExtraUsageToggleTitle")}
                >
                  {t("claudeExtraUsageShort")}{" "}
                  {!claudeBlockExtraUsageEnabled ? t("toggleOnShort") : t("toggleOffShort")}
                </Button>
              </>
            )}
            {isCodex && connection.provider === "codex" && onToggleCodexPaidCredits && (
              <>
                <span className="hidden text-text-muted/30 select-none sm:inline">|</span>
                <Button
                  variant="ghost"
                  size="2xs"
                  icon="payments"
                  onClick={() => onToggleCodexPaidCredits(!codexPaidCreditsEnabled)}
                  className={
                    codexPaidCreditsEnabled
                      ? "bg-warning/15 text-warning hover:bg-warning/25"
                      : "bg-bg-subtle text-text-muted/50 hover:text-text-muted hover:bg-bg-subtle"
                  }
                  title={t("codexPaidCreditsToggleTitle")}
                  aria-pressed={codexPaidCreditsEnabled}
                >
                  {t("codexPaidCreditsShort")}{" "}
                  {codexPaidCreditsEnabled ? t("toggleOnShort") : t("toggleOffShort")}
                </Button>
              </>
            )}
            {/* #dario: upstream proxy routing selector. Gated on isClaude (the
                real, built-in "claude" provider — the primary intended use
                case for CLIProxyAPI/Dario failover) OR isCcCompatible (a
                custom Claude-Code-protocol-compatible node). Previously this
                only checked isCcCompatible, which never covered the built-in
                Claude provider at all — the control was unreachable for the
                one connection type it was actually built for. */}
            {(isClaude || isCcCompatible) && (
              <>
                <span className="hidden text-text-muted/30 select-none sm:inline">|</span>
                <Select
                  compact
                  value={effectiveUpstreamProxyMode}
                  onChange={(e) =>
                    onSetUpstreamProxyMode?.(
                      e.target.value as "native" | "cliproxyapi" | "dario" | "fallback"
                    )
                  }
                  className="w-auto"
                  selectClassName="text-xs font-medium"
                  title={t("claudeCodeRoutingTitle")}
                >
                  <option value="native">{t("routingNative")}</option>
                  <option value="cliproxyapi">CLIProxyAPI</option>
                  <option value="dario">Dario</option>
                  <option value="fallback">{t("routingFallback")}</option>
                </Select>
                {effectiveUpstreamProxyMode === "fallback" && (
                  <Select
                    compact
                    value={upstreamProxyFallbackBackend ?? "cliproxyapi"}
                    onChange={(e) =>
                      onSetUpstreamProxyMode?.(
                        "fallback",
                        e.target.value as "cliproxyapi" | "dario"
                      )
                    }
                    className="w-auto"
                    selectClassName="text-xs font-medium"
                    title={t("fallbackRetryBackendTitle")}
                  >
                    <option value="cliproxyapi">→ CLIProxyAPI</option>
                    <option value="dario">→ Dario</option>
                  </Select>
                )}
              </>
            )}
            {isCodex && (
              <>
                <span className="hidden text-text-muted/30 select-none sm:inline">|</span>
                {codexServiceTierBadge && (
                  <Badge
                    variant="info"
                    tone={codexServiceTierBadge.tone}
                    size="sm"
                    icon={<Icon name={codexServiceTierBadge.icon} size={12} />}
                    title={codexServiceTierBadge.title}
                  >
                    {codexServiceTierBadge.label}
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="2xs"
                  icon="timer"
                  onClick={() => onToggleCodex5h?.(!codex5hEnabled)}
                  className={
                    codex5hEnabled
                      ? "bg-info/15 text-info hover:bg-info/25"
                      : "bg-bg-subtle text-text-muted/50 hover:text-text-muted hover:bg-bg-subtle"
                  }
                  title={t("codex5hToggleTitle")}
                >
                  5h {codex5hEnabled ? t("toggleOnShort") : t("toggleOffShort")}
                </Button>
                <Button
                  variant="ghost"
                  size="2xs"
                  icon="date_range"
                  onClick={() => onToggleCodexWeekly?.(!codexWeeklyEnabled)}
                  className={
                    codexWeeklyEnabled
                      ? "bg-chart-3/15 text-chart-3-ink hover:bg-chart-3/25"
                      : "bg-bg-subtle text-text-muted/50 hover:text-text-muted hover:bg-bg-subtle"
                  }
                  title={t("codexWeeklyToggleTitle")}
                >
                  {t("weeklyShort")} {codexWeeklyEnabled ? t("toggleOnShort") : t("toggleOffShort")}
                </Button>
              </>
            )}
            {onToggleProxyEnabled && (
              <>
                <span className="hidden text-text-muted/30 select-none sm:inline">|</span>
                <Button
                  variant="ghost"
                  size="2xs"
                  icon="vpn_lock"
                  onClick={() => onToggleProxyEnabled(!proxyEnabled)}
                  aria-label={proxyEnabled ? t("proxyEnabledTitle") : t("proxyDisabledTitle")}
                  className={
                    proxyEnabled
                      ? "bg-success/15 text-success hover:bg-success/25"
                      : "bg-bg-subtle text-text-muted/50 hover:text-text-muted hover:bg-bg-subtle"
                  }
                  title={proxyEnabled ? t("proxyEnabledTitle") : t("proxyDisabledTitle")}
                >
                  {proxyEnabled ? <span className="sr-only">{t("proxyOn")}</span> : t("proxyOff")}
                </Button>
              </>
            )}
            {onTogglePerKeyProxyEnabled && (
              <>
                <span className="hidden text-text-muted/30 select-none sm:inline">|</span>
                <Button
                  variant="ghost"
                  size="2xs"
                  icon="key"
                  onClick={() => onTogglePerKeyProxyEnabled(!perKeyProxyEnabled)}
                  aria-label={
                    perKeyProxyEnabled
                      ? t("perKeyProxyEnabledTitle")
                      : t("perKeyProxyDisabledTitle")
                  }
                  className={
                    perKeyProxyEnabled
                      ? "bg-chart-3/15 text-chart-3-ink hover:bg-chart-3/25"
                      : "bg-bg-subtle text-text-muted/50 hover:text-text-muted hover:bg-bg-subtle"
                  }
                  title={
                    perKeyProxyEnabled
                      ? t("perKeyProxyEnabledTitle")
                      : t("perKeyProxyDisabledTitle")
                  }
                >
                  {perKeyProxyEnabled ? (
                    t("perKeyProxyOn")
                  ) : (
                    <span className="sr-only">{t("perKeyProxyOff")}</span>
                  )}
                </Button>
              </>
            )}
            {hasProxy &&
              (() => {
                const colorClass =
                  proxySource === "global"
                    ? "bg-success/15 text-success"
                    : proxySource === "provider"
                      ? "bg-warning/15 text-warning"
                      : "bg-info/15 text-info";
                const label =
                  proxySource === "global"
                    ? t("proxySourceGlobal")
                    : proxySource === "provider"
                      ? t("proxySourceProvider")
                      : t("proxySourceKey");
                return (
                  <>
                    <span className="hidden text-text-muted/30 select-none sm:inline">|</span>
                    <Button
                      variant="ghost"
                      size="2xs"
                      icon="vpn_lock"
                      onClick={onProxy}
                      disabled={!onProxy}
                      className={colorClass}
                      title={t("proxyConfiguredBySource", {
                        source: label,
                        host: proxyHost || t("configured"),
                      })}
                    >
                      {proxyName || proxyHost || t("proxy")}
                    </Button>
                  </>
                );
              })()}
          </div>
        </div>
      </div>
      <div className="basis-full min-w-0 xl:basis-auto">
        <div className="flex w-full flex-wrap items-center justify-between gap-0.5 sm:gap-1 xl:justify-end [&>button]:grow-0">
          <ConnectionTestButton
            connectionId={connection.id}
            disabled={connection.isActive === false}
          />
          <Button
            size="sm"
            variant="ghost"
            icon="refresh"
            loading={isRetesting}
            disabled={connection.isActive === false}
            onClick={onRetest}
            className="!size-7 !p-0 sm:!w-auto sm:!px-2 text-xs"
            aria-label={t("retest")}
            title={t("retestAuthentication")}
          >
            <span className="hidden sm:inline">{t("retest")}</span>
          </Button>
          {isChatGpt && <ChatGptManageUsageButton />}
          {onRefreshToken && connection.provider !== "agy-acp" && (
            <Button
              size="sm"
              variant="ghost"
              icon="token"
              loading={isRefreshing}
              disabled={connection.isActive === false || isRefreshing}
              onClick={onRefreshToken}
              className="!size-7 !p-0 sm:!w-auto sm:!px-2 text-xs text-warning hover:text-warning"
              aria-label={isChatGpt ? t("chatgptRefreshToken") : t("tokenShort")}
              title={isChatGpt ? t("chatgptRefreshTokenTitle") : t("refreshOauthTokenTitle")}
            >
              {isChatGpt ? (
                <span className="hidden sm:inline">{t("chatgptRefreshToken")}</span>
              ) : (
                <span className="hidden sm:inline">{t("tokenShort")}</span>
              )}
            </Button>
          )}
          {isCodex && isOAuth && connection.provider === "codex" && (
            <CodexPingNowButton
              connectionId={connection.id}
              disabled={connection.isActive === false}
            />
          )}
          {isCodex && onApplyCodexAuthLocal && (
            <Button
              size="sm"
              variant="ghost"
              icon="download_done"
              loading={isApplyingCodexAuthLocal}
              disabled={isApplyingCodexAuthLocal}
              onClick={onApplyCodexAuthLocal}
              className="!size-7 !p-0 sm:!w-auto sm:!px-2 text-xs text-success hover:text-success"
              aria-label={applyCodexAuthLabel}
              title={applyCodexAuthLabel}
            >
              <span className="hidden sm:inline">{applyCodexAuthLabel}</span>
            </Button>
          )}
          {isCodex && onExportCodexAuthFile && (
            <Button
              size="sm"
              variant="ghost"
              icon="download"
              loading={isExportingCodexAuthFile}
              disabled={isExportingCodexAuthFile}
              onClick={onExportCodexAuthFile}
              className="!size-7 !p-0 sm:!w-auto sm:!px-2 text-xs text-info hover:text-info"
              aria-label={exportCodexAuthLabel}
              title={exportCodexAuthLabel}
            >
              <span className="hidden sm:inline">{exportCodexAuthLabel}</span>
            </Button>
          )}
          {isClaude && onApplyClaudeAuthLocal && (
            <Button
              size="sm"
              variant="ghost"
              icon="install_desktop"
              loading={isApplyingClaudeAuthLocal}
              disabled={isApplyingClaudeAuthLocal}
              onClick={onApplyClaudeAuthLocal}
              className="!size-7 !p-0 sm:!w-auto sm:!px-2 text-xs text-success hover:text-success"
              aria-label={applyClaudeAuthLabel}
              title={applyClaudeAuthLabel}
            >
              <span className="hidden sm:inline">{applyClaudeAuthLabel}</span>
            </Button>
          )}
          {isClaude && onExportClaudeAuthFile && (
            <Button
              size="sm"
              variant="ghost"
              icon="download"
              loading={isExportingClaudeAuthFile}
              disabled={isExportingClaudeAuthFile}
              onClick={onExportClaudeAuthFile}
              className="!size-7 !p-0 sm:!w-auto sm:!px-2 text-xs text-info hover:text-info"
              aria-label={exportClaudeAuthLabel}
              title={exportClaudeAuthLabel}
            >
              <span className="hidden sm:inline">{exportClaudeAuthLabel}</span>
            </Button>
          )}
          <Toggle
            size="sm"
            checked={connection.isActive ?? true}
            onChange={onToggleActive}
            title={(connection.isActive ?? true) ? t("disableConnection") : t("enableConnection")}
          />
          <div className="contents">
            {onReauth && (
              <Button
                variant="ghost"
                size="icon-sm"
                icon="passkey"
                onClick={onReauth}
                aria-haspopup="dialog"
                className="size-7 min-h-7 rounded hover:bg-warning/10 text-warning"
                title={t("reauthenticateConnection")}
                aria-label={t("reauthenticateConnection")}
              />
            )}
            {verification && (
              <a
                href={verification.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "ghost",
                  size: "icon-sm",
                  className: "size-7 min-h-7 rounded hover:bg-warning/10 text-warning",
                })}
                title={t("verifyAccountHint")}
                aria-label={t(verification.isAgeVerification ? "verifyGoogleAge" : "verifyAccount")}
                data-testid="connection-verify-account"
              >
                <Icon name="verified_user" size={18} />
              </a>
            )}
            <Button
              variant="ghost"
              size="icon-sm"
              tone="muted"
              icon="edit"
              onClick={onEdit}
              className="size-7 min-h-7 rounded hover:bg-bg-subtle hover:text-primary"
              title={t("edit")}
              aria-label={t("edit")}
            />
            <Button
              variant="ghost"
              size="icon-sm"
              tone="muted"
              icon="vpn_lock"
              onClick={onProxy}
              className="size-7 min-h-7 rounded hover:bg-bg-subtle hover:text-primary"
              title={t("proxyConfig")}
              aria-label={t("proxyConfig")}
            />
            <Button
              variant="destructive-ghost"
              size="icon-sm"
              icon="delete"
              onClick={onDelete}
              className="size-7 min-h-7 rounded"
              title={t("delete")}
              aria-label={t("delete")}
            />
          </div>
        </div>
      </div>
      {hasChatGptUsageLimit(connection) && (
        <div className="w-full pt-3">
          <ChatGptUsageLimitNotice />
        </div>
      )}
      {isCodex && connection.codexAccountPool ? (
        <div className="basis-full min-w-0">
          <CodexAccountDetails pool={connection.codexAccountPool} />
        </div>
      ) : null}
      {quotaPanelSupported ? (
        <div className="basis-full min-w-0">
          <ConnectionQuotaPanel
            providerId={String(connection.provider || "")}
            connection={connection}
            cache={currentQuota}
            refreshing={quotaRefreshing}
            onRefresh={onRefreshQuota}
            refreshAction={codexRefresh}
          />
        </div>
      ) : null}
    </div>
  );
}
