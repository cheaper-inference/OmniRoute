/**
 * Prompt-level combo tags (#20706): a `[tag]` at the start of a user message names the combo
 * that answers, so a client keeps one model and switches combos from the prompt.
 *
 * The newest tag of the thread wins and holds until another one is typed: agent clients send the
 * whole thread on every step, usually with a tool result at the end. A tag that names no combo is
 * plain text.
 *
 * No database, settings or permissions here: the caller says which combo a tag names, if any.
 */

type TaggedBody = { messages?: unknown; input?: unknown };

const LEADING_TAG = /^\s*\[([^[\]\n]{1,64})\][ \t]*/;

/** Copies the body with `change` applied to each text a user wrote, oldest first. */
function mapUserTexts<B extends TaggedBody>(body: B, change: (text: string) => string): B {
  const inPart = (part: unknown) => {
    const text = (part as { text?: unknown } | null)?.text;
    return typeof text === "string" ? { ...(part as object), text: change(text) } : part;
  };
  const inMessage = (message: unknown) => {
    const { role, content } = (message ?? {}) as { role?: unknown; content?: unknown };
    if (role !== "user") return message;
    if (typeof content === "string") return { ...(message as object), content: change(content) };
    return Array.isArray(content)
      ? { ...(message as object), content: content.map(inPart) }
      : message;
  };
  const mapped = { ...body };
  if (Array.isArray(body.messages)) mapped.messages = body.messages.map(inMessage);
  if (Array.isArray(body.input)) mapped.input = body.input.map(inMessage);
  else if (typeof body.input === "string") mapped.input = change(body.input);
  return mapped;
}

/**
 * The combo the thread asks for, and the body without the tags that name one. All of them go, not
 * only the newest, so the history sent upstream stays the same from one turn to the next.
 */
export async function routeByPromptTag<B extends TaggedBody>(
  body: B,
  comboFor: (tag: string) => Promise<string | null>
): Promise<{ combo: string; body: B } | null> {
  const tags: string[] = [];
  mapUserTexts(body, (text) => {
    const tag = LEADING_TAG.exec(text)?.[1];
    if (tag) tags.push(tag);
    return text;
  });

  const combos = new Map<string, string | null>();
  for (const tag of new Set(tags)) combos.set(tag, await comboFor(tag));
  const newest = tags.findLast((tag) => combos.get(tag));
  const combo = newest && combos.get(newest);
  if (!combo) return null;

  const withoutTag = (text: string) => {
    const [prefix, tag] = LEADING_TAG.exec(text) ?? [];
    if (!prefix || !combos.get(tag)) return text;
    const rest = text.slice(prefix.length);
    // Some providers refuse an empty message.
    return rest.trim() ? rest : text;
  };
  return { combo, body: mapUserTexts(body, withoutTag) };
}

/** The combo a tag names. Two names that differ only by case are never guessed. */
export function findTagCombo<C extends { name: string }>(
  tag: string,
  combos: readonly C[]
): C | null {
  const wanted = tag.trim().replace(/^combo\//i, "");
  const named = combos.filter(({ name }) => name.toLowerCase() === wanted.toLowerCase());
  const exact = named.find(({ name }) => name === wanted);
  return exact ?? (named.length === 1 ? named[0] : null);
}
