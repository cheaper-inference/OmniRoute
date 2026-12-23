import type { ItemFacts, ToolOp } from "./adapters/index.ts";
import type { ShallowGroup } from "./shallow.ts";

/**
 * Group-scoped ID matching over ordered ops: every result must consume a
 * still-unconsumed call in the same atomic group, and duplicate call IDs across
 * groups are rejected. Only the final group (lastGroup) may leave calls unclosed.
 */
function pairIdGroupValid(
  groupFacts: readonly ItemFacts[],
  groupIndex: number,
  lastGroupIndex: number,
  seenCallIds: Set<string>
): boolean {
  const openById = new Map<string, number>();
  let openTotal = 0;

  for (const fact of groupFacts) {
    for (const op of fact.ops) {
      if (op.kind === "call") {
        const id = op.id as string;
        if (seenCallIds.has(id)) return false;
        seenCallIds.add(id);
        openById.set(id, (openById.get(id) ?? 0) + 1);
        openTotal += 1;
      } else {
        const id = op.id as string;
        const count = openById.get(id) ?? 0;
        if (count < 1) return false;
        if (count === 1) openById.delete(id);
        else openById.set(id, count - 1);
        openTotal -= 1;
      }
    }
  }

  return openTotal === 0 || groupIndex === lastGroupIndex;
}

type GeminiIdKey = string | null;
const ABSENT_ID: GeminiIdKey = null;

interface GeminiOpenState {
  /** name -> (idKey -> open count); null represents absent id (never collides with any string). */
  byName: Map<string, Map<GeminiIdKey, number>>;
  /** name -> total open calls of that name. */
  totals: Map<string, number>;
}

function callKeyOf(op: ToolOp): GeminiIdKey {
  return op.id !== undefined && op.id !== "" ? op.id : ABSENT_ID;
}

function openGeminiCall(state: GeminiOpenState, seenCallIds: Set<string>, op: ToolOp): boolean {
  if (op.id !== undefined && op.id !== "") {
    if (seenCallIds.has(op.id)) return false;
    seenCallIds.add(op.id);
  }
  const name = op.name as string;
  let inner = state.byName.get(name);
  if (!inner) {
    inner = new Map();
    state.byName.set(name, inner);
  }
  const idKey = callKeyOf(op);
  inner.set(idKey, (inner.get(idKey) ?? 0) + 1);
  state.totals.set(name, (state.totals.get(name) ?? 0) + 1);
  return true;
}

function consumeByKey(state: GeminiOpenState, name: string, idKey: GeminiIdKey): boolean {
  const inner = state.byName.get(name);
  const count = inner?.get(idKey) ?? 0;
  if (count !== 1) return false;
  inner.delete(idKey);
  state.totals.set(name, (state.totals.get(name) ?? 1) - 1);
  return true;
}

function consumeIdLess(state: GeminiOpenState, name: string): boolean {
  if ((state.totals.get(name) ?? 0) !== 1) return false;
  const inner = state.byName.get(name) as Map<GeminiIdKey, number>;
  const key = inner.keys().next().value as GeminiIdKey;
  inner.delete(key);
  state.totals.set(name, 0);
  return true;
}

function consumeGeminiResult(state: GeminiOpenState, op: ToolOp): boolean {
  const name = op.name as string;
  const key = callKeyOf(op);
  return key !== ABSENT_ID ? consumeByKey(state, name, key) : consumeIdLess(state, name);
}

/**
 * Gemini pairing mirrors translator intent while enforcing spec L173 ambiguity
 * rules: a result with an explicit id matches an open call of the same name and
 * exact id; an id-less result requires exactly one open call of that name. Explicit
 * non-empty call IDs must not repeat across the inline scan. Linear O(parts).
 */
function pairGeminiGroupValid(
  groupFacts: readonly ItemFacts[],
  groupIndex: number,
  lastGroupIndex: number,
  seenCallIds: Set<string>
): boolean {
  const state: GeminiOpenState = { byName: new Map(), totals: new Map() };

  for (const fact of groupFacts) {
    for (const op of fact.ops) {
      const ok =
        op.kind === "call"
          ? openGeminiCall(state, seenCallIds, op)
          : consumeGeminiResult(state, op);
      if (!ok) return false;
    }
  }

  let openTotal = 0;
  for (const count of state.totals.values()) openTotal += count;
  return openTotal === 0 || groupIndex === lastGroupIndex;
}

export function validateToolPairs(
  facts: readonly ItemFacts[],
  groups: readonly ShallowGroup[],
  protocol: string
): boolean {
  const seenCallIds = new Set<string>();
  const lastGroupIndex = groups.length;
  const isGemini = protocol === "gemini_generate";

  for (const group of groups) {
    const groupFacts = group.itemIndices.map((itemIndex) => facts[itemIndex]);
    const ok = isGemini
      ? pairGeminiGroupValid(groupFacts, group.index, lastGroupIndex, seenCallIds)
      : pairIdGroupValid(groupFacts, group.index, lastGroupIndex, seenCallIds);
    if (!ok) return false;
  }
  return true;
}
