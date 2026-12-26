/**
 * The Codex backend answers `invalid_prompt: Request blocked` to a request whose text carries a
 * literal Harmony control token, and a token that reached the history fails every later turn.
 * Other agent clients swap the ASCII bars for fullwidth ones (U+FF5C) before sending.
 * The backend drops Unicode format characters (U+200B ...) before its token check, so a token
 * split by one is matched here too.
 */
const CF = "\\p{Cf}*";
const word = (w: string) => w.split("").join(CF);
const TOKEN_RE = new RegExp(
  `<${CF}\\|${CF}(?:${["start", "end", "channel", "message", "constrain", "return", "call"].map(word).join("|")})${CF}\\|${CF}>`,
  "gu"
);
// Only fields that carry model-visible text; ids, names, types and opaque blobs are left alone.
const TEXT_KEYS = new Set([
  "text",
  "arguments",
  "input",
  "output",
  "content",
  "refusal",
  "instructions",
]);

// Resource references inside content parts: rewriting them breaks the reference, not model text.
const RESOURCE_KEYS = new Set(["file_url", "file_id", "file_data", "image_url", "filename", "url"]);

export function neutraliseHarmonyTokens(text: string): string {
  if (!text.includes("|")) return text;
  return text.replace(TOKEN_RE, (m) => m.replace(/\p{Cf}/gu, "").replace(/\|/g, "\uFF5C"));
}

/** Copy-on-write walk: returns the same reference when nothing changed. */
function walk(value: unknown, textual: boolean): unknown {
  if (typeof value === "string") return textual ? neutraliseHarmonyTokens(value) : value;
  if (Array.isArray(value)) {
    let out: unknown[] | null = null;
    value.forEach((item, i) => {
      const next = walk(item, textual);
      if (next !== item) (out ??= value.slice())[i] = next;
    });
    return out ?? value;
  }
  if (value && typeof value === "object") {
    let out: Record<string, unknown> | null = null;
    for (const [key, item] of Object.entries(value)) {
      const next = walk(item, TEXT_KEYS.has(key) || (textual && !RESOURCE_KEYS.has(key)));
      if (next !== item) (out ??= { ...(value as Record<string, unknown>) })[key] = next;
    }
    return out ?? value;
  }
  return value;
}

/** Neutralise Harmony tokens in the text of a Responses body's `input` and `instructions`. */
export function neutraliseHarmonyTokensInBody(body: Record<string, unknown>): void {
  if (body.input !== undefined) body.input = walk(body.input, false);
  if (typeof body.instructions === "string") {
    body.instructions = neutraliseHarmonyTokens(body.instructions);
  }
}
