/**
 * chatCore managed-lease request fence (chatCore god-file decomposition, slice 2 — design after
 * #15709).
 *
 * Extracted byte-identically from handleChatCore's request entry. When the request runs under a
 * managed exclusive-connection lease, every dispatch must target the leased connection with the
 * current lease generation; any mismatch throws a 409 error carrying a `LEASE_*` code. The two
 * companion helpers translate that code back into the 409 lease-error result the response legs
 * return. With no lease (`managedLease === null`) the fence is a no-op.
 *
 * `MUSE_OWNERSHIP_REJECTED` (a Muse session whose owner/credential generation changed) is fenced
 * the same way but needs no lease, so it is recognised even when `managedLease === null`.
 */

import { assertExclusiveConnectionLeaseFence } from "@/lib/db/exclusiveConnectionLeases";
import { ExclusiveLeaseDispatchError } from "../../utils/registeredConnectionStore.ts";
import { markNoReplayResponse } from "../../utils/noReplayResponse.ts";
import { createErrorResult } from "../../utils/error.ts";

const MUSE_OWNERSHIP_REJECTED = "MUSE_OWNERSHIP_REJECTED";

/** Structural view of ManagedLeaseDispatchContext (src/sse/services/leaseContext.ts). */
export type ManagedLeaseFenceSubject = {
  apiKeyId: string;
  context: { leaseOwnerId: string; generation: number };
};

export function createManagedLeaseFence(managedLease: ManagedLeaseFenceSubject | null) {
  const assertManagedLeaseFence = (attemptConnectionId: string | null | undefined) => {
    if (!managedLease) return;
    if (!attemptConnectionId) {
      throw new ExclusiveLeaseDispatchError(
        "LEASE_CONNECTION_MISMATCH",
        "Managed lease connection is unavailable"
      );
    }
    const fence = assertExclusiveConnectionLeaseFence({
      leaseOwnerId: managedLease.context.leaseOwnerId,
      generation: managedLease.context.generation,
      apiKeyId: managedLease.apiKeyId,
      connectionId: attemptConnectionId,
    });
    if (fence.kind === "VALID") return;
    const code =
      fence.kind === "REQUIRED"
        ? "LEASE_REQUIRED"
        : fence.kind === "STALE"
          ? "LEASE_FENCE_STALE"
          : fence.kind === "AUTHORIZATION_MISMATCH"
            ? "LEASE_AUTHORIZATION_MISMATCH"
            : "LEASE_CONNECTION_MISMATCH";
    throw new ExclusiveLeaseDispatchError(
      code,
      "Managed lease request fence rejected the dispatch"
    );
  };
  const getManagedLeaseFenceErrorCode = (
    code: string | undefined,
    cause?: unknown
  ): string | undefined => {
    if (code === "LEASE_CONNECTION_BUSY") {
      return cause instanceof ExclusiveLeaseDispatchError ? code : undefined;
    }
    if (code === MUSE_OWNERSHIP_REJECTED) return code;
    if (managedLease === null) return undefined;
    return code?.startsWith("LEASE_") ? code : undefined;
  };
  const managedLeaseFenceErrorResult = (code: string) => {
    if (code === MUSE_OWNERSHIP_REJECTED) {
      return createErrorResult(
        409,
        "Muse session ownership or caller generation changed; continuation rejected.",
        null,
        code
      );
    }
    const result = {
      ...createErrorResult(409, "Managed lease request fence rejected the dispatch", null, code),
      errorType: "lease_error",
      errorCode: code,
    };
    // A local reservation ends this request before account health and fallback handling.
    if (code === "LEASE_CONNECTION_BUSY") markNoReplayResponse(result.response);
    return result;
  };
  return { assertManagedLeaseFence, getManagedLeaseFenceErrorCode, managedLeaseFenceErrorResult };
}
