import { isRecord } from "../guards.ts";

export type BoundaryKind = "call" | "result" | "reasoning" | "message";

export interface ToolOp {
  kind: "call" | "result";
  id?: string;
  name?: string;
}

/**
 * Local, single-item facts. `ops` preserves call/result order inside the item so
 * local order and pairing checks never reorder results ahead of calls. Nothing
 * here inspects another item; cross-item relation checks belong to deep scan.
 */
export interface ItemFacts {
  validShape: boolean;
  boundary: BoundaryKind;
  isSystem: boolean;
  isAssistant: boolean;
  isRealUser: boolean;
  hasUserRole: boolean;
  hasNativeCompaction: boolean;
  isCompactionTrigger: boolean;
  isConfigUpdate: boolean;
  isAdditionalTools: boolean;
  hasUnknownKind: boolean;
  isItemReference: boolean;
  itemReferenceId: string | null;
  ownItemIds: string[];
  ops: ToolOp[];
}

export function baseFacts(validShape = true): ItemFacts {
  return {
    validShape,
    boundary: "message",
    isSystem: false,
    isAssistant: false,
    isRealUser: false,
    hasUserRole: false,
    hasNativeCompaction: false,
    isCompactionTrigger: false,
    isConfigUpdate: false,
    isAdditionalTools: false,
    hasUnknownKind: false,
    isItemReference: false,
    itemReferenceId: null,
    ownItemIds: [],
    ops: [],
  };
}

/** Local shape failure while preserving the item's recognizable container boundary for group counting. */
export function invalidFactsWithBoundary(boundary: BoundaryKind, hasUserRole = false): ItemFacts {
  const facts = baseFacts(false);
  facts.boundary = boundary;
  facts.hasUserRole = hasUserRole;
  return facts;
}

export function boundaryForKinds(hasCall: boolean, hasResult: boolean): BoundaryKind {
  return hasCall ? "call" : hasResult ? "result" : "message";
}

export function setBoundaryFromOps(facts: ItemFacts): void {
  const hasCall = facts.ops.some((op) => op.kind === "call");
  const hasResult = facts.ops.some((op) => op.kind === "result");
  facts.boundary = boundaryForKinds(hasCall, hasResult);
}

/**
 * True when a result appears before a call inside the SAME provider container
 * (locally malformed shape). Results in a later container may arrive in any order.
 */
export function hasReversedLocalOps(ops: readonly ToolOp[]): boolean {
  let seenResult = false;
  for (const op of ops) {
    if (op.kind === "result") seenResult = true;
    else if (seenResult) return true;
  }
  return false;
}

export function hasUnknownKeys(item: Record<string, unknown>, known: ReadonlySet<string>): boolean {
  return Object.keys(item).some((key) => !known.has(key));
}

export function hasValidOwnId(item: Record<string, unknown>): boolean {
  return item.id === undefined || typeof item.id === "string";
}

export interface BlockScan {
  localError: boolean;
  unknownKind: boolean;
}

/**
 * Single shared classifier for string-or-array text/block content fields.
 * - Non-string/non-array value -> localError (422 shallow invalid_input).
 * - Known text block with non-string text -> localError.
 * - Unknown block type or unknown key on a block -> unknownKind (unproven closure 413).
 */
export function classifyBlocksContent(
  content: unknown,
  textTypes: ReadonlySet<string>,
  textKeys: ReadonlySet<string>,
  keysByType?: Readonly<Record<string, ReadonlySet<string>>>
): BlockScan {
  if (typeof content === "string") return { localError: false, unknownKind: false };
  if (!Array.isArray(content)) return { localError: true, unknownKind: false };

  let unknownKind = false;
  for (const part of content) {
    if (!isRecord(part) || typeof part.type !== "string") return { localError: true, unknownKind };
    if (!textTypes.has(part.type)) {
      unknownKind = true;
      continue;
    }
    if (typeof part.text !== "string") return { localError: true, unknownKind };
    const allowed =
      keysByType && Object.hasOwn(keysByType, part.type) ? keysByType[part.type] : textKeys;
    if (hasUnknownKeys(part, allowed)) unknownKind = true;
  }
  return { localError: false, unknownKind };
}

export type ItemInspector = (item: unknown) => ItemFacts;
