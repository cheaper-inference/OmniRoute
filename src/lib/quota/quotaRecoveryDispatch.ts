/**
 * Quota-recovery ticket dispatch: claim a due ticket, replay its stored
 * request through the owning route's POST handler in-process, and record the
 * outcome. Split from quotaSessionRecovery.ts (which keeps the enqueue/tick
 * lifecycle) so the route back-import lives in exactly one leaf.
 */
import {
  claimQuotaRecoveryTicket,
  completeQuotaRecoveryTicket,
  failQuotaRecoveryTicket,
  markQuotaRecoveryNeedsConfirmation,
  readQuotaRecoveryRequest,
  rescheduleQuotaRecoveryTicket,
  type QuotaRecoveryTicket,
} from "@/lib/db/quotaRecoveryTickets";
import { isMarkedLocalProcessPressureResponse } from "@omniroute/open-sse/utils/localPressureResponse.ts";
import { runAsBackgroundRequest } from "@omniroute/open-sse/utils/requestPriority.ts";
import {
  isSafeQuotaRecoveryBody,
  isTerminalQuotaResponse,
  quotaRecoveryDelayMs,
} from "./quotaRecoveryPolicy";

const TURN_KEY_RE = /^[A-Za-z0-9._:-]{1,128}$/;
const MAX_RESULT_BYTES = 1024 * 1024;

type StoredRequest = { apiKey: string; sessionId: string; body: Record<string, unknown> };

export async function dispatchQuotaRecoveryTicket(ticket: QuotaRecoveryTicket): Promise<void> {
  const claimed = claimQuotaRecoveryTicket(ticket.id);
  if (!claimed) return;
  const raw = readQuotaRecoveryRequest(ticket.id);
  if (!raw) {
    markQuotaRecoveryNeedsConfirmation(ticket.id);
    return;
  }
  let stored: StoredRequest;
  try {
    stored = JSON.parse(raw) as StoredRequest;
    if (!isSafeQuotaRecoveryBody(stored.body) || !TURN_KEY_RE.test(stored.sessionId)) {
      failQuotaRecoveryTicket(ticket.id);
      return;
    }
  } catch {
    failQuotaRecoveryTicket(ticket.id);
    return;
  }

  try {
    const route =
      ticket.endpoint === "responses"
        ? await import("@/app/api/v1/responses/route")
        : await import("@/app/api/v1/chat/completions/handler");
    const request = new Request(`http://localhost/api/v1/${ticket.endpoint}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stored.apiKey}`,
        "Content-Type": "application/json",
        "x-omniroute-session": stored.sessionId,
      },
      body: JSON.stringify(stored.body),
    });
    const response = await runAsBackgroundRequest(() => route.POST(request));
    if (response.ok) {
      const body = await response.text();
      if (Buffer.byteLength(body) > MAX_RESULT_BYTES) {
        markQuotaRecoveryNeedsConfirmation(ticket.id);
        return;
      }
      completeQuotaRecoveryTicket(ticket.id, body);
    } else if (
      isMarkedLocalProcessPressureResponse(response) ||
      (await isTerminalQuotaResponse(response))
    ) {
      rescheduleQuotaRecoveryTicket(
        ticket.id,
        new Date(Date.now() + quotaRecoveryDelayMs(response)).toISOString()
      );
    } else {
      // An unclassified server failure may have executed upstream. Do not replay it.
      markQuotaRecoveryNeedsConfirmation(ticket.id);
    }
  } catch {
    markQuotaRecoveryNeedsConfirmation(ticket.id);
  }
}
