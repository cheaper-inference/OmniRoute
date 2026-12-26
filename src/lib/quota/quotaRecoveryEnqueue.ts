/**
 * Quota-recovery enqueue entry point used by the chat/responses routes.
 * Split from quotaSessionRecovery.ts (tick lifecycle) so routes import this
 * leaf directly instead of the barrel that statically imports dispatch —
 * dispatch's dynamic route import then stays one-way (routes → enqueue,
 * dispatch → routes, with no path back).
 */
import { getApiKeyMetadata } from "@/lib/db/apiKeys";
import { isEncryptionEnabled } from "@/lib/db/encryption";
import {
  enqueueQuotaRecoveryTicket,
  type QuotaRecoveryTicket,
} from "@/lib/db/quotaRecoveryTickets";
import { extractApiKey, isValidApiKey } from "@/sse/services/auth";
import { CORS_HEADERS } from "@/shared/utils/cors";
import {
  isSafeQuotaRecoveryBody,
  isTerminalQuotaResponse,
  quotaRecoveryDelayMs,
} from "./quotaRecoveryPolicy";

const TURN_KEY_RE = /^[A-Za-z0-9._:-]{1,128}$/;
const TICKET_TTL_MS = 24 * 60 * 60_000;
const MAX_REQUEST_BYTES = 512 * 1024;
const DEFAULT_MAX_TICKETS_PER_KEY = 64;

/** Active (pending, running, needs-confirmation) tickets one API key may hold. */
export function quotaRecoveryMaxTicketsPerKey(): number {
  const parsed = Number(process.env.OMNIROUTE_QUOTA_RECOVERY_MAX_PER_KEY);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : DEFAULT_MAX_TICKETS_PER_KEY;
}

type RecoverableEndpoint = "chat/completions" | "responses";
type StoredRequest = { apiKey: string; sessionId: string; body: Record<string, unknown> };

type RecoveryTurn = { sessionId: string; turnId: string; body: Record<string, unknown> };
type RecoveryOwner = { apiKey: string; apiKeyId: string };

/** Opt-in headers and a replay-safe body; anything else passes the original response through. */
function readOptInRecoveryTurn(request: Request, body: unknown): RecoveryTurn | null {
  if (request.headers.get("x-omniroute-quota-recovery") !== "auto") return null;
  const sessionId = request.headers.get("x-omniroute-session")?.trim() ?? "";
  const turnId = request.headers.get("x-omniroute-recovery-turn")?.trim() ?? "";
  if (
    request.signal.aborted ||
    !TURN_KEY_RE.test(sessionId) ||
    !TURN_KEY_RE.test(turnId) ||
    request.headers.has("x-omniroute-connection") ||
    !isSafeQuotaRecoveryBody(body)
  ) {
    return null;
  }
  return { sessionId, turnId, body };
}

/** Only an active, unbanned, logging-enabled key may own a durable recovery ticket. */
async function resolveRecoveryOwner(request: Request): Promise<RecoveryOwner | null> {
  const apiKey = extractApiKey(request, { allowUrl: false });
  if (!apiKey || !(await isValidApiKey(apiKey))) return null;
  const metadata = await getApiKeyMetadata(apiKey);
  if (
    !metadata?.id ||
    metadata.isActive === false ||
    metadata.isBanned === true ||
    metadata.noLog === true
  ) {
    return null;
  }
  return { apiKey, apiKeyId: metadata.id };
}

function buildRecoveryAcceptedResponse(ticket: QuotaRecoveryTicket): Response {
  return new Response(
    JSON.stringify({
      recovery: {
        id: ticket.id,
        state: ticket.state,
        poll: `/api/v1/quota-recoveries/${ticket.id}`,
        expiresAt: ticket.expiresAt,
      },
    }),
    {
      status: 202,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    }
  );
}

export async function maybeQueueQuotaSessionRecovery(input: {
  request: Request;
  body: unknown;
  response: Response;
  endpoint: RecoverableEndpoint;
}): Promise<Response> {
  const { request, body, response, endpoint } = input;
  const turn = readOptInRecoveryTurn(request, body);
  if (!turn) return response;
  if (!(await isTerminalQuotaResponse(response))) return response;
  if (!isEncryptionEnabled()) return response;
  const owner = await resolveRecoveryOwner(request);
  if (!owner) return response;

  const { sessionId, turnId } = turn;
  const payload = JSON.stringify({
    apiKey: owner.apiKey,
    sessionId,
    body: turn.body,
  } satisfies StoredRequest);
  if (Buffer.byteLength(payload) > MAX_REQUEST_BYTES) return response;
  const now = Date.now();
  let ticket: QuotaRecoveryTicket;
  try {
    ticket = enqueueQuotaRecoveryTicket({
      apiKeyId: owner.apiKeyId,
      turnKey: `${sessionId}:${turnId}`,
      endpoint,
      requestPayload: payload,
      nextAttemptAt: new Date(now + quotaRecoveryDelayMs(response, now)).toISOString(),
      expiresAt: new Date(now + TICKET_TTL_MS).toISOString(),
      maxActivePerKey: quotaRecoveryMaxTicketsPerKey(),
    });
  } catch {
    return response;
  }
  return buildRecoveryAcceptedResponse(ticket);
}
