// Defensive shims for tool calls whose strict-schema fields can be malformed
// by upstream models (e.g. MiMo emitting empty objects/strings instead of
// arrays for Capy's submit_pr_review).
//
// Applied on the assembled OpenAI tool-call arguments after streaming, just
// before they are re-emitted as a single Claude input_json_delta.
//
// To add a new shim: register a (input) => input transformer in TOOL_SHIMS
// keyed by the tool name. The transformer must accept arbitrary input and
// return a JSON-safe value.

type ToolSchema = Record<string, unknown>;
type ShimFn = (input: unknown, schema?: ToolSchema) => unknown;

function coerceToArray(v: unknown): unknown[] {
  if (Array.isArray(v)) return v;
  if (v == null) return [];
  if (typeof v === "string") {
    if (v === "") return [];
    try {
      const parsed = JSON.parse(v);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  // Plain object or other non-array → empty
  return [];
}

// Claude Code's Read tool caps `limit` at 2000 lines per call. Non-Anthropic models
// (GPT-5.5, DeepSeek …) occasionally emit absurd values (e.g. `limit: 25999999999999999`)
// that Claude Code rejects, causing a retry loop that wastes tokens. Clamp here.
const READ_MAX_LIMIT = 2000;

// `pages` is only meaningful for PDFs and only as `"N"` or `"N-M"` (1-based).
// Reference: claude-code-tools docs + upstream decolua/9router#1144.
function isValidPdfPagesArg(filePath: unknown, pages: unknown): boolean {
  return (
    typeof filePath === "string" &&
    filePath.toLowerCase().endsWith(".pdf") &&
    typeof pages === "string" &&
    /^\d+(?:-\d+)?$/.test(pages)
  );
}

const READ_PATH_KEYS = ["file_path", "filePath", "path"] as const;

/** Exact spelling wins; restored Claude tool names may differ only in case. */
export function findToolCallSchema(
  name: string,
  schemas?: ReadonlyMap<string, unknown> | null
): ToolSchema | undefined {
  const exact = schemas?.get(name);
  if (exact) return exact as ToolSchema;
  for (const [key, schema] of schemas ?? []) {
    if (key.toLowerCase() === name.toLowerCase()) return schema as ToolSchema;
  }
  return undefined;
}

/** The selected identity of one tool call, as the lifecycle published it. */
export type ToolCallSelection = { name: string; namespace?: string; wireName?: string };

/**
 * Resolve a schema by the wire name the request declared. A namespaced tool's selected
 * `name` is only its leaf, which can collide with a flat tool of the same name, so the
 * leaf is never used when the request declared a namespace.
 */
export function findToolCallSchemaFor(
  selection: ToolCallSelection,
  schemas?: ReadonlyMap<string, unknown> | null
): ToolSchema | undefined {
  if (selection.wireName) return findToolCallSchema(selection.wireName, schemas);
  if (selection.namespace) return undefined;
  return findToolCallSchema(selection.name, schemas);
}

function sanitizeFilePathArg(args: Record<string, unknown>, schema?: ToolSchema): void {
  const properties = schema?.properties;
  const declared =
    properties && typeof properties === "object" && !Array.isArray(properties)
      ? READ_PATH_KEYS.filter((key) => Object.prototype.hasOwnProperty.call(properties, key))
      : [];
  const isPath = (value: unknown): value is string => typeof value === "string" && value.length > 0;
  // Prefer the client's valid declared field over a conflicting upstream alias.
  const path = [...declared, ...READ_PATH_KEYS].map((key) => args[key]).find(isPath);
  if (!path) return;
  if (declared.length > 0) {
    for (const key of READ_PATH_KEYS) {
      if (declared.includes(key)) {
        if (!isPath(args[key])) args[key] = path;
      } else {
        delete args[key];
      }
    }
    return;
  }
  // No recognizable client path schema: mirror the resolved path into file_path and filePath,
  // and drop the `path` alias.
  args.file_path = path;
  args.filePath = path;
  if (typeof args.path === "string") delete args.path;
}

function sanitizeReadArgs(args: Record<string, unknown>, schema?: ToolSchema): void {
  sanitizeFilePathArg(args, schema);
  // Coerce numeric-string limit/offset (some non-Anthropic models stringify everything).
  if (typeof args.limit === "string" && /^\d+$/.test(args.limit)) {
    args.limit = Number(args.limit);
  }
  if (typeof args.offset === "string" && /^-?\d+$/.test(args.offset)) {
    args.offset = Number(args.offset);
  }

  if (typeof args.limit === "number") {
    // Read into a local: assigning back to `args.limit` (declared `unknown`) resets the
    // `typeof` narrowing, so the second comparison would no longer see a number. The two
    // branches are mutually exclusive (READ_MAX_LIMIT is 2000), so testing the original
    // value keeps the behavior identical.
    const limit = args.limit;
    if (limit > READ_MAX_LIMIT) args.limit = READ_MAX_LIMIT;
    if (limit < 1) delete args.limit;
  }
  if (typeof args.offset === "number" && args.offset < 0) args.offset = 0;

  if (
    "pages" in args &&
    !isValidPdfPagesArg(args.file_path ?? args.filePath ?? args.path, args.pages)
  ) {
    delete args.pages;
  }
}

const asRecord = (v: unknown): Record<string, unknown> | null =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null;

/**
 * Declared JSON-Schema types of one value schema, following `anyOf` / `oneOf` branches.
 * Strict clients describe optional scalars as unions (`anyOf: [{type:"integer"},{type:"null"}]`),
 * so reading only `type` misses every branch and no coercion ever fires.
 */
function declaredTypes(schema: unknown): string[] {
  const record = asRecord(schema);
  if (!record) return [];
  const types: string[] = [];
  const add = (value: unknown): void => {
    if (typeof value === "string") {
      if (!types.includes(value)) types.push(value);
      return;
    }
    if (Array.isArray(value)) for (const entry of value) add(entry);
  };
  add(record.type);
  const ownTypes = ownDeclaredTypes(record);
  for (const key of ["anyOf", "oneOf"]) {
    const branches = record[key];
    if (!Array.isArray(branches)) continue;
    for (const branch of branches) {
      const branchTypes = declaredTypes(branch);
      // A branch with no readable `type` (`const`, `enum`, `$ref`, a bare shape) may accept a
      // string, so a field that declares no type of its own cannot be coerced as if string
      // were excluded. When the field itself says `object`/`array`, branches that only add
      // constraints (`required`, `properties`) leave that declared type in force.
      if (branchTypes.length === 0 && ownTypes.length === 0) add("string");
      for (const type of branchTypes) add(type);
    }
  }
  return types;
}

// Declared `type` of one schema node, ignoring its `anyOf` / `oneOf` branches.
function ownDeclaredTypes(record: Record<string, unknown>): string[] {
  const own = record.type;
  if (typeof own === "string") return [own];
  return Array.isArray(own)
    ? own.filter((entry): entry is string => typeof entry === "string")
    : [];
}

// A schema with no explicit `type` but a `properties` / `items` shape is treated as
// object / array, as the pre-union code did.
function untypedKindMatches(record: Record<string, unknown>, kind: string): boolean {
  return kind === "object" ? record.properties !== undefined : record.items !== undefined;
}

function collectKindSchemas(schema: unknown, kind: string, out: Record<string, unknown>[]): void {
  const record = asRecord(schema);
  if (!record) return;
  const ownTypes = ownDeclaredTypes(record);
  if (ownTypes.includes(kind) || (ownTypes.length === 0 && untypedKindMatches(record, kind))) {
    out.push(record);
    return;
  }
  for (const key of ["anyOf", "oneOf"]) {
    const branches = record[key];
    if (!Array.isArray(branches)) continue;
    for (const branch of branches) collectKindSchemas(branch, kind, out);
  }
}

// The one schema node describing `kind`, or undefined when a union offers several branches
// of that kind. A discriminator (`const` / `enum`) decides which branch applies, so without
// reading it a value must be preserved instead of coerced against the wrong branch.
function schemaForKind(schema: unknown, kind: string): Record<string, unknown> | undefined {
  const matches: Record<string, unknown>[] = [];
  collectKindSchemas(schema, kind, matches);
  return matches.length === 1 ? matches[0] : undefined;
}

// The gate runs per streamed chunk, so a schema's verdict is cached on the schema object.
const repairableSchemaCache = new WeakMap<ToolSchema, boolean>();

/**
 * True when the schema declares any parameter a tool call can carry: a string value may hold
 * leaked wrapper tags, and a non-string value may arrive stringified. A tool without a schema
 * has no property to walk, so only a registered shim opts it in.
 */
function declaresRepairableProperty(schema: ToolSchema | undefined): boolean {
  if (!schema || typeof schema !== "object") return false;
  const cached = repairableSchemaCache.get(schema);
  if (cached !== undefined) return cached;
  const props = asRecord(schema.properties);
  const repairable = Object.keys(props ?? {}).length > 0;
  repairableSchemaCache.set(schema, repairable);
  return repairable;
}

// Wrapper/delimiter tags some upstream models leak into JSON string values. Only these
// exact shapes are stripped, and only when they touch the start or the end of the value.
// A wrapper is removed as a pair: its closing tag is stripped only when the matching opening
// tag was removed from the start of the same value, so legitimate text ending in a closing
// tag (e.g. `<parameter name="timeout">30</parameter>`) stays byte-identical. Delimiter
// tokens (`<|...|>`) have no pair and are stripped at either edge. Every quantifier is
// bounded so the edge checks stay linear on hostile input, and the longest tag
// (`</parameter ...>`) is 93 characters, so a bounded tail window holds any tag.
const LEAKED_TAG_SOURCE =
  "<(?:value#[0-9A-Za-z_-]{1,64}|arg_value|parameter=[^<>]{1,64})>" +
  "|</(?:value#[0-9A-Za-z_-]{1,64}|arg_value|parameter(?:\\s{0,16}=[^<>]{0,64})?)>" +
  "|<\\|(?:tool_call|tool_calls_section_begin|tool_calls_section_end|eot_id)\\|>";
const LEADING_LEAKED_TAG_PATTERN = new RegExp(`^\\s*(${LEAKED_TAG_SOURCE})`);
const TRAILING_LEAKED_TAG_PATTERN = new RegExp(`(${LEAKED_TAG_SOURCE})$`);
const TRAILING_TAG_WINDOW = 128;

type LeakedTag = { side: "open" | "close" | "delimiter"; kind: string };

// Classify one matched leaked tag and its pairing key. Wrapper pairs share a kind
// (`value#<id>`, `arg_value`, `parameter`); delimiter tokens are symmetric.
function classifyLeakedTag(tag: string): LeakedTag {
  if (tag.startsWith("<|")) return { side: "delimiter", kind: "delimiter" };
  if (tag.startsWith("</")) {
    if (tag.startsWith("</value#")) return { side: "close", kind: `value#${tag.slice(8, -1)}` };
    if (tag === "</arg_value>") return { side: "close", kind: "arg_value" };
    return { side: "close", kind: "parameter" };
  }
  if (tag.startsWith("<value#")) return { side: "open", kind: `value#${tag.slice(7, -1)}` };
  if (tag === "<arg_value>") return { side: "open", kind: "arg_value" };
  return { side: "open", kind: "parameter" };
}

function removeLeadingLeakedTags(
  value: string,
  openCounts: Map<string, number>
): { stripped: string; removed: boolean } {
  let stripped = value;
  let removed = false;
  // The leading check is anchored, so each pass reads only the bounded tag at the start.
  for (;;) {
    const match = LEADING_LEAKED_TAG_PATTERN.exec(stripped);
    if (!match) break;
    const tag = classifyLeakedTag(match[1]);
    if (tag.side === "close") break;
    if (tag.side === "open") openCounts.set(tag.kind, (openCounts.get(tag.kind) ?? 0) + 1);
    stripped = stripped.slice(match[0].length);
    removed = true;
  }
  return { stripped: removed ? stripped.trimStart() : stripped, removed };
}

function removeTrailingLeakedTags(
  value: string,
  openCounts: Map<string, number>
): { stripped: string; removed: boolean } {
  let tail = value.trimEnd();
  let removed = false;
  // The trailing check inspects only a bounded tail window, so stacked trailing tags peel
  // in O(window) each instead of rescanning the whole remaining prefix on every pass.
  for (;;) {
    const window = tail.slice(-TRAILING_TAG_WINDOW);
    const match = TRAILING_LEAKED_TAG_PATTERN.exec(window);
    if (!match) break;
    const tag = classifyLeakedTag(match[1]);
    if (tag.side === "open") break;
    if (tag.side === "close") {
      const remaining = openCounts.get(tag.kind) ?? 0;
      if (remaining === 0) break;
      openCounts.set(tag.kind, remaining - 1);
    }
    tail = tail.slice(0, tail.length - window.length + match.index).trimEnd();
    removed = true;
  }
  return { stripped: tail, removed };
}

/**
 * Strip the known leaked wrapper/delimiter tags from the edges of one string argument value.
 * Wrapper pairs keep the text they wrap; bare delimiter tokens disappear. A closing tag is
 * removed only when its matching opening tag was removed from the start of this value.
 * Only tags touching an edge are removed, and whitespace is trimmed only at an edge where a
 * tag was removed (linear trimStart/trimEnd). A value that stripping would empty is kept
 * as it was, so a search for `<parameter=name>` stays intact.
 */
function stripLeakedWrapperTags(value: string): string {
  if (!value.includes("<")) return value;
  const openCounts = new Map<string, number>();
  const leading = removeLeadingLeakedTags(value, openCounts);
  const trailing = removeTrailingLeakedTags(leading.stripped, openCounts);
  const result = trailing.removed ? trailing.stripped : leading.stripped;
  return result === "" && value !== "" ? value : result;
}

function skipListSeparators(inner: string, start: number): number {
  let index = start;
  while (index < inner.length && (inner[index] === "," || /\s/.test(inner[index]))) index++;
  return index;
}

const LIST_ESCAPES: Record<string, string> = {
  n: "\n",
  r: "\r",
  t: "\t",
  b: "\b",
  f: "\f",
  "\\": "\\",
  "'": "'",
  '"': '"',
  "/": "/",
};

// Decode one backslash escape; an unsupported escape rejects the list conversion.
function readListEscape(inner: string, index: number): { text: string; next: number } | null {
  const marker = inner[index + 1];
  if (marker === undefined) return null;
  if (marker === "u") {
    const hex = inner.slice(index + 2, index + 6);
    if (!/^[0-9a-fA-F]{4}$/.test(hex)) return null;
    return { text: String.fromCharCode(parseInt(hex, 16)), next: index + 6 };
  }
  const text = LIST_ESCAPES[marker];
  return text !== undefined ? { text, next: index + 2 } : null;
}

function readQuotedItem(inner: string, start: number): { value: string; next: number } | null {
  const quote = inner[start];
  if (quote !== "'" && quote !== '"') return null;
  let index = start + 1;
  let value = "";
  while (index < inner.length && inner[index] !== quote) {
    if (inner[index] !== "\\") {
      value += inner[index];
      index++;
      continue;
    }
    const escaped = readListEscape(inner, index);
    if (!escaped) return null;
    value += escaped.text;
    index = escaped.next;
  }
  if (index >= inner.length) return null;
  return { value, next: index + 1 };
}

/**
 * Split a `['a', 'b']` list a model wrote with single quotes (JSON rejects it).
 * Returns null when the text is not such a list.
 */
function parseSingleQuotedList(inner: string): string[] | null {
  const items: string[] = [];
  let index = 0;
  while (index < inner.length) {
    index = skipListSeparators(inner, index);
    if (index >= inner.length) break;
    const item = readQuotedItem(inner, index);
    if (!item) return null;
    items.push(item.value);
    index = item.next;
  }
  return items.length > 0 ? items : null;
}

/**
 * Coerce a plain-text value into the array the schema expects: `"a, b"` → `["a", "b"]`,
 * `"a"` → `["a"]`, `""` → `[]`. Returns undefined when the text is not array-shaped, so
 * a value shaped like another JSON type is left for the caller.
 */
function coerceStringToArray(value: string): unknown[] | undefined {
  if (value === "") return [];
  const text = value.trim();
  if (!text) return undefined;
  // `null` is a null token, not a list item: leave it as the text it is.
  if (text === "null") return undefined;
  if (text.startsWith("[")) {
    if (!text.endsWith("]")) return undefined;
    return parseSingleQuotedList(text.slice(1, -1)) ?? undefined;
  }
  if (text.startsWith("{") || text.startsWith('"')) return undefined;
  const items = text
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
  return items.length > 0 ? items : undefined;
}

// A numeric literal longer than this is not a value a model meant to send; the bound also
// keeps the pattern linear on hostile input (AGENTS.md: no overlapping unbounded repetition).
const MAX_NUMERIC_TEXT_LENGTH = 64;
// The integer part and its optional fraction are disjoint (`\d+` then `.`), so a digit run
// that does not end the text backtracks in O(1) per position instead of O(n).
const NUMERIC_TEXT_PATTERN = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;

function coerceStringToNumber(text: string, types: string[]): number | undefined {
  if (!types.includes("integer") && !types.includes("number")) return undefined;
  if (text.length > MAX_NUMERIC_TEXT_LENGTH || !NUMERIC_TEXT_PATTERN.test(text)) return undefined;
  const parsed = Number(text);
  if (!Number.isFinite(parsed)) return undefined;
  if (types.includes("integer") && Number.isSafeInteger(parsed)) return parsed;
  if (!types.includes("number")) return undefined;
  // A whole number outside the safe-integer range is rounded by `Number()`; leave the text
  // as it is instead of sending a different value.
  if (Number.isInteger(parsed) && !Number.isSafeInteger(parsed)) return undefined;
  return parsed;
}

/**
 * Coerce a stringified scalar the schema expects: `"5"` → 5, `"2.5"` → 2.5, `"true"` → true,
 * `"null"` → null. Returns undefined when no declared type matches the text.
 */
function coerceStringToScalar(value: string, types: string[]): unknown {
  const text = value.trim();
  if (!text) return undefined;
  if (text === "null") return types.includes("null") ? null : undefined;
  if (text === "true" || text === "false") {
    return types.includes("boolean") ? text === "true" : undefined;
  }
  return coerceStringToNumber(text, types);
}

// Decode a string only when the schema says array/object (and never string) and the
// text parses to that type; undefined means "leave the string as it is".
function decodeStructuredString(value: string, types: string[]): unknown {
  const wantArray = types.includes("array");
  const wantObject = types.includes("object");
  if (types.includes("string") || !(wantArray || wantObject)) return undefined;
  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch {
    return undefined;
  }
  return (Array.isArray(parsed) ? wantArray : asRecord(parsed) !== null && wantObject)
    ? parsed
    : undefined;
}

// Repair one string value against its schema; unchanged strings come back as they are.
function repairStringValue(value: string, schema: unknown, changed: { v: boolean }): unknown {
  const stripped = stripLeakedWrapperTags(value);
  if (stripped !== value) {
    changed.v = true;
    value = stripped;
  }
  const types = declaredTypes(schema);
  if (types.length === 0 || types.includes("string")) return value;

  const decoded = decodeStructuredString(value, types);
  if (decoded !== undefined) {
    changed.v = true;
    return repairValue(decoded, schema, changed);
  }

  const scalar = coerceStringToScalar(value, types);
  if (scalar !== undefined) {
    changed.v = true;
    return scalar;
  }

  if (types.includes("array")) {
    const items = coerceStringToArray(value);
    if (items !== undefined) {
      changed.v = true;
      return repairValue(items, schema, changed);
    }
  }
  return value;
}

// True for an empty string the schema wants as an array (and never as a string).
function isEmptyArrayArgument(value: unknown, schema: unknown): boolean {
  if (value !== "") return false;
  const types = declaredTypes(schema);
  return types.includes("array") && !types.includes("string");
}

// Repair one value against its schema; anything else comes back unchanged. `changed.v` records a repair.
function repairValue(value: unknown, schema: unknown, changed: { v: boolean }): unknown {
  if (typeof value === "string") return repairStringValue(value, schema, changed);
  if (Array.isArray(value)) {
    const items = asRecord(schemaForKind(schema, "array")?.items);
    return items ? value.map((v) => repairValue(v, items, changed)) : value;
  }
  const obj = asRecord(value);
  const objectSchema = schemaForKind(schema, "object");
  const props = asRecord(objectSchema?.properties);
  if (!obj || !props) return value;
  const required = Array.isArray(objectSchema?.required) ? objectSchema.required : [];
  const out: Record<string, unknown> = { ...obj };
  for (const key of Object.keys(props)) {
    if (!Object.prototype.hasOwnProperty.call(out, key)) continue;
    const propSchema = props[key];
    if (isEmptyArrayArgument(out[key], propSchema)) {
      // An empty string where the schema expects an array: omit an optional argument (as
      // the model meant) and keep a required one as the empty array it meant.
      changed.v = true;
      if (required.includes(key)) out[key] = [];
      else delete out[key];
      continue;
    }
    out[key] = repairValue(out[key], propSchema, changed);
  }
  return out;
}

/**
 * Repair tool arguments that a model sent as JSON-in-a-string (e.g. `"tags":"[\"a\"]"`).
 * Strict clients reject those. A whole-arguments string is unwrapped once; then each
 * value is decoded only where the declared schema says array/object. Returns `raw`
 * byte for byte when there is no schema, no repair, or any doubt.
 */
export function repairToolArguments(raw: string, schema?: ToolSchema): string {
  if (!schema || !raw) return raw;
  const changed = { v: false };
  let value: unknown;
  try {
    value = JSON.parse(raw);
    if (typeof value === "string") {
      value = JSON.parse(value);
      if (asRecord(value) === null) return raw;
      changed.v = true;
    }
  } catch {
    return raw;
  }
  const repaired = repairValue(value, schema, changed);
  return changed.v ? JSON.stringify(repaired) : raw;
}

const TOOL_SHIMS: Record<string, ShimFn> = {
  // Claude Code Read rejects bad params and retries — wasting tokens with non-Anthropic
  // models that emit oversized limits, negative offsets, stringified numbers, or stray
  // `pages` on non-PDF files. Buffer and emit one cleaned JSON delta so the client never
  // sees the bad fields. See `sanitizeReadArgs` for the per-field rules.
  Read: (input, schema) => {
    if (typeof input !== "object" || input === null || Array.isArray(input)) return input;
    const patched = { ...(input as Record<string, unknown>) };
    sanitizeReadArgs(patched, schema);
    return patched;
  },
  submit_pr_review: (input) => {
    if (typeof input !== "object" || input === null || Array.isArray(input)) return input;
    const patched = { ...(input as Record<string, unknown>) };
    for (const key of ["functionalChanges", "findings"]) {
      patched[key] = coerceToArray(patched[key]);
    }
    return patched;
  },
};

function resolveToolCallShim(name: string | undefined | null): ShimFn | undefined {
  if (typeof name !== "string" || !name) return undefined;
  if (Object.prototype.hasOwnProperty.call(TOOL_SHIMS, name)) return TOOL_SHIMS[name];
  const lower = name.toLowerCase();
  for (const [key, fn] of Object.entries(TOOL_SHIMS)) {
    if (key.toLowerCase() === lower) return fn;
  }
  return undefined;
}

/** True for registered shims, or when `schema` declares wrongly-typed parameters to repair. */
export function hasToolCallShim(name: string | undefined | null, schema?: ToolSchema): boolean {
  return Boolean(resolveToolCallShim(name)) || declaresRepairableProperty(schema);
}

/** True when the schema declares parameters the schema-only repair can walk. */
export function hasToolCallSchemaRepair(schema?: ToolSchema): boolean {
  return declaresRepairableProperty(schema);
}

/**
 * Apply the schema repair and the registered shim to a tool call's already-parsed
 * arguments. The Claude XML/DSML calls never hold JSON text, so they enter here instead of
 * `applyToolCallShimToBuffer`. Returns `value` itself when nothing needed repair.
 */
export function applyToolCallShimToValue(
  name: string | undefined | null,
  value: unknown,
  schema?: ToolSchema
): unknown {
  if (!hasToolCallShim(name, schema)) return value;
  const base = repairToolCallValue(value, schema);
  const shim = resolveToolCallShim(name);
  return shim ? shim(base, schema) : base;
}

type ParsedToolJson = { parsed: unknown; unwrapped: boolean };

// Parse a tool call's JSON arguments text; a stringified JSON object is decoded once, as the
// buffer entry point does. Returns null when the text is not a JSON object value.
function parseToolCallJson(raw: string): ParsedToolJson | null {
  try {
    const outer: unknown = JSON.parse(raw);
    if (typeof outer !== "string") return { parsed: outer, unwrapped: false };
    const inner: unknown = JSON.parse(outer);
    if (asRecord(inner) === null) return null;
    return { parsed: inner, unwrapped: true };
  } catch {
    return null;
  }
}

// Serialize a repaired value, keeping the original text when the value is unchanged (a
// registered shim clones its input even when it changed nothing).
function serializeRepaired(
  original: unknown,
  patched: unknown,
  raw: string,
  unwrapped: boolean
): string {
  if (!unwrapped && patched === original) return raw;
  const serialized = JSON.stringify(patched);
  return !unwrapped && serialized === JSON.stringify(original) ? raw : serialized;
}

/**
 * Repair a tool call's JSON arguments text without ever losing it: text that is not a JSON
 * value (a stream cut mid-call) comes back byte for byte, and untouched text stays as is.
 */
export function applyToolCallShimToJson(
  name: string | undefined | null,
  raw: string,
  schema?: ToolSchema
): string {
  if (!raw || !hasToolCallShim(name, schema)) return raw;
  const decoded = parseToolCallJson(raw);
  if (!decoded) return raw;
  const patched = applyToolCallShimToValue(name, decoded.parsed, schema);
  return serializeRepaired(decoded.parsed, patched, raw, decoded.unwrapped);
}

/**
 * Schema-only repair of an already-parsed tool-call value for the Responses path. The
 * registered Claude Code tool shims (Read's `limit` clamp, `submit_pr_review` arrays) are
 * keyed by leaf name and belong to the Claude path only, so a Responses tool named `read`
 * or `submit_pr_review` gets the schema repair and nothing else.
 */
export function repairToolCallValue(value: unknown, schema?: ToolSchema): unknown {
  if (!declaresRepairableProperty(schema)) return value;
  const changed = { v: false };
  const repaired = repairValue(value, schema, changed);
  return changed.v ? repaired : value;
}

/** Schema-only repair of a tool call's JSON arguments text for the Responses path. */
export function repairToolCallJson(raw: string, schema?: ToolSchema): string {
  if (!raw || !declaresRepairableProperty(schema)) return raw;
  const decoded = parseToolCallJson(raw);
  if (!decoded) return raw;
  const patched = repairToolCallValue(decoded.parsed, schema);
  return serializeRepaired(decoded.parsed, patched, raw, decoded.unwrapped);
}

/**
 * Apply the registered shim for a tool call's raw assembled arguments string.
 * Returns a stringified JSON value safe to emit as input_json_delta.partial_json.
 * If the buffer is unparseable, returns the empty-object JSON `{}` after applying
 * the shim with `{}` as input (so required arrays still get injected).
 */
export function applyToolCallShimToBuffer(name: string, raw: string, schema?: ToolSchema): string {
  const shim = resolveToolCallShim(name);
  // An empty buffer is a zero-argument call: it must still be a JSON object, never "".
  if (!shim) return raw ? repairToolArguments(raw, schema) : "{}";
  raw = repairToolArguments(raw, schema);

  let parsed: unknown;
  try {
    parsed = raw && raw.length > 0 ? JSON.parse(raw) : {};
  } catch {
    parsed = {};
  }

  const patched = shim(parsed, schema);
  return JSON.stringify(patched);
}

// Exposed for unit tests only.
export const __test = { coerceToArray, TOOL_SHIMS };
