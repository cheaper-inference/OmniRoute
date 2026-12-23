import fs from "node:fs/promises";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { wildcardMatch } from "./wildcardRouter.ts";

type JsonRecord = Record<string, unknown>;

export type PayloadRuleModelSpec = {
  name: string;
  protocol?: string;
};

/** Optional guard on a rule: all conditions must hold (AND) on the payload at that point. */
export type PayloadRuleCondition = {
  path: string;
  op: "eq" | "neq" | "in" | "exists" | "missing";
  value?: unknown;
};

export type PayloadMutationRule = {
  models: PayloadRuleModelSpec[];
  params: Record<string, unknown>;
  when?: PayloadRuleCondition[];
};

export type PayloadFilterRule = {
  models: PayloadRuleModelSpec[];
  params: string[];
  when?: PayloadRuleCondition[];
};

export type PayloadRulesConfig = {
  default: PayloadMutationRule[];
  override: PayloadMutationRule[];
  filter: PayloadFilterRule[];
  defaultRaw: PayloadMutationRule[];
};

export type AppliedPayloadRule = {
  type: "default" | "override" | "filter" | "default-raw";
  path: string;
  value?: unknown;
};

const DEFAULT_PAYLOAD_RULES_CONFIG: PayloadRulesConfig = {
  default: [],
  override: [],
  filter: [],
  defaultRaw: [],
};

const MIN_FILE_CHECK_INTERVAL_MS = 1_000;
const DEFAULT_FILE_CHECK_INTERVAL_MS = 5_000;

let runtimeOverride: PayloadRulesConfig | null = null;
let cachedFileConfig = clonePayloadRulesConfig(DEFAULT_PAYLOAD_RULES_CONFIG);
let cachedFilePath = "";
let cachedFileMtimeMs = -1;
let lastFileCheckAt = 0;
let fileLoadPromise: Promise<void> | null = null;
let lastFileErrorSignature = "";

function toRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function toArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function cloneValue<T>(value: T): T {
  return structuredClone(value);
}

function cloneWhen(rule: { when?: PayloadRuleCondition[] }) {
  return rule.when ? { when: cloneValue(rule.when) } : {};
}

function clonePayloadRulesConfig(config: PayloadRulesConfig): PayloadRulesConfig {
  return {
    default: config.default.map((rule) => ({
      models: rule.models.map((model) => ({ ...model })),
      params: cloneValue(rule.params),
      ...cloneWhen(rule),
    })),
    override: config.override.map((rule) => ({
      models: rule.models.map((model) => ({ ...model })),
      params: cloneValue(rule.params),
      ...cloneWhen(rule),
    })),
    filter: config.filter.map((rule) => ({
      models: rule.models.map((model) => ({ ...model })),
      params: [...rule.params],
      ...cloneWhen(rule),
    })),
    defaultRaw: config.defaultRaw.map((rule) => ({
      models: rule.models.map((model) => ({ ...model })),
      params: cloneValue(rule.params),
      ...cloneWhen(rule),
    })),
  };
}

const CONDITION_OPS = new Set(["eq", "neq", "in", "exists", "missing"]);

function normalizeCondition(raw: unknown): PayloadRuleCondition | null {
  const item = toRecord(raw);
  const path = typeof item.path === "string" ? item.path.trim() : "";
  const op = typeof item.op === "string" ? item.op : "";
  if (getPathSegments(path).length === 0 || !CONDITION_OPS.has(op)) return null;
  if (hasUnsafePathSegment(path)) return null;
  const needsValue = op === "eq" || op === "neq" || op === "in";
  if (needsValue !== (item.value !== undefined)) return null;
  if (op === "in" && !Array.isArray(item.value)) return null;
  return needsValue
    ? { path, op: op as PayloadRuleCondition["op"], value: item.value }
    : { path, op: op as PayloadRuleCondition["op"] };
}

/**
 * Read a rule's optional `when`. Returns `undefined` for a rule with none, `null` when it is
 * malformed: the caller drops the whole rule, because a conditional rule that lost its condition
 * would apply to every request.
 */
function normalizeWhen(raw: unknown): PayloadRuleCondition[] | undefined | null {
  if (raw === undefined) return undefined;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const conditions = raw.map(normalizeCondition);
  return conditions.every((condition) => condition !== null)
    ? (conditions as PayloadRuleCondition[])
    : null;
}

function conditionHolds(payload: unknown, condition: PayloadRuleCondition): boolean {
  const actual = getValueAtPath(payload, condition.path);
  switch (condition.op) {
    case "exists":
      return actual !== undefined;
    case "missing":
      return actual === undefined;
    case "eq":
      return actual !== undefined && isDeepStrictEqual(actual, condition.value);
    case "neq":
      return actual === undefined || !isDeepStrictEqual(actual, condition.value);
    case "in":
      return (
        actual !== undefined &&
        (condition.value as unknown[]).some((candidate) => isDeepStrictEqual(actual, candidate))
      );
  }
}

function normalizeModelSpecs(value: unknown): PayloadRuleModelSpec[] {
  return toArray<JsonRecord>(value)
    .map((item): PayloadRuleModelSpec | null => {
      const name = typeof item?.name === "string" ? item.name.trim() : "";
      const protocol = typeof item?.protocol === "string" ? item.protocol.trim() : "";
      if (!name) return null;
      return protocol ? { name, protocol } : { name };
    })
    .filter((item): item is PayloadRuleModelSpec => !!item);
}

function normalizeMutationRules(value: unknown): PayloadMutationRule[] {
  return toArray<JsonRecord>(value)
    .map((item): PayloadMutationRule | null => {
      const models = normalizeModelSpecs(item?.models);
      const params = Object.fromEntries(
        Object.entries(toRecord(item?.params)).filter(
          ([pathValue]) => !hasUnsafePathSegment(pathValue)
        )
      );
      const when = normalizeWhen(item?.when);
      if (models.length === 0 || Object.keys(params).length === 0 || when === null) return null;
      return when ? { models, params, when } : { models, params };
    })
    .filter((item): item is PayloadMutationRule => !!item);
}

function normalizeFilterRules(value: unknown): PayloadFilterRule[] {
  return toArray<JsonRecord>(value)
    .map((item): PayloadFilterRule | null => {
      const models = normalizeModelSpecs(item?.models);
      const params = toArray<unknown>(item?.params)
        .map((pathValue) => (typeof pathValue === "string" ? pathValue.trim() : ""))
        .filter((pathValue) => pathValue && !hasUnsafePathSegment(pathValue));
      const when = normalizeWhen(item?.when);
      if (models.length === 0 || params.length === 0 || when === null) return null;
      return when ? { models, params, when } : { models, params };
    })
    .filter((item): item is PayloadFilterRule => !!item);
}

export function normalizePayloadRulesConfig(value: unknown): PayloadRulesConfig {
  const record = toRecord(value);
  const defaultRawLegacy = toArray<JsonRecord>(record["default-raw"]);
  const defaultRaw = [...toArray<JsonRecord>(record.defaultRaw), ...defaultRawLegacy];

  return {
    default: normalizeMutationRules(record.default),
    override: normalizeMutationRules(record.override),
    filter: normalizeFilterRules(record.filter),
    defaultRaw: normalizeMutationRules(defaultRaw),
  };
}

function getPayloadRulesPath() {
  return (
    process.env.OMNIROUTE_PAYLOAD_RULES_PATH ||
    process.env.PAYLOAD_RULES_PATH ||
    path.join(/* turbopackIgnore: true */ process.cwd(), "config", "payloadRules.json")
  );
}

function getPayloadRulesReloadIntervalMs() {
  const parsed = Number.parseInt(process.env.OMNIROUTE_PAYLOAD_RULES_RELOAD_MS || "", 10);
  if (!Number.isFinite(parsed) || parsed < MIN_FILE_CHECK_INTERVAL_MS) {
    return DEFAULT_FILE_CHECK_INTERVAL_MS;
  }
  return parsed;
}

function clearCachedFileConfig() {
  cachedFileConfig = clonePayloadRulesConfig(DEFAULT_PAYLOAD_RULES_CONFIG);
  cachedFileMtimeMs = -1;
}

async function refreshPayloadRulesFileCache(force = false) {
  const filePath = getPayloadRulesPath();
  const now = Date.now();

  if (
    !force &&
    filePath === cachedFilePath &&
    now - lastFileCheckAt < getPayloadRulesReloadIntervalMs()
  ) {
    return;
  }

  if (fileLoadPromise) {
    await fileLoadPromise;
    return;
  }

  fileLoadPromise = (async () => {
    lastFileCheckAt = now;
    cachedFilePath = filePath;

    try {
      const stat = await fs.stat(filePath);
      if (!force && cachedFileMtimeMs === stat.mtimeMs) {
        return;
      }

      const content = await fs.readFile(filePath, "utf-8");
      const parsed = JSON.parse(content);
      cachedFileConfig = normalizePayloadRulesConfig(parsed);
      cachedFileMtimeMs = stat.mtimeMs;
      lastFileErrorSignature = "";
    } catch (error) {
      if ((error as NodeJS.ErrnoException)?.code === "ENOENT") {
        clearCachedFileConfig();
        lastFileErrorSignature = "";
        return;
      }

      const message = error instanceof Error ? error.message : String(error);
      const errorSignature = `${filePath}:${message}`;
      if (errorSignature !== lastFileErrorSignature) {
        console.warn(`[PAYLOAD_RULES] Failed to load ${filePath}: ${message}`);
        lastFileErrorSignature = errorSignature;
      }
    }
  })();

  try {
    await fileLoadPromise;
  } finally {
    fileLoadPromise = null;
  }
}

export function setPayloadRulesConfig(config: unknown) {
  runtimeOverride = normalizePayloadRulesConfig(config);
}

export function clearPayloadRulesConfigOverride() {
  runtimeOverride = null;
}

// #2986: Read the DB-persisted payload rules (the source of truth, written by
// the Settings UI via updateSettings). Used as the fallback when no in-memory
// runtimeOverride is set — e.g. a fresh process before the startup
// applyRuntimeSettings hook ran, or a separate module instance in the
// standalone Next.js build — so saved rules survive a server restart instead of
// silently reverting to the (usually empty) file config.
async function loadPayloadRulesFromSettings(): Promise<PayloadRulesConfig | null> {
  try {
    const { getCachedSettings } = await import("@/lib/db/readCache");
    const settings = (await getCachedSettings()) as { payloadRules?: unknown };
    const raw = settings?.payloadRules;
    if (raw === null || raw === undefined) return null;
    return normalizePayloadRulesConfig(raw);
  } catch {
    return null;
  }
}

export async function getPayloadRulesConfig(options: { forceRefresh?: boolean } = {}) {
  if (runtimeOverride) {
    return clonePayloadRulesConfig(runtimeOverride);
  }

  // #2986: prefer the DB-persisted rules over the file config so a saved
  // configuration survives a restart even when the in-memory override is absent.
  const dbConfig = await loadPayloadRulesFromSettings();
  if (dbConfig) {
    return clonePayloadRulesConfig(dbConfig);
  }

  await refreshPayloadRulesFileCache(options.forceRefresh === true);
  return clonePayloadRulesConfig(cachedFileConfig);
}

function getPathSegments(pathValue: string) {
  return pathValue
    .split(".")
    .map((segment) => segment.trim())
    .filter(Boolean);
}

function isIndexSegment(segment: string) {
  return /^\d+$/.test(segment);
}

// A dot path is walked key by key through plain objects. These names do not address a payload
// field: `__proto__` resolves to Object.prototype, so a write or delete through it changes every
// object in the process.
const UNSAFE_PATH_SEGMENTS = new Set(["__proto__", "constructor", "prototype"]);

function hasUnsafePathSegment(pathValue: string) {
  return getPathSegments(pathValue).some((segment) => UNSAFE_PATH_SEGMENTS.has(segment));
}

function getValueAtPath(payload: unknown, pathValue: string) {
  if (hasUnsafePathSegment(pathValue)) return undefined;
  const segments = getPathSegments(pathValue);
  let cursor: unknown = payload;

  for (const segment of segments) {
    if (cursor == null) return undefined;
    if (Array.isArray(cursor)) {
      if (!isIndexSegment(segment)) return undefined;
      cursor = cursor[Number(segment)];
      continue;
    }
    if (typeof cursor !== "object") return undefined;
    cursor = (cursor as JsonRecord)[segment];
  }

  return cursor;
}

// A rule param segment that is exactly `*` addresses every element of the array at that point,
// e.g. `input.*.encrypted_content`. It is a wildcard only where the payload holds an array: on a
// plain object it is still an ordinary key, so a field literally named `*` keeps working. `when`
// conditions read one value and do not expand it.
const ARRAY_WILDCARD_SEGMENT = "*";

type PathBranch = { segments: string[]; cursor: unknown };

/**
 * The concrete paths a rule param addresses in `payload`, in index order. A path without a `*`
 * segment is returned unchanged. A `*` that meets an array yields one path per element; when more
 * segments follow, elements that are not objects or arrays are skipped, because nothing inside a
 * scalar can be addressed. A `*` that meets a missing value or a scalar yields nothing, so a write
 * through it never creates the array.
 */
function resolveRulePaths(payload: unknown, pathValue: string): string[] {
  const segments = getPathSegments(pathValue);
  if (!segments.includes(ARRAY_WILDCARD_SEGMENT)) return [pathValue];

  let branches: PathBranch[] = [{ segments: [], cursor: payload }];
  segments.forEach((segment, position) => {
    const hasMoreSegments = position < segments.length - 1;
    const next: PathBranch[] = [];
    for (const branch of branches) {
      const { cursor } = branch;
      if (segment === ARRAY_WILDCARD_SEGMENT && Array.isArray(cursor)) {
        cursor.forEach((element, index) => {
          if (hasMoreSegments && (element === null || typeof element !== "object")) return;
          next.push({ segments: [...branch.segments, String(index)], cursor: element });
        });
        continue;
      }
      if (segment === ARRAY_WILDCARD_SEGMENT && (cursor === null || typeof cursor !== "object")) {
        continue;
      }
      next.push({
        segments: [...branch.segments, segment],
        cursor: getValueAtPath(cursor, segment),
      });
    }
    branches = next;
  });

  // Segments come from splitting on "." and are already trimmed, so the join is exact.
  return branches.map((branch) => branch.segments.join("."));
}

/** Writes `value` at every path the param addresses that is still missing. True if any written. */
function setMissingValues(payload: JsonRecord, pathValue: string, value: unknown) {
  let wrote = false;
  for (const target of resolveRulePaths(payload, pathValue)) {
    if (getValueAtPath(payload, target) !== undefined) continue;
    if (setValueAtPath(payload, target, value)) wrote = true;
  }
  return wrote;
}

/** Writes `value` at every path the param addresses. True if any written. */
function setValues(payload: JsonRecord, pathValue: string, value: unknown) {
  let wrote = false;
  for (const target of resolveRulePaths(payload, pathValue)) {
    if (setValueAtPath(payload, target, value)) wrote = true;
  }
  return wrote;
}

/** Removes every path the param addresses. True if anything was removed. */
function unsetValues(payload: JsonRecord, pathValue: string) {
  let removed = false;
  // Last first: removing an array element shifts the elements after it, never those before.
  for (const target of resolveRulePaths(payload, pathValue).reverse()) {
    if (unsetValueAtPath(payload, target)) removed = true;
  }
  return removed;
}

// The leaf segment names that carry the Gemini 3.x string thinking level
// (both camelCase and snake_case spellings). We match ONLY the level, not the
// `thinkingConfig` container: a rule that writes the whole container object, or
// that writes the deprecated numeric `thinkingBudget` directly, is the operator
// stating exactly what they want on the wire and must be left untouched.
const THINKING_LEVEL_SEGMENTS = new Set(["thinkingLevel", "thinking_level"]);

/**
 * True when a rule path targets the Gemini 3.x string thinking level — e.g.
 * `generationConfig.thinkingConfig.thinkingLevel` or a top-level `thinkingLevel`
 * — AND the value being written is a non-empty string. Writing a level into a
 * body that also carries the deprecated numeric `thinkingBudget` would leave
 * BOTH fields on the upstream payload; Google's 3.x guidance deprecates the
 * numeric budget, so we drop it (see dropDeprecatedThinkingBudget). A null /
 * empty level (an operator "disable thinking" override) is NOT a level, so it
 * must not trigger the drop.
 */
function isThinkingLevelWrite(pathValue: string, value: unknown): boolean {
  if (typeof value !== "string" || value.trim() === "") return false;
  return getPathSegments(pathValue).some((segment) => THINKING_LEVEL_SEGMENTS.has(segment));
}

/**
 * Strip the deprecated numeric `thinkingBudget` from a payload's Gemini
 * generationConfig after a rule wrote a thinking level. Scoped: only touches
 * payloads that actually carry `generationConfig.thinkingConfig.thinkingBudget`.
 */
function dropDeprecatedThinkingBudget(payload: JsonRecord): void {
  const gc = payload.generationConfig as JsonRecord | undefined;
  const gcSnake = payload.generation_config as JsonRecord | undefined;
  for (const container of [gc, gcSnake]) {
    const tc =
      container && typeof container === "object"
        ? ((container.thinkingConfig ?? container.thinking_config) as JsonRecord | undefined)
        : undefined;
    if (tc && typeof tc === "object" && "thinkingBudget" in tc) {
      delete tc.thinkingBudget;
    }
  }
}

function setValueAtPath(payload: JsonRecord, pathValue: string, value: unknown): boolean {
  if (hasUnsafePathSegment(pathValue)) return false;
  const segments = getPathSegments(pathValue);
  if (segments.length === 0) return false;

  let cursor: unknown = payload;
  for (let index = 0; index < segments.length - 1; index++) {
    const segment = segments[index];
    const nextSegment = segments[index + 1];
    const nextIsIndex = isIndexSegment(nextSegment);

    if (Array.isArray(cursor)) {
      const arrayIndex = Number(segment);
      if (!Number.isInteger(arrayIndex)) return false;
      if (cursor[arrayIndex] == null || typeof cursor[arrayIndex] !== "object") {
        cursor[arrayIndex] = nextIsIndex ? [] : {};
      }
      cursor = cursor[arrayIndex];
      continue;
    }

    if (!cursor || typeof cursor !== "object") return false;

    const recordCursor = cursor as JsonRecord;
    if (
      recordCursor[segment] == null ||
      typeof recordCursor[segment] !== "object" ||
      (Array.isArray(recordCursor[segment]) && !nextIsIndex) ||
      (!Array.isArray(recordCursor[segment]) && nextIsIndex)
    ) {
      recordCursor[segment] = nextIsIndex ? [] : {};
    }

    cursor = recordCursor[segment];
  }

  const lastSegment = segments.at(-1)!;
  if (Array.isArray(cursor)) {
    const arrayIndex = Number(lastSegment);
    if (!Number.isInteger(arrayIndex)) return false;
    cursor[arrayIndex] = cloneValue(value);
    return true;
  }

  if (!cursor || typeof cursor !== "object") return false;
  (cursor as JsonRecord)[lastSegment] = cloneValue(value);
  return true;
}

function unsetValueAtPath(payload: JsonRecord, pathValue: string) {
  if (hasUnsafePathSegment(pathValue)) return false;
  const segments = getPathSegments(pathValue);
  if (segments.length === 0) return false;

  let cursor: unknown = payload;
  for (let index = 0; index < segments.length - 1; index++) {
    const segment = segments[index];
    if (Array.isArray(cursor)) {
      if (!isIndexSegment(segment)) return false;
      cursor = cursor[Number(segment)];
      continue;
    }
    if (!cursor || typeof cursor !== "object") return false;
    cursor = (cursor as JsonRecord)[segment];
  }

  const lastSegment = segments.at(-1)!;
  if (Array.isArray(cursor)) {
    if (!isIndexSegment(lastSegment)) return false;
    const arrayIndex = Number(lastSegment);
    if (arrayIndex < 0 || arrayIndex >= cursor.length) return false;
    cursor.splice(arrayIndex, 1);
    return true;
  }

  if (!cursor || typeof cursor !== "object") return false;
  if (!Object.hasOwn(cursor, lastSegment)) return false;
  delete (cursor as JsonRecord)[lastSegment];
  return true;
}

function parseDefaultRawValue(value: unknown) {
  if (typeof value !== "string") return value;

  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function matchesProtocol(specProtocol: string | undefined, protocols: string[]) {
  if (!specProtocol) return true;
  const normalizedProtocol = specProtocol.trim().toLowerCase();
  return protocols.some((protocol) => protocol.trim().toLowerCase() === normalizedProtocol);
}

function matchesModelSpec(model: string, protocols: string[], spec: PayloadRuleModelSpec) {
  return matchesProtocol(spec.protocol, protocols) && wildcardMatch(model, spec.name);
}

function matchesRule(model: string, protocols: string[], specs: PayloadRuleModelSpec[]) {
  return specs.some((spec) => matchesModelSpec(model, protocols, spec));
}

/** Model match plus the optional `when` conditions, evaluated on the payload as it is now. */
function ruleApplies(
  rule: { models: PayloadRuleModelSpec[]; when?: PayloadRuleCondition[] },
  model: string,
  protocols: string[],
  payload: JsonRecord
) {
  return (
    matchesRule(model, protocols, rule.models) &&
    (rule.when ?? []).every((condition) => conditionHolds(payload, condition))
  );
}

function toPayloadRuleProtocols(value: string | string[]) {
  const protocols = Array.isArray(value) ? value : [value];
  return [...new Set(protocols.map((protocol) => protocol.trim()).filter(Boolean))];
}

export function resolvePayloadRuleProtocols({
  provider,
  targetFormat,
}: {
  provider?: string | null;
  targetFormat?: string | null;
}) {
  const protocols = new Set<string>();

  if (provider) protocols.add(provider);
  if (targetFormat) protocols.add(targetFormat);
  if (targetFormat === "openai-responses" || targetFormat === "openai-response") {
    protocols.add("openai");
  }
  if (targetFormat === "antigravity") {
    protocols.add("gemini");
  }

  return [...protocols];
}

export function applyPayloadRules(
  payload: JsonRecord,
  model: string,
  protocol: string | string[],
  rules: PayloadRulesConfig
) {
  const normalizedPayload = cloneValue(payload);
  const protocols = toPayloadRuleProtocols(protocol);
  const applied: AppliedPayloadRule[] = [];

  for (const rule of rules.default) {
    if (!ruleApplies(rule, model, protocols, normalizedPayload)) continue;
    for (const [pathValue, rawValue] of Object.entries(rule.params)) {
      if (!setMissingValues(normalizedPayload, pathValue, rawValue)) continue;
      applied.push({ type: "default", path: pathValue, value: cloneValue(rawValue) });
      // Gemini 3.x: a rule-injected thinking level supersedes the deprecated
      // numeric thinkingBudget (see isThinkingLevelWrite).
      if (isThinkingLevelWrite(pathValue, rawValue)) {
        dropDeprecatedThinkingBudget(normalizedPayload);
      }
    }
  }

  for (const rule of rules.defaultRaw) {
    if (!ruleApplies(rule, model, protocols, normalizedPayload)) continue;
    for (const [pathValue, rawValue] of Object.entries(rule.params)) {
      const parsedValue = parseDefaultRawValue(rawValue);
      if (!setMissingValues(normalizedPayload, pathValue, parsedValue)) continue;
      applied.push({ type: "default-raw", path: pathValue, value: cloneValue(parsedValue) });
      if (isThinkingLevelWrite(pathValue, parsedValue)) {
        dropDeprecatedThinkingBudget(normalizedPayload);
      }
    }
  }

  for (const rule of rules.override) {
    if (!ruleApplies(rule, model, protocols, normalizedPayload)) continue;
    for (const [pathValue, rawValue] of Object.entries(rule.params)) {
      if (!setValues(normalizedPayload, pathValue, rawValue)) continue;
      applied.push({ type: "override", path: pathValue, value: cloneValue(rawValue) });
      if (isThinkingLevelWrite(pathValue, rawValue)) {
        dropDeprecatedThinkingBudget(normalizedPayload);
      }
    }
  }

  for (const rule of rules.filter) {
    if (!ruleApplies(rule, model, protocols, normalizedPayload)) continue;
    for (const pathValue of rule.params) {
      if (!unsetValues(normalizedPayload, pathValue)) continue;
      applied.push({ type: "filter", path: pathValue });
    }
  }

  return { payload: normalizedPayload, applied };
}

/** Selection has no translated payload for evaluating a matching rule's conditions. */
export async function hasModelChangingPayloadRules(provider: string, model: string) {
  const rules = await getPayloadRulesConfig();
  const protocols = [provider, "openai", "openai-responses", "openai-response"];
  const touchesModel = (path: string) => getPathSegments(path)[0] === "model";
  return (
    rules.override.some(
      (rule) =>
        matchesRule(model, protocols, rule.models) && Object.keys(rule.params).some(touchesModel)
    ) ||
    rules.filter.some(
      (rule) => matchesRule(model, protocols, rule.models) && rule.params.some(touchesModel)
    )
  );
}

export async function applyConfiguredPayloadRules(
  payload: JsonRecord,
  model: string,
  protocol: string | string[]
) {
  const rules = await getPayloadRulesConfig();
  // The default configuration has no rules. The caller already owns its
  // isolated per-attempt body, and cloning its entire input/history here would
  // double peak memory before the provider has even serialized the request.
  if (
    rules.default.length === 0 &&
    rules.defaultRaw.length === 0 &&
    rules.override.length === 0 &&
    rules.filter.length === 0
  ) {
    return { payload, applied: [] as AppliedPayloadRule[] };
  }
  return applyPayloadRules(payload, model, protocol, rules);
}

export function resetPayloadRulesConfigForTests() {
  runtimeOverride = null;
  cachedFilePath = "";
  cachedFileMtimeMs = -1;
  lastFileCheckAt = 0;
  fileLoadPromise = null;
  lastFileErrorSignature = "";
  cachedFileConfig = clonePayloadRulesConfig(DEFAULT_PAYLOAD_RULES_CONFIG);
}

import { registerRuntimeSectionAppliers } from "../../src/lib/config/runtimeSectionBridge.ts";
registerRuntimeSectionAppliers({
  applyPayloadRules: (rules) => {
    if (rules === null || rules === undefined) clearPayloadRulesConfigOverride();
    else setPayloadRulesConfig(rules);
  },
});
