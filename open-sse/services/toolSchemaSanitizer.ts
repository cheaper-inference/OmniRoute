/**
 * Sanitize OpenAI-format tool definitions for strict upstream JSON Schema
 * validators (e.g. Moonshot AI behind opencode-go/kimi-k2.6).
 *
 * The concrete bug this was written for: ForgeCode emits enum schemas like
 *   { type: "string", enum: ["a", "b", "c", null], nullable: true }
 * for nullable optional fields. Lenient providers (Z.AI / GLM) accept the null
 * entry; Moonshot rejects with
 *   "At path 'properties.X.enum': enum value (<nil>) does not match any type
 *    in [string]"
 * before the request reaches the model.
 *
 * The fix is to strip null/undefined from `enum` arrays. Everything else here
 * is defensive hygiene: ensures `parameters` is always a valid object schema,
 * filters `required[]` to keys that exist in `properties`, and normalizes a
 * few other shapes that strict validators tend to reject.
 */

const MAX_RECURSION_DEPTH = 32;

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function hasOwn(obj: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function keepOpaqueObjectSchemasOpen(schema: Record<string, unknown>): void {
  const explicitAdditionalProperties = hasOwn(schema, "additionalProperties");
  if (explicitAdditionalProperties) return;

  const properties = schema.properties;
  const isObjectSchema = schema.type === "object" || isPlainObject(properties);
  if (!isObjectSchema) return;

  if (properties === undefined) {
    schema.properties = {};
    schema.additionalProperties = true;
  } else if (isPlainObject(properties) && Object.keys(properties).length === 0) {
    schema.additionalProperties = true;
  }
}

function sanitizeSchema(value: unknown, depth = 0): Record<string, unknown> {
  if (depth > MAX_RECURSION_DEPTH) return {};
  if (!isPlainObject(value)) return {};

  const result: Record<string, unknown> = {};

  for (const [k, v] of Object.entries(value)) {
    if (v === null || v === undefined) continue;

    if (k === "properties" && isPlainObject(v)) {
      const cleaned: Record<string, unknown> = {};
      for (const [pk, pv] of Object.entries(v)) {
        if (isPlainObject(pv)) {
          cleaned[pk] = sanitizeSchema(pv, depth + 1);
        } else if (typeof pv === "boolean") {
          // JSON Schema 2019 boolean form: `true` (anything) / `false` (nothing).
          // Preserve as-is; Moonshot accepts these.
          cleaned[pk] = pv;
        } else {
          cleaned[pk] = {};
        }
      }
      result[k] = cleaned;
    } else if (k === "items") {
      // Recurse into items if it's a single schema. Tuple-form (array) is
      // valid JSON Schema but rejected by Moonshot; coerce to single schema.
      if (Array.isArray(v)) {
        const firstObject = v.find(isPlainObject);
        result[k] = firstObject ? sanitizeSchema(firstObject, depth + 1) : {};
      } else if (isPlainObject(v)) {
        result[k] = sanitizeSchema(v, depth + 1);
      }
    } else if (k === "anyOf" || k === "oneOf" || k === "allOf") {
      // Moonshot recursively validates inside `anyOf` (confirmed empirically),
      // so we must descend to strip null-in-enum etc. `oneOf`/`allOf` aren't
      // currently validated by Moonshot but are recursed for symmetry/defense.
      if (Array.isArray(v)) {
        result[k] = v.map((s) => (isPlainObject(s) ? sanitizeSchema(s, depth + 1) : {}));
      }
    } else if (k === "additionalProperties") {
      // Moonshot recursively validates the schema form of additionalProperties
      // (confirmed empirically). The boolean form is also valid JSON Schema.
      if (isPlainObject(v)) {
        result[k] = sanitizeSchema(v, depth + 1);
      } else if (typeof v === "boolean") {
        result[k] = v;
      }
    } else if (k === "enum" && Array.isArray(v)) {
      // The actual fix: strip null/undefined entries that ForgeCode adds for
      // nullable optional fields.
      result[k] = v.filter((e) => e !== null && e !== undefined);
    } else if (k === "required" && Array.isArray(v)) {
      result[k] = v.filter((r) => typeof r === "string");
    } else {
      result[k] = v;
    }
  }

  if (Array.isArray(result.required) && isPlainObject(result.properties)) {
    const validKeys = new Set(Object.keys(result.properties));
    result.required = (result.required as string[]).filter((r) => validKeys.has(r));
  }

  keepOpaqueObjectSchemasOpen(result);

  return result;
}

/**
 * OpenAI's Responses API strict validator requires the ROOT parameters schema to
 * declare `type: "object"` explicitly. Clients like the Codex app emit
 * `type: null` (rejected upstream as: schema must be a JSON Schema of
 * 'type: "object"', got 'type: null' — issue #6359). sanitizeSchema drops the
 * null, so at the root we re-add the mandatory "object". Combinator roots
 * (anyOf/oneOf/allOf) are left alone — injecting a sibling `type` would change
 * their meaning — and explicit root types are preserved as-is.
 */
function ensureRootObjectType(schema: Record<string, unknown>): void {
  if (hasOwn(schema, "type")) return;
  if (hasOwn(schema, "anyOf") || hasOwn(schema, "oneOf") || hasOwn(schema, "allOf")) return;
  schema.type = "object";
  if (!isPlainObject(schema.properties)) {
    schema.properties = {};
    if (!hasOwn(schema, "additionalProperties")) schema.additionalProperties = true;
  }
}

function normalizeParameters(parameters: unknown): unknown {
  if (isPlainObject(parameters)) {
    const sanitized = sanitizeSchema(parameters);
    ensureRootObjectType(sanitized);
    return sanitized;
  }
  if (parameters === null || parameters === undefined) {
    return { type: "object", properties: {}, additionalProperties: true };
  }
  return { type: "object", properties: {}, additionalProperties: true };
}

export function sanitizeOpenAITool(tool: unknown): unknown {
  if (!isPlainObject(tool)) return tool;
  const t = { ...tool };

  if (isPlainObject(t.function)) {
    // Chat Completions format: { type: "function", function: { name, parameters } }
    const f = { ...t.function };
    f.parameters = normalizeParameters(f.parameters);
    t.function = f;
  } else if (t.type === "function") {
    // Responses API format: { type: "function", name, parameters } — no `function`
    // wrapper. /v1/responses requests reach chatCore in this shape and are only
    // unwrapped later by the request translator, so we have to sanitize here too.
    t.parameters = normalizeParameters(t.parameters);
  }

  return t;
}

export function sanitizeOpenAITools(tools: unknown[]): unknown[] {
  return tools.map(sanitizeOpenAITool);
}

/**
 * Whether an anyOf branch can be flattened into the root object schema: a
 * plain object without a `$ref` whose declared `type` (when present) admits
 * "object" — absent, `"object"`, or a type array containing "object".
 * Branches that fail (a `$ref`, `type: "string"`, …) keep the `anyOf`
 * untouched instead of being merged into a wider object schema.
 */
function objectCompatibleBranch(branch: unknown): boolean {
  if (!isPlainObject(branch)) return false;
  if (hasOwn(branch, "$ref")) return false;
  const type = branch.type;
  return (
    type === undefined || type === "object" || (Array.isArray(type) && type.includes("object"))
  );
}

function applyAnyOfBranch(merged: Record<string, unknown>, branch: unknown): void {
  if (!isPlainObject(branch)) return;
  if (isPlainObject(branch.properties)) {
    // `merged.properties` is the merge's own copy. First definition wins: a property already
    // declared by the root or an earlier branch is never overwritten by a later branch.
    const properties = merged.properties as Record<string, unknown>;
    for (const [key, value] of Object.entries(branch.properties)) {
      if (!hasOwn(properties, key)) properties[key] = value;
    }
  }
  if (branch.additionalProperties !== undefined && merged.additionalProperties === undefined) {
    merged.additionalProperties = branch.additionalProperties;
  }
  if (branch.type === "object" && merged.type === undefined) {
    merged.type = "object";
  }
}

/**
 * `anyOf` means "any one branch", so a flattened schema may only require what EVERY
 * branch requires: the intersection of the branches' `required` lists. A branch without
 * `required` requires nothing, which empties the intersection.
 */
function intersectBranchRequired(branches: unknown[]): string[] {
  let common: string[] | null = null;
  for (const branch of branches) {
    const required = new Set(
      isPlainObject(branch) && Array.isArray(branch.required)
        ? (branch.required as unknown[]).filter((r): r is string => typeof r === "string")
        : []
    );
    common = common === null ? [...required] : common.filter((r) => required.has(r));
  }
  return common ?? [];
}

function mergeRootAnyOfBranches(
  parameters: Record<string, unknown>,
  branches: unknown[]
): Record<string, unknown> {
  const merged = { ...parameters };
  delete merged.anyOf;
  if (branches.some((branch) => isPlainObject(branch) && isPlainObject(branch.properties))) {
    // Copied once for all the branches: a copy per branch is quadratic.
    merged.properties = { ...(isPlainObject(merged.properties) ? merged.properties : {}) };
  }
  for (const branch of branches) applyAnyOfBranch(merged, branch);
  const rootRequired = Array.isArray(parameters.required) ? (parameters.required as string[]) : [];
  const required = [...new Set([...rootRequired, ...intersectBranchRequired(branches)])];
  if (required.length > 0) {
    const validKeys = isPlainObject(merged.properties)
      ? new Set(Object.keys(merged.properties))
      : null;
    merged.required = validKeys ? required.filter((r) => validKeys.has(r)) : required;
  } else {
    delete merged.required;
  }
  if (merged.type === undefined) merged.type = "object";
  return merged;
}

export function flattenOpenAIToolRootAnyOf(tools: unknown): unknown {
  if (!Array.isArray(tools)) return tools;
  return tools.map((tool) => {
    if (!isPlainObject(tool)) return tool;

    const next = { ...tool };
    const fn = isPlainObject(next.function) ? { ...next.function } : next;
    if (!isPlainObject(fn.parameters) || !hasOwn(fn.parameters, "anyOf")) return tool;

    const branches = fn.parameters.anyOf;
    if (!Array.isArray(branches) || branches.length === 0) return tool;
    if (!branches.every(objectCompatibleBranch)) return tool;

    fn.parameters = mergeRootAnyOfBranches(fn.parameters, branches);
    if (fn !== next) next.function = fn;
    return next;
  });
}

// ─── Per-target schema fixes ────────────────────────────────────────────────
// sanitizeOpenAITool above runs for every target. The functions below are called only by the
// executor of a target that rejects the shape; every other target keeps its schema as it is.

type JsonRecord = Record<string, unknown>;

const SCHEMA_MAP_SLOTS = ["properties", "patternProperties", "$defs", "definitions"];
const SCHEMA_SLOTS = [
  "anyOf",
  "oneOf",
  "allOf",
  "prefixItems",
  "items",
  "additionalProperties",
  "propertyNames",
  "contains",
  "not",
];

/** Rewrite the parameter schema of every tool (Chat, Responses or Anthropic shape). */
function mapToolSchemas(tools: unknown, fn: (schema: JsonRecord) => JsonRecord): unknown {
  if (!Array.isArray(tools)) return tools;
  return tools.map((tool) => {
    if (!isPlainObject(tool)) return tool;
    if (isPlainObject(tool.function) && isPlainObject(tool.function.parameters)) {
      return { ...tool, function: { ...tool.function, parameters: fn(tool.function.parameters) } };
    }
    for (const key of ["parameters", "input_schema"]) {
      if (isPlainObject(tool[key])) return { ...tool, [key]: fn(tool[key] as JsonRecord) };
    }
    return tool;
  });
}

/** Rebuild a schema bottom-up: `visit` gets every sub-schema after its children. */
function walkSchema(node: unknown, visit: (n: JsonRecord) => JsonRecord, depth = 0): unknown {
  if (!isPlainObject(node) || depth > MAX_RECURSION_DEPTH) return node;
  const out: JsonRecord = { ...node };
  const next = (child: unknown) => walkSchema(child, visit, depth + 1);
  for (const key of SCHEMA_MAP_SLOTS) {
    const map = out[key];
    if (isPlainObject(map)) {
      out[key] = Object.fromEntries(Object.entries(map).map(([name, s]) => [name, next(s)]));
    }
  }
  for (const key of SCHEMA_SLOTS) {
    if (Array.isArray(out[key])) out[key] = (out[key] as unknown[]).map(next);
    else if (isPlainObject(out[key])) out[key] = next(out[key]);
  }
  return visit(out);
}

const walkTools = (tools: unknown, visit: (n: JsonRecord) => JsonRecord) =>
  mapToolSchemas(tools, (schema) => walkSchema(schema, visit) as JsonRecord);

/** xAI answers 400 to a root `anyOf`/`oneOf` tool schema: merge it into one object. */
export function flattenXaiRootUnions(tools: unknown): unknown {
  const rootOneOfAsAnyOf = mapToolSchemas(tools, (schema) => {
    if (!Array.isArray(schema.oneOf) || hasOwn(schema, "anyOf")) return schema;
    const { oneOf, ...rest } = schema;
    return { ...rest, anyOf: oneOf };
  });
  return flattenOpenAIToolRootAnyOf(rootOneOfAsAnyOf);
}

/**
 * xAI's Responses validator also answers 400 to `pattern` and `format` keywords and to enum
 * values with a slash (a model id such as `org/model`). They are dropped, so the schema is
 * only less strict. Used on the Responses path only.
 */
export function sanitizeXaiToolSchemas(tools: unknown): unknown {
  return walkTools(flattenXaiRootUnions(tools), (node) => {
    const { pattern: _pattern, format: _format, ...rest } = node;
    const slash = (v: unknown) => typeof v === "string" && v.includes("/");
    if (Array.isArray(rest.enum) && rest.enum.some(slash)) delete rest.enum;
    return rest;
  });
}

const MAX_REF_DEPTH = 8;
// How deep inlining goes into the JSON: walkSchema stops at MAX_RECURSION_DEPTH schema levels, and one
// schema level is up to two JSON levels (`properties`, then the name). A deeper `$ref` stays.
const MAX_REF_WALK_DEPTH = 2 * MAX_RECURSION_DEPTH;
// The only `type` values a cut reference copies from its target; any other string would be repeated
// once per reference.
const JSON_TYPE_NAMES = new Set("array boolean integer null number object string".split(" "));
// Total size of the definitions one schema may expand. Depth alone is not a bound: a definition
// that refers five times to the next one still expands to 5^8 copies.
const MAX_REF_EXPANSION_BYTES = 100_000;
// Work bound: nodes visited while expanding references, per schema and in total for one request.
// A schema that runs out is returned unexpanded.
const MAX_SCHEMA_NODES = 50_000;
const MAX_REQUEST_NODES = 100_000;
// Size bound: the bytes of the targets one schema may measure, refused ones included. A listed key
// counts too, so keys are listed at most this often plus the width of one object.
const MAX_SCHEMA_MEASURED_BYTES = 200_000;
// The same two totals for all the tools of one request: many small schemas multiply a per-schema cap.
const MAX_REQUEST_EXPANSION_BYTES = 4 * MAX_REF_EXPANSION_BYTES;
const MAX_REQUEST_MEASURED_BYTES = 4 * MAX_SCHEMA_MEASURED_BYTES;
const OUT_OF_NODES = Symbol("schema node budget");
const DEFINITION_POINTER = /^#\/(\$defs|definitions)\/([^/]+)/;

// An array index in a pointer: `0`, or digits without a leading zero. `Number()` also reads "+1", "01" or "1e0".
const ARRAY_INDEX = /^(0|[1-9][0-9]*)$/;

const decodePointerToken = (token: string) => token.replace(/~1/g, "/").replace(/~0/g, "~");

/** The value a local JSON Pointer (`#`, `#/$defs/a`, `#/$defs/a/properties/b`) points at. */
function resolveLocalPointer(root: JsonRecord, ref: string): unknown {
  if (ref !== "#" && !ref.startsWith("#/")) return undefined;
  let node: unknown = root;
  for (const token of ref.split("/").slice(1).map(decodePointerToken)) {
    if (Array.isArray(node)) node = ARRAY_INDEX.test(token) ? node[Number(token)] : undefined;
    else if (isPlainObject(node) && hasOwn(node, token)) node = node[token];
    else return undefined;
  }
  return node;
}

/** Every string `$ref` in a value. It keeps its own stack, so any depth is fine, and visits each object once. */
function collectLocalRefs(value: unknown): string[] {
  const refs: string[] = [];
  const pending: unknown[] = [value];
  const seen = new WeakSet<object>();
  while (pending.length > 0) {
    const node = pending.pop();
    if (typeof node !== "object" || node === null || seen.has(node)) continue;
    seen.add(node);
    if (isPlainObject(node) && typeof node.$ref === "string") refs.push(node.$ref);
    for (const child of Object.values(node)) pending.push(child);
  }
  return refs;
}

/** The `$defs` / `definitions` entry a local reference names, or null when it names none. */
function definitionEntry(
  ref: string,
  buckets: JsonRecord
): { bucket: string; name: string; value: unknown } | null {
  const match = DEFINITION_POINTER.exec(ref);
  const defs = match ? buckets[match[1]] : undefined;
  if (!match || !isPlainObject(defs)) return null;
  const name = decodePointerToken(match[2]);
  return hasOwn(defs, name) ? { bucket: match[1], name, value: defs[name] } : null;
}

/**
 * Drop `$defs` / `definitions`, except the entries a `$ref` that is still in the schema points at
 * (and, in turn, the entries those entries need).
 */
function keepReferencedDefinitions(resolved: JsonRecord): JsonRecord {
  const { $defs, definitions, ...out } = resolved;
  const buckets: JsonRecord = { $defs, definitions };
  // Sets, not objects: assigning `kept.__proto__` adds no key, so that name would be queued for ever.
  const kept: Record<string, Set<string>> = { $defs: new Set(), definitions: new Set() };
  const pending: unknown[] = [out];
  while (pending.length > 0) {
    for (const ref of collectLocalRefs(pending.pop())) {
      const entry = definitionEntry(ref, buckets);
      if (!entry || kept[entry.bucket].has(entry.name)) continue;
      kept[entry.bucket].add(entry.name);
      pending.push(entry.value);
    }
  }
  for (const [bucket, names] of Object.entries(kept)) {
    if (names.size === 0) continue;
    const entries = Object.entries(buckets[bucket] as JsonRecord);
    out[bucket] = Object.fromEntries(entries.filter(([name]) => names.has(name)));
  }
  return out;
}

/**
 * The inlined target with the siblings of its `$ref` on top. A sibling `properties` and `required`
 * add to the target's instead of replacing them; a property both define must satisfy both.
 */
function withRefSiblings(target: JsonRecord, siblings: JsonRecord): JsonRecord {
  const out: JsonRecord = { ...target, ...siblings };
  if (isPlainObject(target.properties) && isPlainObject(siblings.properties)) {
    const properties: JsonRecord = { ...target.properties };
    for (const [name, schema] of Object.entries(siblings.properties)) {
      properties[name] = hasOwn(properties, name) ? { allOf: [properties[name], schema] } : schema;
    }
    out.properties = properties;
  }
  if (Array.isArray(target.required) && Array.isArray(siblings.required)) {
    out.required = [...new Set([...target.required, ...siblings.required])];
  }
  return out;
}

/** What `$ref` inlining did: nodes visited and bytes measured. A caller may pass one to read them. */
export interface RefWork {
  visited: number;
  measured: number;
}

/** What is left for the rest of the request; every schema takes from it. */
interface RefBudget {
  nodes: number;
  bytes: number;
  measured: number;
}

interface RefSpend {
  /** Bytes of the expansions taken, and the most this schema may take. */
  bytes: number;
  maxBytes: number;
  /** Bytes counted while sizing targets, the refused ones too, and the most this schema may count. */
  measured: number;
  maxMeasured: number;
  /** Size of each target, by the object: any text that points at it costs one measurement. */
  costs: WeakMap<object, number>;
}

/** The bytes a node adds to its JSON text; its children go on `pending`, only while `room` lasts. */
function sizeOfNode(node: unknown, pending: unknown[], room: number): number {
  if (typeof node !== "object" || node === null) {
    return typeof node === "string" ? Math.min(node.length + 2, room + 1) : String(node).length;
  }
  let size = 2;
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length && size <= room; i++, size++) pending.push(node[i]);
    return size;
  }
  const keys = Object.keys(node);
  for (let i = 0; i < keys.length && size <= room; i++) {
    size += keys[i].length + 4;
    pending.push((node as JsonRecord)[keys[i]]);
  }
  // Listing the keys costs every one of them, so each is charged, past `room` too.
  return Math.max(Math.min(size, room + 1), keys.length);
}

/**
 * About the bytes of the JSON text of `value`. Counting stops once the size passes `limit`. The result
 * is then about `limit + 1`, or more when the last object listed has more keys than that: the work is
 * bounded by `limit` and that one object, not by the size of `value`.
 */
function sizeUpTo(value: unknown, limit: number): number {
  let size = 0;
  const pending: unknown[] = [value];
  while (pending.length > 0 && size <= limit) {
    size += sizeOfNode(pending.pop(), pending, limit - size);
  }
  return size;
}

/**
 * Whether the target may be expanded under the depth and byte caps; when it may, its size is
 * counted. The cheap checks come first. A target is measured once per schema, by the object, and
 * the measuring stops at what is left of the expansion cap; every byte and listed key counted, also
 * for a target that is then refused, comes off a total per schema and per request, so refused
 * references do bounded work.
 */
function takeRefBudget(spent: RefSpend, target: JsonRecord, active: JsonRecord[]): boolean {
  if (active.includes(target) || active.length >= MAX_REF_DEPTH) return false;
  if (spent.bytes >= spent.maxBytes) return false;
  let cost = spent.costs.get(target);
  if (cost === undefined) {
    const room = Math.min(spent.maxBytes - spent.bytes, spent.maxMeasured - spent.measured);
    if (room <= 0) return false;
    const size = sizeUpTo(target, room);
    spent.measured += size;
    // Over the room: the room only shrinks, so this target is refused from now on.
    spent.costs.set(target, (cost = size > room ? Infinity : size));
  }
  if (spent.bytes + cost > spent.maxBytes) return false;
  spent.bytes += cost;
  return true;
}

/**
 * Inline local `$ref`s. A cycle, a chain longer than MAX_REF_DEPTH, or a reference past the total
 * expansion budget is cut to a bare type; so is a reference to the root (always a cycle) or to a
 * place outside `$defs` / `definitions`. A reference that cannot be inlined (its target is not
 * an object schema) stays, together with the definition it points at. A schema that needs more
 * than the node budget is returned as it came.
 */
function inlineLocalRefs(root: JsonRecord, budget: RefBudget, work: RefWork): JsonRecord {
  const limit = Math.min(MAX_SCHEMA_NODES, budget.nodes);
  // Not JSON.stringify: it overflows the stack on a very deep schema.
  if (limit <= 0 || collectLocalRefs(root).length === 0) return root;
  const DATA_KEYS = new Set(["enum", "const", "default", "examples", "required"]);
  const spent: RefSpend = {
    bytes: 0,
    maxBytes: Math.min(MAX_REF_EXPANSION_BYTES, budget.bytes),
    measured: 0,
    maxMeasured: Math.min(MAX_SCHEMA_MEASURED_BYTES, budget.measured),
    costs: new WeakMap(),
  };
  let visited = 0;
  const resolve = (node: unknown, active: JsonRecord[], depth: number): unknown => {
    if (++visited > limit) throw OUT_OF_NODES;
    if (depth > MAX_REF_WALK_DEPTH) return node;
    if (Array.isArray(node)) return node.map((n) => resolve(n, active, depth + 1));
    if (!isPlainObject(node)) return node;
    if (typeof node.$ref === "string") {
      const { $ref: ref, ...siblings } = node as JsonRecord & { $ref: string };
      const target = resolveLocalPointer(root, ref);
      if (!isPlainObject(target)) return node;
      const type = JSON_TYPE_NAMES.has(target.type as string) ? target.type : "object";
      const bare = { type, ...siblings };
      if (ref === "#" || !DEFINITION_POINTER.test(ref)) return bare;
      if (!takeRefBudget(spent, target, active)) return bare;
      const inlined = resolve(target, [...active, target], depth) as JsonRecord;
      return withRefSiblings(inlined, siblings);
    }
    return Object.fromEntries(
      Object.entries(node).map(([k, v]) => [
        k,
        DATA_KEYS.has(k) ? v : resolve(v, active, depth + 1),
      ])
    );
  };
  try {
    return keepReferencedDefinitions(resolve(root, [], 0) as JsonRecord);
  } catch (error) {
    if (error !== OUT_OF_NODES) throw error;
    return root;
  } finally {
    budget.nodes -= Math.min(visited, limit);
    budget.bytes -= spent.bytes;
    budget.measured -= spent.measured;
    work.visited += Math.min(visited, limit);
    work.measured += spent.measured;
  }
}

const jsonTypeOf = (v: unknown): string =>
  v === null
    ? "null"
    : Array.isArray(v)
      ? "array"
      : typeof v === "number" && Number.isInteger(v)
        ? "integer"
        : typeof v;

/**
 * Nullable type arrays: drop "null"; several types left become a union of single types. Beside an
 * `anyOf` of its own the union goes into `allOf`, so both restrictions stay.
 */
function splitTypeArray(out: JsonRecord): void {
  if (!Array.isArray(out.type)) return;
  const types = out.type.filter((t) => typeof t === "string" && t !== "null");
  delete out.type;
  if (types.length === 1) out.type = types[0];
  else if (types.length > 1) {
    const union = types.map((type) => ({ type }));
    if (!hasOwn(out, "anyOf")) out.anyOf = union;
    else out.allOf = [...(Array.isArray(out.allOf) ? out.allOf : []), { anyOf: union }];
  }
}

/** The branch an enum value goes in: its own type, "number" for an integer under a listed "number". */
function enumBranchType(value: unknown, listed: Set<string> | null): string | null {
  const kind = jsonTypeOf(value);
  if (!listed || listed.has(kind)) return kind;
  return kind === "integer" && listed.has("number") ? "number" : null;
}

/**
 * Mixed-type enums: one enum branch per value type. Beside a `type`, scalar or array, a branch takes
 * the type it lists for its values (an integer fits "number") and a value no listed type admits is
 * dropped, since it could never validate.
 */
function splitMixedEnum(out: JsonRecord, listedTypes: string[] | null): void {
  const values = Array.isArray(out.enum) ? out.enum : [];
  if (hasOwn(out, "anyOf") || new Set(values.map(jsonTypeOf)).size < 2) return;
  // A Set and `push`: a scan of the type list and a copy of the branch per value are quadratic.
  const listed = listedTypes && new Set(listedTypes);
  const branches = new Map<string, unknown[]>();
  for (const value of values) {
    const type = enumBranchType(value, listed);
    if (!type) continue;
    if (!branches.has(type)) branches.set(type, []);
    branches.get(type)?.push(value);
  }
  if (branches.size === 0) return;
  if (branches.size === 1) {
    const [[type, only]] = [...branches];
    Object.assign(out, { type, enum: only });
    return;
  }
  out.anyOf = [...branches].map(([type, enumValues]) => ({ type, enum: enumValues }));
  delete out.enum;
  delete out.type;
}

function normalizeKimiNode(node: JsonRecord): JsonRecord {
  const out: JsonRecord = { ...node };
  // Tuples: `items: [a, b]` / `prefixItems` become one item schema.
  if (Array.isArray(out.items)) out.items = out.items.find(isPlainObject) ?? {};
  delete out.prefixItems;
  delete out.additionalItems;
  const listedTypes = Array.isArray(out.type)
    ? out.type.filter((t): t is string => typeof t === "string" && t !== "null")
    : typeof out.type === "string"
      ? [out.type]
      : null;
  splitMixedEnum(out, listedTypes);
  splitTypeArray(out);
  return out;
}

/**
 * Kimi / Moonshot reject mixed-type enums, nullable type arrays, tuples and recursive `$ref`s
 * (Kimi Code 2.9.0 rewrites the same shapes). A union beside a parent `type` is left as it is:
 * executor-kimi.test.ts pins that shape. Only the Kimi and Moonshot executors call this.
 *
 * The `allOf` written here (a `$ref` with siblings, a type array beside an `anyOf`) was not checked
 * against the live Kimi or Moonshot API. Kimi Code's own normalizer, which it applies to the tool schemas
 * it sends to its Kimi provider, also writes an `allOf` for a `$ref` with assertion siblings
 * (`combineRefWithSiblings`) and for a parent constraint beside an `anyOf`/`oneOf`
 * (`wrapParentConstraintsAroundUnions`): `packages/core/src/llm/builtin/provider/kimi/schema.ts` in
 * github.com/MoonshotAI/kimi-code, version 2.9.0.
 */
export function normalizeKimiToolSchemas(
  tools: unknown,
  work: RefWork = { visited: 0, measured: 0 }
): unknown {
  const budget: RefBudget = {
    nodes: MAX_REQUEST_NODES,
    bytes: MAX_REQUEST_EXPANSION_BYTES,
    measured: MAX_REQUEST_MEASURED_BYTES,
  };
  return mapToolSchemas(
    tools,
    (schema) => walkSchema(inlineLocalRefs(schema, budget, work), normalizeKimiNode) as JsonRecord
  );
}

function normalizeOpenAINode(node: JsonRecord): JsonRecord {
  const { propertyNames: _propertyNames, ...rest } = node;
  const only = Array.isArray(rest.allOf) && rest.allOf.length === 1 ? rest.allOf[0] : null;
  if (!isPlainObject(only) || Object.keys(only).length !== 1 || typeof only.$ref !== "string") {
    return rest;
  }
  // A node that already has its own $ref keeps it: promoting the allOf entry would replace it.
  if (hasOwn(rest, "$ref")) return rest;
  const { allOf: _allOf, ...withoutAllOf } = rest;
  return { ...withoutAllOf, $ref: only.$ref };
}

/**
 * OpenAI rejects `propertyNames`, and the one-entry `allOf: [{ $ref }]` that Zod 4 emits for a
 * recursive schema. `propertyNames` is dropped; the wrapper becomes a direct `$ref`, which
 * validates the same. The OpenAI and Codex targets only.
 */
export function normalizeOpenAIToolSchema(schema: unknown): unknown {
  return walkSchema(schema, normalizeOpenAINode);
}

export function normalizeOpenAIToolSchemas(tools: unknown): unknown {
  return walkTools(tools, normalizeOpenAINode);
}

/** The same fix on a whole request body; a body without `tools` is returned as is. */
export function normalizeOpenAIBodyToolSchemas<T>(body: T): T {
  const tools = (body as JsonRecord | null)?.tools;
  return Array.isArray(tools) ? { ...body, tools: normalizeOpenAIToolSchemas(tools) } : body;
}
