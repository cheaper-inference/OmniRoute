import { isAstraSlug } from "../config/gpt62Models.ts";
import { resolveProviderAlias } from "./providerAlias.ts";
import { resolveAppServerConfig } from "../executors/codex/appServerConfig.ts";
import {
  isCodexAppServerRequired,
  isCodexAppServerQuotaConnection,
} from "../executors/codex/appServerTransport.ts";
import {
  PERSISTENT_REASONING_EFFORT,
  PUBLIC_PERSISTENT_RESPONSES_PROVIDERS,
} from "../executors/codex/persistentMode.ts";

export type PersistentTransport = "openai-responses" | "codex-app-server";

export interface PersistentConnectionLike {
  id?: unknown;
  provider?: unknown;
  providerSpecificData?: unknown;
  isActive?: unknown;
  /** Precomputed transport on sanitized catalog connection snapshots. */
  persistentTransport?: unknown;
}

export interface PersistentTargetCapability {
  /** True only when this exact target can serve a Persistent turn. */
  supportsPersistent: boolean;
  /** Transport the eligible target will use, when known. */
  persistentTransport: PersistentTransport | null;
  /** Actionable reason when the model could support Persistent but no target can serve it. */
  persistentUnavailableReason: string | null;
  /** True when the model/provider family is a Persistent candidate (eligible or blocked). */
  persistentCandidate: boolean;
}

export interface PersistentTargetCapabilityInput {
  provider?: string | null;
  providerId?: string | null;
  model: string;
  /** Active connections when connection state is available. Omit for model-only capability. */
  connections?: readonly PersistentConnectionLike[] | null;
  connectionId?: string | null;
  allowedConnectionIds?: readonly string[] | null;
  allowedConnections?: readonly string[] | null;
  supportedThinkingEfforts?: readonly string[] | null;
}

const ASTRA_PERSISTENT_SUFFIX =
  /^gpt-6\.3-astra(?:-(?:none|minimal|ultra|persistent|ultrafast|low|medium|high|xhigh|max)|\s*\((?:none|minimal|ultra|persistent|ultrafast|low|medium|high|xhigh|max)\))?$/i;

function canonicalProviderId(raw: unknown): string {
  if (typeof raw !== "string" || !raw.trim()) return "";
  const value = raw.trim();
  return resolveProviderAlias(value) || value;
}

function parseProviderSpecificData(value: unknown): Record<string, unknown> | undefined {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : undefined;
    } catch {
      return undefined;
    }
  }
  return undefined;
}

function modelLeaf(model: string): string {
  const trimmed = model.trim();
  const slash = trimmed.lastIndexOf("/");
  return slash >= 0 ? trimmed.slice(slash + 1) : trimmed;
}

/**
 * Public Persistent eligibility is model-scoped. GPT-6.3 Astra is the documented
 * public Responses model; a target whose own effort contract advertises
 * `persistent` (live app-server discovery / synced reasoning efforts) is also
 * eligible. `gpt-reserve` never is.
 */
export function modelSupportsPersistentMode(
  model: string,
  supportedThinkingEfforts?: readonly string[] | null
): boolean {
  if (!model) return false;
  const leaf = modelLeaf(model).toLowerCase();
  if (!leaf || leaf === "gpt-reserve" || leaf.startsWith("gpt-reserve-")) return false;
  if (isAstraSlug(leaf) || ASTRA_PERSISTENT_SUFFIX.test(leaf)) return true;
  return (
    Array.isArray(supportedThinkingEfforts) &&
    supportedThinkingEfforts.some(
      (effort) =>
        typeof effort === "string" && effort.trim().toLowerCase() === PERSISTENT_REASONING_EFFORT
    )
  );
}

function isConnectionActive(connection: PersistentConnectionLike): boolean {
  return connection.isActive !== false && connection.isActive !== 0;
}

function connectionProviderId(connection: PersistentConnectionLike): string {
  return canonicalProviderId(connection.provider);
}

/**
 * Transport a concrete connection can serve for a Persistent turn.
 * - OpenAI / OpenAI Responses connections serve public Persistent via Responses.
 * - Codex OAuth connections only serve it when opted into the app-server
 *   transport; the plain OAuth HTTP transport is rejected by the executor and
 *   must be skipped before routing.
 * - The first-class codex-app-server provider serves it when its app-server
 *   config resolves (and the transport is enabled).
 */
export function persistentTransportForConnection(
  connection: PersistentConnectionLike | null | undefined
): PersistentTransport | null {
  if (!connection || !isConnectionActive(connection)) return null;
  if ("persistentTransport" in connection) {
    return connection.persistentTransport === "openai-responses" ||
      connection.persistentTransport === "codex-app-server"
      ? connection.persistentTransport
      : null;
  }
  const providerId = connectionProviderId(connection);
  const psd = parseProviderSpecificData(connection.providerSpecificData);
  if (PUBLIC_PERSISTENT_RESPONSES_PROVIDERS.has(providerId)) return "openai-responses";
  if (providerId === "codex-app-server") {
    if (
      !isCodexAppServerQuotaConnection({ provider: "codex-app-server", providerSpecificData: psd })
    )
      return null;
    return resolveAppServerConfig(psd) ? "codex-app-server" : null;
  }
  if (providerId === "codex") {
    return isCodexAppServerRequired({ providerSpecificData: psd }) ? "codex-app-server" : null;
  }
  return null;
}

function normalizeAllowedIds(
  ...lists: Array<readonly string[] | null | undefined>
): Set<string> | null {
  let intersection: Set<string> | null = null;
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    const ids = new Set(list.filter((id): id is string => typeof id === "string" && id.length > 0));
    intersection =
      intersection === null ? ids : new Set([...intersection].filter((id) => ids.has(id)));
  }
  return intersection;
}

function scopeAllowsConnection(
  connection: PersistentConnectionLike,
  scope: Set<string> | null,
  connectionId?: string | null
): boolean {
  const id = typeof connection.id === "string" ? connection.id : "";
  if (connectionId && id !== connectionId) return false;
  if (scope !== null && !scope.has(id)) return false;
  return true;
}

/** Active connections that match a target's provider and connection pin/allowlist. */
export function activeConnectionsForTarget(
  connections: readonly PersistentConnectionLike[] | null | undefined,
  input: {
    provider?: string | null;
    providerId?: string | null;
    connectionId?: string | null;
    allowedConnectionIds?: readonly string[] | null;
  }
): PersistentConnectionLike[] {
  const providerId = canonicalProviderId(input.providerId || input.provider);
  const scope = normalizeAllowedIds(input.allowedConnectionIds);
  return (connections ?? []).filter(
    (connection) =>
      !!connection &&
      typeof connection === "object" &&
      isConnectionActive(connection) &&
      connectionProviderId(connection) === providerId &&
      scopeAllowsConnection(connection, scope, input.connectionId)
  );
}

function targetSupportsPersistentTransport(providerId: string): boolean {
  return (
    PUBLIC_PERSISTENT_RESPONSES_PROVIDERS.has(providerId) ||
    providerId === "codex" ||
    providerId === "codex-app-server"
  );
}

/**
 * One answer per target, shared by combo routing, the model catalog and
 * credential selection. When `connections` is provided the verdict reflects
 * active connection transport/scope; when omitted only the model+provider
 * family is evaluated.
 */
export function resolvePersistentTargetCapability(
  input: PersistentTargetCapabilityInput
): PersistentTargetCapability {
  const providerId = canonicalProviderId(input.providerId || input.provider);
  const model = typeof input.model === "string" ? input.model : "";
  const modelEligible = modelSupportsPersistentMode(model, input.supportedThinkingEfforts);
  const transportSupported = targetSupportsPersistentTransport(providerId);
  const candidate = modelEligible && transportSupported;

  if (!candidate) {
    return {
      supportsPersistent: false,
      persistentTransport: null,
      persistentUnavailableReason: null,
      persistentCandidate: false,
    };
  }

  if (!input.connections) {
    return {
      supportsPersistent: true,
      persistentTransport: PUBLIC_PERSISTENT_RESPONSES_PROVIDERS.has(providerId)
        ? "openai-responses"
        : "codex-app-server",
      persistentUnavailableReason: null,
      persistentCandidate: true,
    };
  }

  const scope = normalizeAllowedIds(input.allowedConnections, input.allowedConnectionIds);
  const matching = input.connections.filter((connection) => {
    if (!connection || typeof connection !== "object") return false;
    if (!isConnectionActive(connection)) return false;
    return connectionProviderId(connection) === providerId;
  });
  const scoped = matching.filter((connection) =>
    scopeAllowsConnection(connection, scope, input.connectionId)
  );
  const eligible = scoped
    .map((connection) => ({ connection, transport: persistentTransportForConnection(connection) }))
    .filter(
      (entry): entry is { connection: PersistentConnectionLike; transport: PersistentTransport } =>
        entry.transport !== null
    );
  if (eligible.length > 0) {
    const transports = new Set(eligible.map((entry) => entry.transport));
    return {
      supportsPersistent: true,
      persistentTransport: transports.size === 1 ? [...transports][0] : null,
      persistentUnavailableReason: null,
      persistentCandidate: true,
    };
  }

  let reason: string;
  if (scoped.length === 0) {
    reason =
      matching.length === 0
        ? `No active ${providerId} connection can serve Persistent mode.`
        : "The API key or combo target scope does not allow a connection that can serve Persistent mode.";
  } else if (providerId === "codex") {
    reason =
      "Codex OAuth connections cannot run Persistent mode; enable the codex-app-server transport on a connection (Codex CLI >= 0.178.0).";
  } else if (providerId === "codex-app-server") {
    reason = "The codex-app-server connection has no resolvable app-server configuration.";
  } else {
    reason = `No active ${providerId} connection can serve Persistent mode.`;
  }
  return {
    supportsPersistent: false,
    persistentTransport: null,
    persistentUnavailableReason: reason,
    persistentCandidate: true,
  };
}

/** True when a concrete connection can be selected for a Persistent request. */
export function connectionSupportsPersistentTransport(
  provider: string | null | undefined,
  connection: PersistentConnectionLike | null | undefined,
  model: string,
  supportedThinkingEfforts?: readonly string[] | null
): boolean {
  if (!connection) return false;
  const providerId = canonicalProviderId(provider);
  const connectionId = connectionProviderId(connection);
  if (providerId && connectionId !== providerId) return false;
  if (!modelSupportsPersistentMode(model, supportedThinkingEfforts)) return false;
  return persistentTransportForConnection(connection) !== null;
}
