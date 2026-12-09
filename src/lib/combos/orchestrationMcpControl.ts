import {
  McpOrchestrationControlError,
  type McpOrchestrationControl,
} from "@omniroute/open-sse/mcp-server/orchestrationProfileControl.ts";
import { toSafeMcpErrorMessage } from "@omniroute/open-sse/mcp-server/errorMessage.ts";
import type { McpOrchestrationProfile } from "@omniroute/open-sse/mcp-server/schemas/orchestrationProfiles.ts";
import { normalizeNativeAgentIdentifier } from "@omniroute/open-sse/services/agentRequestContext.ts";
import { getRequiredApiKeyMetadata } from "@/lib/db/apiKeys";
import { getDbInstance } from "@/lib/db/core";
import { readOwnedOrchestrationActivity } from "@/lib/db/orchestrationActivity";
import {
  bindOrchestrationSession,
  getOrchestrationProfile,
  listObservedOrchestrationSessionBindings,
  listOrchestrationProfiles,
  OrchestrationProfileError,
  saveOrchestrationProfileRevision,
  type OrchestrationPrincipal,
  type OrchestrationProfileRevision,
} from "@/lib/db/orchestrationProfiles";
import {
  cancelOwnedOrchestrationTask,
  supportsSharedOrchestrationDatabase,
} from "@/lib/db/orchestrationTasks";
import {
  compileOrchestrationProfile,
  getOrchestrationPlanCapabilities,
  readOrchestrationPlanSource,
} from "./orchestrationProfilePlan";

type Caller = Parameters<McpOrchestrationControl["getProfile"]>[1];
type Patch = Parameters<McpOrchestrationControl["patchProfile"]>[0];

async function authorize(caller: Caller, scope: string) {
  const metadata = await getRequiredApiKeyMetadata(caller.token, caller.clientId);
  if (
    !metadata ||
    metadata.id !== caller.clientId ||
    metadata.id === "env-key" ||
    metadata.launchSession ||
    !metadata.isActive ||
    metadata.isBanned ||
    metadata.revokedAt ||
    (metadata.expiresAt !== null && Date.parse(metadata.expiresAt) <= Date.now()) ||
    !metadata.scopes.includes(scope)
  ) {
    throw new McpOrchestrationControlError(
      "scope_denied",
      "This operation needs the matching scope on the same stored OmniRoute API key used for inference."
    );
  }
  return { metadata, token: caller.token, owner: { principalId: metadata.id } };
}

function normalizeSession(sessionId: string): string {
  const normalized = normalizeNativeAgentIdentifier(sessionId);
  if (!normalized) {
    throw new McpOrchestrationControlError(
      "invalid_session_id",
      "The presented client session ID is invalid."
    );
  }
  return normalized;
}

function exposedProfile(profile: OrchestrationProfileRevision): McpOrchestrationProfile {
  const {
    profileId,
    revision,
    ownerMode,
    baseComboId,
    baseComboRevision,
    roles,
    nativeRoleAliases,
    childRouting,
    budget,
  } = profile;
  if (budget.mode === "managed-task-enforcement") {
    throw new McpOrchestrationControlError(
      "budget_mode_unavailable",
      "Managed task admission is unavailable."
    );
  }
  return {
    profileId,
    revision,
    ownerMode,
    baseComboId,
    baseComboRevision,
    roles,
    nativeRoleAliases,
    childRouting,
    budget:
      budget.mode === "native-prompt-enforcement"
        ? budget
        : budget.mode === "observe"
          ? { mode: "observe" }
          : { mode: "off" },
  };
}

function requireOwnedProfile(
  owner: OrchestrationPrincipal,
  id: string
): OrchestrationProfileRevision {
  const profile = getOrchestrationProfile(owner, id);
  if (!profile) throw new McpOrchestrationControlError("profile_not_found", "Profile not found.");
  return profile;
}

function rethrowProfileError(error: unknown): never {
  if (error instanceof OrchestrationProfileError) {
    throw new McpOrchestrationControlError(error.code, error.message, error.currentRevision);
  }
  throw error;
}

function resolveProfilePatchBase(
  owner: OrchestrationPrincipal,
  { profileId, expectedRevision, patch }: Patch
) {
  if ((expectedRevision === 0) !== (profileId === undefined)) {
    throw new McpOrchestrationControlError(
      "invalid_revision",
      "Omit the profile ID when creating a profile. Supply its current revision when editing one."
    );
  }
  const current = profileId ? requireOwnedProfile(owner, profileId) : undefined;
  if (current && current.revision !== expectedRevision) {
    throw new McpOrchestrationControlError(
      "profile_revision_conflict",
      "The profile changed since the requested revision.",
      current.revision
    );
  }
  const ownerMode = patch.ownerMode ?? current?.ownerMode;
  const baseComboId = patch.baseComboId ?? current?.baseComboId;
  if (!ownerMode || !baseComboId) {
    throw new McpOrchestrationControlError(
      "invalid_orchestration_profile",
      "Choose an ownership mode and base Combo."
    );
  }
  const compatibleCurrent =
    current?.ownerMode === ownerMode && current.baseComboId === baseComboId ? current : undefined;
  return { current, ownerMode, baseComboId, compatibleCurrent };
}

function mergeNativeRoleAliases(
  ownerMode: OrchestrationProfileRevision["ownerMode"],
  childRouting: OrchestrationProfileRevision["childRouting"],
  current: OrchestrationProfileRevision | undefined,
  patch: Patch["patch"]["nativeRoleAliases"]
): OrchestrationProfileRevision["nativeRoleAliases"] {
  if (ownerMode !== "native" && childRouting.mode !== "explicit-role-aliases") return {};
  const { reviewer, ...remaining } = patch ?? {};
  const aliases = { ...current?.nativeRoleAliases, ...remaining };
  if (reviewer === null) delete aliases.reviewer;
  else if (reviewer) aliases.reviewer = reviewer;
  return aliases;
}

async function patchProfile(request: Patch, caller: Caller) {
  const key = await authorize(caller, "write:orchestration-profile");
  const { profileId, expectedRevision, patch } = request;
  const { current, ownerMode, baseComboId, compatibleCurrent } = resolveProfilePatchBase(
    key.owner,
    request
  );
  const childRouting =
    patch.childRouting ??
    compatibleCurrent?.childRouting ??
    (ownerMode === "native"
      ? { mode: "explicit-role-aliases" }
      : { mode: "inherit-requested-route" });

  const next = await compileOrchestrationProfile(key, await readOrchestrationPlanSource(), {
    ownerMode,
    baseComboId,
    roles: {
      ...(compatibleCurrent && { reviewer: null, ...compatibleCurrent.roles }),
      ...patch.roles,
    },
    nativeRoleAliases: mergeNativeRoleAliases(
      ownerMode,
      childRouting,
      current,
      patch.nativeRoleAliases
    ),
    childRouting,
    budget: patch.budget ?? current?.budget ?? { mode: "off" },
  });
  try {
    return {
      profile: exposedProfile(
        saveOrchestrationProfileRevision(key.owner, expectedRevision, next, profileId)
      ),
    };
  } catch (error) {
    rethrowProfileError(error);
  }
}

async function readLiveCapabilities(
  key: Awaited<ReturnType<typeof authorize>>,
  combo: string | undefined,
  selected?: OrchestrationProfileRevision
) {
  if (!combo) return { availability: "not-selected", roles: {} } as const;
  try {
    const roles = await getOrchestrationPlanCapabilities(
      key,
      await readOrchestrationPlanSource(),
      combo,
      selected
    );
    return { availability: "available", roles } as const;
  } catch (error) {
    const fallback = "Live profile capabilities are unavailable.";
    return {
      availability: "unavailable",
      unavailableReason:
        error instanceof McpOrchestrationControlError
          ? toSafeMcpErrorMessage(error, fallback)
          : fallback,
      roles: {},
    } as const;
  }
}

export const orchestrationMcpControl: McpOrchestrationControl = {
  async getProfile({ profileId, baseComboId }, caller) {
    const key = await authorize(caller, "read:orchestration-profile");
    const selected = profileId ? requireOwnedProfile(key.owner, profileId) : undefined;
    const combo = selected?.baseComboId ?? baseComboId;
    const live = await readLiveCapabilities(key, combo, selected);
    const budgetModes: Array<"off" | "observe" | "native-prompt-enforcement"> = ["off"];
    if (supportsSharedOrchestrationDatabase(getDbInstance())) {
      budgetModes.push("observe", "native-prompt-enforcement");
    }
    return {
      ...(selected
        ? { profile: exposedProfile(selected) }
        : {
            profiles: listOrchestrationProfiles(key.owner).map(
              ({ profileId: id, ownerMode, baseComboId: base, revision }) => ({
                profileId: id,
                ownerMode,
                baseComboId: base,
                revision,
              })
            ),
          }),
      capabilities: {
        transport: "authenticated-http",
        modes: ["native", "gateway"],
        budgetModes,
        sameInferenceCredentialRequired: true,
        ...live,
      },
    };
  },

  patchProfile,

  async bindSession({ profileId, sessionId }, caller) {
    const { owner } = await authorize(caller, "write:orchestration-profile");
    try {
      return bindOrchestrationSession(owner, normalizeSession(sessionId), profileId);
    } catch (error) {
      rethrowProfileError(error);
    }
  },

  async getActivity({ bindingId, sessionId, requestId, limit, cursor }, caller) {
    const { owner } = await authorize(caller, "read:orchestration-trace");
    if ([bindingId, sessionId, requestId].filter(Boolean).length !== 1) {
      throw new McpOrchestrationControlError(
        "invalid_activity_selector",
        "Choose one session, binding, or request."
      );
    }
    if (sessionId) {
      const page = listObservedOrchestrationSessionBindings(
        owner,
        normalizeSession(sessionId),
        limit ?? 20,
        cursor
      );
      if (!page) {
        throw new McpOrchestrationControlError(
          "invalid_activity_cursor",
          "The session page cursor is invalid."
        );
      }
      return page;
    }
    const snapshot = readOwnedOrchestrationActivity(owner.principalId, {
      bindingId,
      requestId,
      limit,
      cursor,
    });
    if (!snapshot)
      throw new McpOrchestrationControlError("activity_not_found", "Activity not found.");
    return { ...snapshot };
  },

  async cancelScope({ bindingId }, caller) {
    const { owner } = await authorize(caller, "cancel:orchestration-scope");
    const cancelled = cancelOwnedOrchestrationTask(owner.principalId, bindingId);
    if (!cancelled)
      throw new McpOrchestrationControlError("activity_not_found", "Activity not found.");
    return { ...cancelled };
  },
};
