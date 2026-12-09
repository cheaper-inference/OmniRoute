import { clampComboDepth, validateComboDAG } from "@omniroute/open-sse/services/combo.ts";
import type { ComboLike } from "@omniroute/open-sse/services/combo/types.ts";
import {
  ORCHESTRATION_ROLES,
  agenticOrchestrationSchema,
  type OrchestrationRole,
} from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";
import { profileModelEffortCapabilities } from "@omniroute/open-sse/services/orchestration/profileEffort.ts";
import type { McpOrchestrationRoleCapabilities } from "@omniroute/open-sse/mcp-server/schemas/orchestrationProfiles.ts";
import { McpOrchestrationControlError } from "@omniroute/open-sse/mcp-server/orchestrationProfileControl.ts";
import { getCombos } from "@/lib/db/combos";
import { readOrchestrationComboRevisions } from "@/lib/db/orchestrationProfiles";
import type {
  OrchestrationProfileRevision,
  OrchestrationProfileRole,
  OrchestrationProfileSettings,
} from "@/lib/db/orchestrationProfiles";
import { getActiveOrchestrationConnections } from "@/lib/db/providers";
import { getModelInfo } from "@/sse/services/model";
import { comboTargetPassesKeyModelPolicy } from "@/sse/handlers/chat/comboTargetKeyPolicy";
import { comboCheckProvider } from "@/sse/handlers/chat/githubLiveCatalogFilter";
import { isModelAllowedForKey } from "@/lib/db/apiKeys";
import { getAdvertisedAntigravityClientEfforts } from "@/sse/services/antigravityClientEffortRouting";
import {
  resolveConnectionRestrictions,
  resolveScopedConnectionRestrictions,
} from "@/sse/services/connectionRestrictions";
import { validateApiKeyRoutingTarget, type ApiKeyMetadata } from "@/shared/utils/apiKeyPolicy";
import { createComboSchema } from "@/shared/validation/schemas";
import { explicitChatRoute } from "./capabilityRoutes";
import { validateCompositeTiersConfig } from "./compositeTiers";
import { validateComboInvariant } from "./invariants";
import { normalizeComboModels, type ComboStep } from "./steps";

type Settings = OrchestrationProfileSettings;
type RolePatch = Omit<Settings["roles"], "reviewer"> & {
  reviewer?: OrchestrationProfileRole | null;
};
type ComboSource = ComboLike & { id: string };
interface ComboView extends ComboSource {
  models: ComboStep[];
}
type Target = McpOrchestrationRoleCapabilities["targets"][number];
type ProfileCapabilities = Partial<Record<OrchestrationRole, McpOrchestrationRoleCapabilities>>;
type AuthenticatedKey = Readonly<{ token: string; metadata: ApiKeyMetadata }>;
type PlanSource = {
  source: ComboSource[];
  comboRevisions: Map<string, string>;
};

const ROUTING_REQUEST = new Request("http://localhost/v1/chat/completions");
const INLINE_CREDENTIAL_KEY =
  /^(api[_-]?key|(?:access|refresh|session|bearer|auth)[_-]?token|password|secret|client[_-]?secret|authorization|cookie|headers|provider[_-]?specific[_-]?data|credentials)$/i;
const MAX_CAPTURED_COMBOS = 64;
const MAX_SNAPSHOT_BYTES = 1_048_576;

function invalidProfile(message: string): never {
  throw new McpOrchestrationControlError("invalid_orchestration_profile", message);
}

function hasInlineCredential(value: unknown): boolean {
  if (Array.isArray(value)) return value.some(hasInlineCredential);
  if (!value || typeof value !== "object") return false;
  return Object.entries(value).some(
    ([key, child]) => INLINE_CREDENTIAL_KEY.test(key) || hasInlineCredential(child)
  );
}

function projectChatCombo(
  combo: PlanSource["source"][number],
  names: ReadonlySet<string>
): ComboView {
  const chat = explicitChatRoute(combo.routes);
  const input = {
    ...combo,
    routes: undefined,
    config: chat?.config ?? combo.config ?? undefined,
    strategy: chat?.strategy ?? combo.strategy ?? undefined,
    models: normalizeComboModels(chat?.models ?? combo.models, {
      comboName: combo.name,
      allCombos: names,
    }),
  };
  const validated = createComboSchema.safeParse(input);
  if (!validated.success || !validateCompositeTiersConfig(input).success) {
    invalidProfile("A Combo used by the profile has an invalid Chat plan.");
  }
  try {
    validateComboInvariant(input);
  } catch {
    invalidProfile("A Combo used by the profile violates its routing restrictions.");
  }
  if (hasInlineCredential(validated.data.config)) {
    invalidProfile("Use connection references instead of inline credentials in profile routes.");
  }
  return { ...validated.data, id: combo.id, models: input.models };
}

function isComboSource(combo: Record<string, unknown>): combo is ComboSource {
  return (
    typeof combo.id === "string" && typeof combo.name === "string" && Array.isArray(combo.models)
  );
}

export async function readOrchestrationPlanSource(): Promise<PlanSource> {
  const comboRevisions = readOrchestrationComboRevisions();
  const source = (await getCombos()).filter(isComboSource);
  return { source, comboRevisions };
}

function getConfiguredRoles(root: ComboView): Settings["roles"] {
  const config = agenticOrchestrationSchema.safeParse(root.config?.agenticOrchestration);
  if (!config.success || config.data.version !== 2 || !config.data.enabled) {
    invalidProfile("Choose an enabled version 2 Orchestrator Combo.");
  }
  const roles: Settings["roles"] = {};
  for (const role of ORCHESTRATION_ROLES) {
    const current = config.data.roles?.[role];
    if (!current) continue;
    const [primaryStepId, ...fallbackStepIds] = current.targetStepIds;
    const reasoning = current.reasoning;
    roles[role] = {
      primaryStepId,
      fallbackStepIds,
      reasoningMode: reasoning?.mode ?? "inherit",
      ...(reasoning?.mode === "explicit" && { reasoningEffort: reasoning.effort }),
    };
  }
  return roles;
}

function applyRoles(root: ComboView, roles: Settings["roles"]): ComboView {
  const config = agenticOrchestrationSchema.parse(root.config?.agenticOrchestration);
  const overrides: NonNullable<typeof config.roles> = {};
  for (const key of ORCHESTRATION_ROLES) {
    const role = roles[key];
    if (!role) continue;
    const reasoning =
      role.reasoningMode === "explicit"
        ? { mode: role.reasoningMode, effort: role.reasoningEffort ?? "" }
        : { mode: role.reasoningMode };
    overrides[key] = { targetStepIds: [role.primaryStepId, ...role.fallbackStepIds], reasoning };
  }
  const assigned = new Set(Object.values(overrides).flatMap((role) => role.targetStepIds));
  const result = {
    ...root,
    models: root.models.filter(({ id }) => assigned.has(id)),
    config: {
      ...root.config,
      agenticOrchestration: {
        ...config,
        roles: overrides,
        review: overrides.reviewer ? config.review : undefined,
      },
    },
  };
  if (!validateCompositeTiersConfig(result).success) {
    invalidProfile("The selected role targets must preserve every configured composite tier.");
  }
  try {
    validateComboInvariant(result);
  } catch {
    invalidProfile("The requested roles do not match the Combo plan.");
  }
  return result;
}

function loadPlan(plan: PlanSource, baseComboId: string, aliases: string[]) {
  const source = plan.source.find((value) => value.id === baseComboId);
  if (!source) invalidProfile("The base Combo is unavailable.");
  const byName = new Map(plan.source.map((value) => [value.name, value]));
  const names = new Set(byName.keys());
  const combos = new Map<string, ComboView>();
  function visit(name: string, path: string[]) {
    if (path.includes(name) || path.length > 10) {
      invalidProfile("The profile plan exceeds the supported Combo nesting or size.");
    }
    if (combos.has(name)) return;
    if (combos.size >= MAX_CAPTURED_COMBOS) {
      invalidProfile("The profile plan exceeds the supported Combo nesting or size.");
    }
    const combo = byName.get(name);
    if (!combo || combo.isActive === false)
      invalidProfile("The plan references an unavailable Combo.");
    const view = projectChatCombo(combo, names);
    combos.set(name, view);
    for (const step of view.models) {
      if (step.kind === "combo-ref") visit(step.comboName, [...path, name]);
    }
  }
  visit(source.name, []);
  for (const alias of aliases) {
    if (alias.startsWith("combo/")) visit(alias.slice("combo/".length), []);
  }
  const root = combos.get(source.name);
  if (!root) invalidProfile("The base Combo is unavailable.");
  const nested = [...combos.values()].filter((combo) => combo.id !== root.id);
  try {
    validateComboDAG(
      root.name,
      [root, ...nested],
      new Set(),
      0,
      clampComboDepth(root.config?.maxComboDepth)
    );
  } catch {
    invalidProfile("The profile cannot execute the referenced Combo graph.");
  }
  const comboRevisions = Object.fromEntries(
    [...combos.values()].map(({ id }) => {
      const value = plan.comboRevisions.get(id);
      if (!value) invalidProfile("A Combo changed while this profile was prepared.");
      return [id, value];
    })
  );
  return { root, nested, combos, comboRevisions };
}

type CompiledPlan = ReturnType<typeof loadPlan>;

async function allowedRoute(key: AuthenticatedKey, route: string): Promise<boolean> {
  return !(await validateApiKeyRoutingTarget(ROUTING_REQUEST, key.token, key.metadata, route));
}

type ModelStep = Extract<ComboStep, { kind: "model" }>;

async function listEligibleLeafConnections(
  key: AuthenticatedKey,
  step: ModelStep,
  provider: string,
  advertisedIds?: readonly string[]
): Promise<string[]> {
  const restrictions = await resolveScopedConnectionRestrictions(
    resolveConnectionRestrictions(key.metadata, step, true),
    key.metadata.allowedQuotas
  );
  const available = advertisedIds ?? getActiveOrchestrationConnections(provider);
  const allowed = restrictions.allowedConnections;
  return [...new Set(available)].filter(
    (id) => (!allowed || allowed.includes(id)) && (!step.connectionId || id === step.connectionId)
  );
}

async function resolveLeaf(key: AuthenticatedKey, step: ModelStep, requestedModelStr: string) {
  if (
    !(await comboTargetPassesKeyModelPolicy({
      apiKey: key.token,
      apiKeyInfo: key.metadata,
      requestedModelStr,
      targetModelStr: step.model,
      isModelAllowedForKey,
    }))
  )
    return null;
  const advertised = await getAdvertisedAntigravityClientEfforts(step.model, key.metadata, step);
  if (advertised?.efforts.length === 0) return null;
  const info: {
    provider?: string | null;
    model?: string | null;
    resolvedThinkingEffort?: string | null;
  } = await getModelInfo(step.model);
  const provider = advertised
    ? "antigravity"
    : comboCheckProvider(step.model, { provider: info.provider ?? undefined }, step.providerId);
  const model = advertised ? step.model.slice(step.model.indexOf("/") + 1) : info.model;
  if (!provider || !model) return null;
  const connectionIds = await listEligibleLeafConnections(
    key,
    step,
    provider,
    advertised?.connectionIds
  );
  if (!connectionIds.length) return null;
  const efforts = advertised
    ? advertised.efforts
    : (profileModelEffortCapabilities({
        provider,
        model,
        resolvedThinkingEffort: info.resolvedThinkingEffort,
      }).supported ?? []);
  const resolvedModelId = !advertised && provider === info.provider ? model : null;
  return { provider, model, resolvedModelId, efforts: [...efforts], connectionIds };
}

function commonEfforts(choices: readonly string[][]): string[] {
  return choices[0]?.filter((effort) => choices.every((values) => values.includes(effort))) ?? [];
}

async function describeTarget(
  key: AuthenticatedKey,
  step: ComboStep,
  plan: CompiledPlan,
  route: string,
  cache: Map<ComboStep, Promise<Target | null>>
): Promise<Target | null> {
  if (step.kind === "provider-wildcard") return null;
  if (step.kind === "model") {
    const leaf = await resolveLeaf(key, step, route);
    return (
      leaf && {
        stepId: step.id,
        route: step.model,
        resolvedModelId: leaf.resolvedModelId,
        efforts: leaf.efforts,
        connectionIds: leaf.connectionIds,
      }
    );
  }
  const child = plan.combos.get(step.comboName);
  const childRoute = `combo/${step.comboName}`;
  if (!child || !(await allowedRoute(key, childRoute))) return null;
  const candidates = await Promise.all(
    child.models.map((member) => cachedTarget(key, member, plan, childRoute, cache))
  );
  const available = candidates.filter((candidate): candidate is Target => !!candidate);
  if (available.length !== candidates.length || !available.length) return null;
  return {
    stepId: step.id,
    route: childRoute,
    resolvedModelId: null,
    efforts: commonEfforts(available.map((candidate) => candidate.efforts)),
    connectionIds: [...new Set(available.flatMap((candidate) => candidate.connectionIds))],
  };
}

function cachedTarget(
  key: AuthenticatedKey,
  step: ComboStep,
  plan: CompiledPlan,
  route: string,
  cache: Map<ComboStep, Promise<Target | null>>
): Promise<Target | null> {
  const existing = cache.get(step);
  if (existing) return existing;
  const next = describeTarget(key, step, plan, route, cache);
  cache.set(step, next);
  return next;
}

async function roleCapabilities(
  key: AuthenticatedKey,
  plan: CompiledPlan,
  roles: Settings["roles"]
) {
  const cache = new Map<ComboStep, Promise<Target | null>>();
  const allowed = (
    await Promise.all(
      plan.root.models.map((step) =>
        cachedTarget(key, step, plan, `combo/${plan.root.name}`, cache)
      )
    )
  ).filter((target): target is Target => !!target);
  const result: ProfileCapabilities = {};
  for (const role of ORCHESTRATION_ROLES) {
    const current = roles[role];
    const selected = current ? [current.primaryStepId, ...current.fallbackStepIds] : [];
    const choices = selected.map(
      (stepId) => allowed.find((target) => target.stepId === stepId)?.efforts ?? []
    );
    const efforts = commonEfforts(choices);
    result[role] = {
      targets: allowed,
      efforts,
      reasoningModes: efforts.length
        ? ["inherit", "provider-default", "explicit"]
        : ["inherit", "provider-default"],
    };
  }
  return result;
}

function assertRoleAllowed(
  role: OrchestrationProfileRole,
  capabilities: McpOrchestrationRoleCapabilities
) {
  const steps = [role.primaryStepId, ...role.fallbackStepIds];
  if (
    new Set(steps).size !== steps.length ||
    steps.some((id) => !capabilities.targets.some((target) => target.stepId === id))
  ) {
    invalidProfile("Every role target must be an eligible model or Combo in the authorized plan.");
  }
  if (
    (role.reasoningMode === "explicit" &&
      !capabilities.efforts.includes(role.reasoningEffort ?? "")) ||
    (role.reasoningMode !== "explicit" && role.reasoningEffort !== undefined)
  ) {
    invalidProfile("The requested effort is unavailable for one or more role targets.");
  }
}

async function readPinnedAlias(key: AuthenticatedKey, plan: CompiledPlan, alias: string) {
  const combo = alias.startsWith("combo/") && plan.combos.get(alias.slice("combo/".length));
  const step = combo && combo.models[0];
  const orchestration = agenticOrchestrationSchema.safeParse(
    combo ? combo.config?.agenticOrchestration : undefined
  );
  if (
    !combo ||
    combo.models.length !== 1 ||
    !step ||
    step.kind !== "model" ||
    !step.connectionId ||
    (orchestration.success && orchestration.data.enabled) ||
    !(await allowedRoute(key, alias))
  ) {
    invalidProfile(
      "Use an existing ordinary single-target Combo pinned to an authorized connection."
    );
  }
  const leaf = await resolveLeaf(key, step, alias);
  if (!leaf?.connectionIds.includes(step.connectionId)) {
    invalidProfile("The leaf Combo's pinned account is unavailable.");
  }
  return { ...leaf, pin: step.connectionId, stepId: step.id };
}

async function nativeRoleSettings(
  key: AuthenticatedKey,
  plan: CompiledPlan,
  aliases: Settings["nativeRoleAliases"]
) {
  if (key.metadata.forcedModel) {
    invalidProfile("This API key forces one model. Use a key that can select each native alias.");
  }
  if (!aliases.planner || !aliases.executor) {
    invalidProfile("Configure pinned aliases for the native planner and executor.");
  }
  const roles: Settings["roles"] = {};
  const capabilities: ProfileCapabilities = {};
  const usedAliases = new Set<string>();
  for (const role of ORCHESTRATION_ROLES) {
    const alias = aliases[role];
    if (!alias) continue;
    const leaf = await readPinnedAlias(key, plan, alias);
    if (usedAliases.has(alias))
      invalidProfile("Choose a distinct route alias for each native role.");
    usedAliases.add(alias);
    roles[role] = { primaryStepId: leaf.stepId, fallbackStepIds: [], reasoningMode: "inherit" };
    capabilities[role] = {
      efforts: leaf.efforts,
      reasoningModes: ["inherit"],
      targets: [
        {
          stepId: leaf.stepId,
          route: alias,
          resolvedModelId: leaf.resolvedModelId,
          efforts: leaf.efforts,
          connectionIds: [leaf.pin],
        },
      ],
    };
  }
  return { roles, capabilities };
}

async function assertGatewayChildRoutes(
  key: AuthenticatedKey,
  plan: CompiledPlan,
  settings: Pick<Settings, "childRouting" | "nativeRoleAliases">,
  roles: Settings["roles"]
) {
  const { childRouting, nativeRoleAliases } = settings;
  if (childRouting.mode === "configured-leaf") await readPinnedAlias(key, plan, childRouting.alias);
  if (childRouting.mode !== "explicit-role-aliases") return;
  for (const role of ORCHESTRATION_ROLES) {
    if (!roles[role]) continue;
    const alias = nativeRoleAliases[role];
    if (!alias) invalidProfile("Configure an authorized leaf alias for every selected role.");
    await readPinnedAlias(key, plan, alias);
  }
}

async function compileGatewayRoles(
  key: AuthenticatedKey,
  plan: CompiledPlan,
  settings: Omit<Settings, "roles"> & { roles?: RolePatch }
): Promise<Settings["roles"]> {
  const { reviewer, ...patch } = settings.roles ?? {};
  const roles = { ...getConfiguredRoles(plan.root), ...patch };
  if (reviewer === null) delete roles.reviewer;
  else if (reviewer) roles.reviewer = reviewer;
  const capabilities = await roleCapabilities(key, plan, roles);
  assertConfiguredRoles(roles, capabilities);
  await assertGatewayChildRoutes(key, plan, settings, roles);
  return roles;
}

async function compileNativeRoles(
  key: AuthenticatedKey,
  plan: CompiledPlan,
  settings: Omit<Settings, "roles"> & { roles?: RolePatch }
): Promise<Settings["roles"]> {
  if (settings.childRouting.mode !== "explicit-role-aliases") {
    invalidProfile("Native profiles require explicit pinned role aliases.");
  }
  const native = await nativeRoleSettings(key, plan, settings.nativeRoleAliases);
  for (const role of ORCHESTRATION_ROLES) {
    const patched = settings.roles?.[role];
    if (
      patched &&
      (patched.reasoningMode !== "inherit" ||
        patched.reasoningEffort !== undefined ||
        patched.fallbackStepIds.length > 0)
    ) {
      invalidProfile("Configure native effort and fallback behavior in Claude Code.");
    }
  }
  return native.roles;
}

function collectAliases(settings?: Partial<Settings>): string[] {
  if (
    settings?.ownerMode === "native" ||
    settings?.childRouting?.mode === "explicit-role-aliases"
  ) {
    return Object.values(settings.nativeRoleAliases ?? {});
  }
  return settings?.childRouting?.mode === "configured-leaf" ? [settings.childRouting.alias] : [];
}

function assertConfiguredRoles(roles: Settings["roles"], capabilities: ProfileCapabilities): void {
  for (const role of ORCHESTRATION_ROLES) {
    const configured = roles[role];
    const choices = capabilities[role];
    if (configured && choices) assertRoleAllowed(configured, choices);
  }
}

export async function getOrchestrationPlanCapabilities(
  key: AuthenticatedKey,
  source: PlanSource,
  baseComboId: string,
  current?: Settings
): Promise<ProfileCapabilities> {
  const plan = loadPlan(source, baseComboId, collectAliases(current));
  if (!(await allowedRoute(key, `combo/${plan.root.name}`)))
    invalidProfile("The base Combo is unavailable.");
  if (current?.ownerMode === "native") {
    return (await nativeRoleSettings(key, plan, current.nativeRoleAliases)).capabilities;
  }
  const roles = current?.roles ?? getConfiguredRoles(plan.root);
  const capabilities = await roleCapabilities(key, plan, roles);
  if (current) assertConfiguredRoles(roles, capabilities);
  return capabilities;
}

export async function compileOrchestrationProfile(
  key: AuthenticatedKey,
  source: PlanSource,
  settings: Omit<Settings, "roles"> & { roles?: RolePatch }
): Promise<Omit<OrchestrationProfileRevision, "profileId" | "revision">> {
  const plan = loadPlan(source, settings.baseComboId, collectAliases(settings));
  if (!(await allowedRoute(key, `combo/${plan.root.name}`)))
    invalidProfile("The base Combo is unavailable.");
  const roles =
    settings.ownerMode === "gateway"
      ? await compileGatewayRoles(key, plan, settings)
      : await compileNativeRoles(key, plan, settings);
  const root = settings.ownerMode === "gateway" ? applyRoles(plan.root, roles) : plan.root;
  const comboSnapshot = { root, nested: plan.nested };
  if (Buffer.byteLength(JSON.stringify(comboSnapshot), "utf8") > MAX_SNAPSHOT_BYTES) {
    invalidProfile("The executable Combo snapshot is too large.");
  }
  return {
    ...settings,
    roles,
    comboSnapshot,
    baseComboRevision: plan.comboRevisions[settings.baseComboId],
    comboRevisions: plan.comboRevisions,
  };
}
