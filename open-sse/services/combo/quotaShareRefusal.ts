/**
 * Quota Share refuses a connection for one API key before any provider call (#17132). Such a
 * refusal is no attempt: the combo gives it back to the attempt budget, and skips the other
 * models of a connection that is refused as a whole for the rest of the request (#24540).
 */
import { OMNIROUTE_RESPONSE_HEADERS } from "@/shared/constants/headers";
import type { ResolvedComboTarget } from "./types.ts";

/** What the key cannot use: the whole connection, or one model of it (a model cap). */
export type QuotaShareRefusalScope = "connection" | "model";

// A process-local symbol cannot come from an upstream response body or header. `Symbol.for`
// keeps its identity across separately compiled server chunks.
const QUOTA_SHARE_REFUSAL = Symbol.for("omniroute.quota-share-refusal");

export function markQuotaShareRefusal(response: Response, scope: QuotaShareRefusalScope): void {
  Object.defineProperty(response, QUOTA_SHARE_REFUSAL, { value: scope });
}

function refusalScope(response: Response): QuotaShareRefusalScope | undefined {
  return (response as unknown as Record<symbol, QuotaShareRefusalScope | undefined>)[
    QUOTA_SHARE_REFUSAL
  ];
}

type RefusedTarget = Pick<ResolvedComboTarget, "provider" | "connectionId">;

const refusalKey = ({ provider, connectionId }: RefusedTarget) =>
  connectionId ? `${provider}:${connectionId}` : null;

/** The chat handler can call one account of a target, and get the refusal for the next one. */
const calledAnotherAccount = ({ headers }: Response) =>
  headers.has(OMNIROUTE_RESPONSE_HEADERS.accountFallbacks) ||
  headers.has(OMNIROUTE_RESPONSE_HEADERS.sameAccountRetries);

/**
 * Whether to give the attempt back: Quota Share refused this target before any provider call.
 * A refusal of the whole connection is added to `refused`, under the account the chat handler
 * selected.
 */
export function noteQuotaShareRefusal(
  response: Response,
  target: RefusedTarget,
  refused: Set<string>
): boolean {
  const scope = refusalScope(response);
  if (!scope) return false;
  const selected = response.headers.get("X-OmniRoute-Selected-Connection-Id");
  const key = refusalKey({ ...target, connectionId: selected || target.connectionId });
  if (scope === "connection" && key) refused.add(key);
  return !calledAnotherAccount(response);
}

/** Whether Quota Share already refused the connection of this target in this request. */
export function isRefusedByQuotaShare(
  target: RefusedTarget,
  refused: ReadonlySet<string> | undefined
): boolean {
  const key = refusalKey(target);
  return key !== null && refused?.has(key) === true;
}
