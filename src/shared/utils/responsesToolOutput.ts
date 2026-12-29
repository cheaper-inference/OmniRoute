/**
 * Text inside the tool results of a Responses API `input[]`.
 *
 * A Responses tool result is an item of its own: its payload sits on `output` (or, for the
 * hosted tools, on `results` / `outputs`) and never on `content`, where Chat Completions and
 * Claude carry theirs.
 */

type JsonRecord = Record<string, unknown>;

// Hosted tools whose own call item carries the result.
const HOSTED_RESULT_FIELDS: Readonly<Record<string, readonly string[]>> = {
  mcp_call: ["output", "error"],
  file_search_call: ["results"],
  code_interpreter_call: ["outputs"],
};

const PART_NAME = /^\w{1,64}$/;

// Where image, file and encrypted parts carry their bytes.
const BYTE_FIELDS = new Set([
  "image_url",
  "file_url",
  "url",
  "file_data",
  "data",
  "b64_json",
  "encrypted_content",
]);
const BASE64_DATA_URL = /^data:[\w.+/-]{0,128};base64,/;
const MIN_BLOB_LENGTH = 256;
// Searched for, not matched to the end: a greedy match over megabytes overflows the regex stack.
const NOT_BLOB = /[^\w+/=.:;,%&?#~-]/;
// Nothing deeper can go upstream: JSON.stringify runs out of stack long before this.
const MAX_DEPTH = 100_000;

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function resultFields(item: JsonRecord): readonly string[] {
  if (typeof item.type !== "string") return [];
  if (item.type.endsWith("_output")) return ["output"];
  return Object.hasOwn(HOSTED_RESULT_FIELDS, item.type) ? HOSTED_RESULT_FIELDS[item.type] : [];
}

/** A part name, or the bytes of an image, a file or an encrypted part. Everything else is text. */
function isOpaqueValue(key: string, value: string): boolean {
  if (key === "type") return PART_NAME.test(value);
  if (!BYTE_FIELDS.has(key) || NOT_BLOB.test(value)) return false;
  return value.length >= MIN_BLOB_LENGTH || BASE64_DATA_URL.test(value);
}

/**
 * Codex wraps a custom tool result as the JSON string `{"output": "...", "metadata": ...}`, and
 * the translator hands the model the inner text, so the wrapper is opened and the scan reads that
 * same text.
 */
function openCustomToolWrapper(item: JsonRecord): JsonRecord {
  const { type, output } = item;
  if (type !== "custom_tool_call_output" || typeof output !== "string") return item;
  if (!output.trimStart().startsWith("{")) return item;
  try {
    const parsed: unknown = JSON.parse(output);
    return isRecord(parsed) && typeof parsed.output === "string" ? { type, output: parsed } : item;
  } catch {
    return item;
  }
}

/** An array or an object being read, and the position of its next child. */
interface Cursor {
  key: string;
  /** Null for an array, whose items go under its own key. */
  keys: string[] | null;
  source: Record<string | number, unknown>;
  length: number;
  next: number;
}

function openCursor(key: string, value: unknown): Cursor | null {
  if (value === null || typeof value !== "object") return null;
  const keys = Array.isArray(value) ? null : Object.keys(value);
  const length = keys ? keys.length : (value as unknown[]).length;
  return length > 0 ? { key, keys, source: value as Cursor["source"], length, next: 0 } : null;
}

function addText(key: string, value: string, contents: string[]): void {
  if (value && !isOpaqueValue(key, value)) contents.push(value);
}

/** Append the strings inside `root`, in payload order. Iterative: nesting depth costs no stack. */
function collectText(field: string, root: unknown, contents: string[]): void {
  const open: Array<Cursor | null> = [openCursor(field, [root])];
  // Every open cursor has a child left to read.
  for (let cursor = open.pop(); cursor; cursor = open.pop()) {
    const index = cursor.next++;
    if (cursor.next < cursor.length) open.push(cursor);
    const key = cursor.keys ? cursor.keys[index] : cursor.key;
    const value = cursor.source[cursor.keys ? key : index];
    if (typeof value === "string") addText(key, value, contents);
    const child = openCursor(key, value);
    if (child && open.length < MAX_DEPTH) open.push(child);
  }
}

/** Append the text of the item's tool result to `contents`. Other items add nothing. */
export function collectResponsesToolOutput(item: unknown, contents: string[]): void {
  if (!isRecord(item)) return;
  const source = openCustomToolWrapper(item);
  for (const field of resultFields(source)) collectText(field, source[field], contents);
}
