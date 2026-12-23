/**
 * What one client request knows about Emissary: at most one decision, the attempts made for it,
 * and whether its usage was reported. Usage is reported once per decision, for an attempt that was
 * both accepted by the combo and recorded as a clean success by the provider call.
 */
import { AsyncLocalStorage } from "node:async_hooks";

import {
  OUTAGE_REASONS,
  type EmissaryCandidate,
  type EmissaryEffort,
  type EmissaryEndpoint,
  type EmissaryFailureReason,
} from "./client.ts";
import type { EmissaryHost } from "./host.ts";
import { targetKey } from "./targets.ts";
import {
  sendReportInBackground,
  toReportedUsage,
  warnMissingUsage,
  warnReportError,
} from "./usageReporter.ts";

export type EmissaryFallbackReason =
  | EmissaryFailureReason
  | "circuit_open"
  | "not_configured"
  | "missing_credential"
  | "no_mapped_candidate"
  | "unsupported_request_type"
  | "decided_upstream";

export interface EmissaryDecision {
  decisionId: string;
  reason: string;
  comboName: string;
  /** The key and base URL that decided; the usage report uses the same ones. */
  endpoint: EmissaryEndpoint;
  /** False when nothing may be reported for this request. */
  reportable: boolean;
  candidates: EmissaryCandidate[];
  labelByModel: ReadonlyMap<string, string>;
  effortByModel: ReadonlyMap<string, EmissaryEffort>;
}

export interface EmissaryFallback {
  fallback: EmissaryFallbackReason;
  status?: number;
}

export type EmissaryOutcome = EmissaryDecision | EmissaryFallback;

export interface AttemptUsage {
  usage: unknown;
  status: number;
  provider: string;
  /** The stream ended before the provider finished. */
  interrupted?: boolean;
  /** `provider/model`, when another model than the attempt's own one answered. */
  servedModel?: string | null;
}

/** One dispatched target. Both calls are synchronous and never throw; their order is free. */
export interface EmissaryAttempt {
  readonly effort: EmissaryEffort | null;
  /** The provider call finished. */
  recordUsage(record: AttemptUsage): void;
  /** The combo returned this attempt's response to the client. */
  accept(): void;
}

export interface EmissaryScope {
  readonly host: EmissaryHost;
  /**
   * Runs `decide` once per combo. Combos decide one after the other, and once one has a decision
   * the others get `decided_upstream`. Once Emissary is unreachable, the others get that same
   * fallback. Never rejects.
   */
  decideOnce(comboName: string, decide: () => Promise<EmissaryOutcome>): Promise<EmissaryOutcome>;
  /** `null` when this combo made no decision. */
  beginAttempt(comboName: string, modelStr: string): EmissaryAttempt | null;
}

const scopeStore = new AsyncLocalStorage<EmissaryScope>();
const attemptStore = new AsyncLocalStorage<EmissaryAttempt | null>();

function isCleanSuccess({ status, interrupted }: AttemptUsage): boolean {
  return status >= 200 && status < 300 && !interrupted;
}

/** The entry of the model, under any spelling of its provider. */
function lookupModel<T>(byModel: ReadonlyMap<string, T>, modelStr: string): T | undefined {
  const exact = byModel.get(modelStr);
  if (exact !== undefined) return exact;
  const key = targetKey(modelStr);
  return [...byModel].find(([mapped]) => targetKey(mapped) === key)?.[1];
}

function createAttempt(
  effort: EmissaryEffort | null,
  onServed: (record: AttemptUsage) => void
): EmissaryAttempt {
  let accepted = false;
  let served = false;
  let latest: AttemptUsage | null = null;
  const settle = () => {
    if (!accepted || !latest || served) return;
    served = true;
    onServed(latest);
  };
  return {
    effort,
    recordUsage(record) {
      // One attempt can try several accounts: failed tries don't count, and the last success
      // before the combo accepts is the response it accepted.
      if (!isCleanSuccess(record)) return;
      latest = record;
      settle();
    },
    accept() {
      accepted = true;
      settle();
    },
  };
}

function createScope(host: EmissaryHost): EmissaryScope {
  // An attempt runs inside its provider connection's proxy context. The report must not.
  const inRequestContext = AsyncLocalStorage.snapshot();
  const outcomes = new Map<string, Promise<EmissaryOutcome>>();
  let lastOutcome: Promise<unknown> = Promise.resolve();
  let decision: EmissaryDecision | null = null;
  let outage: EmissaryFallback | null = null;
  let reported = false;
  let acceptedCount = 0;

  const report = (made: EmissaryDecision, modelStr: string, record: AttemptUsage) => {
    if (!made.reportable || reported) return;
    const { decisionId, endpoint } = made;
    const servedModel = record.servedModel || modelStr;
    try {
      const usage = toReportedUsage(record.usage, record.provider, host);
      if (!usage) {
        warnMissingUsage(made.comboName, servedModel, decisionId);
        return;
      }
      const model = lookupModel(made.labelByModel, servedModel) ?? servedModel;
      const payload = { model, usage, status: record.status };
      reported = true;
      inRequestContext(() => sendReportInBackground({ endpoint, decisionId, payload }));
    } catch {
      warnReportError(servedModel, decisionId);
    }
  };

  return {
    host,
    decideOnce(comboName, decide) {
      const known = outcomes.get(comboName);
      if (known) return known;
      const outcome = lastOutcome.then(async (): Promise<EmissaryOutcome> => {
        if (decision) return { fallback: "decided_upstream" };
        if (outage) return outage;
        try {
          const result = await decide();
          if ("decisionId" in result) decision = result;
          else if (OUTAGE_REASONS.has(result.fallback)) outage = result;
          return result;
        } catch {
          return { fallback: "invalid_response" };
        }
      });
      outcomes.set(comboName, outcome);
      lastOutcome = outcome;
      return outcome;
    },
    beginAttempt(comboName, modelStr) {
      const made = decision;
      if (made?.comboName !== comboName) return null;
      const attempt = createAttempt(lookupModel(made.effortByModel, modelStr) ?? null, (record) =>
        report(made, modelStr, record)
      );
      const acceptedBefore = acceptedCount;
      return {
        ...attempt,
        accept() {
          // Another attempt was accepted while this one ran: a hedge that lost.
          if (acceptedCount !== acceptedBefore) return;
          acceptedCount += 1;
          attempt.accept();
        },
      };
    },
  };
}

/** Opens the request's scope, or shares the one that is already open. */
export function runWithEmissaryScope<T>(host: EmissaryHost, callback: () => T): T {
  return scopeStore.getStore() ? callback() : scopeStore.run(createScope(host), callback);
}

export function currentEmissaryScope(): EmissaryScope | null {
  return scopeStore.getStore() ?? null;
}

/** `null` hides an outer attempt, so a nested combo can't record into it. */
export function runInEmissaryAttempt<T>(attempt: EmissaryAttempt | null, callback: () => T): T {
  return attemptStore.run(attempt, callback);
}

export function currentEmissaryAttempt(): EmissaryAttempt | null {
  return attemptStore.getStore() ?? null;
}
