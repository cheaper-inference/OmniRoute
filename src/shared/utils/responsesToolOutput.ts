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

const PART_NAME = /^[\w./:-]{1,64}$/;

// Where image and file parts carry their bytes.
const BYTE_FIELDS = new Set(["image_url", "file_url", "url", "file_data", "data", "b64_json"]);
const BASE64_DATA_URL = /^data:[\w.+/-]{0,128};base64,/;
const MIN_BLOB_LENGTH = 256;
// Searched for, not matched to the end: a greedy match over megabytes overflows the regex stack.
const NOT_BLOB = /[^\w+/=.:;,%&?#~-]/;

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function resultFields(item: JsonRecord): readonly string[] {
  if (typeof item.type !== "string") return [];
  if (item.type.endsWith("_output")) return ["output"];
  return Object.hasOwn(HOSTED_RESULT_FIELDS, item.type) ? HOSTED_RESULT_FIELDS[item.type] : [];
}

/**
 * A part name, or the bytes of an image or a file. Reading those would use up the bounded scan and
 * hide the text beside them. Anything else is text, also when it is one long encoded run: the scan
 * decodes those.
 */
function isOpaqueValue(key: string, value: string): boolean {
  if (key === "type") return PART_NAME.test(value);
  if (!BYTE_FIELDS.has(key) || NOT_BLOB.test(value)) return false;
  return value.length >= MIN_BLOB_LENGTH || BASE64_DATA_URL.test(value);
}

/**
 * Codex wraps a custom tool result as the JSON string `{"output": "...", "metadata": ...}`, and
 * the translator hands the model the inner text. Escaped line breaks would hide a phrase that
 * starts a line, so the wrapper is opened before reading.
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

/**
 * Append the text of the item's tool result to `contents`, in payload order. Other items add
 * nothing. Iterative: nesting depth costs no stack.
 */
export function collectResponsesToolOutput(item: unknown, contents: string[]): void {
  if (!isRecord(item)) return;
  const source = openCustomToolWrapper(item);
  const pending: Array<[key: string, value: unknown]> = [];
  for (const field of resultFields(source).toReversed()) pending.push([field, source[field]]);
  for (let next = pending.pop(); next; next = pending.pop()) {
    const [key, value] = next;
    if (typeof value === "string") {
      if (value && !isOpaqueValue(key, value)) contents.push(value);
    } else if (value !== null && typeof value === "object") {
      // Items of an array go under its own key.
      const entries: Array<[string, unknown]> = Array.isArray(value)
        ? value.map((entry) => [key, entry])
        : Object.entries(value);
      for (let i = entries.length - 1; i >= 0; i--) pending.push(entries[i]);
    }
  }
}
