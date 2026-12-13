import { asArray, asRecord, type OrchestrationBody } from "./bodies.ts";
import { RESPONSES_CLIENT_TOOL_TYPES } from "./reviewCandidate.ts";

type ToolIdentity = {
  type: string;
  itemId?: string;
  callId?: string;
  name?: string;
  namespace?: string;
};

type SeenTool = { identity: ToolIdentity; snapshots: Set<number>; hasItem: boolean };

type ToolIndex = {
  items: Map<string, SeenTool>;
  calls: Map<string, SeenTool>;
  tools: Set<SeenTool>;
  nonToolItems: Set<string>;
};

const identityFields = ["type", "itemId", "callId", "name", "namespace"] as const;
const namedToolTypes = new Set(["function_call", "custom_tool_call"]);
const fragmentTypes = new Map([
  ["response.function_call_arguments.delta", "function_call"],
  ["response.function_call_arguments.done", "function_call"],
  ["response.custom_tool_call_input.delta", "custom_tool_call"],
  ["response.custom_tool_call_input.done", "custom_tool_call"],
]);

function compatible(left: ToolIdentity, right: ToolIdentity): boolean {
  return identityFields.every(
    (field) =>
      left[field] === undefined || right[field] === undefined || left[field] === right[field]
  );
}

function nativeString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

function readIdentity(item: OrchestrationBody, type: string): ToolIdentity | null {
  const itemId = nativeString(item.id);
  const callId = nativeString(item.call_id);
  if ((!itemId && !callId) || (item.id != null && !itemId) || (item.call_id != null && !callId))
    return null;
  const name = item.name ?? asRecord(item.function).name;
  if (name != null && typeof name !== "string") return null;
  return {
    type,
    itemId,
    callId,
    name: nativeString(name),
    namespace: nativeString(item.namespace),
  };
}

function mergeIdentity(left: ToolIdentity, right: ToolIdentity): ToolIdentity {
  return {
    type: left.type,
    itemId: left.itemId ?? right.itemId,
    callId: left.callId ?? right.callId,
    name: left.name ?? right.name,
    namespace: left.namespace ?? right.namespace,
  };
}

function mergeToolObservations(index: ToolIndex, tool: SeenTool, duplicate: SeenTool): boolean {
  if (!compatible(tool.identity, duplicate.identity)) return false;
  tool.identity = mergeIdentity(tool.identity, duplicate.identity);
  tool.hasItem ||= duplicate.hasItem;
  for (const id of duplicate.snapshots) tool.snapshots.add(id);
  index.tools.delete(duplicate);
  return true;
}

function indexTool(index: ToolIndex, tool: SeenTool): void {
  const { itemId, callId } = tool.identity;
  if (itemId) index.items.set(itemId, tool);
  if (callId) index.calls.set(callId, tool);
  index.tools.add(tool);
}

function recordTool(
  index: ToolIndex,
  identity: ToolIdentity,
  hasItem: boolean,
  snapshot?: number
): boolean {
  const byItem = identity.itemId ? index.items.get(identity.itemId) : undefined;
  const byCall = identity.callId ? index.calls.get(identity.callId) : undefined;
  if (byItem && !compatible(byItem.identity, identity)) return false;
  if (byCall && !compatible(byCall.identity, identity)) return false;
  const tool = byItem ?? byCall ?? { identity, snapshots: new Set<number>(), hasItem };
  tool.identity = mergeIdentity(tool.identity, identity);
  tool.hasItem ||= hasItem;
  if (byCall && tool !== byCall && !mergeToolObservations(index, tool, byCall)) return false;
  if (snapshot !== undefined) tool.snapshots.add(snapshot);
  indexTool(index, tool);
  return true;
}

function readFrameItemIdentity(
  item: OrchestrationBody,
  type: string,
  frame?: OrchestrationBody
): ToolIdentity | null {
  const itemId = frame?.item_id;
  const callId = frame?.call_id;
  if (itemId != null && item.id != null && itemId !== item.id) return null;
  if (callId != null && item.call_id != null && callId !== item.call_id) return null;
  return readIdentity({ ...item, id: item.id ?? itemId, call_id: item.call_id ?? callId }, type);
}

function recordItem(
  index: ToolIndex,
  value: unknown,
  snapshot?: number,
  frame?: OrchestrationBody
): boolean {
  const item = asRecord(value);
  const type = String(item.type ?? "");
  if (!RESPONSES_CLIENT_TOOL_TYPES.has(type)) {
    const itemId = nativeString(item.id);
    if (itemId) index.nonToolItems.add(itemId);
    return true;
  }
  const identity = readFrameItemIdentity(item, type, frame);
  return identity !== null && recordTool(index, identity, true, snapshot);
}

function recordFragment(index: ToolIndex, frame: OrchestrationBody): boolean {
  const type = fragmentTypes.get(String(frame.type));
  if (!type) return true;
  const identity = readIdentity(
    { id: frame.item_id, call_id: frame.call_id, name: frame.name },
    type
  );
  return identity !== null && recordTool(index, identity, false);
}

function validatedNames(index: ToolIndex, snapshotCount: number): string[] | null {
  const names: string[] = [];
  for (const { identity, snapshots, hasItem } of index.tools) {
    if (!hasItem || (identity.itemId && index.nonToolItems.has(identity.itemId))) return null;
    if (snapshots.size !== snapshotCount) return null;
    if (namedToolTypes.has(identity.type) && !identity.name) return null;
    names.push(identity.name ?? "");
  }
  return names;
}

/** Validate native calls across progress frames and the original terminal snapshots. */
export function readResponsesStreamToolNames(
  frames: readonly OrchestrationBody[],
  isTerminal: (frame: OrchestrationBody) => boolean
): string[] | null {
  const index: ToolIndex = {
    items: new Map(),
    calls: new Map(),
    tools: new Set(),
    nonToolItems: new Set(),
  };
  let snapshotCount = 0;
  for (const frame of frames) {
    const output = asArray(asRecord(frame.response ?? frame).output);
    // Compatible servers can omit or leave terminal output empty.
    const snapshot = output.length > 0 && isTerminal(frame) ? ++snapshotCount : undefined;
    if (!recordItem(index, frame.item, undefined, frame) || !recordFragment(index, frame))
      return null;
    if (!output.every((item) => recordItem(index, item, snapshot))) return null;
  }
  return validatedNames(index, snapshotCount);
}
