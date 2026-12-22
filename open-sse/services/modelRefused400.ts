import { isModelScoped400 } from "./modelAccessDenied.ts";

/**
 * isModelScoped400() answers "may another combo target serve this request?", so it also matches a
 * 400 about something the request carries ("Unsupported parameter: 'temperature' is not supported
 * with this model."). The model still serves other requests. This module answers the narrower
 * question a lockout needs: is the model itself refused?
 *
 * The text comes from the upstream, so every quantifier below is bounded.
 */

// An apostrophe inside a word ("doesn't") opens nothing. Python writes bytes as b'...'.
const OPENING_QUOTE = /(?<!\w)[bu]?["'`“”‘’]/;
// A model name in quotes, and what the upstream writes before it: "The model 'a/m1' ..." or, when
// "model" comes after the name, "The 'a/m1' model ..." at the start of a sentence. An SDK puts the
// status before the sentence: "400 The model ...".
const QUOTED_NAME = /^["'`“‘]([\w./:@-]{1,200})["'`”’](?!\w)/;
const BEFORE_NAME =
  /(?:(?:^|[^\w\s]\s{1,4})(?:[45]\d\d\s{1,4})?|\b(?:the|requested)\s{1,4})model(?:\s{1,4}(?:id|name))?\s{1,4}$/i;
const BEFORE_NAMED_MODEL = /(?:^|[^\w\s]\s{1,4})(?:[45]\d\d\s{1,4})?the\s{1,4}$/i;
// Stands for the text that ownWords() leaves out.
const QUOTED = "''";

// "tools.0.model", "messages[2].role": an indexed path is always inside the request.
const INDEXED_PATH = /\b[a-z_]{2,40}(?:\[\d{1,4}\]|\.\d{1,4}\.[a-z_])/i;
// Fixed sentences about the request, and the fields whose keys the client chooses. An upstream may
// repeat a value there without quotes. The value may hold a quote, so these count anywhere.
const REQUEST_SENTENCE =
  /\b(?:extra inputs are not permitted|malformed input request|validation errors? for|failed to deserialize|no tool (?:call|output) found|tool call id|mime type)\b|\b(?:metadata\.|properties\[)/i;
const PARAMETER_LABEL =
  /\b(?:unsupported|unknown|unrecognized)(?:\srequest)?[\s_]{1,4}(?:parameter|argument|field|property|option|value)/i;

// An error object that a gateway forwards as text: `Provider error 400: {"error":{...}}`. After any
// other words the braces hold a value of the request.
const ERROR_OBJECT =
  /^(?:[^"'`{]{0,200}(?:error|failed|exception|bad\s?request|(?<!\d)[45]\d\d)[\s[\])>:-]{0,6}|\[\s{0,4})?\{/i;
// The object, alone or in a list, ends the text, or a gateway adds the id of its request. Before any
// other words the braces hold a value of the request: "{'a': 1} is not of type 'string'".
const OBJECT_END = /\}\s{0,4}\]?(?:\s{0,4}\(request id: [\w-]{1,80}\))?$/i;
// Where an error object keeps its words. Any other field may repeat a value of the request. So does
// `metadata`, except right inside "error": a response object carries the one that the client sent.
const MESSAGE_FIELD = /^(?:errors?|upstream_details|details?|raw|message|msg|code)$/i;
// The first message of an object that is not JSON, such as a Python dict.
const FIRST_MESSAGE =
  /(["'])(?:message|msg|detail)\1\s{0,4}:\s{0,4}(["'])((?:\\[^]|(?!\2)[^\\]){0,65536})/i;
const MAX_DEPTH = 16;

const SENTENCE_END = /[\n;]|\.(?!\w)/;
const CLAUSE_END = /[,(]|:\s/;
const NOT_SUPPORTED_BY =
  /\b(?:not\s{1,4}supported|unsupported)\s{1,4}(?:with|by|for|on|in|when)\b/i;
const DOES_NOT_SUPPORT = /\b(?:does\s{1,4}not|doesn't)\s{1,4}support\b/i;
const FOR = /\b(?:with|for|on|in|when)\s/i;
const MODEL = /\bmodel\b/i;

// How an upstream names a parameter: the word itself, a snake_case, dotted or camelCase name, or a
// field whose name is a plain word. A model id carries a digit, a hyphen or a slash.
const PARAMETER_NAME =
  /(?<![\w./-])(?:parameters?|arguments?|fields?|property|properties|options?|values?|[a-z]{1,30}(?:[._][a-z]{1,30}){1,6}|temperature|thinking|reasoning|effort|tools|stream(?:ing)?|stop|seed|logprobs|verbosity|response\s{1,4}format)(?![\w/-])/i;
const CAMEL_CASE_NAME = /(?<![\w./-])[a-z]{1,30}(?:[A-Z][a-z0-9]{1,30}){1,6}(?![\w/-])/;

/**
 * What the sentence refuses: "<part> is not supported with this model", "this model does not support
 * <part>" or "this endpoint does not support <part> for this model".
 */
function refusedPart(sentence: string): string {
  const [before, by = ""] = sentence.split(NOT_SUPPORTED_BY);
  if (MODEL.test(by)) return before.split(CLAUSE_END).pop() ?? "";
  const [subject, object = ""] = sentence.split(DOES_NOT_SUPPORT);
  const [part, target = ""] = object.split(FOR);
  return MODEL.test(subject) || MODEL.test(target) ? part.split(CLAUSE_END)[0] : "";
}

function namesRequestPart(part: string): boolean {
  return part.includes(QUOTED) || PARAMETER_NAME.test(part) || CAMEL_CASE_NAME.test(part);
}

function refusesParameter(text: string): boolean {
  if (PARAMETER_LABEL.test(text)) return true;
  const refusals = text.split(SENTENCE_END).filter((sentence) => /support/i.test(sentence));
  return refusals.some((sentence) => namesRequestPart(refusedPart(sentence)));
}

/** An upstream may name a model with a prefix, a date or a variant of its own. */
function isSameModel(name: string, model: string): boolean {
  const [a, b] = [name, model].map((id) => id.toLowerCase().split("/").pop() ?? "");
  return a.includes(b) || b.includes(a);
}

/**
 * The words the upstream wrote itself: the ones before the first quote. Quoted text is data, often a
 * value of the request ("Invalid value: 'invalid model'"). That value may hold quotes of its own and
 * the text may be cut inside it, so nothing after the quote counts either. When the upstream quotes
 * the called model ("The model 'a/m1' is ...", "The 'a/m1' model is ..."), its sentence goes on.
 */
function ownWords(text: string, model: string): string {
  const open = text.search(OPENING_QUOTE);
  if (open < 0) return text;
  const before = text.slice(0, open);
  const found = QUOTED_NAME.exec(text.slice(open));
  if (!found || !isSameModel(found[1], model)) return before + QUOTED;
  const [quoted, name] = found;
  const after = text.slice(open + quoted.length);
  const lead = /^\s{1,4}model\b/i.test(after) ? BEFORE_NAMED_MODEL : BEFORE_NAME;
  if (!lead.test(before)) return before + QUOTED;
  const next = after.search(OPENING_QUOTE);
  return before + name + (next < 0 ? after : after.slice(0, next) + QUOTED);
}

function messagesIn(value: unknown, depth: number, inError = false): string[] {
  if (typeof value === "string") return upstreamMessages(value, depth);
  if (!value || typeof value !== "object" || depth > MAX_DEPTH) return [];
  const isList = Array.isArray(value);
  return Object.entries(value)
    .filter(([key]) => isList || MESSAGE_FIELD.test(key) || (inError && key === "metadata"))
    .flatMap(([key, inner]) => messagesIn(inner, depth + 1, key === "error"));
}

/** What the upstream says: the text itself, or the messages of the error object that it forwards. */
function upstreamMessages(said: string, depth = 0): string[] {
  const text = said.trim();
  const start = ERROR_OBJECT.exec(text)?.[0].length;
  if (!start || depth > MAX_DEPTH || !OBJECT_END.test(text)) return [text];
  const object = text.slice(start - 1).replace(OBJECT_END, "}");
  try {
    return messagesIn(JSON.parse(object), depth + 1);
  } catch {
    const message = FIRST_MESSAGE.exec(object)?.[3];
    if (message === undefined) return [text];
    const unescaped = message.replace(/\\n/g, "\n").replace(/\\([^])/g, "$1");
    return upstreamMessages(unescaped, depth + 1);
  }
}

function refusesModel(message: string, model: string): boolean {
  const own = ownWords(message, model);
  if (INDEXED_PATH.test(message) || REQUEST_SENTENCE.test(message)) return false;
  return isModelScoped400(own) && !refusesParameter(own);
}

/**
 * Does this 400 refuse `model` itself, so that later requests to it would fail too? A combo hands
 * over the upstream message; the vision bridge hands over the response body.
 */
export function isModelRefused400(errorText: string | null | undefined, model: string): boolean {
  const text = String(errorText || "");
  return isModelScoped400(text) && upstreamMessages(text).some((said) => refusesModel(said, model));
}
