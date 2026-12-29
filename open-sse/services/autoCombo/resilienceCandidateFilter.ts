/**
 * #7623 — exclude models/connections the existing resilience runtime already
 * marked unavailable from `auto/*` candidate pools.
 *
 * Uses the same reads as dispatch-time account selection and the #7819
 * candidate inspector (`isModelLocked`, connection cooldown / testStatus).
 * Pure filter kept separate from `virtualFactory.ts` for unit testing, mirroring
 * `paidModelFilter.ts` and `candidateOverrides.ts` in this directory.
 */
import { TERMINAL_TEST_STATUSES as TERMINAL_CONNECTION_STATUSES } from "../../utils/parkedStatus.ts";
import { cooldownUntilMs, isModelLocked } from "../accountFallback.ts";
import { readStoredVerificationUrl } from "../antigravityVerification.ts";
import { isOpencodeFreeTierSkipped } from "../opencodeFreeTierSkip.ts";
import { recordAutoExclusion } from "./autoEvaluationTrace";

export const SYNTHETIC_NOAUTH_CONNECTION_ID = "noauth";

/**
 * #9057 gate for the synthetic keyless connection: allowed when there is no
 * allowlist, or when the allowlist names the synthetic id explicitly. The auto
 * combo pins keyless targets to "noauth", and pin-fail-closed
 * (`implicitPinAllowlist`) turns that pin into the allowlist ["noauth"].
 * Lives next to the id so the engine (`comboKeyScope.ts`) and the app
 * (`src/sse/services/noAuthAllowlist.ts`) share one implementation.
 */
export function allowlistPermitsSyntheticNoAuth(
  allowedConnections: string[] | null | undefined
): boolean {
  if (!Array.isArray(allowedConnections) || allowedConnections.length === 0) return true;
  return allowedConnections.includes(SYNTHETIC_NOAUTH_CONNECTION_ID);
}

interface ResilienceFilterCandidate {
  provider: string;
  connectionId: string | null;
  allowedConnectionIds?: string[];
  model: string;
}

export interface ConnectionResilienceView {
  id: string;
  rateLimitedUntil?: string | null;
  testStatus?: string | null;
  providerSpecificData?: unknown;
}

/** Index connection resilience views by id, for the O(1) lookups this filter needs. */
export function buildConnectionResilienceMap(
  connections: Iterable<ConnectionResilienceView>
): Map<string, ConnectionResilienceView> {
  const byId = new Map<string, ConnectionResilienceView>();
  for (const conn of connections) byId.set(conn.id, conn);
  return byId;
}

/**
 * A pause ends with its date, as it does for a request by model name. The `unavailable` label can
 * outlive it by up to one recovery pass, so it counts only when the account has no date, or when
 * Google still wants it verified.
 */
function isPaused(connection: ConnectionResilienceView): boolean {
  const untilMs = cooldownUntilMs(connection.rateLimitedUntil);
  if (untilMs > Date.now()) return true;
  if (connection.testStatus !== "unavailable") return false;
  if (!Number.isFinite(untilMs)) return true;
  return readStoredVerificationUrl(connection.providerSpecificData) !== null;
}

export function isConnectionResilienceBlocked(connection: ConnectionResilienceView): boolean {
  if (isPaused(connection)) return true;
  const status = connection.testStatus;
  return typeof status === "string" && TERMINAL_CONNECTION_STATUSES.has(status);
}

function isConnectionEligibleForModel(
  provider: string,
  connectionId: string,
  model: string,
  connectionsById: Map<string, ConnectionResilienceView>
): boolean {
  const connection = connectionsById.get(connectionId);
  if (connection && isConnectionResilienceBlocked(connection)) return false;
  return !isModelLocked(provider, connectionId, model);
}

/**
 * Remove auto-combo candidates whose provider/model pair is model-locked, and
 * trim credentialed logical candidates whose allowed connections are all blocked.
 * Returns the input reference when nothing changed.
 *
 * `skip` (#9133) lets the read-only candidate inspector
 * (`open-sse/handlers/autoComboCandidates.ts`) opt out entirely: it needs the
 * FULL pool so it can decorate blocked candidates as `reachable:false`
 * instead of dropping them before they are ever surfaced. Routing callers
 * never pass it, so dispatch behavior is unchanged.
 */
export function filterResilienceBlockedCandidates<T extends ResilienceFilterCandidate>(
  pool: T[],
  connectionsById: Map<string, ConnectionResilienceView>,
  skip = false,
  traceInvocationId?: string
): T[] {
  if (skip || !Array.isArray(pool) || pool.length === 0) return pool;

  let changed = false;
  const filtered = pool.flatMap((candidate) => {
    if (candidate.connectionId === SYNTHETIC_NOAUTH_CONNECTION_ID) {
      // #14313: after a free-tier refusal on the keyless path, pause only this
      // synthetic candidate for a short TTL (never model lockout / cooldown).
      if (
        isModelLocked(candidate.provider, SYNTHETIC_NOAUTH_CONNECTION_ID, candidate.model) ||
        isOpencodeFreeTierSkipped(candidate.provider, Date.now(), candidate.model)
      ) {
        changed = true;
        recordAutoExclusion(
          traceInvocationId,
          candidate,
          "resilience",
          "auto_resilience_filter",
          "model-lockout"
        );
        return [];
      }
      return [candidate];
    }

    if (Array.isArray(candidate.allowedConnectionIds)) {
      const allowedConnectionIds = candidate.allowedConnectionIds.filter((connectionId) =>
        isConnectionEligibleForModel(
          candidate.provider,
          connectionId,
          candidate.model,
          connectionsById
        )
      );
      if (allowedConnectionIds.length === 0) {
        changed = true;
        recordAutoExclusion(
          traceInvocationId,
          candidate,
          "resilience",
          "auto_resilience_filter",
          "all-connections-blocked"
        );
        return [];
      }
      if (allowedConnectionIds.length === candidate.allowedConnectionIds.length) {
        return [candidate];
      }
      changed = true;
      return [{ ...candidate, allowedConnectionIds }];
    }

    if (candidate.connectionId) {
      if (
        !isConnectionEligibleForModel(
          candidate.provider,
          candidate.connectionId,
          candidate.model,
          connectionsById
        )
      ) {
        changed = true;
        recordAutoExclusion(
          traceInvocationId,
          candidate,
          "resilience",
          "auto_resilience_filter",
          "connection-blocked"
        );
        return [];
      }
    }

    return [candidate];
  });

  return changed ? filtered : pool;
}
