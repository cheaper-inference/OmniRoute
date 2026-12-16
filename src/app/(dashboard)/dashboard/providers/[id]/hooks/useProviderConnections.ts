"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslations } from "next-intl";
import { z } from "zod";
import { useNotificationStore } from "@/store/notificationStore";
import { isClaudeCodeCompatibleProvider } from "@/shared/constants/providers";
import { omitMediaServiceSettings } from "@/shared/constants/serviceKinds";
import { readCompatibleQuotaCheck } from "@/shared/utils/compatibleQuotaCheck";
import type { ConnectionRowConnection } from "../components/ConnectionRow";
import {
  buildSwapPriorityUpdates,
  persistPriorityUpdates,
} from "../components/connectionRowHelpers";
import {
  connectionBelongsToProviderPage,
  getProviderConnectionsRequestUrl,
} from "../../providerPageUtils";
import { normalizeCodexLimitPolicy, providerText } from "../providerPageHelpers";
import { useConnectionRows, type BeginConnectionSave } from "./savedConnections";
import { useProviderQuotaVisibility } from "./useProviderQuotaVisibility";
import { useReorderByAvailability } from "./useReorderByAvailability";
import { resolveBatchTestOpener, restoreBatchTestFocus } from "./batchTestFocus";
import { useCodexPaidCreditsToggle } from "./useCodexPaidCreditsToggle";
import {
  useConnectionDeleteConfirm,
  type ConnectionDeleteConfirmState,
} from "./useConnectionDeleteConfirm";

// Max connection ids accepted per bulk request — mirrors API-side cap.
const MAX_BULK_IDS = 100;

type Translate = ReturnType<typeof useTranslations>;

const batchActivationReceipt = z.object({
  updated: z.number().int().nonnegative(),
  notFound: z.array(z.string()).optional(),
  blocked: z.array(z.string()).optional(),
});

/** Keep acknowledged outcomes when a later request or its response fails. */
async function patchActivationChunks(ids: string[], isActive: boolean, t: Translate) {
  const progress = { completed: 0, updated: 0, notFound: 0, blocked: 0 };
  for (let i = 0; i < ids.length; i += MAX_BULK_IDS) {
    try {
      const res = await fetch("/api/providers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: ids.slice(i, i + MAX_BULK_IDS), isActive }),
      });
      const data = await res.json().catch(() => null);
      const receipt = res.ok ? batchActivationReceipt.safeParse(data) : null;
      if (!receipt?.success) {
        const detail = data?.error?.message ?? data?.error;
        const message =
          typeof detail === "string" && detail
            ? detail
            : providerText(t, "batchUpdateFailed", "Batch update failed");
        return { ...progress, failure: message };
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
const PAGE_SIZE = 50;

// ──── module-level fetch helpers ────────────────────────────────────────────
// Mount and ordinary refreshes must not set state until the read completes.
// Only a confirmed write can publish rows before that read.

interface ProviderConnectionsFetchResult {
  connections: ConnectionRowConnection[] | null;
  node: any;
  nodeResolved: boolean;
}

// "Quota check" is stored on the node's connections; the edit modal reads it off the node.
function withCompatibleQuotaCheck(node: any, connections: ConnectionRowConnection[] | null) {
  if (!node || !connections) return node;
  return { ...node, quotaCheck: readCompatibleQuotaCheck(connections) };
}

async function loadProviderConnectionsData(
  providerId: string,
  isCompatible: boolean
): Promise<ProviderConnectionsFetchResult | null> {
  try {
    const connectionsUrl = getProviderConnectionsRequestUrl(providerId);
    const [connectionsRes, nodesRes] = await Promise.all([
      fetch(connectionsUrl, { cache: "no-store" }),
      fetch("/api/provider-nodes", { cache: "no-store" }),
    ]);
    const connectionsData = await connectionsRes.json();
    const nodesData = await nodesRes.json();
    const connections = connectionsRes.ok
      ? (connectionsData.connections || []).filter((c: any) =>
          connectionBelongsToProviderPage(c.provider, providerId)
        )
      : null;
    let node = null;
    let nodeResolved = false;
    if (nodesRes.ok) {
      nodeResolved = true;
      node = (nodesData.nodes || []).find((entry: any) => entry.id === providerId) || null;

      // Newly created compatible nodes can be briefly unavailable on one worker.
      if (!node && isCompatible) {
        for (let attempt = 0; attempt < 3; attempt += 1) {
          await new Promise((resolve) => setTimeout(resolve, 150));
          const retryRes = await fetch("/api/provider-nodes", { cache: "no-store" });
          if (!retryRes.ok) continue;
          const retryData = await retryRes.json();
          node = (retryData.nodes || []).find((entry: any) => entry.id === providerId) || null;
          if (node) break;
        }
      }
    }
    if (isCompatible) node = withCompatibleQuotaCheck(node, connections);
    return { connections, node, nodeResolved };
  } catch (error) {
    console.log("Error fetching connections:", error);
    return null;
  }
}

async function loadProxyConfigData(): Promise<{ config: any } | null> {
  try {
    const res = await fetch("/api/settings/proxy", { cache: "no-store" });
    if (res.ok) return { config: await res.json() };
    return { config: null };
  } catch {
    // Proxy indicators are best-effort — keep whatever is currently shown.
    return null;
  }
}

/** Cap matching the API's `?resolveIds=` limit; larger lists are batched. */
const MAX_RESOLVE_IDS = 200;

/**
 * `?resolveIds=` response shape: one entry per requested connection, `null`
 * when that connection resolves to no proxy.
 */
const resolvedProxiesSchema = z.object({
  results: z.record(z.string(), z.object({ proxy: z.unknown(), level: z.string() }).nullable()),
});
type ResolvedConnectionProxy = { proxy: unknown; level: string } | null;

function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let index = 0; index < items.length; index += size)
    out.push(items.slice(index, index + size));
  return out;
}

async function resolveProxyChunk(
  ids: string[]
): Promise<Record<string, ResolvedConnectionProxy> | null> {
  try {
    const res = await fetch(`/api/settings/proxy?resolveIds=${encodeURIComponent(ids.join(","))}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const parsed = resolvedProxiesSchema.safeParse(await res.json());
    if (!parsed.success) return null;

    const map: Record<string, ResolvedConnectionProxy> = {};
    for (const id of ids) {
      const entry = parsed.data.results[id];
      map[id] = entry && entry.proxy ? entry : null;
    }
    return map;
  } catch {
    return null;
  }
}

async function resolveConnectionProxies(
  conns: { id?: string }[]
): Promise<Record<string, ResolvedConnectionProxy> | null> {
  const ids = [...new Set(conns.map((c) => c.id).filter((id): id is string => Boolean(id)))];
  if (ids.length === 0) return {};

  // One request per 200 connections: a request per connection was an O(n)
  // burst against the same process that serves the LLM proxy. Batching keeps
  // every connection covered, so no row is left without its proxy badge.
  const chunks = await Promise.all(chunk(ids, MAX_RESOLVE_IDS).map(resolveProxyChunk));
  if (chunks.some((result) => result === null)) return null;
  return Object.assign({}, ...chunks);
}

// ──── types ─────────────────────────────────────────────────────────────────

/**
 * Upstream proxy routing mode for Claude-Code-compatible providers. `native`
 * uses OmniRoute's own executor; `cliproxyapi`/`dario` route every request
 * through that backend directly; `fallback` tries native first and retries
 * via `fallbackBackend` on failure. Mirrors the `mode` enum in
 * src/app/api/upstream-proxy/[providerId]/route.ts.
 */
export type UpstreamProxyMode = "native" | "cliproxyapi" | "dario" | "fallback";
export type UpstreamProxyFallbackBackend = "cliproxyapi" | "dario";

export type BatchTestResults = {
  error: string | null;
  results: any[];
  summary: { passed: number; failed: number; total: number } | null;
} | null;

export interface UseProviderConnectionsReturn {
  // State
  connections: ConnectionRowConnection[];
  providerNode: any;
  loading: boolean;
  retestingId: string | null;
  /** Connection id whose cooldown-clear PUT is in flight (drives button spinners). */
  clearingCooldownId: string | null;
  batchTesting: boolean;
  batchTestResults: BatchTestResults;
  selectedIds: Set<string>;
  batchDeleting: boolean;
  batchUpdating: "activate" | "deactivate" | null;
  batchRetesting: boolean;
  batchDeleteConfirmOpen: boolean;
  healthFilter: string;
  page: number;
  accountSearch: string;
  distributingProxies: boolean;
  proxyConfig: any;
  connProxyMap: Record<string, { proxy: any; level: string } | null>;
  cpaProviderEnabled: boolean;
  upstreamProxyMode: UpstreamProxyMode;
  upstreamProxyFallbackBackend: UpstreamProxyFallbackBackend;
  refreshingId: string | null;

  // Setters (minimal surface for UI)
  setPage: (p: number) => void;
  setHealthFilter: (f: string) => void;
  setAccountSearch: (q: string) => void;
  setSelectedIds: (updater: Set<string> | ((prev: Set<string>) => Set<string>)) => void;
  setBatchDeleteConfirmOpen: (open: boolean) => void;
  setBatchTestResults: (r: BatchTestResults) => void;
  setConnections: ReturnType<typeof useConnectionRows>["setConnections"];
  setProviderNode: (node: any) => void;

  // Connection fetch
  fetchConnections: () => Promise<boolean>;
  refreshConnectionsWithoutResult: (created?: readonly unknown[]) => Promise<void>;
  beginConnectionSave: BeginConnectionSave;
  fetchProxyConfig: () => Promise<void>;
  refreshProxyState: () => Promise<void>;

  // Single-connection handlers
  deleteConfirm: ConnectionDeleteConfirmState;
  handleUpdateConnectionStatus: (id: string, isActive: boolean) => Promise<void>;
  handleToggleRateLimit: (connectionId: string, enabled: boolean) => Promise<void>;
  handleToggleQuotaVisibility: (connectionId: string, visible: boolean) => Promise<void>;
  handleToggleClaudeExtraUsage: (connectionId: string, enabled: boolean) => Promise<void>;
  handleToggleCodexPaidCredits: (connectionId: string, enabled: boolean) => Promise<void>;
  handleToggleCodexLimit: (connectionId: string, field: string, enabled: boolean) => Promise<void>;
  handleToggleCliproxyapiMode: (connectionId: string, enabled: boolean) => Promise<void>;
  handleSetUpstreamProxyMode: (
    mode: UpstreamProxyMode,
    fallbackBackend?: UpstreamProxyFallbackBackend
  ) => Promise<void>;
  handleToggleProxyEnabled: (connectionId: string, proxyEnabled: boolean) => Promise<void>;
  handleTogglePerKeyProxyEnabled: (
    connectionId: string,
    perKeyProxyEnabled: boolean
  ) => Promise<void>;
  handleRetestConnection: (connectionId: string) => Promise<void>;
  /**
   * Manually lifts a persisted 429 cooldown: PUTs `rateLimitedUntil: null`
   * (plus backoff reset server-side) so the connection rejoins routing
   * immediately. For the "quota already refreshed upstream but OmniRoute
   * still benches the key" case — the cooldown timer is OmniRoute's own
   * lesson, not upstream truth.
   */
  handleClearCooldown: (connectionId: string) => Promise<void>;
  handleRefreshToken: (connectionId: string) => Promise<void>;
  handleSwapPriority: (conn1: any, conn2: any) => Promise<void>;
  handleReorderByAvailability: () => Promise<void>;
  reorderingByAvailability: boolean;

  // Batch handlers
  handleBatchSetActive: (isActive: boolean) => Promise<void>;
  handleBatchDeleteOpenModal: () => void;
  handleBatchDeleteConfirm: (onAfter?: () => Promise<void>) => Promise<void>;
  handleBatchRetest: (event?: { currentTarget?: unknown }) => Promise<void>;
  handleBatchTestAll: (event?: { currentTarget?: unknown }) => Promise<void>;

  // Selection helpers
  handleToggleSelectOne: (id: string) => void;
  handleToggleSelectAll: () => void;

  // Proxy distribution
  handleDistributeProxies: (tagFilter?: string) => Promise<void>;

  // Helpers for parsing API responses
  parseApiErrorMessage: (res: Response, fallback: string) => Promise<string>;
  getAttachmentFilename: (res: Response, fallback: string) => string;

  // Constants exposed for render
  PAGE_SIZE: number;
}

export function useProviderConnections(
  providerId: string,
  isCompatible: boolean,
  _isSearchProvider: boolean
): UseProviderConnectionsReturn {
  const t = useTranslations("providers");
  const notify = useNotificationStore();

  const isCcCompatible = isClaudeCodeCompatibleProvider(providerId);

  // ── core state ──────────────────────────────────────────────────────────
  const { connections, setConnections, beginSave, startRead, resetPending, forgetDeleted } =
    useConnectionRows(providerId);
  const handleToggleQuotaVisibility = useProviderQuotaVisibility(setConnections, notify, t);
  const [providerNode, setProviderNode] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // ── test state ──────────────────────────────────────────────────────────
  const [retestingId, setRetestingId] = useState<string | null>(null);
  const [clearingCooldownId, setClearingCooldownId] = useState<string | null>(null);
  const [batchTesting, setBatchTesting] = useState(false);
  const [batchTestResults, setBatchTestResultsState] = useState<BatchTestResults>(null);
  // The trigger that started the current batch; focused again when the results close.
  const batchTestOpenerRef = useRef<HTMLElement | null>(null);
  // Public setter: dismissing the results (null) returns focus to the batch trigger.
  const setBatchTestResults = useCallback((results: BatchTestResults) => {
    setBatchTestResultsState(results);
    if (results !== null) return;
    restoreBatchTestFocus(batchTestOpenerRef.current);
    batchTestOpenerRef.current = null;
  }, []);

  // ── selection + batch state ─────────────────────────────────────────────
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [batchDeleting, setBatchDeleting] = useState(false);
  // A bulk operation can span multiple requests. Serialize both activation
  // entry points so a slow earlier request cannot win over a later intent.
  const activationQueue = useRef<Promise<void>>(Promise.resolve());
  const bulkActivationPending = useRef(false);
  const enqueueActivation = (operation: () => Promise<void>) => {
    const next = activationQueue.current.then(operation);
    activationQueue.current = next.catch(() => {});
    return next;
  };

  const [batchUpdating, setBatchUpdating] = useState<"activate" | "deactivate" | null>(null);
  const [batchRetesting, setBatchRetesting] = useState(false);
  const [batchDeleteConfirmOpen, setBatchDeleteConfirmOpen] = useState(false);

  // ── filter / pagination state ───────────────────────────────────────────
  const [healthFilter, setHealthFilter] = useState<string>("all");
  const [page, setPage] = useState(0);
  // #7937 — account search across the full in-memory connection list. Resets
  // pagination to page 0 whenever the query text changes (mirrors the
  // existing setPage(0) on health-filter pill click).
  const [accountSearch, setAccountSearchRaw] = useState<string>("");
  const setAccountSearch = useCallback((query: string) => {
    setAccountSearchRaw(query);
    setPage(0);
  }, []);

  // ── proxy state ─────────────────────────────────────────────────────────
  const [distributingProxies, setDistributingProxies] = useState(false);
  const [proxyConfig, setProxyConfig] = useState<any>(null);
  const [connProxyMap, setConnProxyMap] = useState<
    Record<string, { proxy: any; level: string } | null>
  >({});

  // Latest connections, readable from a stable callback without making that
  // callback (and every consumer prop depending on it) change every fetch.
  const connectionsRef = useRef<ConnectionRowConnection[]>(connections);
  useEffect(() => {
    connectionsRef.current = connections;
  }, [connections]);

  // ── Upstream proxy routing state (native / CLIProxyAPI / Dario / fallback) ─
  const [upstreamProxyMode, setUpstreamProxyModeState] = useState<UpstreamProxyMode>("native");
  const [upstreamProxyFallbackBackend, setUpstreamProxyFallbackBackendState] =
    useState<UpstreamProxyFallbackBackend>("cliproxyapi");
  // Legacy derived flag — kept for any consumer still reading a plain
  // enabled/disabled signal instead of the full mode.
  const cpaProviderEnabled =
    upstreamProxyMode === "cliproxyapi" || upstreamProxyMode === "fallback";

  // ── token refresh state ─────────────────────────────────────────────────
  const [refreshingId, setRefreshingId] = useState<string | null>(null);

  // ────────────────────────────────────────────────────────────────────────
  // Fetch helpers
  // ────────────────────────────────────────────────────────────────────────

  const fetchProxyConfig = useCallback(async () => {
    const result = await loadProxyConfigData();
    if (result) setProxyConfig(result.config);
  }, []);

  /**
   * Refresh every proxy view the page renders after a proxy assignment is
   * written elsewhere (ProxyConfigModal saves/clears through
   * `/api/settings/proxies/assignments`).
   *
   * Two independent sources back those views and BOTH must be re-read:
   *  - `proxyConfig`   ← GET /api/settings/proxy          (provider-level chip)
   *  - `connProxyMap`  ← GET /api/settings/proxy?resolve= (per-connection badges)
   *
   * The `connProxyMap` effect below is keyed on [loading, connections], and a
   * proxy save changes neither, so without this callback the account-row
   * badges keep showing pre-save state until a manual reload.
   */
  const refreshProxyState = useCallback(async () => {
    const [configResult, map] = await Promise.all([
      loadProxyConfigData(),
      resolveConnectionProxies(connectionsRef.current),
    ]);
    if (configResult) setProxyConfig(configResult.config);
    if (map) setConnProxyMap(map);
  }, []);

  const connectionsGeneration = useRef(0);
  const activeProvider = useRef<string | null>(providerId);
  const fetchConnections = useCallback(
    async (created?: readonly unknown[], request?: symbol) => {
      if (activeProvider.current !== providerId) return false;
      const generation = ++connectionsGeneration.current;
      const read = startRead(created, request);
      const result = await loadProviderConnectionsData(providerId, isCompatible);
      if (generation !== connectionsGeneration.current) return false;
      read.finish(result?.connections ?? null);
      if (result?.nodeResolved && (result.node || !read.hasPending)) setProviderNode(result.node);
      setLoading(false);
      return result?.connections != null;
    },
    [providerId, isCompatible, startRead]
  );
  const refreshConnectionsWithoutResult = useCallback(
    async (created?: readonly unknown[]) => {
      await fetchConnections(created);
    },
    [fetchConnections]
  );

  useEffect(() => {
    let active = true;
    activeProvider.current = providerId;
    const run = async () => {
      await fetchConnections();
    };
    void run();
    const runProxyConfig = async () => {
      const result = await loadProxyConfigData();
      if (!active) return;
      if (result) setProxyConfig(result.config);
    };
    void runProxyConfig();
    return () => {
      active = false;
      activeProvider.current = null;
      resetPending();
      connectionsGeneration.current += 1;
    };
  }, [fetchConnections, providerId, resetPending]);

  // Per-connection proxy (handles registry assignments)
  useEffect(() => {
    if (loading || connections.length === 0) return;
    const run = async () => {
      const map = await resolveConnectionProxies(connections);
      if (map) setConnProxyMap(map);
    };
    void run();
  }, [loading, connections]);

  // Upstream proxy routing config (native / CLIProxyAPI / Dario / fallback)
  useEffect(() => {
    if (!isCcCompatible) return;

    fetch(`/api/upstream-proxy/${providerId}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        const validModes: UpstreamProxyMode[] = ["cliproxyapi", "dario", "fallback"];
        const mode: UpstreamProxyMode =
          data.enabled && validModes.includes(data.mode) ? data.mode : "native";
        setUpstreamProxyModeState(mode);
        setUpstreamProxyFallbackBackendState(
          data.fallbackBackend === "dario" ? "dario" : "cliproxyapi"
        );
      })
      .catch(() => {});
  }, [isCcCompatible, providerId]);

  // ────────────────────────────────────────────────────────────────────────
  // API error helpers
  // ────────────────────────────────────────────────────────────────────────

  const parseApiErrorMessage = async (res: Response, fallback: string): Promise<string> => {
    const contentType = res.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const data = await res.json().catch(() => ({}));
      if (typeof data?.error === "string" && data.error.trim()) return data.error;
      if (data?.error?.message) return data.error.message;
    }
    const text = await res.text().catch(() => "");
    return text.trim() || fallback;
  };

  const getAttachmentFilename = (res: Response, fallback: string): string => {
    const disposition = res.headers.get("content-disposition") || "";
    const utf8Match = disposition.match(/filename\*=UTF-8''([^;]+)/i);
    if (utf8Match?.[1]) return decodeURIComponent(utf8Match[1]);
    const plainMatch = disposition.match(/filename="([^"]+)"/i);
    if (plainMatch?.[1]) return plainMatch[1];
    return fallback;
  };

  const deleteConfirm = useConnectionDeleteConfirm(async (id) => {
    forgetDeleted([id]);
    await fetchConnections();
  }, notify);

  const handleUpdateConnectionStatus = (id: string, isActive: boolean) =>
    enqueueActivation(async () => {
      try {
        const res = await fetch(`/api/providers/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isActive }),
        });
        if (res.ok) {
          const result = z
            .object({ connection: z.object({ isActive: z.boolean() }) })
            .safeParse(await res.json().catch(() => null));
          if (result.success === false) {
            notify.error(t("failedSaveConnectionRetry"));
            return;
          }
          const appliedIsActive = result.data.connection.isActive;
          setConnections((prev) =>
            prev.map((c) => (c.id === id ? { ...c, isActive: appliedIsActive } : c))
          );
          if (appliedIsActive !== isActive) {
            notify.warning(
              providerText(
                t,
                "connectionActivationBlocked",
                "Connection remains disabled because activation was blocked."
              )
            );
          }
        }
      } catch (error) {
        console.log("Error updating connection status:", error);
      }
    });

  const handleToggleRateLimit = async (connectionId: string, enabled: boolean) => {
    try {
      const res = await fetch("/api/rate-limits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ connectionId, enabled }),
      });
      if (res.ok) {
        setConnections((prev: any[]) =>
          prev.map((c) => (c.id === connectionId ? { ...c, rateLimitProtection: enabled } : c))
        );
      }
    } catch (error) {
      console.error("Error toggling rate limit:", error);
    }
  };

  const handleToggleClaudeExtraUsage = async (connectionId: string, enabled: boolean) => {
    try {
      const target = (connections as any[]).find((connection) => connection.id === connectionId);
      if (!target) return;

      const providerSpecificData =
        target.providerSpecificData && typeof target.providerSpecificData === "object"
          ? target.providerSpecificData
          : {};

      const res = await fetch(`/api/providers/${connectionId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerSpecificData: {
            ...omitMediaServiceSettings(providerSpecificData),
            blockExtraUsage: enabled,
          },
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        notify.error(
          data.error ||
            providerText(
              t,
              "failedUpdateClaudeExtraUsagePolicy",
              "Failed to update Claude extra-usage policy"
            )
        );
        return;
      }

      setConnections((prev: any[]) =>
        prev.map((connection) =>
          connection.id === connectionId
            ? {
                ...connection,
                providerSpecificData: {
                  ...(connection.providerSpecificData || {}),
                  blockExtraUsage: enabled,
                },
                ...(!enabled && connection.lastErrorSource === "extra_usage"
                  ? {
                      testStatus: "active",
                      lastError: null,
                      lastErrorAt: null,
                      lastErrorType: null,
                      lastErrorSource: null,
                      errorCode: null,
                      rateLimitedUntil: null,
                    }
                  : {}),
              }
            : connection
        )
      );
      notify.success(
        enabled
          ? providerText(
              t,
              "claudeExtraUsageBlockingEnabled",
              "Claude extra-usage blocking enabled (extra usage will be blocked)"
            )
          : providerText(
              t,
              "claudeExtraUsageBlockingDisabled",
              "Claude extra-usage blocking disabled (extra usage is allowed)"
            )
      );
    } catch (error) {
      console.error("Error toggling Claude extra-usage policy:", error);
      notify.error(
        providerText(
          t,
          "failedUpdateClaudeExtraUsagePolicy",
          "Failed to update Claude extra-usage policy"
        )
      );
    }
  };

  // Codex paid-credits toggle — extracted to its own hook (see
  // useCodexPaidCreditsToggle.ts) to keep this file under the file-size cap.
  const { handleToggleCodexPaidCredits } = useCodexPaidCreditsToggle({
    connections,
    setConnections,
    notify,
    t,
  });

  const handleToggleCodexLimit = async (connectionId: string, field: string, enabled: boolean) => {
    try {
      const target = (connections as any[]).find((connection) => connection.id === connectionId);
      if (!target) return;

      const providerSpecificData =
        target.providerSpecificData && typeof target.providerSpecificData === "object"
          ? target.providerSpecificData
          : {};
      const existingPolicy =
        providerSpecificData.codexLimitPolicy &&
        typeof providerSpecificData.codexLimitPolicy === "object"
          ? providerSpecificData.codexLimitPolicy
          : {};

      const nextPolicy = {
        ...normalizeCodexLimitPolicy(existingPolicy),
        [field]: enabled,
      };

      const res = await fetch(`/api/providers/${connectionId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerSpecificData: {
            ...omitMediaServiceSettings(providerSpecificData),
            codexLimitPolicy: nextPolicy,
          },
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        notify.error(
          data.error ||
            providerText(t, "failedUpdateCodexLimitPolicy", "Failed to update Codex limit policy")
        );
        return;
      }

      setConnections((prev: any[]) =>
        prev.map((connection) =>
          connection.id === connectionId
            ? {
                ...connection,
                providerSpecificData: {
                  ...(connection.providerSpecificData || {}),
                  codexLimitPolicy: nextPolicy,
                },
              }
            : connection
        )
      );
      notify.success(providerText(t, "codexLimitPolicyUpdated", "Codex limit policy updated"));
    } catch (error) {
      console.error("Error toggling Codex quota policy:", error);
      notify.error(
        providerText(t, "failedUpdateCodexLimitPolicy", "Failed to update Codex limit policy")
      );
    }
  };

  const UPSTREAM_PROXY_MODE_MESSAGES: Record<UpstreamProxyMode, string> = {
    native: "Requests now use native OmniRoute (direct)",
    cliproxyapi: "Requests now route through CLIProxyAPI (deeper emulation)",
    dario: "Requests now route through Dario (Claude subscription proxy)",
    fallback: "Requests try native first, retrying via the configured backend on failure",
  };

  const handleSetUpstreamProxyMode = async (
    mode: UpstreamProxyMode,
    fallbackBackend?: UpstreamProxyFallbackBackend
  ) => {
    try {
      const res = await fetch(`/api/upstream-proxy/${providerId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          enabled: mode !== "native",
          ...(mode === "fallback"
            ? { fallbackBackend: fallbackBackend ?? upstreamProxyFallbackBackend }
            : {}),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        notify.error(
          data.error ||
            providerText(
              t,
              "failedUpdateCliproxyRouting",
              "Failed to update upstream proxy routing"
            )
        );
        return;
      }

      setUpstreamProxyModeState(mode);
      if (mode === "fallback" && fallbackBackend) {
        setUpstreamProxyFallbackBackendState(fallbackBackend);
      }
      notify.success(UPSTREAM_PROXY_MODE_MESSAGES[mode]);
    } catch {
      notify.error(
        providerText(t, "failedUpdateCliproxyRouting", "Failed to update upstream proxy routing")
      );
    }
  };

  // Legacy binary wrapper — kept so existing callers (and the "exposes all
  // expected handler functions" hook test) keep working unchanged.
  const handleToggleCliproxyapiMode = async (_connectionId: string, enabled: boolean) => {
    await handleSetUpstreamProxyMode(enabled ? "cliproxyapi" : "native");
  };

  const handleToggleProxyEnabled = async (connectionId: string, proxyEnabled: boolean) => {
    try {
      const res = await fetch(`/api/providers/${connectionId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proxyEnabled }),
      });
      if (res.ok) {
        setConnections((prev: any[]) =>
          prev.map((c) => (c.id === connectionId ? { ...c, proxyEnabled } : c))
        );
      }
    } catch (error) {
      console.error("Error toggling proxy enabled:", error);
    }
  };

  const handleTogglePerKeyProxyEnabled = async (
    connectionId: string,
    perKeyProxyEnabled: boolean
  ) => {
    try {
      const res = await fetch(`/api/providers/${connectionId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ perKeyProxyEnabled }),
      });
      if (res.ok) {
        setConnections((prev: any[]) =>
          prev.map((c) => (c.id === connectionId ? { ...c, perKeyProxyEnabled } : c))
        );
      }
    } catch (error) {
      console.error("Error toggling per-key proxy enabled:", error);
    }
  };

  const handleRetestConnection = async (connectionId: string) => {
    if (!connectionId || retestingId) return;
    setRetestingId(connectionId);
    try {
      const res = await fetch(`/api/providers/${connectionId}/test`, { method: "POST" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        notify.error(data.error || t("failedRetestConnection"));
        return;
      }
      await fetchConnections();
    } catch (error) {
      console.error("Error retesting connection:", error);
    } finally {
      setRetestingId(null);
    }
  };

  // Manually lift a persisted 429 cooldown. Complements the automatic paths
  // (Test-button success / Edit-modal key re-validation): those only clear the
  // bench as a side effect of a successful upstream round-trip, so a user whose
  // quota already refreshed upstream still waits out OmniRoute's local timer.
  // PUT /api/providers/[id] applies updateProviderConnectionDefaults, which
  // resets backoffLevel → 0 alongside rateLimitedUntil → null.
  const handleClearCooldown = async (connectionId: string) => {
    if (!connectionId || clearingCooldownId) return;
    setClearingCooldownId(connectionId);
    try {
      const res = await fetch(`/api/providers/${connectionId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rateLimitedUntil: null }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        notify.error(data.error || t("failedClearConnectionCooldown"));
        return;
      }
      // Optimistically drop the cooldown locally so the row leaves the cooling
      // panel immediately; fetchConnections() reconciles with server truth.
      setConnections((prev: any[]) =>
        prev.map((c) =>
          c.id === connectionId ? { ...c, rateLimitedUntil: null, backoffLevel: 0 } : c
        )
      );
      notify.success(t("connectionCooldownCleared"));
      await fetchConnections();
    } catch (error) {
      console.error("Error clearing cooldown:", error);
      notify.error(t("failedClearConnectionCooldown"));
    } finally {
      setClearingCooldownId(null);
    }
  };

  const handleRefreshToken = async (connectionId: string) => {
    if (refreshingId) return;
    setRefreshingId(connectionId);
    try {
      const conn = connections.find((c) => c.id === connectionId);
      const isCursor = conn?.provider === "cursor";
      // Cursor has no refresh_token by design — the generic /refresh route's
      // getAccessToken() call always 502s for it. The dedicated route nudges
      // cursor-agent and re-scrapes IDE/agent credential sources instead.
      const url = isCursor
        ? `/api/providers/${connectionId}/refresh-cursor`
        : `/api/providers/${connectionId}/refresh`;
      const res = await fetch(url, { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        if (isCursor && data.unchanged) {
          notify.info(t("cursorSessionUnchanged"));
        } else {
          notify.success(t("tokenRefreshed"));
          await fetchConnections();
        }
      } else {
        notify.error(data.error || t("tokenRefreshFailed"));
        if (conn?.provider === "chatgpt" && data.requiresReauth) {
          await fetchConnections();
        }
      }
    } catch (error) {
      console.error("Error refreshing token:", error);
      notify.error(t("tokenRefreshFailed"));
    } finally {
      setRefreshingId(null);
    }
  };

  const handleSwapPriority = async (conn1: any, conn2: any) => {
    if (!conn1 || !conn2) return;
    try {
      // 1-based integer writes only — a tie used to send `priority ± 0.5` (400).
      await persistPriorityUpdates(buildSwapPriorityUpdates(connections, conn1, conn2));
    } catch (error) {
      console.log("Error swapping priority:", error);
      notify.error(t("failedSaveConnectionRetry"));
    }
    await fetchConnections();
  };

  // Reorder-by-availability toolbar action — extracted to its own hook
  // (see useReorderByAvailability.ts) to keep this file under the file-size cap.
  const { reorderingByAvailability, handleReorderByAvailability } = useReorderByAvailability({
    connections,
    setConnections,
    fetchConnections: refreshConnectionsWithoutResult,
    notify,
    t,
  });

  // ────────────────────────────────────────────────────────────────────────
  // Selection handlers
  // ────────────────────────────────────────────────────────────────────────

  const handleToggleSelectOne = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleToggleSelectAll = useCallback(() => {
    setSelectedIds((prev) => {
      if (prev.size === (connections as any[]).length && (connections as any[]).length > 0) {
        return new Set();
      }
      return new Set((connections as any[]).map((c: { id: string }) => c.id));
    });
  }, [connections]);

  // ────────────────────────────────────────────────────────────────────────
  // Batch handlers
  // ────────────────────────────────────────────────────────────────────────

  const handleBatchDeleteOpenModal = () => {
    if (selectedIds.size === 0) return;
    setBatchDeleteConfirmOpen(true);
  };

  const handleBatchDeleteConfirm = async (onAfter?: () => Promise<void>) => {
    setBatchDeleteConfirmOpen(false);
    setBatchDeleting(true);
    try {
      const res = await fetch("/api/providers", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: Array.from(selectedIds) }),
      });

      if (res.ok) {
        const count = selectedIds.size;
        forgetDeleted(selectedIds);
        setSelectedIds(new Set());
        await fetchConnections();
        notify.success(t("batchDeleteSuccess", { count }));
        // ConfirmModal's onClick forwards a MouseEvent; only a real callback runs.
        if (typeof onAfter === "function") await onAfter();
      } else {
        const data = await res.json();
        notify.error(data.error || providerText(t, "batchDeleteFailed", "Batch delete failed"));
      }
    } catch {
      notify.error(providerText(t, "batchDeleteNetworkError", "Network error during batch delete"));
    } finally {
      setBatchDeleting(false);
    }
  };

  const handleBatchSetActive = async (isActive: boolean) => {
    if (selectedIds.size === 0 || bulkActivationPending.current) return;
    bulkActivationPending.current = true;
    const ids = Array.from(selectedIds);
    setBatchUpdating(isActive ? "activate" : "deactivate");
    await enqueueActivation(async () => {
      try {
        const { completed, updated, notFound, blocked, failure } = await patchActivationChunks(
          ids,
          isActive,
          t
        );
        // The failed request may have committed before its response was lost.
        // Always reconcile from the server and never retry the failed chunk here.
        const refreshed = await fetchConnections().catch(() => false);
        const unconfirmed = refreshed
          ? ""
          : providerText(
              t,
              "batchUpdateStatusUnconfirmed",
              "Connection status is not confirmed because refresh failed."
            );
        if (failure !== null) {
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
      } catch (error: any) {
        notify.error(
          error?.message ||
            providerText(t, "batchUpdateNetworkError", "Network error during batch update")
        );
      } finally {
        bulkActivationPending.current = false;
        setBatchUpdating(null);
      }
    });
  };

  // Shared runner for batch connection tests (all-for-provider or selected IDs)
  const runBatchTest = async (payload: Record<string, unknown>) => {
    setBatchTestResultsState(null);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 120_000); // 2min max
    try {
      const res = await fetch("/api/providers/test-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      let data: any;
      try {
        data = await res.json();
      } catch {
        data = { error: t("providerTestFailed"), results: [], summary: null };
      }
      setBatchTestResultsState({
        ...data,
        error: data.error
          ? typeof data.error === "object"
            ? data.error.message || data.error.error || JSON.stringify(data.error)
            : String(data.error)
          : null,
      });
      if (data?.summary) {
        const { passed, failed, total } = data.summary;
        if (total === 0) notify.warning(t("noConnectionsToTest"));
        else if (failed === 0) notify.success(t("allTestsPassed", { total }));
        else notify.warning(t("testSummary", { passed, failed, total }));
      }
      await fetchConnections();
    } catch (error: any) {
      const isAbort = error?.name === "AbortError";
      const msg = isAbort ? t("providerTestTimeout") : t("providerTestFailed");
      setBatchTestResultsState({ error: msg, results: [], summary: null });
      notify.error(msg);
    } finally {
      clearTimeout(timeoutId);
    }
  };

  // Batch test all connections for this provider
  const handleBatchTestAll = async (event?: { currentTarget?: unknown }) => {
    if (batchTesting || (connections as any[]).length === 0) return;
    batchTestOpenerRef.current = resolveBatchTestOpener(event);
    setBatchTesting(true);
    try {
      await runBatchTest({ mode: "provider", providerId });
    } finally {
      setBatchTesting(false);
    }
  };

  // Batch retest only the selected connections
  const handleBatchRetest = async (event?: { currentTarget?: unknown }) => {
    if (batchRetesting || selectedIds.size === 0) return;
    // Live-testing a huge selection risks the 120s client abort; bound it to
    // the same cap the API enforces and tell the user to narrow the selection.
    if (selectedIds.size > MAX_BULK_IDS) {
      notify.warning(t("batchRetestLimit", { max: MAX_BULK_IDS }));
      return;
    }
    batchTestOpenerRef.current = resolveBatchTestOpener(event);
    setBatchRetesting(true);
    try {
      await runBatchTest({ mode: "selected", connectionIds: Array.from(selectedIds) });
    } finally {
      setBatchRetesting(false);
    }
  };

  // ────────────────────────────────────────────────────────────────────────
  // Proxy distribution
  // ────────────────────────────────────────────────────────────────────────

  const handleDistributeProxies = async (tagFilter?: string) => {
    const targetConnections = tagFilter
      ? (connections as any[]).filter(
          (c: any) => (c.providerSpecificData?.tag as string | undefined)?.trim() === tagFilter
        )
      : connections;
    if ((targetConnections as any[]).length === 0) return;
    setDistributingProxies(true);
    try {
      const proxiesRes = await fetch("/api/settings/proxies");
      if (!proxiesRes.ok) throw new Error("Failed to fetch proxies");
      const proxiesData = await proxiesRes.json();
      const savedProxies = (proxiesData?.items || []).filter((p: any) => p.status === "active");
      if (savedProxies.length === 0) {
        notify.error(
          providerText(
            t,
            "noSavedProxies",
            "No saved proxies found. Add proxies in Settings → Proxy first."
          )
        );
        return;
      }

      let assigned = 0;
      const sorted = [...(targetConnections as any[])].sort(
        (a: any, b: any) => (a.priority || 0) - (b.priority || 0)
      );

      for (let i = 0; i < sorted.length; i++) {
        const conn = sorted[i] as any;
        const proxy = savedProxies[i % savedProxies.length];

        try {
          await fetch("/api/settings/proxies/assignments", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ scope: "account", scopeId: conn.id, proxyId: null }),
          });
        } catch {
          /* clear old assignment */
        }

        const patchRes = await fetch(`/api/providers/${conn.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ proxyEnabled: true, perKeyProxyEnabled: true }),
        });

        if (!patchRes.ok) {
          console.error(`Failed to update connection ${conn.id}`);
          continue;
        }

        const assignRes = await fetch("/api/settings/proxies/assignments", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ scope: "account", scopeId: conn.id, proxyId: proxy.id }),
        });

        if (!assignRes.ok) {
          console.error(`Failed to assign proxy to ${conn.id}`);
          continue;
        }

        assigned++;
      }

      await fetchConnections();
      const tagLabel = tagFilter ? `"${tagFilter}" ` : "";
      notify.success(
        providerText(
          t,
          "proxiesDistributed",
          "Distributed {assigned} proxy assignment(s) across {tagLabel}{total} connection(s).",
          { assigned, tagLabel, total: sorted.length }
        )
      );
    } catch (err) {
      console.error("Error distributing proxies:", err);
      notify.error(providerText(t, "failedDistributeProxies", "Failed to distribute proxies."));
    } finally {
      setDistributingProxies(false);
    }
  };

  // ────────────────────────────────────────────────────────────────────────

  return {
    // State
    connections,
    providerNode,
    loading,
    retestingId,
    batchTesting,
    batchTestResults,
    selectedIds,
    batchDeleting,
    batchUpdating,
    batchRetesting,
    batchDeleteConfirmOpen,
    healthFilter,
    page,
    accountSearch,
    distributingProxies,
    proxyConfig,
    connProxyMap,
    cpaProviderEnabled,
    upstreamProxyMode,
    upstreamProxyFallbackBackend,
    refreshingId,
    reorderingByAvailability,

    // Setters
    setPage,
    setHealthFilter,
    setAccountSearch,
    setSelectedIds,
    setBatchDeleteConfirmOpen,
    setBatchTestResults,
    setConnections,
    setProviderNode,

    // Fetch
    fetchConnections,
    refreshConnectionsWithoutResult,
    beginConnectionSave: () => beginSave(fetchConnections),
    fetchProxyConfig,
    refreshProxyState,

    // Single-connection handlers
    deleteConfirm,
    handleUpdateConnectionStatus,
    handleToggleRateLimit,
    handleToggleQuotaVisibility,
    handleToggleClaudeExtraUsage,
    handleToggleCodexPaidCredits,
    handleToggleCodexLimit,
    handleToggleCliproxyapiMode,
    handleSetUpstreamProxyMode,
    handleToggleProxyEnabled,
    handleTogglePerKeyProxyEnabled,
    handleRetestConnection,
    handleClearCooldown,
    clearingCooldownId,
    handleRefreshToken,
    handleSwapPriority,
    handleReorderByAvailability,

    // Batch handlers
    handleBatchSetActive,
    handleBatchDeleteOpenModal,
    handleBatchDeleteConfirm,
    handleBatchRetest,
    handleBatchTestAll,

    // Selection
    handleToggleSelectOne,
    handleToggleSelectAll,

    // Proxy distribution
    handleDistributeProxies,

    // Helpers
    parseApiErrorMessage,
    getAttachmentFilename,

    // Constants
    PAGE_SIZE,
  };
}
