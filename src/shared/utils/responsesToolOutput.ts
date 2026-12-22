/**
 * Text inside the tool results of a Responses API `input[]`.
 *
 * A Responses tool result is an item of its own: its payload sits on `output` (or, for the
 * hosted tools, on `results` / `outputs`) and never on `content`, where Chat Completions and
 * Claude carry theirs. The input sanitizer reads and rewrites those payloads through this one
 * walk, so detection and redaction always reach the same strings.
 */

type JsonRecord = Record<string, unknown>;

/** Called with each string; a returned string replaces it, `undefined` leaves it as it is. */
type TextVisitor = (text: string) => string | undefined;

// Hosted tools whose own call item carries the result.
const HOSTED_RESULT_FIELDS: Readonly<Record<string, readonly string[]>> = {
  mcp_call: ["output", "error"],
  file_search_call: ["results"],
  code_interpreter_call: ["outputs"],
};

const MEDIA_PART_TYPE = /image|screenshot|file|audio|video/;

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function resultFields(item: JsonRecord): readonly string[] {
  if (typeof item.type !== "string") return [];
  if (item.type.endsWith("_output")) return ["output"];
  return Object.hasOwn(HOSTED_RESULT_FIELDS, item.type) ? HOSTED_RESULT_FIELDS[item.type] : [];
}

/**
 * A part name, or the id, URL or base64 of a media part. Reading those would use up the bounded
 * scan and hide the text beside them. Anything with a space in it is text, whatever its label.
 */
function isOpaqueValue(holder: JsonRecord, key: string, value: string): boolean {
  if (/\s/.test(value)) return false;
  if (key === "type") return true;
  if (key === "text" || key === "content") return false;
  return typeof holder.type === "string" && MEDIA_PART_TYPE.test(holder.type);
}

/** Visit the strings under `item[field]` in payload order. Iterative: depth costs no stack. */
function visitStrings(item: JsonRecord, field: string, visit: TextVisitor): void {
  const pending: Array<[holder: JsonRecord, key: string]> = [[item, field]];
  for (let next = pending.pop(); next; next = pending.pop()) {
    const [holder, key] = next;
    const value = holder[key];
    if (typeof value === "string") {
      if (isOpaqueValue(holder, key, value)) continue;
      const replacement = visit(value);
      if (replacement !== undefined) holder[key] = replacement;
    } else if (value !== null && typeof value === "object") {
      const keys = Object.keys(value);
      for (let i = keys.length - 1; i >= 0; i--) pending.push([value as JsonRecord, keys[i]]);
    }
  }
}

/** Visit every string of the item's tool result in place. Other items are left alone. */
export function visitResponsesToolOutput(item: unknown, visit: TextVisitor): void {
  if (!isRecord(item)) return;
  for (const field of resultFields(item)) visitStrings(item, field, visit);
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

/** Append the text of the item's tool result to `contents`. Never changes the item. */
export function collectResponsesToolOutput(item: unknown, contents: string[]): void {
  if (!isRecord(item)) return;
  visitResponsesToolOutput(openCustomToolWrapper(item), (text) => {
    if (text) contents.push(text);
    return undefined;
  });
}
