// Reactive 400 recovery for Anthropic `strict: true` tools. Strict tool use compiles every strict
// `input_schema` into one grammar, and the API refuses the WHOLE request when that grammar is over
// its limits (more than 20 strict tools, more than 16 union-typed parameters, grammar too large) or
// when a schema uses a keyword strict mode does not support (`minimum`, `maximum`, ...). The 400
// names no request field, so the generic field downgrade cannot see it. Resend once with `strict`
// removed from the tools (the schemas stay), the way pi and omp do. A re-run or fallback URL of
// the same execute() keeps strict removed.
//
// The refusal depends on the TOOL SET of one request (count, union parameters, schema keywords),
// not on the provider or model. So the removal is tracked per `strippedFields` object, never as a
// member of it: a member would be written to the learned-fields memory (when a branch carries it)
// and silently drop strict from later requests that comply.
import type { FieldDowngradeParams } from "./fieldDowngradeRecovery.ts";

const strictRemoved = new WeakSet<Set<string>>();

/** True once a strict-tools refusal was resent without strict in the execute() that owns this set. */
export const isStrictToolsRemoved = (strippedFields: Set<string>): boolean =>
  strictRemoved.has(strippedFields);

const STRICT_LIMIT_WORDINGS = [
  /compiled grammar is too large/i,
  /too many strict tools/i,
  /too many parameters with union types/i,
];
// "For 'integer' type, properties maximum, minimum are not supported"
const STRICT_KEYWORD_WORDING =
  /\bproperties\s+[\w$]+(?:\s*,\s*[\w$]+)*\s+(?:is|are)\s+not\s+supported/i;

const asRecord = (value: unknown): Record<string, unknown> | null =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;

/** True when a 400 body says the request's strict tools exceed a strict-mode limit. */
export function isStrictToolsRefusal(bodyText: string): boolean {
  if (typeof bodyText !== "string" || !bodyText) return false;
  if (STRICT_LIMIT_WORDINGS.some((pattern) => pattern.test(bodyText))) return true;
  // The same keyword wording is used for `output_config.format`: dropping tool strict cannot fix it.
  return STRICT_KEYWORD_WORDING.test(bodyText) && !/output_config/i.test(bodyText);
}

/** One tool without `strict: true` (flat Anthropic shape or nested `function.strict`); null when it had none. */
function withoutStrict(entry: unknown): unknown {
  const tool = asRecord(entry);
  if (!tool) return null;
  if (tool.strict === true) {
    const { strict: _strict, ...rest } = tool;
    return rest;
  }
  const fn = asRecord(tool.function);
  if (fn?.strict !== true) return null;
  const { strict: _nested, ...fnRest } = fn;
  return { ...tool, function: fnRest };
}

/** The tools without `strict: true`; null when no tool carried it. New tool objects: the caller's stay as they are. */
export function withoutStrictTools(tools: unknown): unknown[] | null {
  if (!Array.isArray(tools)) return null;
  let changed = false;
  const next = tools.map((entry) => {
    const stripped = withoutStrict(entry);
    if (stripped === null) return entry;
    changed = true;
    return stripped;
  });
  return changed ? next : null;
}

/** Resend once without strict tools; null when the 400 is not a strict-tools refusal or there is nothing to strip. */
export async function applyStrictToolsRecovery(
  params: FieldDowngradeParams,
  record: Record<string, unknown>,
  errText: string,
  /**
   * The caller's `urlForLog(url)`: the query string can carry credentials. It comes from the
   * caller so this module does not import fieldDowngradeRecovery.ts at runtime (it imports us).
   */
  logUrl: string
): Promise<Response | null> {
  const { url, fetchOptions, fetchFn, serializeBody, strippedFields, log } = params;
  if (strictRemoved.has(strippedFields) || !isStrictToolsRefusal(errText)) return null;
  const tools = withoutStrictTools(record.tools);
  if (!tools) return null;
  strictRemoved.add(strippedFields);
  record.tools = tools;
  log?.debug?.(
    "FIELD_400",
    `Upstream 400 refused strict tools on ${logUrl} — retrying without strict`
  );
  return fetchFn(url, { ...fetchOptions, body: await serializeBody(params.body) });
}
