// Whether text that looks like a tool call may become one: the request declares the tool and
// its tool_choice permits it. The Responses translator has the same rule for its own state.
import { restoreDeclaredToolName } from "../../services/declaredToolCasing.ts";
import { parseTextualToolCallCandidate } from "../../utils/textualToolCall.ts";
import {
  canonicalizeDeclaredToolName,
  collectDeclaredToolNames,
  collectRequestToolNames,
  collectToolChoiceToolNames,
  mergeDeclaredToolNames,
  toolNameSideChannelNames,
} from "../response/openai-responses/declaredToolName.ts";
import { extractXmlInvokeBlocks } from "./xmlToolCalls.ts";

export interface TextualToolGate {
  /** No text of this request may become a call. */
  off: boolean;
  may: (name: string) => boolean;
}

type ChoiceNames = ReadonlySet<string> | null | undefined;

interface ToolRequest {
  messages?: unknown;
  input?: unknown;
  tools?: unknown;
  tool_choice?: unknown;
  functions?: unknown;
  function_call?: unknown;
}

/** `namespace.name`: how `tool_choice` names a namespaced tool that the sent body renamed. */
function namespacedName(wireName: string, ledger: unknown): string {
  const identity = ledger instanceof Map ? ledger.get(wireName) : null;
  return identity?.namespace ? `${identity.namespace}.${identity.name}` : wireName;
}

function gateFor(
  declared: Set<string> | null,
  choice: ChoiceNames,
  toolNameMap: unknown,
  clientTools: unknown,
  ledger?: unknown
): TextualToolGate {
  const permits = (name: string) => {
    const canonical = canonicalizeDeclaredToolName(name, declared).name;
    if (!declared?.has(canonical)) return false;
    return !choice || choice.has(canonical) || choice.has(namespacedName(canonical, ledger));
  };
  return {
    off: !declared || choice?.size === 0,
    // The model writes the name it was given (shortened, other casing). Compare the client's
    // own spelling too, as the emitted call gets it.
    may: (name) =>
      permits(name) || permits(restoreDeclaredToolName(name, toolNameMap, clientTools)),
  };
}

/**
 * The declared names (null = not known) that the client's `tool_choice` permits. A namespaced tool
 * is `name` in `declared` and `namespace.name` in the choice.
 */
export function byToolChoice(
  declared: Set<string> | null,
  clientToolChoice: unknown,
  body: unknown,
  ledger?: unknown
): Set<string> | null {
  const chosen = collectRequestToolNames(clientToolChoice, body, ledger).toolChoiceToolNames;
  if (!chosen || !declared) return chosen ?? declared;
  const isChosen = (name: string) =>
    [...chosen].some((choice) => choice === name || choice.endsWith(`.${name}`));
  return new Set([...declared].filter(isChosen));
}

/**
 * Reader for a passthrough stream: a call for a declared tool that `tool_choice` rules out is plain
 * text. A call for a tool that is not declared is still reported, for the stream to remove.
 */
export function textualCallReader(
  declared: ReadonlySet<string> | null,
  permitted: ReadonlySet<string> | null
): typeof parseTextualToolCallCandidate {
  return (text) => {
    const candidate = parseTextualToolCallCandidate(text);
    if (candidate?.kind !== "complete" || !permitted || permitted.has(candidate.name)) {
      return candidate;
    }
    return !declared || declared.has(candidate.name) ? null : candidate;
  };
}

/** The request with Chat's deprecated `functions` / `function_call` read as `tools` / `tool_choice`. */
function withDeprecatedFunctions(request: ToolRequest): ToolRequest {
  const { tools, functions, function_call: call } = request;
  if (!Array.isArray(functions)) return request;
  const choice = call && typeof call === "object" ? { ...call, type: "function" } : call;
  return {
    tools: [...(Array.isArray(tools) ? tools : []), ...functions],
    tool_choice: request.tool_choice ?? choice,
  };
}

/** Gate for a Chat, Messages or Responses request body. Null = another shape: no gate. */
export function textualToolGateForRequest(
  body: unknown,
  toolNameMap?: unknown
): TextualToolGate | null {
  const record = body as ToolRequest | null | undefined;
  if (!record?.messages && !record?.input) return null;
  const request = withDeprecatedFunctions(record);
  return gateFor(
    collectDeclaredToolNames(request),
    collectToolChoiceToolNames(request),
    toolNameMap,
    request.tools
  );
}

/** Gate for a stream translator state. Null = the state does not know the request: no gate. */
export function textualToolGateForState(state): TextualToolGate | null {
  if (state.clientTools === undefined && state.declaredToolNames === undefined) return null;
  const declared = mergeDeclaredToolNames(
    collectDeclaredToolNames({ tools: state.clientTools }),
    state.declaredToolNames,
    state.toolSchemas instanceof Map ? state.toolSchemas.keys() : null,
    state.customToolNames,
    toolNameSideChannelNames(state.requestToolIdentityMap),
    toolNameSideChannelNames(state.toolNameMap)
  );
  return gateFor(
    declared,
    state.toolChoiceToolNames,
    state.toolNameMap,
    state.clientTools,
    state.requestToolIdentityMap
  );
}

/**
 * The gate's name check for the readers of a stream. Undefined = no gate. A refusal is noted in the
 * state: a turn that ends for a tool may have nothing else.
 */
export function permittedToolNames(state): TextualToolGate["may"] | undefined {
  const may = textualToolGateForState(state)?.may;
  return (
    may &&
    ((name) => {
      const isPermitted = may(name);
      if (!isPermitted) state._hasRefusedTextCall = true;
      return isPermitted;
    })
  );
}

/** `extractXmlInvokeBlocks` behind the gate. A call that is not permitted stays text. */
export function extractPermittedToolCalls(
  text: string,
  state
): ReturnType<typeof extractXmlInvokeBlocks> {
  const gate = textualToolGateForState(state);
  if (gate?.off) {
    // The text is not read, but any call in it is refused.
    if (text.trim()) state._hasRefusedTextCall = true;
    return { cleaned: text, toolCalls: [] };
  }
  return extractXmlInvokeBlocks(text, state, undefined, permittedToolNames(state));
}
