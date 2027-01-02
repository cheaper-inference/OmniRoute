import { getCodexWireEfforts, readCodexReasoningMetadata } from "@/shared/reasoning/codexEfforts";
import { GPT_6_3_ASTRA, isAstraSlug } from "@omniroute/open-sse/config/gpt62Models.ts";
import { getProviderByAlias, resolveProviderId } from "@/shared/constants/providers";
import { isReservedProviderPrefix } from "@/shared/constants/reservedProviderPrefixes";

// Each listed entry carries a full system prompt (~60 KB with Codex 0.162), so the
// picker is capped to keep the catalog file bounded on deployments with thousands of
// models. Callers order their input so the models the user selected come first.
export const MAX_LISTED_CATALOG_MODELS = 300;

// Preferred fallback template: a plain shell-tool entry. Code-mode entries expose
// tools that Codex rejects as "unsupported call" when a non-Codex model uses them.
const DEFAULT_TEMPLATE_SLUG = "gpt-5.5";

// Code-mode / responses-lite behavior only the Codex upstream understands.
const CODE_MODE_OVERRIDES = {
  tool_mode: null,
  use_responses_lite: false,
  multi_agent_version: null,
  multi_agent_reasoning_effort: null,
  experimental_supported_tools: [],
};

/** A combo name can contain a slash, so only the listing tells it from a provider's model. */
const isComboRow = (model: CatalogModelInput) =>
  !!model && typeof model === "object" && model.owned_by === "combo";

/** Code Mode and multi-agent as Codex's own models have them; `use_responses_lite` stays off. */
function codeModeFields(entries: CodexCatalogEntry[]) {
  const model = entries
    .filter((e) => e.tool_mode === "code_mode_only")
    .sort((a, b) => priorityOf(a) - priorityOf(b))[0];
  return model
    ? { tool_mode: model.tool_mode, multi_agent_version: model.multi_agent_version ?? null }
    : {};
}

const EFFORT_ORDER = ["none", "minimal", "low", "medium", "high", "xhigh", "max"];

const DEFAULT_EFFORT_DESCRIPTIONS: Record<string, string> = {
  none: "No additional reasoning",
  minimal: "Minimal reasoning for quick responses",
  low: "Fast responses with lighter reasoning",
  medium: "Balances speed and reasoning depth for everyday tasks",
  high: "Greater reasoning depth for complex problems",
  xhigh: "Extra high reasoning depth for complex problems",
  max: "Maximum reasoning depth for the hardest problems",
};

export type CodexCatalogEntry = Record<string, unknown> & {
  slug: string;
  priority?: number;
  visibility?: string;
};

export type CodexModelCatalog = { models: CodexCatalogEntry[] };

export type CatalogModelInput = string | CatalogListEntry | null;
export type CodexContextWindowOverride = { model: string; tokens: number };

const isValidEntry = (entry: unknown): entry is CodexCatalogEntry =>
  !!entry &&
  typeof entry === "object" &&
  typeof (entry as { slug?: unknown }).slug === "string" &&
  (entry as { slug: string }).slug !== "";

const isCodeModeEntry = (entry: CodexCatalogEntry) =>
  entry.tool_mode === "code_mode_only" || entry.use_responses_lite === true;

const priorityOf = (entry: CodexCatalogEntry) =>
  typeof entry.priority === "number" && Number.isFinite(entry.priority) ? entry.priority : Infinity;

// gpt-5.5 if bundled, else the first plain listed entry, else the entry Codex itself
// leads its picker with (lowest-priority listed), else the lowest-priority entry.
const pickDefaultTemplate = (entries: CodexCatalogEntry[]): CodexCatalogEntry | null => {
  const preferred = entries.find((e) => e.slug === DEFAULT_TEMPLATE_SLUG);
  if (preferred) return preferred;
  const byPriority = (a: CodexCatalogEntry, b: CodexCatalogEntry) => priorityOf(a) - priorityOf(b);
  const listed = entries.filter((e) => e.visibility === "list").sort(byPriority);
  const plain = listed.find((e) => !isCodeModeEntry(e));
  if (plain) return plain;
  if (listed.length) return listed[0];
  return [...entries].sort(byPriority)[0] || null;
};

// Only `codex/…` (or one of its registry aliases, e.g. `cx/…`) reaches the real Codex
// upstream, unless a custom provider keeps that name (#17278); unprefixed ids (combos) and
// every other provider are non-Codex.
const isCodexProviderModel = (id: string, keptPrefixes?: ReadonlySet<string>) => {
  const slash = id.indexOf("/");
  if (slash <= 0 || keptPrefixes?.has(id.slice(0, slash))) return false;
  return resolveProviderId(id.slice(0, slash)) === "codex";
};

// Input modalities Codex's own picker uses; anything else in a routed model's list is ignored.
const CODEX_MODALITIES = ["text", "image"];

const knownModalities = (value: unknown): string[] =>
  Array.isArray(value)
    ? [
        ...new Set(
          value.filter((v): v is string => typeof v === "string" && CODEX_MODALITIES.includes(v))
        ),
      ]
    : [];

const isCatalogMetadataEnabled = () =>
  /^(1|true|yes|on)$/i.test(process.env.OMNIROUTE_CODEX_CATALOG_METADATA?.trim() ?? "");

/** Replace the inherited input modalities with the routed model's own (opt-in). */
const applyRoutedModalities = (entry: CodexCatalogEntry, modalities: string[]) => {
  if (!isCatalogMetadataEnabled() || modalities.length === 0) return;
  if (Array.isArray(entry.input_modalities)) entry.input_modalities = modalities;
};

const normalizeModel = (model: CatalogModelInput) => {
  if (typeof model === "string") return { id: model.trim(), contextLength: null, modalities: [] };
  if (model && typeof model === "object" && typeof model.id === "string") {
    const contextLength =
      typeof model.context_length === "number" &&
      Number.isFinite(model.context_length) &&
      model.context_length > 0
        ? model.context_length
        : null;
    return {
      id: model.id.trim(),
      contextLength,
      modalities: knownModalities(model.input_modalities),
    };
  }
  return null;
};

function catalogTemplate(
  id: string,
  native: boolean,
  bySlug: ReadonlyMap<string, CodexCatalogEntry>,
  fallback: CodexCatalogEntry
) {
  const slug = id.slice(id.lastIndexOf("/") + 1);
  const isAstra = isAstraSlug(slug);
  const match = bySlug.get(slug) ?? (isAstra ? bySlug.get(GPT_6_3_ASTRA) : undefined);
  if (isAstra && (!native || !match || match.supported_in_api === false)) return null;
  return { entry: structuredClone(match ?? fallback), matched: !!match, isAstra, native };
}

function applyCatalogProfile(
  choice: NonNullable<ReturnType<typeof catalogTemplate>>,
  model: { id: string; contextLength: number | null; modalities: string[] },
  raw: CatalogModelInput,
  override?: CodexContextWindowOverride
) {
  const { entry, matched, isAstra, native } = choice;
  const source = typeof raw === "object" ? raw : null;
  if (!matched) applyRoutedModalities(entry, model.modalities);
  if (!isAstra)
    return applyModelCapabilities(
      entry,
      { matched, native },
      model.contextLength,
      source,
      override
    );
  applyAstraEfforts(entry, source);
  applyAstraSpeed(entry, source);
  applyAstraContext(entry, source, model, override);
}

function readEffortTiers(source: CatalogListEntry | null): string[] {
  const raw = source?.capabilities?.effort_tiers;
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const tiers: string[] = [];
  for (const tier of raw) {
    if (typeof tier === "string") {
      const value = tier.trim();
      if (value && !seen.has(value)) {
        seen.add(value);
        tiers.push(value);
      }
    }
  }
  return tiers;
}

function pickDefaultEffort(tiers: string[], templateDefault: string): string {
  const nonNone = tiers.filter((tier) => tier !== "none");
  if (!nonNone.length) return tiers[0];

  const templateRank = EFFORT_ORDER.indexOf(templateDefault);
  if (templateRank >= 0) {
    let bestAbove: string | null = null;
    let bestRank = Infinity;
    for (const tier of nonNone) {
      const rank = EFFORT_ORDER.indexOf(tier);
      if (rank > templateRank && rank < bestRank) {
        bestRank = rank;
        bestAbove = tier;
      }
    }
    if (bestAbove) return bestAbove;
  }

  return nonNone.includes("medium") ? "medium" : nonNone[0];
}

function applyModelEfforts(entry: CodexCatalogEntry, source: CatalogListEntry | null) {
  const tiers = readEffortTiers(source);
  if (!tiers.length) return;

  const existing = new Map<string, unknown>();
  if (Array.isArray(entry.supported_reasoning_levels)) {
    for (const level of entry.supported_reasoning_levels) {
      const effort = typeof level === "string" ? level : (level as { effort?: unknown })?.effort;
      if (typeof effort === "string" && !existing.has(effort)) {
        existing.set(effort, level);
      }
    }
  }

  entry.supported_reasoning_levels = tiers.map(
    (effort) =>
      existing.get(effort) ?? {
        effort,
        description: Object.hasOwn(DEFAULT_EFFORT_DESCRIPTIONS, effort)
          ? DEFAULT_EFFORT_DESCRIPTIONS[effort]
          : `${effort} reasoning effort`,
      }
  );

  if (
    typeof entry.default_reasoning_level === "string" &&
    !tiers.includes(entry.default_reasoning_level)
  ) {
    entry.default_reasoning_level = pickDefaultEffort(tiers, entry.default_reasoning_level);
  }
}

function applyAstraEfforts(entry: CodexCatalogEntry, source: CatalogListEntry | null) {
  const tiers = source?.capabilities?.effort_tiers;
  const advertised = readCodexReasoningMetadata(entry).supportedThinkingEfforts ?? [];
  const allowed = getCodexWireEfforts(advertised, GPT_6_3_ASTRA).filter(
    (tier) => !Array.isArray(tiers) || tiers.includes(tier)
  );
  if (Array.isArray(entry.supported_reasoning_levels)) {
    entry.supported_reasoning_levels = entry.supported_reasoning_levels.filter((level) =>
      allowed.includes(typeof level === "string" ? level : level?.effort)
    );
  }
}

function applyAstraSpeed(entry: CodexCatalogEntry, source: CatalogListEntry | null) {
  const fast =
    (Array.isArray(source?.additional_speed_tiers) &&
      source.additional_speed_tiers.includes("fast")) ||
    (Array.isArray(source?.service_tiers) &&
      source.service_tiers.some((tier) => tier?.id === "priority"));
  if (!fast) {
    entry.service_tiers = [];
    entry.additional_speed_tiers = [];
  }
}

function applyAstraContext(
  entry: CodexCatalogEntry,
  source: CatalogListEntry | null,
  model: { id: string; contextLength: number | null },
  contextWindowOverride?: CodexContextWindowOverride
) {
  const requested =
    contextWindowOverride?.model === model.id ? contextWindowOverride.tokens : undefined;
  const limits = [
    entry.max_context_window,
    model.contextLength,
    source?.max_context_window,
    requested,
  ].filter((n): n is number => typeof n === "number" && Number.isSafeInteger(n) && n > 0);
  if (limits.length) {
    const max = Math.min(...limits);
    entry.max_context_window = max;
    entry.context_window = Math.min(
      requested ?? (typeof entry.context_window === "number" ? entry.context_window : max),
      requested ??
        (typeof source?.context_window === "number" && source.context_window > 0
          ? source.context_window
          : max),
      max
    );
  }
}

/**
 * Build a Codex `model_catalog_json` document listing OmniRoute models.
 *
 * Each OmniRoute model clones the bundled entry whose slug matches the part after the
 * last "/" (`cx/gpt-5.5` ← `gpt-5.5`), else a default template. Bundled entries are
 * kept but hidden so Codex's internal slugs still resolve.
 *
 * Other providers' models get plain shell tools, unless `isCodeModeModel` says that the operator
 * opted the model in to Code Mode and multi-agent (#24227). So do the models of a custom provider
 * that keeps a name of Codex, which `keptPrefixes` carries.
 */
export function buildCodexModelCatalog(
  bundledCatalog: unknown,
  models: CatalogModelInput[],
  contextWindowOverride?: CodexContextWindowOverride,
  isCodeModeModel: (id: string, isCombo: boolean) => boolean = () => false,
  keptPrefixes?: ReadonlySet<string>
): CodexModelCatalog {
  const rawBundled = (bundledCatalog as { models?: unknown } | null)?.models;
  const bundled = (Array.isArray(rawBundled) ? rawBundled : []).filter(isValidEntry);
  const defaultTemplate = pickDefaultTemplate(bundled);
  if (!defaultTemplate) return { models: [] };

  const codeMode = codeModeFields(bundled);
  const bySlug = new Map(bundled.map((e) => [e.slug, e]));
  const listedEntries: CodexCatalogEntry[] = [];
  const seen = new Set<string>();

  for (const raw of Array.isArray(models) ? models : []) {
    if (listedEntries.length >= MAX_LISTED_CATALOG_MODELS) break;
    const model = normalizeModel(raw);
    if (!model?.id || seen.has(model.id)) continue;
    seen.add(model.id);

    const native = isCodexProviderModel(model.id, keptPrefixes);
    const choice = catalogTemplate(model.id, native, bySlug, defaultTemplate);
    if (!choice) continue;
    const { entry, matched } = choice;
    entry.slug = model.id;
    entry.display_name = model.id;
    entry.description = matched
      ? `${model.id} via OmniRoute`
      : `${model.id} via OmniRoute (Codex profile: ${defaultTemplate.slug})`;
    entry.visibility = "list";
    entry.priority = listedEntries.length + 1;
    // Retirement notices point at bare OpenAI slugs; an inherited upgrade would push
    // the user off a working prefixed model.
    entry.upgrade = null;
    entry.availability_nux = null;

    applyCatalogProfile(choice, model, raw, contextWindowOverride);
    if (!native && isCodeModeModel(model.id, isComboRow(raw))) {
      Object.assign(entry, codeMode);
    }

    listedEntries.push(entry);
  }

  // Shift hidden entries past the OmniRoute block, keeping their relative order.
  const offset = listedEntries.length + 1;
  const hiddenBundled = bundled
    .filter((e) => !seen.has(e.slug))
    .map((e) => {
      const priority =
        typeof e.priority === "number" && Number.isFinite(e.priority) ? e.priority : 0;
      return {
        ...structuredClone(e),
        visibility: "hide",
        priority: offset + Math.max(0, priority),
      };
    });

  return { models: [...listedEntries, ...hiddenBundled] };
}

function applyModelCapabilities(
  entry: CodexCatalogEntry,
  { matched, native }: { matched: boolean; native: boolean },
  modelContextLength: number | null,
  source: CatalogListEntry | null,
  override?: CodexContextWindowOverride
) {
  // Use the plain shell toolset for non-Codex providers, including matched model names.
  if (!native) {
    Object.assign(entry, structuredClone(CODE_MODE_OVERRIDES));
    applyModelEfforts(entry, source);
  }
  // Service tiers and compaction hashes only apply to matched bundled models.
  // Inheriting a fallback template's comp_hash triggers inline compaction in
  // Codex CLI when switching between Codex models and unmatched ones (#25040).
  if (!matched) {
    entry.service_tiers = [];
    entry.additional_speed_tiers = [];
    delete entry.comp_hash;
  }

  const defaultWindow = matched ? null : modelContextLength;
  const tokens = override?.model === entry.slug ? override.tokens : defaultWindow;
  if (tokens === null) return;
  entry.context_window = tokens;
  entry.max_context_window = tokens;
}

type CatalogListEntry = {
  id?: unknown;
  type?: unknown;
  owned_by?: unknown;
  custom?: unknown;
  context_length?: unknown;
  context_window?: unknown;
  max_context_window?: unknown;
  capabilities?: { effort_tiers?: unknown };
  /** Optional metadata, applied only with OMNIROUTE_CODEX_CATALOG_METADATA on. */
  input_modalities?: unknown;
  additional_speed_tiers?: unknown;
  service_tiers?: unknown;
};

/** The catalog groups compatible nodes by their public owner prefix, not the internal node ID. */
function isCustomCatalogRow(row: CatalogListEntry, keptPrefixes?: ReadonlySet<string>): boolean {
  if (row.custom === true) return true;
  const owner = row.owned_by;
  return (
    typeof owner === "string" &&
    owner !== "combo" &&
    typeof row.id === "string" &&
    row.id.startsWith(`${owner}/`) &&
    (keptPrefixes?.has(owner) ||
      (getProviderByAlias(owner) === null && !isReservedProviderPrefix(owner)))
  );
}

/** Combos stay first, as in the listing. Custom rows follow, then the built-in providers. */
function orderForPickerCap(
  rows: CatalogListEntry[],
  keptPrefixes?: ReadonlySet<string>
): CatalogListEntry[] {
  const combos: CatalogListEntry[] = [];
  const custom: CatalogListEntry[] = [];
  const builtIn: CatalogListEntry[] = [];
  for (const row of rows) {
    if (row.owned_by === "combo") combos.push(row);
    else if (isCustomCatalogRow(row, keptPrefixes)) custom.push(row);
    else builtIn.push(row);
  }
  return [...combos, ...custom, ...builtIn];
}

export function readCatalogChatModels(
  body: { data?: unknown },
  prioritizeCustom = false,
  keptPrefixes?: ReadonlySet<string>
): CatalogModelInput[] {
  if (!Array.isArray(body?.data)) return [];
  const rows = (body.data as CatalogListEntry[]).filter(
    (m) => typeof m?.id === "string" && (!m.type || m.type === "chat")
  );
  // A long Desktop catalog otherwise exhausts the bounded picker on built-ins
  // before its custom-provider groups. Reorder only the already authorized rows.
  const ordered =
    prioritizeCustom && rows.length > MAX_LISTED_CATALOG_MODELS
      ? orderForPickerCap(rows, keptPrefixes)
      : rows;
  return ordered.map((m) => {
    if (
      typeof m.id === "string" &&
      isCodexProviderModel(m.id, keptPrefixes) &&
      isAstraSlug(m.id.slice(m.id.lastIndexOf("/") + 1))
    ) {
      return m;
    }
    const base: CatalogListEntry = { id: m.id, context_length: m.context_length };
    if (isComboRow(m)) base.owned_by = m.owned_by;
    if (Array.isArray(m.capabilities?.effort_tiers)) {
      base.capabilities = { effort_tiers: m.capabilities.effort_tiers };
    }
    if (Array.isArray(m.input_modalities)) base.input_modalities = m.input_modalities;
    return base;
  });
}
