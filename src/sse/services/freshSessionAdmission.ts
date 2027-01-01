import type { ProviderConnectionView } from "@/lib/db/providers/lazyConnectionView";
import { getSessionAffinityStore } from "@/lib/db/sessionAccountAffinity";
import { resolveSessionAffinityConnection } from "@/lib/db/sessionAffinity/accountIdentity";
import { isAccountSemaphoreFull } from "@omniroute/open-sse/services/accountSemaphore.ts";
import {
  accountQueueTurnMatchesConnection,
  getActiveAccountQueueTurn,
} from "@omniroute/open-sse/services/combo/accountQueueTurn.ts";
import { isRateLimitEnabled } from "@omniroute/open-sse/services/rateLimitManager/protectionState";
import { resolveAccountSemaphoreMaxConcurrency } from "@omniroute/open-sse/handlers/chatCore/executorHelpers.ts";
import {
  normalizeStickinessMessages,
  peekSessionStickinessBinding,
  resolveDisableSessionStickiness,
} from "@omniroute/open-sse/services/combo/sessionStickiness.ts";
import { buildConnectionConcurrencyFields } from "./connectionConcurrencyFields";

type AdmissionOptions = {
  sessionKey?: string | null;
  affinityReadOnly?: boolean;
  forcedConnectionId?: string | null;
  /** Account a combo's session stickiness prefers on a provider-level target. */
  stickyPreferredConnectionId?: string | null;
  /** The forced id is a combo-expanded routing candidate, not an explicit pin. */
  comboExpandedConnection?: boolean;
  comboPinnedSessionAdmission?: boolean;
  /** The combo's own session stickiness put this conversation's account first. */
  comboStickyConnection?: boolean;
  lease?: unknown;
};

type ComboConnectionTarget = {
  connectionId?: string | null;
  stickyPreferredConnectionId?: string | null;
  expandedConnection?: boolean;
  pinnedSessionAdmission?: boolean;
  stickyConnection?: boolean;
};

type ComboConnectionMarkers = {
  comboExpandedConnection?: true;
  comboPinnedSessionAdmission?: true;
  comboStickyConnection?: true;
  stickyPreferredConnectionId?: string | null;
};

/** Eligibility may run before strategy stickiness. Read only a live, matching binding;
 * dispatch still uses the strategy's validated sticky marker (or stored account affinity). */
export function pinnedAdmissionPreflightTarget<T extends ComboConnectionTarget>(
  target: T | null | undefined,
  modelStr: string,
  combo: { name: string; config?: Record<string, unknown> | null },
  request: {
    settings: Record<string, unknown>;
    body: { messages?: unknown; input?: unknown };
    sessionKey?: string | null;
    callerScope?: string | null;
  }
): T | null | undefined {
  const { settings, body, sessionKey } = request;
  if (!target?.pinnedSessionAdmission || resolveDisableSessionStickiness(combo.config, settings))
    return target;
  const binding = peekSessionStickinessBinding(
    normalizeStickinessMessages(body),
    combo.name,
    sessionKey ?? null,
    request.callerScope ?? null
  );
  return binding.connectionId === target.connectionId &&
    (!binding.modelStr || binding.modelStr === modelStr)
    ? { ...target, stickyConnection: true }
    : target;
}

/**
 * Selection options for admission-aware combo targets. Configured pins opt in
 * independently of per-account expansion; their account remains fixed.
 * A target the combo's session stickiness promoted is a continuing conversation on that
 * account, so it is admitted up to the hard cap like a live affinity pin.
 */
export function comboConnectionAdmissionOptions(
  target: ComboConnectionTarget | null | undefined
): ComboConnectionMarkers {
  // A provider-level target carries no account of its own, so it has no admission marker to set;
  // its continuation is expressed through the preferred account instead.
  if (!target?.connectionId) {
    return target?.stickyConnection === true
      ? {
          comboStickyConnection: true,
          ...(target.stickyPreferredConnectionId
            ? { stickyPreferredConnectionId: target.stickyPreferredConnectionId }
            : {}),
        }
      : {};
  }
  if (!(target.pinnedSessionAdmission || target.expandedConnection)) {
    return target?.stickyConnection === true ? { comboStickyConnection: true } : {};
  }
  return {
    ...(target.pinnedSessionAdmission === true
      ? { comboPinnedSessionAdmission: true }
      : { comboExpandedConnection: true }),
    ...(target.stickyConnection === true ? { comboStickyConnection: true } : {}),
  };
}

/** A combo target's account as the single-model dispatch options (null when the step has none). */
export function comboDispatchConnectionOptions(
  target: ComboConnectionTarget | null | undefined
): ComboConnectionMarkers & {
  forcedConnectionId: string | null;
  stickyPreferredConnectionId: string | null;
} {
  return {
    forcedConnectionId: target?.connectionId ?? null,
    stickyPreferredConnectionId: target?.stickyPreferredConnectionId ?? null,
    ...comboConnectionAdmissionOptions(target),
  };
}

/** The combo target's account as credential-selection options (none for a provider-level target). */
export function comboTargetConnectionOptions(
  target: ComboConnectionTarget | null | undefined
): ComboConnectionMarkers & {
  forcedConnectionId?: string;
  stickyPreferredConnectionId?: string | null;
} {
  const markers = comboConnectionAdmissionOptions(target);
  return {
    ...(target?.connectionId ? { forcedConnectionId: target.connectionId } : {}),
    ...(target?.stickyPreferredConnectionId
      ? { stickyPreferredConnectionId: target.stickyPreferredConnectionId }
      : {}),
    ...markers,
  };
}

/** The account's executor hard cap, as the shared account gate resolves it. */
function hardCapOf(connection: ProviderConnectionView): number | null | undefined {
  return resolveAccountSemaphoreMaxConcurrency(
    buildConnectionConcurrencyFields(connection),
    isRateLimitEnabled(connection.id)
  );
}

/**
 * Checks whether an account has reached `limit` concurrent requests from OTHER callers.
 * When this request already holds an unadopted `AccountQueueTurn` permit for the account,
 * its own slot is already counted in `gate.running`, so compare against `limit + 1`.
 */
function isAccountFullForRequest(
  provider: string,
  connection: Pick<ProviderConnectionView, "id" | "provider">,
  limit: number | null | undefined
): boolean {
  if (limit == null || limit <= 0) return false;
  const activeTurn = getActiveAccountQueueTurn();
  const holdsOwnPermit = Boolean(
    activeTurn?.isHeld() &&
    accountQueueTurnMatchesConnection(activeTurn, provider, connection.id, connection.provider)
  );
  return isAccountSemaphoreFull(provider, connection.id, holdsOwnPermit ? limit + 1 : limit);
}

/**
 * A session-affinity pin may redirect a combo-expanded target to the session's account.
 * When that account is already at its hard cap, keep the target's own account instead:
 * the pinned account would be rejected by admission on every expanded target of the step,
 * while the target's account may have room. Only applies where admission does, so explicit
 * pins and connections without a new-session threshold keep the existing pin semantics.
 */
export function keepExpandedTargetWhenPinFull(
  selectedConnectionId: string | null,
  targetConnectionId: string | null,
  connections: ProviderConnectionView[],
  provider: string,
  options: AdmissionOptions
): string | null {
  if (
    !selectedConnectionId ||
    selectedConnectionId === targetConnectionId ||
    !needsFreshSessionAdmission(connections, options)
  ) {
    return selectedConnectionId;
  }
  const pinned = connections.find((connection) => connection.id === selectedConnectionId);
  const hard = pinned ? hardCapOf(pinned) : null;
  return pinned && isAccountFullForRequest(provider, pinned, hard)
    ? targetConnectionId
    : selectedConnectionId;
}

export function needsFreshSessionAdmission(
  connections: ProviderConnectionView[],
  options: AdmissionOptions
): boolean {
  return (
    (!options.forcedConnectionId ||
      options.comboExpandedConnection === true ||
      options.comboPinnedSessionAdmission === true) &&
    !options.lease &&
    connections.some((c) => (c.rateLimitOverrides?.newSessionMaxConcurrent ?? 0) > 0)
  );
}

/** A previously stored, live affinity identity in the fully policy-filtered pool, if any. */
async function storedAffinityConnection<T extends ProviderConnectionView>(
  connections: T[],
  provider: string,
  options: AdmissionOptions,
  ttlMs: number
): Promise<T | null> {
  const observed =
    options.sessionKey && ttlMs > 0
      ? await getSessionAffinityStore().get(options.sessionKey, provider, ttlMs, undefined, {
          readOnly: options.affinityReadOnly,
        })
      : null;
  // selectSessionAffinityConnection may CREATE a pin later; that is never proof of reuse.
  return observed && Date.parse(observed.expiresAt) > Date.now()
    ? (resolveSessionAffinityConnection(observed, connections, provider) as T | null)
    : null;
}

/** Advisory routing only; the executor's existing shared account gate remains authoritative. */
export async function filterFreshSessionAdmission<T extends ProviderConnectionView>(
  connections: T[],
  provider: string,
  options: AdmissionOptions,
  ttlMs: number
): Promise<T[]> {
  // Explicit targeting and managed leases retain their established ownership/claim semantics;
  // an expanded account or a configured pin that opted in still uses admission.
  if (!needsFreshSessionAdmission(connections, options)) {
    return connections;
  }
  // Continuing sessions reuse their account up to the hard cap: a live stored affinity, or
  // the account the combo's own session stickiness bound this conversation to.
  const continuing = new Set<string>();
  const stored = await storedAffinityConnection(connections, provider, options, ttlMs);
  if (stored) continuing.add(stored.id);
  if (options.comboStickyConnection && options.forcedConnectionId) {
    continuing.add(options.forcedConnectionId);
  }
  // A provider-level target names no account to force, so the continuation is the preferred one.
  if (options.comboStickyConnection && options.stickyPreferredConnectionId) {
    continuing.add(options.stickyPreferredConnectionId);
  }
  return connections.filter((connection) => {
    const configured = connection.rateLimitOverrides?.newSessionMaxConcurrent;
    if (
      typeof configured !== "number" ||
      !Number.isInteger(configured) ||
      configured <= 0 ||
      configured > 10_000
    )
      return true;
    const hard = hardCapOf(connection);
    const ceiling = hard != null && hard > 0 ? Math.min(configured, hard) : configured;
    const limit = continuing.has(connection.id) ? hard : ceiling;
    return !isAccountFullForRequest(provider, connection, limit);
  });
}
