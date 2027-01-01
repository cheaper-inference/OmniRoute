// Whether text that looks like a tool call may become one: the request declares the tool and
// its tool_choice permits it. The Responses translator has the same rule for its own state.
import { restoreDeclaredToolName } from "../../services/declaredToolCasing.ts";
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

function gateFor(
  declared: Set<string> | null,
  choice: ChoiceNames,
  toolNameMap: unknown,
  clientTools: unknown
): TextualToolGate {
  const permits = (name: string) => {
    const canonical = canonicalizeDeclaredToolName(name, declared).name;
    return Boolean(declared?.has(canonical)) && (!choice || choice.has(canonical));
  };
  return {
    off: !declared || choice?.size === 0,
    // The model writes the name it was given (shortened, other casing). Compare the client's
    // own spelling too, as the emitted call gets it.
    may: (name) =>
      permits(name) || permits(restoreDeclaredToolName(name, toolNameMap, clientTools)),
  };
}

/** The declared names (null = not known) that the client's `tool_choice` permits. */
export function byToolChoice(
  declared: Set<string> | null,
  clientToolChoice: unknown,
  body: unknown,
  ledger?: unknown
): Set<string> | null {
  const chosen = collectRequestToolNames(clientToolChoice, body, ledger).toolChoiceToolNames;
  if (!chosen) return declared;
  return new Set([...chosen].filter((name) => !declared || declared.has(name)));
}

/** Gate for a Chat, Messages or Responses request body. Null = another shape: no gate. */
export function textualToolGateForRequest(
  body: unknown,
  toolNameMap?: unknown
): TextualToolGate | null {
  const record = body as
    { messages?: unknown; input?: unknown; tools?: unknown } | null | undefined;
  if (!record?.messages && !record?.input) return null;
  return gateFor(
    collectDeclaredToolNames(body),
    collectToolChoiceToolNames(body),
    toolNameMap,
    record.tools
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
  return gateFor(declared, state.toolChoiceToolNames, state.toolNameMap, state.clientTools);
}

/** `extractXmlInvokeBlocks` behind the gate. A call that is not permitted stays text. */
export function extractPermittedToolCalls(
  text: string,
  state
): ReturnType<typeof extractXmlInvokeBlocks> {
  const gate = textualToolGateForState(state);
  if (gate?.off) return { cleaned: text, toolCalls: [] };
  const result = extractXmlInvokeBlocks(text, state);
  if (!gate) return result;
  let { cleaned } = result;
  const toolCalls = result.toolCalls.filter((call) => {
    if (gate.may(call.name)) return true;
    const params = Object.entries(call.args ?? {}).map(
      ([key, value]) =>
        `<parameter name="${key}">${typeof value === "string" ? value : JSON.stringify(value)}</parameter>\n`
    );
    cleaned += `<invoke name="${call.name}">\n${params.join("")}</invoke>\n`;
    return false;
  });
  return { cleaned, toolCalls };
}
