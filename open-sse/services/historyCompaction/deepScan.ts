import { inspectItems } from "./adapters/index.ts";
import { validateToolPairs } from "./toolPairs.ts";
import type { ShallowGroup } from "./shallow.ts";
import type { HistoryProtocol } from "./types.ts";
import { isNonEmptyString, isRecord } from "./guards.ts";

export interface ReferenceEdge {
  sourceGroup: number;
  targetGroup: number;
  targetId: string;
}

export type DeepScanResult =
  | { ok: true; referenceEdges: ReferenceEdge[] }
  | {
      ok: false;
      kind: "invalid_input" | "structure_limit" | "unsupported" | "unsatisfiable";
      status: number;
      code: string;
    };

const ITEM_LIMIT = 10_000;

function fail(
  kind: "invalid_input" | "structure_limit" | "unsupported" | "unsatisfiable",
  status: number,
  code: string
): DeepScanResult {
  return { ok: false, kind, status, code };
}

function invalidInput(): DeepScanResult {
  return fail("invalid_input", 422, "history_compaction_invalid_input");
}

function hasUpstreamConversation(body: Record<string, unknown>): boolean {
  const conversation = body.conversation;
  if (isNonEmptyString(conversation)) return true;
  return isRecord(conversation) && isNonEmptyString(conversation.id);
}

interface ReferenceResolution {
  invalid: boolean;
  unresolvedProviderOwned: boolean;
  edges: ReferenceEdge[];
}

function indexReferenceTargets(facts: ReturnType<typeof inspectItems>) {
  const targetCounts = new Map<string, number>();
  const targetItemIndex = new Map<string, number>();
  for (let index = 0; index < facts.length; index += 1) {
    for (const id of facts[index].ownItemIds) {
      targetCounts.set(id, (targetCounts.get(id) ?? 0) + 1);
      targetItemIndex.set(id, index);
    }
  }
  return { targetCounts, targetItemIndex };
}

function resolveReferences(
  facts: ReturnType<typeof inspectItems>,
  protocol: HistoryProtocol,
  body: Record<string, unknown>,
  groups: ShallowGroup[]
): ReferenceResolution {
  if (protocol !== "responses_inline") {
    return {
      invalid: false,
      unresolvedProviderOwned: hasUpstreamConversation(body),
      edges: [],
    };
  }

  const itemGroup = new Array<number>(facts.length).fill(0);
  for (const group of groups) {
    for (const itemIndex of group.itemIndices) itemGroup[itemIndex] = group.index;
  }

  const { targetCounts, targetItemIndex } = indexReferenceTargets(facts);

  const seenRefIds = new Set<string>();
  const edges: ReferenceEdge[] = [];
  let unresolvedProviderOwned = hasUpstreamConversation(body);

  for (let index = 0; index < facts.length; index += 1) {
    const fact = facts[index];
    if (!fact.isItemReference || fact.itemReferenceId === null) continue;
    const refId = fact.itemReferenceId;
    if (seenRefIds.has(refId)) return { invalid: true, unresolvedProviderOwned: false, edges: [] };
    seenRefIds.add(refId);

    const count = targetCounts.get(refId) ?? 0;
    if (count > 1) return { invalid: true, unresolvedProviderOwned: false, edges: [] };
    if (count === 0) {
      unresolvedProviderOwned = true;
      continue;
    }
    const targetIndex = targetItemIndex.get(refId) as number;
    edges.push({
      sourceGroup: itemGroup[index],
      targetGroup: itemGroup[targetIndex],
      targetId: refId,
    });
  }

  return { invalid: false, unresolvedProviderOwned, edges };
}

/**
 * Full deep scan used only when N > maxGroups. Order follows the counterfactual
 * precedence: structure limit, known structural/reference ID errors (422),
 * unresolved upstream-held history references (422 unsupported), then unproven
 * dependency closure (413 unsatisfiable).
 */
export function deepScanGroups(input: {
  items: readonly unknown[];
  groups: ShallowGroup[];
  shallowErrors: readonly string[];
  protocol: HistoryProtocol;
  body: Record<string, unknown>;
}): DeepScanResult {
  const { items, groups, shallowErrors, protocol, body } = input;
  if (shallowErrors.length > 0) return invalidInput();
  if (items.length > ITEM_LIMIT) {
    return fail("structure_limit", 413, "history_compaction_structure_limit");
  }

  const facts = inspectItems(items, protocol);
  if (!validateToolPairs(facts, groups, protocol)) return invalidInput();

  const refs = resolveReferences(facts, protocol, body, groups);
  if (refs.invalid) return invalidInput();
  if (refs.unresolvedProviderOwned) {
    return fail("unsupported", 422, "history_compaction_unsupported");
  }

  if (groups.some((group) => group.hasUnknownKind)) {
    return fail("unsatisfiable", 413, "history_budget_unsatisfiable");
  }

  return { ok: true, referenceEdges: refs.edges };
}
