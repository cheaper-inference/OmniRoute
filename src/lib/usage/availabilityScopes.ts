import { getProviderModels } from "@omniroute/open-sse/config/providerModels.ts";
import {
  CODEX_SPARK_MODEL_ID,
  getCodexModelScope,
  getCodexQuotaWindowFilterForModel,
  isCodexSparkQuotaKey,
} from "@omniroute/open-sse/config/codexQuotaScopes.ts";
import {
  getAntigravityQuotaFamily,
  selectAntigravityQuotaWindowNames,
} from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import {
  claudeQuotaMatchesModel,
  isClaudeQuotaMetadata,
} from "@omniroute/open-sse/services/usage/claudeQuota.ts";
import type { ProviderLimitsCacheEntry } from "@/lib/db/providerLimits";

export interface AvailabilityScopeInput {
  id: string;
  kind: "account" | "group" | "scoped";
  model: string;
  models?: string[];
  windows: string[];
}

type Catalog = string[];
function ordinaryModel(
  provider: string,
  catalog: Catalog,
  usage: Partial<ProviderLimitsCacheEntry>
): string | undefined {
  if (provider === "codex") return catalog.find((model) => getCodexModelScope(model) === "codex");
  if (provider === "openrouter") return catalog.find((model) => !model.endsWith(":free"));
  if (provider !== "claude" && provider !== "anthropic") return undefined;
  return catalog.find((model) =>
    Object.values(usage.modelQuotas || {}).every((value) => {
      const metadata = (value as { claudeQuota?: unknown })?.claudeQuota;
      return !isClaudeQuotaMetadata(metadata) || !claudeQuotaMatchesModel(metadata, model);
    })
  );
}
function appendOrdinaryScope(
  scopes: AvailabilityScopeInput[],
  provider: string,
  usage: Partial<ProviderLimitsCacheEntry>,
  catalog: Catalog
) {
  const model = ordinaryModel(provider, catalog, usage);
  if (!model) return;
  const names = Object.keys(usage.quotas || {});
  const filter = provider === "codex" ? getCodexQuotaWindowFilterForModel(model) : undefined;
  scopes.push({
    id: "account",
    kind: "account",
    model,
    windows: filter ? names.filter(filter) : names,
  });
}
function appendSpecialScopes(
  scopes: AvailabilityScopeInput[],
  provider: string,
  usage: Partial<ProviderLimitsCacheEntry>,
  catalog: Catalog
) {
  const names = Object.keys(usage.quotas || {});
  if (provider === "openrouter" && names.some((name) => ["free_daily", "free_rpm"].includes(name)))
    scopes.push({
      id: ":free",
      kind: "scoped",
      model: catalog.find((model) => model.endsWith(":free")) || ":free",
      windows: names.filter((name) => ["free_daily", "free_rpm"].includes(name)),
    });
  if (provider === "codex" && names.some(isCodexSparkQuotaKey))
    scopes.push({
      id: "spark",
      kind: "scoped",
      model: CODEX_SPARK_MODEL_ID,
      windows: names.filter(isCodexSparkQuotaKey),
    });
  if (provider === "codex" && names.some((name) => /^code_review/.test(name)))
    scopes.push({
      id: "code_review",
      kind: "scoped",
      model: "code_review",
      windows: names.filter((name) => /^code_review/.test(name)),
    });
}
function appendClaudeScopes(
  scopes: AvailabilityScopeInput[],
  provider: string,
  usage: Partial<ProviderLimitsCacheEntry>,
  catalog: Catalog
) {
  if (provider !== "claude" && provider !== "anthropic") return;
  for (const [id, value] of Object.entries(usage.modelQuotas || {})) {
    const metadata = (value as { claudeQuota?: unknown })?.claudeQuota;
    if (!isClaudeQuotaMetadata(metadata)) continue;
    const model =
      metadata.modelId || catalog.find((candidate) => claudeQuotaMatchesModel(metadata, candidate));
    if (model) scopes.push({ id, kind: "scoped", model, windows: [id] });
  }
}
function isAntigravityAggregateWindowKey(name: string): boolean {
  return /^(gemini|claude_gpt|gemini_4_argon)_/.test(name) || name === "argon_weekly";
}
function hasFamilyCooldown(familyCooldowns: unknown, family: string): boolean {
  return (
    familyCooldowns !== null &&
    typeof familyCooldowns === "object" &&
    !Array.isArray(familyCooldowns) &&
    Object.hasOwn(familyCooldowns, family)
  );
}
function matchesAggregateWindowForFamily(
  name: string,
  family: "gemini" | "claude" | "argon"
): boolean {
  if (family === "argon") {
    return name.startsWith("gemini_4_argon_") || name === "argon_weekly";
  }
  if (family === "claude") {
    return name.startsWith("claude_gpt_");
  }
  return name.startsWith("gemini_") && !name.startsWith("gemini_4_argon_");
}
function hasDirectFamilyEvidence(
  names: string[],
  familyCooldowns: unknown,
  family: "gemini" | "claude" | "argon"
): boolean {
  return (
    names.some(
      (name) =>
        matchesAggregateWindowForFamily(name, family) ||
        (!isAntigravityAggregateWindowKey(name) && getAntigravityQuotaFamily(name) === family)
    ) || hasFamilyCooldown(familyCooldowns, family)
  );
}
function hasFamilyEvidence(names: string[], familyCooldowns: unknown): boolean {
  return (
    names.some(
      (name) => isAntigravityAggregateWindowKey(name) || getAntigravityQuotaFamily(name) !== "other"
    ) ||
    ["gemini", "claude", "argon"].some((family) => hasFamilyCooldown(familyCooldowns, family))
  );
}
function buildInferredGroup(
  family: "gemini" | "claude" | "argon",
  names: string[],
  catalog: Catalog
) {
  const familyModels = catalog.filter((model) => getAntigravityQuotaFamily(model) === family);
  const observed = names.filter(
    (name) => !isAntigravityAggregateWindowKey(name) && getAntigravityQuotaFamily(name) === family
  );
  const models = observed.length ? observed : familyModels;
  if (!models.length) return null;
  return {
    id: family === "claude" ? "claude_gpt" : family === "argon" ? "gemini_4_argon" : family,
    models,
  };
}
function inferredGroups(names: string[], catalog: Catalog, familyCooldowns: unknown) {
  if (!hasFamilyEvidence(names, familyCooldowns)) return [];
  const groups: Array<{ id: string; models: string[] }> = [];
  for (const family of ["gemini", "claude"] as const) {
    const group = buildInferredGroup(family, names, catalog);
    if (group) groups.push(group);
  }
  if (hasDirectFamilyEvidence(names, familyCooldowns, "argon")) {
    const argonGroup = buildInferredGroup("argon", names, catalog);
    if (argonGroup) groups.push(argonGroup);
  }
  return groups;
}
interface AntigravityGroupLike {
  id: string;
  models?: unknown;
}

function resolveAntigravityGroups(
  usage: Partial<ProviderLimitsCacheEntry>,
  names: string[],
  catalog: Catalog,
  familyCooldowns: unknown
): AntigravityGroupLike[] {
  if (!usage.quotaGroups?.length) {
    return inferredGroups(names, catalog, familyCooldowns);
  }
  const groups: AntigravityGroupLike[] = usage.quotaGroups
    .filter(
      (group): group is Record<string, unknown> & { id: unknown } =>
        Boolean(
          group &&
            typeof group === "object" &&
            group.id !== undefined &&
            group.id !== null &&
            String(group.id).trim() !== ""
        )
    )
    .map((group) => ({
      ...group,
      id: String(group.id),
    }));
  const existingIds = new Set(groups.map((group) => group.id));
  for (const family of ["gemini", "claude", "argon"] as const) {
    const groupId =
      family === "claude" ? "claude_gpt" : family === "argon" ? "gemini_4_argon" : "gemini";
    if (existingIds.has(groupId)) continue;
    if (!hasDirectFamilyEvidence(names, familyCooldowns, family)) continue;
    const synthesized = buildInferredGroup(family, names, catalog);
    if (synthesized) {
      groups.push(synthesized);
      existingIds.add(groupId);
    }
  }
  return groups;
}
function selectGroupWindows(id: string, names: string[]): string[] {
  return names.filter((name) => {
    if (id === "gemini") {
      return name.startsWith("gemini_") && !name.startsWith("gemini_4_argon_");
    }
    return name.startsWith(`${id}_`) || (id === "gemini_4_argon" && name.startsWith("argon_"));
  });
}
function resolveGroupAlternatives(
  group: AntigravityGroupLike,
  names: string[],
  catalog: Catalog
): string[] {
  const id = group.id;
  const models = Array.isArray(group.models)
    ? group.models.filter((model): model is string => typeof model === "string")
    : [];
  if (models.length) return [...new Set(models)].sort();
  const family = id === "claude_gpt" ? "claude" : id === "gemini_4_argon" ? "argon" : id;
  return [
    ...new Set(
      [...names, ...catalog].filter(
        (model) => !/_(session|weekly)$/.test(model) && getAntigravityQuotaFamily(model) === family
      )
    ),
  ].sort();
}
function appendAntigravityScopes(
  scopes: AvailabilityScopeInput[],
  provider: string,
  usage: Partial<ProviderLimitsCacheEntry>,
  catalog: Catalog,
  familyCooldowns: unknown
) {
  if (provider !== "antigravity" && provider !== "agy") return;
  const names = Object.keys(usage.quotas || {});
  const groups = resolveAntigravityGroups(usage, names, catalog, familyCooldowns);
  for (const group of groups) {
    const id = String(group.id);
    const alternatives = resolveGroupAlternatives(group, names, catalog);
    const model = alternatives[0];
    if (model)
      scopes.push({
        id,
        kind: "group",
        model,
        models: alternatives,
        windows: selectGroupWindows(id, names),
      });
  }
  for (const name of names) {
    if (/_((session)|(weekly))$/.test(name)) continue;
    scopes.push({
      id: name,
      kind: "scoped",
      model: name,
      windows: selectAntigravityQuotaWindowNames(names, name),
    });
  }
}
/** Representatives are discovered from observations or the router's model/scope catalog. */
export function availabilityScopes(
  provider: string,
  usage: Partial<ProviderLimitsCacheEntry>,
  familyCooldowns: unknown = undefined
): AvailabilityScopeInput[] {
  const scopes: AvailabilityScopeInput[] = [];
  const catalog = getProviderModels(provider).map((model) => model.id);
  appendOrdinaryScope(scopes, provider, usage, catalog);
  appendSpecialScopes(scopes, provider, usage, catalog);
  appendClaudeScopes(scopes, provider, usage, catalog);
  appendAntigravityScopes(scopes, provider, usage, catalog, familyCooldowns);
  return scopes;
}
