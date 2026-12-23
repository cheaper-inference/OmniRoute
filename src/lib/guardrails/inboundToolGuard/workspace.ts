/**
 * Original-request workspace hints, read before any masking.
 *
 * These are lexical only: nothing here stats, realpaths or resolves a symlink, so a root is a
 * caller-declared scope and never proof of filesystem authority.
 */

import { isAbsolutePathLike, normalizeLexicalPath } from "./path";

export type WorkspaceRootSource = "header" | "payload";

export type WorkspaceHint = Readonly<{
  root: string | null;
  source: WorkspaceRootSource | null;
}>;

export const noWorkspaceHint: WorkspaceHint = Object.freeze({ root: null, source: null });

export const workspaceRootHeader = "x-omniroute-workspace-root";

/** Workspace-hint scanning stops here; text past the bound yields no root. */
const MAX_HINT_CHARS = 256 * 1024;
const MAX_HINT_BLOCKS = 4096;

const cwdTag = /<cwd>([^<]*)<\/cwd>/gi;
// Anchored per line and applied after splitting, so no quantifier can slide across newlines and
// retry the line behind it.
const cwdLine = /^[ \t]*(?:cwd|working directory)[ \t]*[:=](.*)$/i;

function readHeader(
  headers: Headers | Record<string, string | string[] | undefined> | null | undefined,
  name: string
): string | null {
  if (!headers) return null;
  if (typeof (headers as Headers).get === "function") {
    const value = (headers as Headers).get(name);
    return typeof value === "string" && value.trim() ? value.trim() : null;
  }
  for (const [key, raw] of Object.entries(headers)) {
    if (key.toLowerCase() !== name) continue;
    const value = Array.isArray(raw) ? raw[0] : raw;
    return typeof value === "string" && value.trim() ? value.trim() : null;
  }
  return null;
}

/** Every environment hint in one text, in the order it appears. */
function hintsInText(text: string, into: Set<string>): void {
  for (const match of text.matchAll(cwdTag)) {
    const value = match[1].trim();
    if (value) into.add(value);
  }
  for (const line of text.split("\n")) {
    const match = cwdLine.exec(line);
    if (!match) continue;
    const value = match[1].trim().replace(/^["']|["']$/g, "");
    if (value) into.add(value);
  }
}

function collectText(
  value: unknown,
  into: Set<string>,
  budget: { left: number; blocks: number }
): void {
  if (budget.left <= 0 || typeof value !== "string") return;
  const slice = value.slice(0, budget.left);
  budget.left -= slice.length;
  hintsInText(slice, into);
}

function collectSystem(
  value: unknown,
  into: Set<string>,
  budget: { left: number; blocks: number }
): void {
  if (typeof value === "string") return collectText(value, into, budget);
  if (!Array.isArray(value)) return;
  for (const block of value) {
    if (budget.left <= 0 || budget.blocks-- <= 0) return;
    if (block && typeof block === "object" && "text" in block) {
      collectText((block as { text?: unknown }).text, into, budget);
    }
  }
}

function collectContent(
  value: unknown,
  into: Set<string>,
  budget: { left: number; blocks: number }
): void {
  if (typeof value === "string") return collectText(value, into, budget);
  if (!Array.isArray(value)) return;
  for (const part of value) {
    if (budget.left <= 0 || budget.blocks-- <= 0) return;
    if (part && typeof part === "object" && "text" in part) {
      collectText((part as { text?: unknown }).text, into, budget);
    }
  }
}

/**
 * The original request's own declarations: instructions, system/developer text and the first user
 * environment hint. Assistant history is never scanned, and no model-generated hint is chosen over
 * another. A request whose hints disagree yields null rather than a guess.
 */
function collectItemHints(
  body: Record<string, unknown>,
  found: Set<string>,
  budget: { left: number; blocks: number }
): void {
  const items = Array.isArray(body.input)
    ? body.input
    : Array.isArray(body.messages)
      ? body.messages
      : [];
  for (const item of items.slice(0, 6)) {
    if (budget.left <= 0 || budget.blocks < 0) return;
    if (!item || typeof item !== "object") continue;
    const role = (item as { role?: unknown }).role;
    // Only the caller's own declarations set the scope. Model output and tool results are
    // untrusted history, so a forged tool result must not become the workspace root.
    if (role !== undefined && role !== "user" && role !== "system" && role !== "developer")
      continue;
    collectContent((item as { content?: unknown }).content, found, budget);
  }
}

export function extractWorkspaceRootFromPayload(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const body = payload as Record<string, unknown>;
  const budget = { left: MAX_HINT_CHARS, blocks: MAX_HINT_BLOCKS };
  const found = new Set<string>();
  collectText(body.instructions, found, budget);
  collectSystem(body.system, found, budget);
  collectSystem(body.developer, found, budget);
  // A Responses request may carry its whole prompt as a string input.
  if (typeof body.input === "string") collectText(body.input, found, budget);
  collectItemHints(body, found, budget);
  if (budget.left <= 0 || budget.blocks < 0) return null;
  const roots = new Set<string>();
  for (const hint of found) if (isAbsolutePathLike(hint)) roots.add(normalizeLexicalPath(hint));
  return roots.size === 1 ? [...roots][0] : null;
}

/**
 * Header first, then the unique payload hint. An invalid header is not a root, and it does not
 * suppress a valid payload hint.
 */
export function resolveWorkspaceHint(
  payload: unknown,
  headers?: Headers | Record<string, string | string[] | undefined> | null
): WorkspaceHint {
  const header = readHeader(headers, workspaceRootHeader);
  if (header && isAbsolutePathLike(header)) {
    return Object.freeze({ root: normalizeLexicalPath(header), source: "header" as const });
  }
  const root = extractWorkspaceRootFromPayload(payload);
  if (root) return Object.freeze({ root, source: "payload" as const });
  return noWorkspaceHint;
}
