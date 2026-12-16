import { isDetailedLoggingEnabled } from "@/lib/db/detailedLogs";
import {
  finishOrchestrationActivityRequest,
  recordOrchestrationActivityAttempt,
  recordOrchestrationActivityRequest,
} from "@/lib/db/orchestrationActivity";
import {
  findOrchestrationSessionProfile,
  getOrBindOrchestrationPrompt,
  hasStrictOrchestrationSession,
  observeOrchestrationSession,
  OrchestrationProfileError,
  type OrchestrationPrincipal,
  type OrchestrationProfileRevision,
} from "@/lib/db/orchestrationProfiles";
import { createSharedOrchestrationAdmission } from "@/lib/db/orchestrationTasks";
import type { ApiKeyMetadata } from "@/shared/utils/apiKeyPolicy";
import { resolveNoLogEnabled } from "@omniroute/open-sse/handlers/chatCore/headers.ts";
import {
  bindAgentRequestContext,
  currentAgentRequestContext,
  parseNativeRequestHints,
  resolveAgentRequestIdentity,
  type AgentActivityAttempt,
  type AgentRequestContext,
} from "@omniroute/open-sse/services/agentRequestContext.ts";
import type { ComboLike } from "@omniroute/open-sse/services/combo/types.ts";
import { SharedOrchestrationLimitError } from "@omniroute/open-sse/services/orchestrationTaskBudget.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { getCombo } from "./model";

export type BoundOrchestrationProfile = Readonly<{
  profile: OrchestrationProfileRevision;
  childAlias: string | null;
  pinnedRoute: boolean;
}>;

function correlationRequired(message: string): never {
  throw new SharedOrchestrationLimitError(
    400,
    "shared_orchestration_correlation_required",
    message
  );
}

function writeActivity<T>(write: () => T): T | undefined {
  try {
    return write();
  } catch {
    // Optional metadata cannot change routing, quotas, or the durable budget.
    return undefined;
  }
}

function attemptActivity(ownerId: string, requestId: string, attempt: AgentActivityAttempt): void {
  const { effort, serializedEffort, outcome, ...metadata } = attempt;
  recordOrchestrationActivityAttempt({
    ownerId,
    requestId,
    ...metadata,
    outcome: outcome === "running" ? "active" : outcome,
    effort:
      effort || serializedEffort
        ? {
            callerEffort: effort?.callerEffort,
            roleMode: effort?.roleMode,
            requestedEffort: effort?.requestedEffort,
            effectiveEffort: effort?.effectiveEffort,
            effortSource: effort?.effortSource,
            policyAdjustment: effort?.policyAdjustment,
            serializedEffort,
          }
        : null,
  });
}

async function beginActivity(
  req: Request,
  key: ApiKeyMetadata,
  profile: OrchestrationProfileRevision,
  scopeId: string | null,
  model: string,
  identity: ReturnType<typeof resolveAgentRequestIdentity>,
  requestClass: string | null
): Promise<AgentRequestContext["activity"]> {
  if (resolveNoLogEnabled(key, req.headers)) return undefined;
  if (!(await isDetailedLoggingEnabled().catch(() => false))) return undefined;
  const ownerId = key.id;
  const requestId = identity.requestId;
  const recorded = writeActivity(() => {
    recordOrchestrationActivityRequest({
      ownerId,
      requestId,
      bindingId: scopeId,
      actorRef: identity.actorRef,
      parentActorRef: identity.parentActorRef,
      correlationSource: identity.conversationSource,
      parentageSource: identity.parentActorRef ? "native-parent-header" : null,
      profileId: profile.profileId,
      profileRevision: profile.revision,
      policyRevision: profile.revision,
      requestClass,
      route: model,
      startedAt: Date.now(),
    });
    return true;
  });
  if (recorded !== true) return undefined;
  return {
    recordAttempt: (attempt) => attemptActivity(ownerId, requestId, attempt),
    finishRequest: (status, outcome, gatewayCache) => {
      writeActivity(() =>
        finishOrchestrationActivityRequest(ownerId, requestId, {
          status,
          outcome,
          gatewayCache,
          endedAt: Date.now(),
        })
      );
    },
  };
}

function profileKeyId(key: ApiKeyMetadata | null): string | null {
  if (!key?.id || key.id === "env-key") return null;
  return key.id;
}

function pinnedProfileLeaf(
  profile: OrchestrationProfileRevision,
  comboId: string
): ComboLike | undefined {
  const policy = profile.childRouting;
  const aliases =
    policy.mode === "configured-leaf"
      ? [policy.alias]
      : policy.mode === "explicit-role-aliases"
        ? Object.values(profile.nativeRoleAliases)
        : [];
  return profile.comboSnapshot.nested.find(
    (combo) => combo.id === comboId && aliases.includes(`combo/${combo.name}`)
  );
}

function rejectStrictSession(owner: OrchestrationPrincipal, message: string): void {
  if (hasStrictOrchestrationSession(owner)) correlationRequired(message);
}

function readObservedSession(key: ApiKeyMetadata, owner: OrchestrationPrincipal, headers: Headers) {
  const hints = parseNativeRequestHints(headers);
  // Launch bearers expose their parent key metadata but are a different credential.
  const launch = "launchSession" in key && key.launchSession;
  if (launch || hints.malformed || !hints.sessionId) {
    rejectStrictSession(
      owner,
      "This key requires a verified Claude Code session and a native prompt ID."
    );
    return null;
  }
  if (!observeOrchestrationSession(owner, hints.sessionId).observed) {
    rejectStrictSession(
      owner,
      "This Claude Code session has no verified orchestration profile binding."
    );
    return null;
  }
  return { ...hints, sessionId: hints.sessionId };
}

function readProfileBinding(
  owner: OrchestrationPrincipal,
  sessionId: string,
  promptId: string | null
) {
  const binding = promptId ? getOrBindOrchestrationPrompt(owner, sessionId, promptId) : null;
  const profile = binding?.profile ?? findOrchestrationSessionProfile(owner, sessionId);
  if (!profile) return null;
  if (profile.budget.mode === "native-prompt-enforcement" && !binding) {
    correlationRequired(
      "Native prompt enforcement requires x-claude-code-prompt-id for every participating request."
    );
  }
  return { profile, binding };
}

async function selectProfileRoute(
  profile: OrchestrationProfileRevision,
  model: string,
  agentId: string | null
) {
  const requestedCombo = await getCombo(model);
  const requestedId = typeof requestedCombo?.id === "string" ? requestedCombo.id : null;
  const selectsRoot = requestedId !== null && requestedId === profile.comboSnapshot.root.id;
  const childAlias =
    agentId &&
    selectsRoot &&
    profile.ownerMode === "gateway" &&
    profile.childRouting.mode === "configured-leaf"
      ? profile.childRouting.alias
      : null;
  const pinnedRoute =
    selectsRoot || Boolean(requestedId && pinnedProfileLeaf(profile, requestedId));
  return { childAlias, pinnedRoute };
}

/** Runs after the normal inference key policy, before selecting any provider or account. */
export async function bindOrchestrationProfileIngress(input: {
  request: Request;
  apiKeyInfo: ApiKeyMetadata | null;
  modelStr: string;
  validatedContinuationRef?: string | null;
}): Promise<BoundOrchestrationProfile | null> {
  const { request, apiKeyInfo, modelStr } = input;
  const principalId = profileKeyId(apiKeyInfo);
  if (!apiKeyInfo || !principalId) return null;
  const owner = { principalId };
  const hints = readObservedSession(apiKeyInfo, owner, request.headers);
  if (!hints) return null;
  const resolution = readProfileBinding(owner, hints.sessionId, hints.promptId);
  if (!resolution) return null;
  const { profile, binding } = resolution;
  const admission = binding
    ? createSharedOrchestrationAdmission({
        bindingId: binding.bindingId,
        ownerId: principalId,
        boundAt: binding.boundAt,
        budgetPolicy: profile.budget,
      })
    : null;
  admission?.checkAndRenew([]);
  const scopeId = binding?.bindingId ?? null;
  const identity = resolveAgentRequestIdentity({
    ownerId: principalId,
    hints,
    validatedContinuationRef: input.validatedContinuationRef,
  });
  const { childAlias, pinnedRoute } = await selectProfileRoute(profile, modelStr, hints.agentId);
  const activity = await beginActivity(
    request,
    apiKeyInfo,
    profile,
    scopeId,
    childAlias ?? modelStr,
    identity,
    hints.requestClass
  );
  bindAgentRequestContext({
    ...identity,
    profileId: profile.profileId,
    profileRevision: profile.revision,
    ownerMode: profile.ownerMode,
    scopeId,
    requestedRoute: modelStr,
    requestClass: hints.requestClass,
    admission,
    activity,
  });
  return { profile, childAlias, pinnedRoute };
}

export function profileIngressRejection(error: unknown): Response | null {
  if (error instanceof SharedOrchestrationLimitError) {
    return errorResponse(error.status, error.message, { code: error.code });
  }
  if (error instanceof OrchestrationProfileError) {
    return errorResponse(error.code === "profile_storage_unavailable" ? 503 : 409, error.message, {
      code: error.code,
    });
  }
  return null;
}

export function resolvePinnedProfileCombo(
  current: ComboLike,
  bound: BoundOrchestrationProfile | null
): ComboLike {
  if (!bound || !current.id) return current;
  const { root } = bound.profile.comboSnapshot;
  const snapshot = current.id === root.id ? root : pinnedProfileLeaf(bound.profile, current.id);
  return snapshot ? { ...current, ...snapshot, routes: undefined } : current;
}

export function replacePinnedProfileReferences(
  current: ComboLike[],
  selected: ComboLike,
  bound: BoundOrchestrationProfile | null
): ComboLike[] {
  if (
    !bound ||
    bound.profile.ownerMode !== "gateway" ||
    selected.id !== bound.profile.comboSnapshot.root.id
  )
    return current;
  const { root, nested } = bound.profile.comboSnapshot;
  const pinned = new Map([root, ...nested].map((combo) => [combo.id, combo]));
  return current.flatMap((combo) => {
    const snapshot = combo.id ? pinned.get(combo.id) : undefined;
    if (!snapshot) return [combo];
    return combo.isActive === false ? [] : [{ ...combo, ...snapshot, routes: undefined }];
  });
}

export function finishProfileResponse(response: Response): Response {
  const activity = currentAgentRequestContext()?.activity;
  if (!activity) return response;
  const cached = response.headers.get("x-omniroute-cache");
  const cache = cached === "hit" || cached === "miss" || cached === "bypassed" ? cached : "unknown";
  const outcome = response.ok ? "completed" : "failed";
  if (!response.body || !response.headers.get("content-type")?.includes("text/event-stream")) {
    activity.finishRequest(response.status, outcome, cache);
    return response;
  }
  const reader = response.body.getReader();
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const item = await reader.read();
        if (item.done) {
          activity.finishRequest(response.status, outcome, cache);
          controller.close();
        } else {
          controller.enqueue(item.value);
        }
      } catch (error) {
        activity.finishRequest(response.status, "failed", cache);
        controller.error(error);
      }
    },
    async cancel(reason) {
      activity.finishRequest(response.status, "canceled", cache);
      await reader.cancel(reason);
    },
  });
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}
