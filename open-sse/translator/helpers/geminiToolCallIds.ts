const CALL_REFERENCE = "omniroute-call:";

/**
 * The `thoughtSignature` that OmniRoute's Gemini-format answers put on a `functionCall` part. It
 * only names the call: some clients drop `functionCall.id` but send the part's signature back.
 * The upstream's own signature stays in the server's signature cache, under the call id.
 */
export function geminiCallReference(id: string): string {
  return Buffer.from(CALL_REFERENCE + id).toString("base64");
}

/** The call id a `geminiCallReference` names; undefined for any other signature. */
export function geminiCallIdFromReference(signature: unknown): string | undefined {
  if (typeof signature !== "string") return undefined;
  const text = Buffer.from(signature, "base64").toString();
  return text.startsWith(CALL_REFERENCE) ? text.slice(CALL_REFERENCE.length) : undefined;
}

/**
 * Pairs Gemini `functionResponse` parts with the `functionCall` they answer.
 *
 * Gemini carries an `id` on either part only when the client set one, and some clients drop
 * the id of the answer they got, so multi-turn tool loops through the Gemini endpoints often
 * arrive without ids. A call without an id is given a generated one;
 * falling back to the function *name* for the matching response then points the tool
 * message at a call id that does not exist, and the tool-call normalization downstream
 * (fixMissingToolResponses / stripOrphanedToolResults) replaces the real output with an
 * empty result. Responses without an id therefore take the oldest still-open call id with
 * the same function name, in order, since one function can be called several times.
 *
 * Pairing is scoped to one round of calls. Once a non-model content (the user's reply, the
 * tool responses) has come in, the next content that makes calls starts a new round, so a call
 * left unanswered earlier in the history cannot take the response meant for a later call to
 * the same function. The model's own thought or text contents between two call contents do
 * not end the round.
 */
export function createGeminiToolCallIdPairing(newId: () => string) {
  const openCalls = new Map<string, Array<{ id: string; generated: boolean }>>();
  let roundEnded = false;

  return {
    /** Call once per Gemini `content`, before its parts. */
    beginContent(content: { role?: unknown; parts?: unknown }): void {
      const madeCalls =
        Array.isArray(content?.parts) &&
        content.parts.some((part) => Boolean((part as { functionCall?: unknown })?.functionCall));
      if (madeCalls && roundEnded) openCalls.clear();
      if (madeCalls) roundEnded = false;
      else if (content?.role !== "model") roundEnded = true;
    },

    /** Id for a `functionCall` part: its own id, the one its reference names, or a generated one. */
    callId(call: { id?: unknown; name?: unknown }, referencedId?: string): string {
      const ownId = typeof call.id === "string" ? call.id : "";
      // An id that OmniRoute gave the client counts as generated, also when the client kept it:
      // responses without an id then take the calls in order.
      const generated = !ownId || ownId === referencedId;
      const id = ownId || referencedId || newId();
      const name = typeof call.name === "string" ? call.name : "";
      const open = openCalls.get(name) ?? [];
      open.push({ id, generated });
      openCalls.set(name, open);
      return id;
    },

    /** `tool_call_id` for a `functionResponse` part. */
    responseId(response: { id?: unknown; name?: unknown }): string {
      const name = typeof response.name === "string" ? response.name : "";
      const open = openCalls.get(name) ?? [];
      if (typeof response.id === "string" && response.id) {
        const index = open.findIndex((call) => call.id === response.id);
        if (index !== -1) open.splice(index, 1);
        return response.id;
      }
      // An id the client chose is answered by a response carrying that id, so an id-less
      // response takes the oldest call whose id was generated here.
      const index = open.findIndex((call) => call.generated);
      if (index === -1) return open.shift()?.id ?? name;
      return open.splice(index, 1)[0].id;
    },
  };
}

function partsOf(content: unknown): unknown[] {
  const parts = (content as { parts?: unknown } | null)?.parts;
  return Array.isArray(parts) ? parts : [];
}

/** The ids on a part's `functionCall` or `functionResponse`, and the one its reference names. */
function partIds(part: unknown): string[] {
  const record = part as {
    functionCall?: { id?: unknown };
    functionResponse?: { id?: unknown };
    thoughtSignature?: unknown;
    thought_signature?: unknown;
  } | null;
  return [
    record?.functionCall?.id,
    record?.functionResponse?.id,
    geminiCallIdFromReference(record?.thoughtSignature ?? record?.thought_signature),
  ].filter((id): id is string => typeof id === "string" && id.length > 0);
}

/**
 * Id factory for the `functionCall` parts that carry no id: `call_gemini_0`, `call_gemini_1`, …
 * by position, so the same history always translates to the same bytes (a random id breaks the
 * upstream prompt cache). Every id on a call, a response or a call reference anywhere in
 * `contents` is reserved first, so a generated id never collides with one already in the history.
 */
export function createStableGeminiCallIdFactory(contents: unknown): () => string {
  const reserved = new Set(
    Array.isArray(contents) ? contents.flatMap(partsOf).flatMap(partIds) : []
  );
  let seq = 0;
  return () => {
    let id = `call_gemini_${seq++}`;
    while (reserved.has(id)) id = `call_gemini_${seq++}`;
    reserved.add(id);
    return id;
  };
}
