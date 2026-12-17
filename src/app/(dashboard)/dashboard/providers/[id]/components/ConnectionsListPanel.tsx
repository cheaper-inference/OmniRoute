"use client";

import Icon from "@/shared/components/Icon";
import React from "react";
import { useTranslations } from "next-intl";
import { type ConnectionRowConnection } from "./ConnectionRow";
import ConnectionRow from "./ConnectionRow";
import {
  ActionBar,
  Button,
  Checkbox,
  DistributeProxiesButton,
  FilterPills,
  Input,
  Select,
} from "@/shared/components";
import { pickDisplayValue } from "@/shared/utils/maskEmail";
import { readBooleanToggle, providerCountText } from "../providerPageHelpers";
import type { CodexGlobalServiceMode } from "@/lib/providers/codexFastTier";
import { supportsProviderQuota } from "@/shared/utils/providerQuotaVisibility";
import type { ConnectionDeleteConfirmState } from "../hooks/useConnectionDeleteConfirm";
import type { QuotaRefreshState } from "../hooks/providerQuotaRefresh";
import type { ProviderQuotaCacheEntry } from "../hooks/useProviderQuota";
import { countVerificationRequired, VERIFICATION_REQUIRED_FILTER } from "../connectionHealthFilter";
import {
  applyConnectionRangeSelection,
  buildConnectionListView,
  CONNECTION_LIST_SORTS,
  CONNECTION_SORT_LABELS,
  DEFAULT_CONNECTION_LIST_SORT,
  isConnectionListSort,
  priorityNeighbor,
  type ConnectionListSort,
} from "../connectionListSelection";

/** Rows with no explicit Codex refresh outcome yet (stable reference across renders). */
const NO_QUOTA_REFRESH_STATES: Readonly<Record<string, QuotaRefreshState>> = {};

type ConnectionsListPanelProps = {
  connections: ConnectionRowConnection[];
  providerId: string;
  isCcCompatible: boolean;
  isOAuth: boolean;
  codexGlobalServiceMode: CodexGlobalServiceMode | string;
  selectedIds: Set<string>;
  batchUpdating: string | null;
  batchRetesting: boolean;
  batchDeleting: boolean;
  batchTesting: boolean;
  retestingId: string | null;
  refreshingId: string | null;
  distributingProxies: boolean;
  healthFilter: string;
  page: number;
  accountSearch: string;
  PAGE_SIZE: number;
  connProxyMap: Record<
    string,
    { proxy?: { host?: string; name?: string }; level?: string } | undefined
  >;
  proxyConfig: any;
  applyingCodexAuthId: string | null;
  exportingCodexAuthId: string | null;
  applyingClaudeAuthId: string | null;
  exportingClaudeAuthId: string | null;
  emailsVisible: boolean;
  // Setters
  setSelectedIds: React.Dispatch<React.SetStateAction<Set<string>>>;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  setHealthFilter: (v: string) => void;
  setAccountSearch: (v: string) => void;
  // Callbacks from useProviderConnections
  deleteConfirm: ConnectionDeleteConfirmState;
  handleUpdateConnectionStatus: (id: string, isActive: boolean) => void;
  handleToggleRateLimit: (id: string, enabled: boolean) => void;
  handleToggleQuotaVisibility: (id: string, visible: boolean) => void;
  handleToggleClaudeExtraUsage: (id: string, enabled: boolean) => void;
  handleToggleCodexPaidCredits: (id: string, enabled: boolean) => void;
  canAutoSync?: boolean;
  handleToggleConnectionAutoSync?: (connectionId: string, enabled: boolean) => void;
  handleToggleConnectionHealthCheck?: (connectionId: string, enabled: boolean) => void;
  handleToggleCliproxyapiMode: (id: string, enabled: boolean) => void;
  handleSetUpstreamProxyMode: (
    mode: "native" | "cliproxyapi" | "dario" | "fallback",
    fallbackBackend?: "cliproxyapi" | "dario"
  ) => void;
  upstreamProxyMode: "native" | "cliproxyapi" | "dario" | "fallback";
  upstreamProxyFallbackBackend: "cliproxyapi" | "dario";
  handleToggleCodexLimit: (id: string, type: "use5h" | "useWeekly", enabled: boolean) => void;
  handleToggleProxyEnabled: (id: string, enabled: boolean) => void;
  handleTogglePerKeyProxyEnabled: (id: string, enabled: boolean) => void;
  handleRetestConnection: (id: string) => void;
  handleRefreshToken: (id: string) => void;
  handleSwapPriority: (a: ConnectionRowConnection, b: ConnectionRowConnection) => void;
  handleBatchSetActive: (active: boolean) => void;
  handleBatchDeleteOpenModal: () => void;
  handleBatchRetest: () => void;
  handleToggleSelectOne: (id: string) => void;
  handleToggleSelectAll: () => void;
  handleDistributeProxies: (tag?: string) => void;
  cpaProviderEnabled: boolean;
  // Per-account quota strip (useProviderQuota) — threaded to every row.
  quotaByConnectionId: Record<string, ProviderQuotaCacheEntry>;
  quotaRefreshingIds: ReadonlySet<string>;
  quotaRefreshStates?: Record<string, QuotaRefreshState>;
  handleRefreshQuota: (id: string) => void;
  // Modal triggers (all pass through from client, no closing over client internals)
  onOpenEditModal: (conn: ConnectionRowConnection) => void;
  onOpenOAuth: (conn: ConnectionRowConnection) => void;
  onSetProxyTarget: (target: { level: string; id: string; label: string }) => void;
  onOpenApplyCodexModal: (connId: string) => void;
  onExportCodexAuthFile: (connId: string) => void;
  onOpenApplyClaudeModal: (connId: string) => void;
  onExportClaudeAuthFile: (connId: string) => void;
  gateConnectionFlow: (callback: () => void) => void;
  t: any; // ProviderMessageTranslator
};

function canReauthenticate(conn: ConnectionRowConnection, providerId: string): boolean {
  return conn.authType === "oauth" || providerId === "agy-acp";
}

function quotaVisibilityHandler(
  supported: boolean,
  connectionId: string,
  toggle: (id: string, visible: boolean) => void
) {
  return supported ? (visible: boolean) => toggle(connectionId, visible) : undefined;
}

// Extracted so the two ConnectionRow render sites don't each add a ternary decision point.
function healthCheckToggleHandler(
  toggle: ((connectionId: string, enabled: boolean) => void) | undefined,
  connectionId: string
) {
  return toggle ? (enabled: boolean) => toggle(connectionId, enabled) : undefined;
}

function ConnectionSortControl({
  value,
  label,
  options,
  onSort,
}: {
  value: ConnectionListSort;
  label: string;
  options: { value: string; label: string }[];
  onSort: (next: ConnectionListSort) => void;
}) {
  return (
    <Select
      native
      nativeSize="sm"
      aria-label={label}
      value={value}
      options={options}
      onChange={(event) => {
        const next = event.target.value;
        if (isConnectionListSort(next)) onSort(next);
      }}
      className="w-full sm:w-auto sm:min-w-[9.5rem]"
      selectClassName="text-xs"
    />
  );
}

// #7643 — extracted so the two ConnectionRow render call sites (already
// oversized map callbacks) don't each pick up a new `||` decision point.
function resolveConnProxyField(
  connProxyMap: ConnectionsListPanelProps["connProxyMap"],
  connId: string,
  field: "host" | "name"
): string | null {
  return connProxyMap[connId]?.proxy?.[field] || null;
}

export default function ConnectionsListPanel({
  connections,
  providerId,
  isCcCompatible,
  isOAuth,
  codexGlobalServiceMode,
  selectedIds,
  batchUpdating,
  batchRetesting,
  batchDeleting,
  batchTesting,
  retestingId,
  refreshingId,
  distributingProxies,
  healthFilter,
  page,
  accountSearch,
  PAGE_SIZE,
  connProxyMap,
  proxyConfig,
  applyingCodexAuthId,
  exportingCodexAuthId,
  applyingClaudeAuthId,
  exportingClaudeAuthId,
  emailsVisible,
  setSelectedIds,
  setPage,
  setHealthFilter,
  setAccountSearch,
  deleteConfirm,
  handleUpdateConnectionStatus,
  handleToggleRateLimit,
  handleToggleQuotaVisibility,
  handleToggleClaudeExtraUsage,
  handleToggleCodexPaidCredits,
  handleToggleConnectionAutoSync,
  handleToggleConnectionHealthCheck,
  handleToggleCliproxyapiMode,
  handleSetUpstreamProxyMode,
  upstreamProxyMode,
  upstreamProxyFallbackBackend,
  handleToggleCodexLimit,
  handleToggleProxyEnabled,
  handleTogglePerKeyProxyEnabled,
  handleRetestConnection,
  handleRefreshToken,
  handleSwapPriority,
  handleBatchSetActive,
  handleBatchDeleteOpenModal,
  handleBatchRetest,
  handleToggleSelectAll,
  handleDistributeProxies,
  cpaProviderEnabled,
  quotaByConnectionId,
  quotaRefreshingIds,
  quotaRefreshStates = NO_QUOTA_REFRESH_STATES,
  handleRefreshQuota,
  canAutoSync,
  onOpenEditModal,
  onOpenOAuth,
  onSetProxyTarget,
  onOpenApplyCodexModal,
  onExportCodexAuthFile,
  onOpenApplyClaudeModal,
  onExportClaudeAuthFile,
  gateConnectionFlow,
  t,
}: ConnectionsListPanelProps) {
  const tc = useTranslations("common");
  const [connectionSort, setConnectionSort] = React.useState<ConnectionListSort>(
    DEFAULT_CONNECTION_LIST_SORT
  );
  const selectionAnchorRef = React.useRef<string | null>(null);
  const view = buildConnectionListView(connections, {
    sort: connectionSort,
    healthFilter,
    query: accountSearch,
    page,
    pageSize: PAGE_SIZE,
  });
  const { filtered, pageItems, pageGroups, grouped } = view;
  const quotaSupported = supportsProviderQuota(providerId);
  const visibleIds = view.visibleItems.flatMap((row) => (row.id ? [row.id] : []));
  const toggleVisibleRow =
    (id: string | undefined) => (action: { checked: boolean; shiftKey: boolean }) => {
      if (!id) return;
      setSelectedIds(
        (prev) =>
          new Set(
            applyConnectionRangeSelection(visibleIds, prev, {
              id,
              anchorId: selectionAnchorRef.current,
              checked: action.checked,
              shiftKey: action.shiftKey,
            })
          )
      );
      selectionAnchorRef.current = id;
    };
  const applyConnectionSort = (next: ConnectionListSort) => {
    if (next === connectionSort) return;
    setConnectionSort(next);
    setPage(0);
  };
  const forgetSelectionAnchor = () => {
    selectionAnchorRef.current = null;
  };
  const sortOptions = CONNECTION_LIST_SORTS.map((sort) => {
    const copy = CONNECTION_SORT_LABELS[sort];
    return { value: sort, label: t(copy.key, copy.fallback) };
  });
  const sortControl = (
    <ConnectionSortControl
      value={connectionSort}
      label={t("connectionSortLabel", "Sort")}
      options={sortOptions}
      onSort={applyConnectionSort}
    />
  );
  const allSelected = selectedIds.size === connections.length && connections.length > 0;
  const someSelected = selectedIds.size > 0 && selectedIds.size < connections.length;
  const bulkBusy = batchUpdating !== null || batchRetesting || batchDeleting || batchTesting;
  const bulkActions = selectedIds.size > 0 && (
    <ActionBar>
      <Button
        variant="secondary"
        size="sm"
        icon="toggle_on"
        loading={batchUpdating === "activate"}
        disabled={bulkBusy && batchUpdating !== "activate"}
        onClick={() => handleBatchSetActive(true)}
      >
        {t("batchActivateSelected", { count: selectedIds.size })}
      </Button>
      <Button
        variant="secondary"
        size="sm"
        icon="toggle_off"
        loading={batchUpdating === "deactivate"}
        disabled={bulkBusy && batchUpdating !== "deactivate"}
        onClick={() => handleBatchSetActive(false)}
      >
        {t("batchDeactivateSelected", { count: selectedIds.size })}
      </Button>
      <Button
        variant="secondary"
        size="sm"
        icon="play_arrow"
        loading={batchRetesting}
        disabled={(bulkBusy && !batchRetesting) || !!retestingId}
        onClick={handleBatchRetest}
      >
        {t("batchRetestSelected")}
      </Button>
      <Button
        variant="danger"
        size="sm"
        icon="delete"
        loading={batchDeleting}
        disabled={bulkBusy && !batchDeleting}
        onClick={handleBatchDeleteOpenModal}
      >
        {t("batchDeleteSelected", { count: selectedIds.size })}
      </Button>
    </ActionBar>
  );

  const verificationRequiredCount = countVerificationRequired(view.sorted);
  const STATUS_FILTER_OPTIONS = [
    { value: "all", label: t("filterAll", "All") },
    { value: "active", label: t("filterActive", "Active") },
    { value: "error", label: t("filterError", "Error") },
    { value: "banned", label: t("filterBanned", "Banned") },
    {
      value: "credits_exhausted",
      label: t("filterCreditsExhausted", "Credits Exhausted"),
    },
    // Only shown while some account still holds a Google verify-account link.
    ...(verificationRequiredCount > 0 || healthFilter === VERIFICATION_REQUIRED_FILTER
      ? [
          {
            value: VERIFICATION_REQUIRED_FILTER,
            label: `${t("filterVerificationRequired", "Needs verification")} (${verificationRequiredCount})`,
          },
        ]
      : []),
  ];
  const totalFilteredPages = view.totalPages;
  const clampedPage = view.clampedPage;
  const pageStart = view.pageStart;
  const pageEnd = view.pageEnd;

  const accountSearchInput = (
    <Input
      type="text"
      value={accountSearch}
      onChange={(e) => setAccountSearch(e.target.value)}
      placeholder={t("accountSearchPlaceholder", "Search accounts…")}
      aria-label={t("accountSearchPlaceholder", "Search accounts…")}
      icon="search"
      className="w-full sm:w-auto sm:min-w-[160px] sm:max-w-[220px]"
      inputClassName="text-xs"
    />
  );

  const filterPills = (
    <FilterPills
      options={STATUS_FILTER_OPTIONS}
      value={healthFilter}
      onChange={(v) => {
        setHealthFilter(v);
        setPage(0);
        setSelectedIds(new Set());
        forgetSelectionAnchor();
      }}
    />
  );

  const paginationBar =
    totalFilteredPages > 1 ? (
      <div className="flex items-center justify-between px-3 py-2 border-t border-border">
        <span className="text-xs text-text-muted">
          {pageStart + 1}–{Math.min(pageEnd, filtered.length)} / {filtered.length}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            icon="chevron_left"
            aria-label={tc("previousPage")}
            disabled={clampedPage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          />
          <span className="text-xs text-text-muted min-w-[4rem] text-center">
            {clampedPage + 1} / {totalFilteredPages}
          </span>
          <Button
            variant="ghost"
            size="sm"
            icon="chevron_right"
            aria-label={tc("nextPage")}
            disabled={clampedPage >= totalFilteredPages - 1}
            onClick={() => setPage((p) => Math.min(totalFilteredPages - 1, p + 1))}
          />
        </div>
      </div>
    ) : null;

  if (!grouped) {
    const pageConnections = pageItems;
    const allSelectedPage =
      pageConnections.length > 0 && pageConnections.every((c) => selectedIds.has(c.id));
    const someSelectedPage = pageConnections.some((c) => selectedIds.has(c.id));
    return (
      <>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-3 py-2 bg-muted/50 rounded-t-lg border border-b-0 border-border">
          <div className="flex w-full items-center gap-2 flex-wrap sm:w-auto">
            <Checkbox
              checked={allSelectedPage}
              indeterminate={someSelectedPage && !allSelectedPage}
              onChange={() => {
                forgetSelectionAnchor();
                if (allSelectedPage) {
                  const toRemove = new Set(pageConnections.map((c) => c.id));
                  setSelectedIds((prev) => {
                    const next = new Set(prev);
                    for (const id of toRemove) next.delete(id);
                    return next;
                  });
                } else {
                  setSelectedIds((prev) => {
                    const next = new Set(prev);
                    for (const c of pageConnections) next.add(c.id);
                    return next;
                  });
                }
              }}
              label={
                <span className="text-sm font-medium text-text-muted">
                  {selectedIds.size > 0
                    ? providerCountText(
                        t,
                        "selectedCount",
                        selectedIds.size,
                        "{count} selected",
                        "{count} selected"
                      )
                    : providerCountText(
                        t,
                        "accountsCount",
                        filtered.length,
                        "{count} account",
                        "{count} accounts"
                      )}
                </span>
              }
            />
            {accountSearchInput}
            {filterPills}
            {sortControl}
          </div>

          {bulkActions}
        </div>
        {paginationBar}
        <div className="flex flex-col divide-y divide-border border border-t-0 border-border rounded-b-lg overflow-hidden">
          {pageConnections.length === 0 ? (
            <div className="px-3 py-6 text-center text-sm text-text-muted">
              {t("noFilteredConnections", "No connections match the current filter.")}
            </div>
          ) : (
            pageConnections.map((conn, index) => (
              <ConnectionRow
                key={conn.id}
                connection={conn}
                isOAuth={canReauthenticate(conn, providerId)}
                isClaude={providerId === "claude"}
                codexGlobalServiceMode={codexGlobalServiceMode}
                isFirst={index === 0}
                isLast={index === pageConnections.length - 1}
                isSelected={selectedIds.has(conn.id)}
                onToggleSelect={toggleVisibleRow(conn.id)}
                onMoveUp={() =>
                  handleSwapPriority(conn, priorityNeighbor(connections, conn.id, -1))
                }
                onMoveDown={() =>
                  handleSwapPriority(conn, priorityNeighbor(connections, conn.id, 1))
                }
                onToggleActive={(isActive) => handleUpdateConnectionStatus(conn.id, isActive)}
                onToggleRateLimit={(enabled) => handleToggleRateLimit(conn.id, enabled)}
                onToggleQuotaVisibility={quotaVisibilityHandler(
                  quotaSupported,
                  conn.id,
                  handleToggleQuotaVisibility
                )}
                onToggleClaudeExtraUsage={(enabled) =>
                  handleToggleClaudeExtraUsage(conn.id, enabled)
                }
                onToggleCodexPaidCredits={(enabled) =>
                  handleToggleCodexPaidCredits(conn.id, enabled)
                }
                onToggleAutoSync={
                  canAutoSync && handleToggleConnectionAutoSync
                    ? (enabled) => handleToggleConnectionAutoSync(conn.id, enabled)
                    : undefined
                }
                onToggleHealthCheck={healthCheckToggleHandler(
                  handleToggleConnectionHealthCheck,
                  conn.id
                )}
                isCodex={providerId === "codex" || providerId === "codex-app-server"}
                isCcCompatible={isCcCompatible}
                cliproxyapiEnabled={cpaProviderEnabled}
                onToggleCliproxyapiMode={(enabled) => handleToggleCliproxyapiMode(conn.id, enabled)}
                upstreamProxyMode={upstreamProxyMode}
                upstreamProxyFallbackBackend={upstreamProxyFallbackBackend}
                onSetUpstreamProxyMode={handleSetUpstreamProxyMode}
                onToggleCodex5h={(enabled) => handleToggleCodexLimit(conn.id, "use5h", enabled)}
                onToggleCodexWeekly={(enabled) =>
                  handleToggleCodexLimit(conn.id, "useWeekly", enabled)
                }
                onRetest={() => handleRetestConnection(conn.id)}
                isRetesting={retestingId === conn.id}
                onEdit={() => onOpenEditModal(conn)}
                onDelete={() =>
                  deleteConfirm.request(
                    conn.id,
                    pickDisplayValue([conn.name, conn.email], emailsVisible, conn.id)
                  )
                }
                onReauth={
                  canReauthenticate(conn, providerId)
                    ? () => gateConnectionFlow(() => onOpenOAuth(conn))
                    : undefined
                }
                onRefreshToken={
                  conn.authType === "oauth" ? () => handleRefreshToken(conn.id) : undefined
                }
                isRefreshing={refreshingId === conn.id}
                onApplyCodexAuthLocal={
                  providerId === "codex" ? () => onOpenApplyCodexModal(conn.id) : undefined
                }
                isApplyingCodexAuthLocal={applyingCodexAuthId === conn.id}
                onExportCodexAuthFile={
                  providerId === "codex" ? () => onExportCodexAuthFile(conn.id) : undefined
                }
                isExportingCodexAuthFile={exportingCodexAuthId === conn.id}
                onApplyClaudeAuthLocal={
                  providerId === "claude" ? () => onOpenApplyClaudeModal(conn.id) : undefined
                }
                isApplyingClaudeAuthLocal={applyingClaudeAuthId === conn.id}
                onExportClaudeAuthFile={
                  providerId === "claude" ? () => onExportClaudeAuthFile(conn.id) : undefined
                }
                isExportingClaudeAuthFile={exportingClaudeAuthId === conn.id}
                onProxy={() =>
                  onSetProxyTarget({
                    level: "key",
                    id: conn.id,
                    label: pickDisplayValue([conn.name, conn.email], emailsVisible, conn.id),
                  })
                }
                hasProxy={!!connProxyMap[conn.id]?.proxy}
                proxySource={connProxyMap[conn.id]?.level || null}
                proxyHost={resolveConnProxyField(connProxyMap, conn.id, "host")}
                proxyName={resolveConnProxyField(connProxyMap, conn.id, "name")}
                proxyEnabled={readBooleanToggle(conn.proxyEnabled, true)}
                onToggleProxyEnabled={(enabled) => handleToggleProxyEnabled(conn.id, enabled)}
                perKeyProxyEnabled={readBooleanToggle(conn.perKeyProxyEnabled, false)}
                onTogglePerKeyProxyEnabled={(enabled) =>
                  handleTogglePerKeyProxyEnabled(conn.id, enabled)
                }
                quotaCache={quotaByConnectionId[conn.id]}
                quotaRefreshing={quotaRefreshingIds.has(conn.id)}
                quotaRefreshState={quotaRefreshStates[conn.id]}
                onRefreshQuota={() => handleRefreshQuota(conn.id)}
              />
            ))
          )}
        </div>
        {paginationBar}
      </>
    );
  }

  return (
    <>
      {selectedIds.size > 0 || connections.length > 0 ? (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-3 py-2 bg-muted/50 rounded-t-lg border border-b-0 border-border">
          <div className="flex w-full items-center gap-2 flex-wrap sm:w-auto">
            <Checkbox
              checked={allSelected}
              indeterminate={someSelected}
              onChange={() => {
                forgetSelectionAnchor();
                handleToggleSelectAll();
              }}
              label={
                <span className="text-sm font-medium text-text-muted">
                  {selectedIds.size > 0
                    ? providerCountText(
                        t,
                        "selectedCount",
                        selectedIds.size,
                        "{count} selected",
                        "{count} selected"
                      )
                    : providerCountText(
                        t,
                        "accountsCount",
                        filtered.length,
                        "{count} account",
                        "{count} accounts"
                      )}
                </span>
              }
            />
            {accountSearchInput}
            {filterPills}
            {sortControl}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            {/* Distribute Proxies lives in the provider toolbar (top action bar);
                removed the duplicate here that rendered simultaneously when nothing
                was selected. Per-tag groups keep their own scoped button. */}
            {bulkActions}
          </div>
        </div>
      ) : null}
      {paginationBar}
      <div className="flex flex-col gap-0 border border-t-0 border-border rounded-b-lg overflow-hidden">
        {pageGroups.map((group, gi) => {
          const tag = group.tag;
          const groupConns = group.rows;
          const groupTotal = group.total;
          return (
            <div
              key={tag || "__untagged__"}
              className={gi > 0 ? "border-t border-border mt-1 pt-1" : ""}
            >
              {tag && (
                <div className="flex items-center gap-2 px-3 pt-2 pb-1">
                  <Icon name="label" size={13} className="text-text-muted/50" />
                  <span className="ci-eyebrow select-none" data-size="2xs" data-weight="medium">
                    {tag}
                  </span>
                  <div className="flex-1 h-px bg-bg-subtle" />
                  <DistributeProxiesButton
                    onDistribute={async () => {
                      await handleDistributeProxies(tag);
                    }}
                    disabled={batchTesting || !!retestingId}
                    size="sm"
                  />
                  <span className="text-3xs text-text-muted/40">{groupTotal}</span>
                </div>
              )}
              <div className="flex flex-col divide-y divide-border">
                {groupConns.map((conn, index) => (
                  <ConnectionRow
                    key={conn.id}
                    connection={conn}
                    isOAuth={canReauthenticate(conn, providerId)}
                    isClaude={providerId === "claude"}
                    codexGlobalServiceMode={codexGlobalServiceMode}
                    isFirst={gi === 0 && index === 0}
                    isLast={gi === pageGroups.length - 1 && index === groupConns.length - 1}
                    isSelected={selectedIds.has(conn.id)}
                    onToggleSelect={toggleVisibleRow(conn.id)}
                    onMoveUp={() =>
                      handleSwapPriority(conn, priorityNeighbor(connections, conn.id, -1))
                    }
                    onMoveDown={() =>
                      handleSwapPriority(conn, priorityNeighbor(connections, conn.id, 1))
                    }
                    onToggleActive={(isActive) => handleUpdateConnectionStatus(conn.id, isActive)}
                    onToggleRateLimit={(enabled) => handleToggleRateLimit(conn.id, enabled)}
                    onToggleQuotaVisibility={quotaVisibilityHandler(
                      quotaSupported,
                      conn.id,
                      handleToggleQuotaVisibility
                    )}
                    onToggleClaudeExtraUsage={(enabled) =>
                      handleToggleClaudeExtraUsage(conn.id, enabled)
                    }
                    onToggleCodexPaidCredits={(enabled) =>
                      handleToggleCodexPaidCredits(conn.id, enabled)
                    }
                    onToggleAutoSync={
                      canAutoSync && handleToggleConnectionAutoSync
                        ? (enabled) => handleToggleConnectionAutoSync(conn.id, enabled)
                        : undefined
                    }
                    onToggleHealthCheck={healthCheckToggleHandler(
                      handleToggleConnectionHealthCheck,
                      conn.id
                    )}
                    isCodex={providerId === "codex" || providerId === "codex-app-server"}
                    isCcCompatible={isCcCompatible}
                    cliproxyapiEnabled={cpaProviderEnabled}
                    onToggleCliproxyapiMode={(enabled) =>
                      handleToggleCliproxyapiMode(conn.id, enabled)
                    }
                    upstreamProxyMode={upstreamProxyMode}
                    upstreamProxyFallbackBackend={upstreamProxyFallbackBackend}
                    onSetUpstreamProxyMode={handleSetUpstreamProxyMode}
                    onToggleCodex5h={(enabled) => handleToggleCodexLimit(conn.id, "use5h", enabled)}
                    onToggleCodexWeekly={(enabled) =>
                      handleToggleCodexLimit(conn.id, "useWeekly", enabled)
                    }
                    onRetest={() => handleRetestConnection(conn.id)}
                    isRetesting={retestingId === conn.id}
                    onEdit={() => onOpenEditModal(conn)}
                    onDelete={() =>
                      deleteConfirm.request(
                        conn.id,
                        pickDisplayValue([conn.name, conn.email], emailsVisible, conn.id)
                      )
                    }
                    onReauth={
                      canReauthenticate(conn, providerId)
                        ? () => gateConnectionFlow(() => onOpenOAuth(conn))
                        : undefined
                    }
                    onRefreshToken={
                      conn.authType === "oauth" ? () => handleRefreshToken(conn.id) : undefined
                    }
                    isRefreshing={refreshingId === conn.id}
                    onApplyCodexAuthLocal={
                      providerId === "codex" ? () => onOpenApplyCodexModal(conn.id) : undefined
                    }
                    isApplyingCodexAuthLocal={applyingCodexAuthId === conn.id}
                    onExportCodexAuthFile={
                      providerId === "codex" ? () => onExportCodexAuthFile(conn.id) : undefined
                    }
                    isExportingCodexAuthFile={exportingCodexAuthId === conn.id}
                    onApplyClaudeAuthLocal={
                      providerId === "claude" ? () => onOpenApplyClaudeModal(conn.id) : undefined
                    }
                    isApplyingClaudeAuthLocal={applyingClaudeAuthId === conn.id}
                    onExportClaudeAuthFile={
                      providerId === "claude" ? () => onExportClaudeAuthFile(conn.id) : undefined
                    }
                    isExportingClaudeAuthFile={exportingClaudeAuthId === conn.id}
                    onProxy={() =>
                      onSetProxyTarget({
                        level: "key",
                        id: conn.id,
                        label: pickDisplayValue([conn.name, conn.email], emailsVisible, conn.id),
                      })
                    }
                    hasProxy={!!connProxyMap[conn.id]?.proxy}
                    proxySource={connProxyMap[conn.id]?.level || null}
                    proxyHost={resolveConnProxyField(connProxyMap, conn.id, "host")}
                    proxyName={resolveConnProxyField(connProxyMap, conn.id, "name")}
                    proxyEnabled={readBooleanToggle(conn.proxyEnabled, true)}
                    onToggleProxyEnabled={(enabled) => handleToggleProxyEnabled(conn.id, enabled)}
                    perKeyProxyEnabled={readBooleanToggle(conn.perKeyProxyEnabled, false)}
                    onTogglePerKeyProxyEnabled={(enabled) =>
                      handleTogglePerKeyProxyEnabled(conn.id, enabled)
                    }
                    quotaCache={quotaByConnectionId[conn.id]}
                    quotaRefreshing={quotaRefreshingIds.has(conn.id)}
                    quotaRefreshState={quotaRefreshStates[conn.id]}
                    onRefreshQuota={() => handleRefreshQuota(conn.id)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {paginationBar}
    </>
  );
}
