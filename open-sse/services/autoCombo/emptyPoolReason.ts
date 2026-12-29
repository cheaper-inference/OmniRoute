/**
 * Why an `auto/*` route has nobody to serve it, and when it is worth trying again.
 *
 * The connected accounts go through the filters that build the route, from the most lasting
 * obstacle to the most temporary one, and the step that removes the last account gives the
 * reason. It runs only on an empty pool and never starts a quota read.
 */
import { TERMINAL_TEST_STATUSES } from "../../utils/parkedStatus.ts";
import { cooldownUntilMs, getModelLockoutInfo } from "../accountFallback.ts";
import { filterExcludedCandidates } from "./candidateOverrides";
import {
  FALLBACK_TTL_MS,
  hasQuotaReader,
  peekFreeAccessState,
  quotaBackAt,
  type FreeAccessKey,
} from "./freeAccessQuota";
import { filterModelExposureCandidates } from "./modelExposureFilter";
import { filterPaidOnlyCandidates } from "./paidModelFilter";
import {
  filterResilienceBlockedCandidates,
  isConnectionResilienceBlocked,
  type ConnectionResilienceView,
} from "./resilienceCandidateFilter";
import {
  filterStrictZeroCostCandidates,
  filterTosAvoidCandidates,
  strictZeroCostThresholds,
  type FreeAccessState,
} from "./strictZeroCostFilter";
import { DEFAULT_EXIT_CUTOFF_PERCENT, type LadderCandidate } from "./subscriptionLadder";

/** From the most temporary obstacle to the most lasting one. */
export type EmptyPoolKind =
  "quota_unread" | "paused" | "quota_spent" | "tos" | "settings" | "no_match";

export interface EmptyPoolReason {
  kind: EmptyPoolKind;
  /** Null when no return time is known. */
  retryAfterMs: number | null;
  /** The first lock to end, among the models with nothing else against them. */
  modelLock: { reason: string; remainingMs: number } | null;
  /** Accounts with nothing against them except a missing quota reading. */
  unreadQuota: FreeAccessKey[];
  /** Whether the readings stored by now are enough to serve the route. */
  hasQuota: () => boolean;
}

type ReadQuota = (provider: string, connectionId: string) => FreeAccessState | undefined;

interface EmptyPoolFacts<T extends LadderCandidate> {
  /** Everything connected, before pauses and operator settings. */
  candidates: readonly T[];
  /** Null when the route takes any model. */
  matchesRoute: ((candidate: T) => boolean) | null;
  /** The rule of `auto/subscription` and `auto/thrifty`; null on every other route. */
  byPlan: ((pool: T[], readQuota: ReadQuota) => T[]) | null;
  /** What that rule asks to be left of a quota, when the operator set it. */
  planCutoffPercent?: number;
  connectionsById: Map<string, ConnectionResilienceView>;
  settings: Record<string, unknown>;
  /** Accounts the API key excluded from this route. */
  excludedConnectionIds: Set<string>;
  /** The only accounts the API key can use; null when it can use any. */
  keyAccounts: readonly string[] | null;
}

/** A missing reading usually arrives within seconds of the request that asked for it. */
const UNREAD_RETRY_MS = 5_000;

const hasNumber = (state?: FreeAccessState): state is FreeAccessState =>
  typeof state?.remainingFreeAllowance === "number";

const ageMs = (state: FreeAccessState) => Date.now() - Date.parse(state.checkedAt);

function msUntil(time: number): number | null {
  const left = time - Date.now();
  return left > 0 ? left : null;
}

function soonest(times: Array<number | null>): number | null {
  const known = times.filter((time) => time !== null);
  return known.length > 0 ? Math.min(...known) : null;
}

const connectionIdsOf = (candidate: LadderCandidate): string[] =>
  candidate.connectionId ? [candidate.connectionId] : (candidate.allowedConnectionIds ?? []);

function accountsIn(pool: LadderCandidate[]): FreeAccessKey[] {
  const accounts = new Map<string, FreeAccessKey>();
  for (const candidate of pool) {
    for (const connectionId of connectionIdsOf(candidate)) {
      const { provider } = candidate;
      accounts.set(`${provider}::${connectionId}`, { provider, connectionId });
    }
  }
  return [...accounts.values()];
}

/** An account is back when both its own pause and the lock on the model are over. */
function pauseLeftMs(
  { provider, model }: LadderCandidate,
  connectionId: string,
  connection?: ConnectionResilienceView
): number | null {
  const lockMs = getModelLockoutInfo(provider, connectionId, model)?.remainingMs ?? 0;
  const pauseMs = msUntil(cooldownUntilMs(connection?.rateLimitedUntil)) ?? 0;
  return Math.max(lockMs, pauseMs) || null;
}

/** The lock on the model, when it alone keeps the account from serving it. */
function loneLock(
  { provider, model }: LadderCandidate,
  connectionId: string,
  connection?: ConnectionResilienceView
) {
  if (connection && isConnectionResilienceBlocked(connection)) return null;
  return getModelLockoutInfo(provider, connectionId, model);
}

/** The two rules that depend on quota, and the readings to try them with. */
function quotaRules<T extends LadderCandidate>(facts: EmptyPoolFacts<T>) {
  const { settings, byPlan, planCutoffPercent = DEFAULT_EXIT_CUTOFF_PERCENT } = facts;
  const thresholds = strictZeroCostThresholds(settings);
  const isStrict = settings.freeAccessPolicy === "strict";
  const recent: ReadQuota = (provider, connectionId) => {
    const state = peekFreeAccessState(provider, connectionId);
    return state && ageMs(state) <= thresholds.maxStateAgeMs ? state : undefined;
  };
  /** A full quota: an account that fails a rule with it fails for another reason. */
  const atBest: ReadQuota = (provider, connectionId) => {
    if (!hasQuotaReader(provider)) return undefined;
    const known = recent(provider, connectionId);
    return {
      status: "SAFE",
      remainingFreeAllowance: 100,
      resetAt: null,
      checkedAt: new Date().toISOString(),
      overage: hasNumber(known) ? known.overage : "hard-stop",
    };
  };
  const planOnly = (pool: T[], readQuota: ReadQuota) => (byPlan ? byPlan(pool, readQuota) : pool);
  const strictOnly = (pool: T[], readQuota: ReadQuota) =>
    filterStrictZeroCostCandidates(pool, {
      enabled: isStrict,
      resolveFreeAccessState: readQuota,
      ...thresholds,
    });
  return {
    recent,
    atBest,
    planOnly,
    strictOnly,
    both: (pool: T[], readQuota: ReadQuota) => strictOnly(planOnly(pool, readQuota), readQuota),
    /** A window at or below this keeps its account out of the route. */
    cutoffPercent: Math.max(
      byPlan ? planCutoffPercent : 0,
      isStrict ? thresholds.minRemainingAllowance : 0
    ),
    /** How long a reading is kept before the provider is asked again. */
    readingLifeMs: Math.min(thresholds.maxStateAgeMs, FALLBACK_TTL_MS),
  };
}

const refusal = (kind: EmptyPoolKind, retryAfterMs: number | null = null): EmptyPoolReason => ({
  kind,
  retryAfterMs,
  modelLock: null,
  unreadQuota: [],
  hasQuota: () => false,
});

export function explainEmptyPool<T extends LadderCandidate>(
  facts: EmptyPoolFacts<T>
): EmptyPoolReason {
  const { matchesRoute, connectionsById, settings, keyAccounts } = facts;
  const quota = quotaRules(facts);
  /** Neither a wait nor a setting lets this account serve the key. */
  const isOut = (id: string) =>
    keyAccounts?.includes(id) === false ||
    TERMINAL_TEST_STATUSES.has(String(connectionsById.get(id)?.testStatus));

  let pool = facts.candidates.filter((candidate) => !matchesRoute || matchesRoute(candidate));
  pool = filterExcludedCandidates(pool, new Set(pool.flatMap(connectionIdsOf).filter(isOut)));
  pool = quota.planOnly(pool, quota.atBest);
  if (pool.length === 0) return refusal("no_match");

  pool = filterPaidOnlyCandidates(pool, settings.hidePaidModels === true);
  pool = filterModelExposureCandidates(pool, settings);
  pool = filterExcludedCandidates(pool, facts.excludedConnectionIds);
  pool = quota.strictOnly(pool, quota.atBest);
  if (pool.length === 0) return refusal("settings");

  pool = filterTosAvoidCandidates(pool, settings.excludeTosAvoid === true);
  if (pool.length === 0) return refusal("tos");

  const withQuota = quota.both(pool, (provider, connectionId) => {
    const known = quota.recent(provider, connectionId);
    return hasNumber(known) ? known : quota.atBest(provider, connectionId);
  });
  if (withQuota.length === 0) {
    const resets = accountsIn(pool).map(({ provider, connectionId }) =>
      msUntil(
        Date.parse(quotaBackAt(quota.recent(provider, connectionId), quota.cutoffPercent) ?? "")
      )
    );
    return refusal("quota_spent", soonest(resets));
  }

  const awake = filterResilienceBlockedCandidates(withQuota, connectionsById);
  if (awake.length === 0) {
    const paused = withQuota.flatMap((candidate) =>
      connectionIdsOf(candidate).map((id) => ({
        leftMs: pauseLeftMs(candidate, id, connectionsById.get(id)),
        lock: loneLock(candidate, id, connectionsById.get(id)),
      }))
    );
    const locks = paused.flatMap(({ lock }) => lock ?? []);
    locks.sort((a, b) => a.remainingMs - b.remainingMs);
    return {
      ...refusal("paused", soonest(paused.map(({ leftMs }) => leftMs))),
      modelLock: locks[0] ?? null,
    };
  }

  const unreadQuota: FreeAccessKey[] = [];
  const expiries: number[] = [];
  for (const account of accountsIn(awake)) {
    const reading = quota.recent(account.provider, account.connectionId);
    // An answer without a number is kept until it expires, so it is not asked for on every request.
    if (reading && !hasNumber(reading)) expiries.push(quota.readingLifeMs - ageMs(reading));
    else unreadQuota.push(account);
  }
  return {
    ...refusal("quota_unread", unreadQuota.length > 0 ? UNREAD_RETRY_MS : soonest(expiries)),
    unreadQuota,
    hasQuota: () => quota.both(awake, peekFreeAccessState).length > 0,
  };
}
