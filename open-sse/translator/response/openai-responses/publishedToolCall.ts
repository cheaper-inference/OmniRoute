/**
 * The tool and arguments a Responses client receives for a call the model made, and whether the
 * request permits a call that the model wrote as text (#23658, #23845).
 */
import { findToolCallSchemaFor, repairToolCallJson } from "../../helpers/toolCallShim.ts";
import { historicalToolNames } from "../../request/openai-responses/historyToolIdentity.ts";
import {
  canonicalizeDeclaredToolName,
  mergeDeclaredToolNames,
  toolNameSideChannelNames,
} from "./declaredToolName.ts";
import { resolveRequestToolIdentity } from "./requestToolIdentity.ts";
import { translatorToolCallLifecycle } from "./toolCallLifecycle.ts";

/** The parts of the Responses translator state that say which tools the request offers. */
type PublishedToolState = Parameters<typeof translatorToolCallLifecycle>[0] & {
  declaredToolNames?: ReadonlySet<string> | null;
  toolChoiceToolNames?: ReadonlySet<string> | null;
  flatToolNames?: ReadonlySet<string>;
  toolNameMap?: unknown;
  /** Cache of getDeclaredToolNames. */
  declaredToolNameSet?: Set<string> | null;
};

/**
 * Names this request declared, built once per stream from the state's own request-scoped sources
 * (never a module-level or global table).
 */
export function getDeclaredToolNames(state: PublishedToolState): Set<string> | null {
  if (state.declaredToolNameSet === undefined) {
    state.declaredToolNameSet = mergeDeclaredToolNames(
      state.declaredToolNames,
      state.toolSchemas instanceof Map ? state.toolSchemas.keys() : null,
      state.customToolNames,
      toolNameSideChannelNames(state.requestToolIdentityMap),
      toolNameSideChannelNames(state.toolNameMap)
    );
  }
  return state.declaredToolNameSet;
}

/**
 * Whether any textual tool call of this turn could become a function_call: the request offers
 * tools and its tool_choice is not "none". A tool that only its history mentions is not offered.
 *
 * @param state - The Responses translator stream state.
 * @returns False when every textual call must stay text.
 */
export function mayPromoteTextualToolCalls(state: PublishedToolState): boolean {
  const historical = historicalToolNames(state.requestToolIdentityMap);
  const declared = getDeclaredToolNames(state) ?? [];
  if (![...declared].some((name) => !historical.has(name))) return false;
  const choice = state.toolChoiceToolNames;
  return !choice || choice.size > 0;
}

/**
 * Whether a tool name from textual markup may become a function_call: it is one of the
 * request's tools (after the same identity mapping and canonicalization emitted names get),
 * and the request's tool_choice permits the tool it is published as ("none" permits nothing, a
 * forced function only that function, `allowed_tools` only the listed names). Without declared
 * tools nothing is.
 *
 * @param state - The Responses translator stream state.
 * @param name - The tool name written in the markup.
 * @returns True when the name may become a function_call.
 */
export function isDeclaredTextualToolName(state: PublishedToolState, name: string): boolean {
  const declared = getDeclaredToolNames(state);
  const canonical = canonicalizeDeclaredToolName(name, declared).name;
  const choice = state.toolChoiceToolNames;
  // The request's own tools[] is the current turn's tool list (an allowed_tools choice from
  // a Responses client is already narrowed into it); the identity ledger also carries tools
  // that are not offered this turn, so it cannot admit a name on its own.
  const requestTools = state.declaredToolNames;
  const tool = publishedTool(state, name);
  for (const list of [choice, requestTools]) {
    if (list && ![...list].some((entry) => namesPublishedTool(state, entry, tool))) return false;
  }
  // Without a readable tools[] the ledger decides, but not by the names it has from history.
  const historical = historicalToolNames(state.requestToolIdentityMap);
  if (!requestTools && historical.has(tool.wireName ?? canonical)) return false;
  if (resolveRequestToolIdentity(state.requestToolIdentityMap, name)) return true;
  if (!declared) return false;
  return declared.has(canonical);
}

type PublishedTool = ReturnType<ReturnType<typeof translatorToolCallLifecycle>["resolve"]>;

/** The tool the client receives for a name: the same steps as for an emitted call. */
function publishedTool(state: PublishedToolState, name: string): PublishedTool {
  const isLedgerName = resolveRequestToolIdentity(state.requestToolIdentityMap, name) !== null;
  const canonical = canonicalizeDeclaredToolName(name, getDeclaredToolNames(state)).name;
  return translatorToolCallLifecycle(state).resolve(isLedgerName ? name : canonical);
}

/**
 * Whether an entry of the request's tools or tool_choice stands for the tool that a call is
 * published as. A flat `exec` does not stand for the `exec` of a namespace, even when a call
 * spells that `ns.exec`. Only names the model writes get their prefix removed: the client's own
 * `ns.exec` does not stand for a flat `exec`, also when the call spells it the same way.
 */
function namesPublishedTool(
  state: PublishedToolState,
  entry: string,
  tool: PublishedTool
): boolean {
  if (tool.wireName === entry) return true;
  const isFlat = Boolean(state.flatToolNames?.has(entry));
  if (isFlat && tool.wireName) return false;
  if (!entry.endsWith(tool.name)) return false;
  const named = translatorToolCallLifecycle(state).resolve(entry);
  if (named.name === tool.name && named.namespace === tool.namespace) return true;
  // The bare name of a namespaced tool, when the request has no flat tool of that name.
  return !isFlat && Boolean(tool.namespace) && tool.name === entry;
}

/** The raw input in the arguments of a custom tool call; null when they are not `{"input":"…"}`. */
export function customToolInput(args: string): string | null {
  try {
    const input = JSON.parse(args)?.input;
    return typeof input === "string" ? input : null;
  } catch {
    return null;
  }
}

/**
 * What the client receives for a call: the tool, under one key for every spelling, and its
 * arguments.
 *
 * @param state - The Responses translator stream state.
 * @param name - The tool name the model wrote.
 * @param rawArgs - The complete argument JSON, after the tab repair.
 * @returns The key of the tool, and the arguments after the schema repair.
 */
export function publishedCall(
  state: PublishedToolState,
  name: string,
  rawArgs: string
): { tool: string; args: string } {
  const tool = publishedTool(state, name);
  const schema = tool.custom ? undefined : findToolCallSchemaFor(tool, state.toolSchemas);
  const args = repairToolCallJson(rawArgs, schema);
  // The client of a custom tool gets only the input, not the fields next to it.
  const input = tool.custom ? customToolInput(args) : null;
  return {
    tool: JSON.stringify([tool.namespace ?? "", tool.name]),
    args: input === null ? args : JSON.stringify({ input }),
  };
}
