// Typed handoff from the authenticated profile capability and observed
// binding replies. No MCP call, new role, budget ledger or default profile.
// The launcher only supports direct models until profile ingress ships.
type Role = "planner" | "executor" | "reviewer";
type Owner = "gateway" | "native";
type BudgetMode = "observe" | "off" | "native-prompt-enforcement";

export interface BindingV1 {
  version: 1;
  binding: { profileId: string; status: "pending" | "observed" };
  profile: {
    profileId: string;
    revision: number;
    ownerMode: Owner;
    nativeRoleAliases: Partial<Record<Role, string>>;
    childRouting:
      | { mode: "inherit-requested-route" | "explicit-role-aliases" }
      | { mode: "configured-leaf"; alias: string };
    budget: { mode: BudgetMode };
  };
  capabilities: {
    transport: "authenticated-http";
    availability: "available" | "unavailable" | "not-selected";
    modes: readonly Owner[];
    sameInferenceCredentialRequired: true;
    budgetModes: readonly BudgetMode[];
  };
  expectedRevision: number;
  remaining?: { upstreamCalls: number; concurrentAttempts: number };
}

function hasCapacity(binding: BindingV1, workers: number) {
  if (binding.profile.budget.mode !== "native-prompt-enforcement") return true;
  const remaining = binding.remaining;
  if (!remaining) return false;
  return [remaining.upstreamCalls, remaining.concurrentAttempts].every(
    (value) => Number.isSafeInteger(value) && value >= workers
  );
}

function matches(binding: BindingV1) {
  const { profile, capabilities, expectedRevision } = binding;
  return (
    binding.version === 1 &&
    binding.binding.status === "observed" &&
    !!profile.profileId &&
    profile.profileId === binding.binding.profileId &&
    Number.isSafeInteger(expectedRevision) &&
    expectedRevision > 0 &&
    profile.revision === expectedRevision &&
    capabilities.transport === "authenticated-http" &&
    capabilities.sameInferenceCredentialRequired === true &&
    capabilities.availability === "available" &&
    capabilities.modes.includes(profile.ownerMode) &&
    capabilities.budgetModes.includes(profile.budget.mode)
  );
}

// A gateway owner keeps handleAgenticPipelineChat in control. The native
// profile may supply an executor alias. Never substitute a planner or reviewer.
export function nativeRoute(model: string, workers: number, binding?: BindingV1) {
  if (!binding) return model;
  if (!matches(binding) || !hasCapacity(binding, workers)) return;
  const { profile } = binding;
  if (profile.ownerMode !== "native") return;
  switch (profile.childRouting.mode) {
    case "inherit-requested-route":
      return model;
    case "configured-leaf":
      return profile.childRouting.alias;
    case "explicit-role-aliases":
      return profile.nativeRoleAliases.executor;
  }
}
