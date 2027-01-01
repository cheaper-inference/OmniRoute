import { inspectItems, type ItemFacts } from "./adapters/index.ts";
import type { HistoryProtocol } from "./types.ts";

export interface ShallowGroup {
  /** 1-based original group index. */
  index: number;
  /** 0-based indices of top-level items belonging to this group. */
  itemIndices: number[];
  isSystem: boolean;
  isSpecialFirst: boolean;
  isRealUser: boolean;
  hasUserRole: boolean;
  isStandaloneReasoning: boolean;
  hasNativeCompaction: boolean;
  hasConfigUpdate: boolean;
  hasAdditionalTools: boolean;
  hasUnknownKind: boolean;
}

interface MutableGroup extends ShallowGroup {
  allItemsSystem: boolean;
  anyItemRealUser: boolean;
  anyItemUserRole: boolean;
  acceptsReasoning: boolean;
}

function createGroup(
  index: number,
  itemIndex: number,
  fact: ItemFacts,
  isStandaloneReasoning: boolean
): MutableGroup {
  return {
    index,
    itemIndices: [itemIndex],
    isSystem: fact.isSystem,
    isSpecialFirst: false,
    isRealUser: fact.isRealUser && !isStandaloneReasoning,
    hasUserRole: fact.hasUserRole,
    isStandaloneReasoning,
    hasNativeCompaction: fact.hasNativeCompaction,
    hasConfigUpdate: fact.isConfigUpdate,
    hasAdditionalTools: fact.isAdditionalTools,
    hasUnknownKind: fact.hasUnknownKind,
    allItemsSystem: fact.isSystem,
    anyItemRealUser: fact.isRealUser,
    anyItemUserRole: fact.hasUserRole,
    acceptsReasoning:
      !isStandaloneReasoning &&
      (fact.boundary === "call" || fact.boundary === "result" || fact.isAssistant),
  };
}

function appendToGroup(group: MutableGroup, itemIndex: number, fact: ItemFacts): void {
  group.itemIndices.push(itemIndex);
  group.allItemsSystem = group.allItemsSystem && fact.isSystem;
  group.isSystem = group.allItemsSystem;
  group.anyItemRealUser = group.anyItemRealUser || fact.isRealUser;
  group.anyItemUserRole = group.anyItemUserRole || fact.hasUserRole;
  group.hasUserRole = group.anyItemUserRole;
  group.isRealUser = group.anyItemRealUser && !group.isStandaloneReasoning;
  group.isStandaloneReasoning = false;
  group.hasNativeCompaction = group.hasNativeCompaction || fact.hasNativeCompaction;
  group.hasConfigUpdate = group.hasConfigUpdate || fact.isConfigUpdate;
  group.hasAdditionalTools = group.hasAdditionalTools || fact.isAdditionalTools;
  group.hasUnknownKind = group.hasUnknownKind || fact.hasUnknownKind;
}

function finish(group: MutableGroup): ShallowGroup {
  return {
    index: group.index,
    itemIndices: group.itemIndices,
    isSystem: group.isSystem,
    isSpecialFirst: group.isSpecialFirst,
    isRealUser: group.isRealUser,
    hasUserRole: group.hasUserRole,
    isStandaloneReasoning: group.isStandaloneReasoning,
    hasNativeCompaction: group.hasNativeCompaction,
    hasConfigUpdate: group.hasConfigUpdate,
    hasAdditionalTools: group.hasAdditionalTools,
    hasUnknownKind: group.hasUnknownKind,
  };
}

function appendReasoning(
  groups: MutableGroup[],
  openTool: MutableGroup | null,
  itemIndex: number,
  fact: ItemFacts
): void {
  const last = groups[groups.length - 1];
  if (openTool !== null) appendToGroup(openTool, itemIndex, fact);
  else if (last?.acceptsReasoning) appendToGroup(last, itemIndex, fact);
  else groups.push(createGroup(groups.length + 1, itemIndex, fact, true));
}

function applySpecialFirst(groups: ShallowGroup[], protocol: HistoryProtocol): void {
  if (protocol === "claude_messages") {
    // Spec section 13: preserve Claude's first user-role message (including a
    // leading tool_result user container in a continued history).
    const firstUserContainer = groups.find((group) => group.hasUserRole);
    if (firstUserContainer) firstUserContainer.isSpecialFirst = true;
  } else if (protocol === "gemini_generate" && groups.length > 0) {
    // Gemini routing instructions occupy the first Content (same convention as
    // agenticCompaction pinning contents[0] for Gemini).
    groups[0].isSpecialFirst = true;
  }
}

/**
 * Shallow group automaton (spec 8.1). Cross-item IDs never decide N: an open tool
 * group absorbs immediately following tool-result containers regardless of ID
 * match; only ordinary non-tool items close it. openTool is strictly an open
 * tool-call group, so an orphan result group can never absorb later calls.
 */
export function buildShallowGroups(
  items: readonly unknown[],
  protocol: HistoryProtocol
): { groups: ShallowGroup[]; shallowErrors: string[] } {
  const facts = inspectItems(items, protocol);
  const shallowErrors: string[] = [];
  facts.forEach((fact, index) => {
    if (!fact.validShape) shallowErrors.push(`item ${index} has an invalid local shape`);
  });

  const raw: MutableGroup[] = [];
  let openTool: MutableGroup | null = null;

  facts.forEach((fact, itemIndex) => {
    if (fact.boundary === "message") {
      openTool = null;
      raw.push(createGroup(raw.length + 1, itemIndex, fact, false));
      return;
    }
    if (fact.boundary === "reasoning") {
      appendReasoning(raw, openTool, itemIndex, fact);
      return;
    }
    if (fact.boundary === "result") {
      if (openTool !== null) {
        appendToGroup(openTool, itemIndex, fact);
      } else {
        raw.push(createGroup(raw.length + 1, itemIndex, fact, false));
      }
      return;
    }
    // Tool call container: Responses merges consecutive function_call items into
    // the open group; other protocols start a new tool group for a new call container.
    if (protocol === "responses_inline" && openTool !== null) {
      appendToGroup(openTool, itemIndex, fact);
    } else {
      const group = createGroup(raw.length + 1, itemIndex, fact, false);
      raw.push(group);
      openTool = group;
    }
  });

  const groups = raw.map(finish);
  applySpecialFirst(groups, protocol);
  return { groups, shallowErrors };
}
