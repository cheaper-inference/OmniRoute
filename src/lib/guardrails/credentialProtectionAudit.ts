import { logAuditEvent } from "@/lib/compliance";

import {
  claimCredentialProtectionFinalization,
  getCredentialProtectionRequestId,
  getCredentialProtectionState,
} from "./credentialProtectionScope";

/** The outcomes a request can report. A failed history write is not one of them. */
export type CredentialProtectionAuditOutcome = "unchanged" | "redacted" | "failed";

export type CredentialProtectionAuditResult = Readonly<{
  finalized: boolean;
  written: boolean;
}>;

export type CredentialProtectionAuditEntry = Parameters<typeof logAuditEvent>[0];

const ACTION = "credential" + ".protection";
const TARGET = "credential" + "-protection";

function initialCount(counts: ReadonlyMap<string, number>): number | null {
  if (counts.size === 0) return null;
  let total = 0;
  for (const value of counts.values()) total += value;
  return total;
}

/**
 * Write the one audit row this request is allowed to produce.
 *
 * Only server-generated identity and bounded counters are recorded: no body, secret, object path,
 * error text or category outside the fixed catalog. A second call for the same request is a
 * no-op, so a JSON body, a stream end and a `finally` cannot double-record. `logAuditEvent` never
 * throws; when it returns false the history is unavailable, which is reported back to the caller
 * and warned about, and never prevents the caller from releasing resources.
 */
export function finalizeCredentialProtectionAudit(input: {
  requestId?: string;
  ipAddress?: string;
  log?: Pick<Console, "warn">;
  write?: (entry: CredentialProtectionAuditEntry) => boolean;
}): CredentialProtectionAuditResult {
  if (!claimCredentialProtectionFinalization()) return { finalized: false, written: false };
  const state = getCredentialProtectionState();
  const requestId = input.requestId ?? getCredentialProtectionRequestId();
  const write = input.write ?? logAuditEvent;
  const written = write({
    action: ACTION,
    actor: "system",
    target: TARGET,
    status: state.outcome,
    requestId: requestId ?? "",
    ...(input.ipAddress ? { ipAddress: input.ipAddress } : {}),
    details: {
      initialCount: initialCount(state.initialCounts),
      additionalCategories: [...state.additionalCategories].sort(),
      countsSaturated: state.countsSaturated,
      outcome: state.outcome,
    },
  });
  if (!written) input.log?.warn?.(`[guardrail] ${ACTION}: audit history unavailable`);
  return { finalized: true, written };
}

/**
 * Record a failure that happened before a scope existed.
 *
 * Policy resolution runs before the scope is established, so a malformed settings row or a
 * storage failure throws with nowhere for the normal finalizer to run. The contract still
 * requires that failure to appear in history, so this writes one row directly with no counters
 * and no request identity, which is the truth at that point.
 */
export function finalizeCredentialProtectionFailure(input: {
  log?: Pick<Console, "warn">;
  write?: (entry: CredentialProtectionAuditEntry) => boolean;
}): CredentialProtectionAuditResult {
  const write = input.write ?? logAuditEvent;
  const written = write({
    action: ACTION,
    actor: "system",
    target: TARGET,
    status: "failed",
    requestId: "",
    details: {
      initialCount: null,
      additionalCategories: [],
      countsSaturated: false,
      outcome: "failed",
    },
  });
  if (!written) input.log?.warn?.(`[guardrail] ${ACTION}: audit history unavailable`);
  return { finalized: true, written };
}
