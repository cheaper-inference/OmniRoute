export const roles = ["planner", "executor", "reviewer"] as const;
export type Role = (typeof roles)[number];
export const tools = {
  profile: "omniroute_orchestration_get_profile",
  patch: "omniroute_orchestration_patch_profile",
  bind: "omniroute_orchestration_bind_session",
  activity: "omniroute_orchestration_get_activity",
  cancel: "omniroute_orchestration_cancel_scope",
} as const;

export type Data = Record<string, unknown>;

export function record(value: unknown): Data {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Data)
    : {};
}

export function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

export function label(value: unknown): string {
  return typeof value === "string" && value.length > 0
    ? value.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, " ").slice(0, 100)
    : typeof value === "number" && Number.isFinite(value)
      ? String(value)
      : "unknown";
}

export function identifier(value: unknown): value is string {
  return typeof value === "string" && /^[a-zA-Z0-9][a-zA-Z0-9._:/-]{0,179}$/.test(value);
}

export function supportedRoles(profileReply: Data) {
  const profile = record(profileReply.profile);
  const capabilities = record(record(profileReply.capabilities).roles);
  const settings = record(profile.roles);
  return roles.map((name) => {
    const role = record(settings[name]);
    const capability = record(capabilities[name]);
    const targets = list(capability.targets).map(record);
    const selected = targets.find((target) => target.stepId === role.primaryStepId);
    const fallbackIds = list(role.fallbackStepIds);
    const aliases = record(profile.nativeRoleAliases);
    const displayTarget = (target: Data) =>
      `${label(target.route ?? target.model ?? target.stepId)} [${list(target.connectionIds).map(label).join(", ") || "account unknown"}]`;
    return {
      name,
      enabled: Object.keys(role).length > 0,
      alias: aliases[name],
      role,
      values: list(capability.efforts).filter(identifier),
      modes: list(capability.reasoningModes).filter(identifier),
      route: selected ? displayTarget(selected) : "target unknown",
      fallbacks: fallbackIds.flatMap((id) => {
        const target = targets.find((entry) => entry.stepId === id);
        return target ? [displayTarget(target)] : [];
      }),
    };
  });
}

export function rolePatch(profileReply: Data, roleName: string, setting: string): Data {
  const profile = record(profileReply.profile);
  const role = supportedRoles(profileReply).find((candidate) => candidate.name === roleName);
  if (!identifier(profile.profileId) || !Number.isSafeInteger(profile.revision)) {
    throw new Error("Select an OmniRoute gateway profile first.");
  }
  if (!role?.enabled || profile.ownerMode !== "gateway") {
    throw new Error("That role is unavailable in this gateway profile.");
  }
  const mode = setting === "inherit" || setting === "provider-default" ? setting : "explicit";
  if (!role.modes.includes(mode) || (mode === "explicit" && !role.values.includes(setting))) {
    throw new Error("The gateway does not advertise that setting for every eligible target.");
  }
  return {
    profileId: profile.profileId,
    expectedRevision: profile.revision,
    patch: {
      roles: {
        [role.name]: {
          primaryStepId: role.role.primaryStepId,
          fallbackStepIds: list(role.role.fallbackStepIds),
          reasoningMode: mode,
          ...(mode === "explicit" ? { reasoningEffort: setting } : {}),
        },
      },
    },
  };
}

export function readReply(result: {
  content?: unknown;
  structuredContent?: unknown;
  isError?: boolean;
}): Data {
  let body = result.structuredContent;
  if (!body) {
    const block = list(result.content)
      .map(record)
      .find((item) => item.type === "text");
    try {
      if (typeof block?.text === "string") body = JSON.parse(block.text);
    } catch {
      // Do not echo raw errors or tool content into the Claude transcript.
    }
  }
  const value = record(body);
  const error = record(value.error);
  const status = value.status ?? error.status;
  const code = error.code ?? value.code;
  if (result.isError || value.success === false || value.ok === false) {
    if (status === 409 || code === "profile_revision_conflict") {
      throw new Error("Profile revision conflict. Reload status before retrying.");
    }
    if (status === 401 || status === 403) {
      throw new Error("The OmniRoute MCP credential does not authorize this operation.");
    }
    if (code === "profile_storage_unavailable" || code === "shared_budget_storage_unavailable") {
      throw new Error("The gateway store cannot enforce this shared budget.");
    }
    if (code === "base_combo_stale") {
      throw new Error("The base Combo changed. Confirm a new profile revision on the gateway.");
    }
    throw new Error(
      "OmniRoute rejected the operation. Check the MCP server connection and scopes."
    );
  }
  if (!Object.keys(value).length) throw new Error("OmniRoute did not return valid control data.");
  return Object.keys(record(value.data)).length ? record(value.data) : value;
}

export function statusLines(reply: Data, session: Data, selected: string) {
  const profile = record(reply.profile);
  const lines = [
    Object.keys(profile).length
      ? `Owner ${label(profile.ownerMode)} · profile ${label(profile.profileId)} · revision ${label(profile.revision)}`
      : "Select a profile with /omni-orchestrator mode gateway <profile-id> or mode native <profile-id>.",
    session.observed === true
      ? "Gateway verified the session. Select an exact prompt binding to view its activity."
      : "Session unbound. Waiting for the gateway to observe a matching client session header.",
  ];
  if (Object.keys(profile).length) {
    for (const role of supportedRoles(reply)) {
      lines.push(
        role.enabled
          ? profile.ownerMode === "native"
            ? `${role.name} · ${label(role.alias)} · ${role.route} · effort from Claude Code`
            : `${role.name} · ${role.route} · ${label(role.role.reasoningMode)}${role.role.reasoningMode === "explicit" ? ` ${label(role.role.reasoningEffort)}` : ""}`
          : `${role.name} · disabled`
      );
    }
    lines.push(
      profile.ownerMode === "native"
        ? "Set the main effort with /effort. Update generated agent definitions with native setup."
        : "Role edits affect prompts first bound after the new revision is saved."
    );
  } else {
    for (const entry of list(reply.profiles).map(record).slice(0, 8)) {
      lines.push(
        `${label(entry.profileId)} · ${label(entry.ownerMode)} · revision ${label(entry.revision)}`
      );
    }
  }
  if (selected) lines.push(`Selected immutable binding ${label(selected)}.`);
  return lines;
}

export function activityLines(value: Data) {
  const scope = record(value.scope);
  const coverage = record(value.coverage);
  const knownUsage = record(coverage.knownUsage);
  const missingUsage =
    typeof coverage.attempts === "number" && typeof coverage.knownUsageAttempts === "number"
      ? Math.max(0, coverage.attempts - coverage.knownUsageAttempts)
      : null;
  const lines = [
    `Scope ${label(scope.kind)} · ${label(scope.state)} · ${label(scope.mode)}`,
    `Shared attempts ${label(scope.attemptsConsumed)}/${label(scope.maxUpstreamCalls)} · active leases ${label(scope.activeLeases)}/${label(scope.maxConcurrentAttempts)}`,
    `Shared cap USD ${label(scope.maxEstimatedCostUsd)} · outstanding estimate USD ${label(scope.outstandingEstimateUsd)}`,
    `Observed attempts ${label(coverage.attempts)} · known usage ${label(coverage.knownUsageAttempts)} · unknown usage ${label(missingUsage)}`,
    `Known input ${label(knownUsage.inputTokens)} · output ${label(knownUsage.outputTokens)} · cost USD ${label(coverage.knownCostUsd)} from ${label(coverage.knownCostAttempts)} attempts`,
  ];
  for (const request of list(value.requests).map(record).slice(0, 4)) {
    const requestLimits = record(request.requestLimits);
    lines.push(
      `Request ${label(request.id)} · actor ${label(request.actorRef)} · parent ${label(request.parentActorRef)} · revision ${label(request.profileRevision)}`,
      `  Outcome ${label(request.outcome)} · request cap ${label(requestLimits.maxUpstreamCalls)} attempts · gateway cache ${label(request.gatewayCache)}`
    );
    for (const attempt of list(request.attempts).map(record).slice(0, 6)) {
      const effort = record(attempt.effort);
      const usage = record(attempt.usage);
      const serialized = record(effort.serializedEffort);
      const parameter = identifier(serialized.parameter)
        ? `${label(serialized.parameter)}=${label(serialized.value)}`
        : "unknown";
      lines.push(
        `  ${label(attempt.role)}/${label(attempt.phase)} · ${label(attempt.provider)}/${label(attempt.model)} · ${label(attempt.outcome)} · account ${label(attempt.connectionRef)}`,
        `  Effort requested ${label(effort.requestedEffort)} · effective ${label(effort.effectiveEffort)} (${label(effort.effortSource)}) · sent ${parameter} · reported ${label(effort.providerConfirmation)}`,
        `  Cache read ${label(usage.cacheReadTokens)} (${label(attempt.cacheReadEvidence)}) · write ${label(usage.cacheWriteTokens)} · control ${label(attempt.cacheControl)}`
      );
    }
  }
  if (value.nextCursor || value.attemptsTruncated) {
    lines.push("More activity is available through the scoped MCP trace tool.");
  }
  return lines;
}
