import { AsyncLocalStorage } from "node:async_hooks";
import { createHash, randomUUID } from "node:crypto";
import type {
  ActivityCacheControl,
  ActivityGatewayCache,
  ActivityOutcome,
} from "./orchestrationActivityTypes.ts";
import type { SharedOrchestrationAdmission } from "./orchestrationTaskBudget.ts";
import type {
  ProfileEffortResolution,
  SerializedProfileEffort,
} from "./orchestration/profileEffort.ts";

const SAFE_IDENTIFIER = /^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,127}$/;
const UUID =
  /^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[1-8][a-fA-F0-9]{3}-[89a-bA-B][a-fA-F0-9]{3}-[a-fA-F0-9]{12}$/;
const REQUEST_CLASSES = new Set(["main", "subagent", "workflow", "compaction", "auxiliary"]);

export type NativeRequestHints = Readonly<{
  sessionId: string | null;
  agentId: string | null;
  parentAgentId: string | null;
  promptId: string | null;
  requestClass: string | null;
  malformed: boolean;
}>;

type HeadersReader = { get(name: string): string | null };

export function normalizeNativeAgentIdentifier(id: string | null): string | null {
  if (id === null || !SAFE_IDENTIFIER.test(id)) return null;
  return UUID.test(id) ? id.toLowerCase() : id;
}

export function parseNativeRequestHints(headers: HeadersReader): NativeRequestHints {
  const sessionId = headers.get("x-claude-code-session-id");
  const agentId = headers.get("x-claude-code-agent-id");
  const parentAgentId = headers.get("x-claude-code-parent-agent-id");
  const promptId = headers.get("x-claude-code-prompt-id");
  const requestClass = headers.get("x-claude-code-request-class");
  const session = normalizeNativeAgentIdentifier(sessionId);
  const agent = normalizeNativeAgentIdentifier(agentId);
  const parent = normalizeNativeAgentIdentifier(parentAgentId);
  const prompt = promptId && UUID.test(promptId) ? promptId.toLowerCase() : null;
  const malformed =
    [
      [sessionId, session],
      [agentId, agent],
      [parentAgentId, parent],
    ].some(([wire, normalized]) => wire !== null && normalized === null) ||
    (promptId !== null && prompt === null) ||
    (parent !== null && (agent === null || parent === agent)) ||
    (requestClass !== null && !/^[a-z][a-z-]{0,31}$/.test(requestClass));
  return Object.freeze({
    sessionId: session,
    agentId: agent,
    parentAgentId: parent && agent && parent !== agent ? parent : null,
    promptId: prompt,
    requestClass: requestClass && REQUEST_CLASSES.has(requestClass) ? requestClass : null,
    malformed,
  });
}

export function opaqueAgentRef(...parts: Array<string | null>): string {
  return createHash("sha256").update(JSON.stringify(parts)).digest("hex");
}

export function resolveAgentRequestIdentity(input: {
  ownerId: string;
  hints: NativeRequestHints;
  verifiedLaunchNamespace?: string | null;
  validatedContinuationRef?: string | null;
  inferredConversationRef?: string | null;
  requestId?: string;
}) {
  const { hints, ownerId } = input;
  const requestId = input.requestId ?? randomUUID();
  const namespaceRef = opaqueAgentRef(
    "agent-profile:v1",
    ownerId,
    input.verifiedLaunchNamespace ?? null
  );
  const source = input.validatedContinuationRef
    ? "validated-continuation"
    : hints.sessionId
      ? "native-session"
      : input.inferredConversationRef
        ? "transcript"
        : "request-local";
  const conversationRef = opaqueAgentRef(
    namespaceRef,
    source,
    input.validatedContinuationRef ?? hints.sessionId ?? input.inferredConversationRef ?? requestId
  );
  const actorScope = hints.sessionId ?? conversationRef;
  return Object.freeze({
    requestId,
    namespaceRef,
    conversationRef,
    conversationSource: source,
    actorRef: opaqueAgentRef(namespaceRef, actorScope, hints.agentId),
    parentActorRef: hints.parentAgentId
      ? opaqueAgentRef(namespaceRef, actorScope, hints.parentAgentId)
      : null,
  });
}

export type AgentActivityAttempt = Readonly<{
  attemptId: string;
  provider: string;
  model: string;
  startedAt: number;
  role?: string;
  phase?: string;
  target?: string;
  connectionRef?: string | null;
  retryOrdinal?: number;
  headersAt?: number;
  endedAt?: number;
  status?: number | null;
  outcome?: "running" | "completed" | "failed" | "canceled" | "deadline";
  reservationState?: "reserved" | "possibly-billed" | "released-unsent" | "settled";
  effort?: ProfileEffortResolution | null;
  serializedEffort?: SerializedProfileEffort | null;
  cacheControl?: ActivityCacheControl;
  usage?: Record<string, unknown> | null;
  estimatedCostUsd?: number | null;
  costUsd?: number | null;
  pricingSource?: string | null;
}>;

export type AgentRequestContext = Readonly<{
  namespaceRef: string;
  conversationRef: string;
  actorRef: string;
  parentActorRef: string | null;
  requestId: string;
  profileId: string;
  profileRevision: number;
  ownerMode: "native" | "gateway";
  scopeId: string | null;
  requestedRoute: string;
  requestClass: string | null;
  admission: SharedOrchestrationAdmission | null;
  activity?: {
    recordAttempt(attempt: AgentActivityAttempt): void;
    finishRequest(
      status: number,
      outcome: ActivityOutcome,
      gatewayCache: ActivityGatewayCache
    ): void;
  };
}>;

const current = new AsyncLocalStorage<{ context?: AgentRequestContext }>();

export function runWithAgentRequestContext<T>(work: () => T): T {
  return current.run({}, work);
}

/** Install once, after authenticating the inference key and resolving its durable binding. */
export function bindAgentRequestContext(context: AgentRequestContext): void {
  const request = current.getStore();
  if (!request || request.context)
    throw new Error("Agent request context is unavailable or already bound");
  request.context = Object.freeze(context);
}

export function currentAgentRequestContext(): AgentRequestContext | undefined {
  return current.getStore()?.context;
}
