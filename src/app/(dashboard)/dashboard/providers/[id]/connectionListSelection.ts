/**
 * Display order and Shift+click selection for the provider connections list.
 *
 * The sort is visual only: stored priority stays put, and the up/down controls
 * still swap priority neighbors. A Shift+click covers the rows on screen
 * (the current page, after the health filter, the search, and tag grouping).
 */
import { compareTr } from "@/shared/utils/turkishText";
import { isHealthyConnection, matchesHealthFilter } from "./connectionHealthFilter";
import { filterConnectionsByQuery } from "./connectionsSearchFilter";
import type { ConnectionRowConnection } from "./components/ConnectionRow";

export const CONNECTION_LIST_SORTS = [
  "priority",
  "active-first",
  "disabled-first",
  "healthy-first",
  "error-first",
  "name",
] as const;

export type ConnectionListSort = (typeof CONNECTION_LIST_SORTS)[number];

export const DEFAULT_CONNECTION_LIST_SORT: ConnectionListSort = "priority";

export function isConnectionListSort(value: string): value is ConnectionListSort {
  return (CONNECTION_LIST_SORTS as readonly string[]).includes(value);
}

export const CONNECTION_SORT_LABELS: Record<ConnectionListSort, { key: string; fallback: string }> =
  {
    priority: { key: "connectionSortPriority", fallback: "Priority" },
    "active-first": { key: "connectionSortActiveFirst", fallback: "Active first" },
    "disabled-first": { key: "connectionSortDisabledFirst", fallback: "Disabled first" },
    "healthy-first": { key: "connectionSortHealthyFirst", fallback: "Healthy first" },
    "error-first": { key: "connectionSortErrorFirst", fallback: "Error first" },
    name: { key: "connectionSortName", fallback: "Name" },
  };

export interface ConnectionPageGroup<T> {
  tag: string;
  total: number;
  rows: T[];
}

export interface ConnectionListView<T> {
  sorted: T[];
  filtered: T[];
  pageItems: T[];
  visibleItems: T[];
  pageGroups: ConnectionPageGroup<T>[];
  grouped: boolean;
  totalPages: number;
  clampedPage: number;
  pageStart: number;
  pageEnd: number;
}

interface ConnectionListQuery {
  sort: ConnectionListSort;
  healthFilter: string;
  query: string;
  page: number;
  pageSize: number;
}

interface RangeSelectionAction {
  id: string;
  anchorId?: string | null;
  checked: boolean;
  shiftKey?: boolean;
}

function byPriority<T extends { priority?: number }>(a: T, b: T): number {
  return (a.priority || 0) - (b.priority || 0);
}

function displayName(connection: ConnectionRowConnection): string {
  return connection.name || connection.email || connection.displayName || connection.id || "";
}

function connectionTag(connection: ConnectionRowConnection): string {
  const tag = connection.providerSpecificData?.tag;
  return typeof tag === "string" ? tag.trim() : "";
}

function connectionsHaveTags(connections: readonly ConnectionRowConnection[]): boolean {
  return connections.some((connection) => Boolean(connection.providerSpecificData?.tag));
}

function rankActive(connection: ConnectionRowConnection): number {
  return connection.isActive !== false ? 0 : 1;
}

function rankDisabled(connection: ConnectionRowConnection): number {
  return connection.isActive === false ? 0 : 1;
}

function rankHealthy(connection: ConnectionRowConnection): number {
  return isHealthyConnection(connection) ? 0 : 1;
}

function rankUnavailable(connection: ConnectionRowConnection): number {
  return isHealthyConnection(connection) ? 1 : 0;
}

function compareActiveFirst(a: ConnectionRowConnection, b: ConnectionRowConnection): number {
  return rankActive(a) - rankActive(b) || byPriority(a, b);
}

function compareDisabledFirst(a: ConnectionRowConnection, b: ConnectionRowConnection): number {
  return rankDisabled(a) - rankDisabled(b) || byPriority(a, b);
}

function compareHealthyFirst(a: ConnectionRowConnection, b: ConnectionRowConnection): number {
  return rankHealthy(a) - rankHealthy(b) || byPriority(a, b);
}

function compareErrorFirst(a: ConnectionRowConnection, b: ConnectionRowConnection): number {
  return rankUnavailable(a) - rankUnavailable(b) || byPriority(a, b);
}

function compareName(a: ConnectionRowConnection, b: ConnectionRowConnection): number {
  return compareTr(displayName(a), displayName(b)) || byPriority(a, b);
}

const SORTERS: Record<
  ConnectionListSort,
  (a: ConnectionRowConnection, b: ConnectionRowConnection) => number
> = {
  priority: byPriority,
  "active-first": compareActiveFirst,
  "disabled-first": compareDisabledFirst,
  "healthy-first": compareHealthyFirst,
  "error-first": compareErrorFirst,
  name: compareName,
};

export function sortProviderConnections<T extends ConnectionRowConnection>(
  connections: readonly T[],
  sort: ConnectionListSort
): T[] {
  const copy = connections.slice();
  copy.sort((a, b) => SORTERS[sort](a, b));
  return copy;
}

export function priorityNeighbor<T extends { id?: string; priority?: number }>(
  connections: readonly T[],
  id: string | undefined,
  direction: -1 | 1
): T | undefined {
  if (!id) return undefined;
  const ordered = connections.slice().sort(byPriority);
  const index = ordered.findIndex((row) => row.id === id);
  if (index < 0) return undefined;
  return ordered[index + direction];
}

function compareGroupTags(a: string, b: string): number {
  if (a === "") return -1;
  if (b === "") return 1;
  return compareTr(a, b);
}

function groupTags<T extends ConnectionRowConnection>(filtered: readonly T[]): string[] {
  const seen = new Set<string>();
  for (const connection of filtered) seen.add(connectionTag(connection));
  return Array.from(seen).sort(compareGroupTags);
}

function pageGroupsFor<T extends ConnectionRowConnection>(
  filtered: readonly T[],
  pageItems: readonly T[]
): ConnectionPageGroup<T>[] {
  const totals = new Map<string, number>();
  for (const connection of filtered) {
    const tag = connectionTag(connection);
    totals.set(tag, (totals.get(tag) ?? 0) + 1);
  }
  const rowsByTag = new Map<string, T[]>();
  for (const connection of pageItems) {
    const tag = connectionTag(connection);
    const rows = rowsByTag.get(tag);
    if (rows) rows.push(connection);
    else rowsByTag.set(tag, [connection]);
  }
  const groups: ConnectionPageGroup<T>[] = [];
  for (const tag of groupTags(filtered)) {
    const rows = rowsByTag.get(tag);
    if (!rows || rows.length === 0) continue;
    groups.push({ tag, total: totals.get(tag) ?? rows.length, rows });
  }
  return groups;
}

export function buildConnectionListView<T extends ConnectionRowConnection>(
  connections: readonly T[],
  query: ConnectionListQuery
): ConnectionListView<T> {
  const sorted = sortProviderConnections(connections, query.sort);
  const healthFiltered =
    query.healthFilter === "all"
      ? sorted
      : sorted.filter((row) => matchesHealthFilter(row, query.healthFilter));
  const filtered = filterConnectionsByQuery(query.query, healthFiltered);
  const totalPages = Math.max(1, Math.ceil(filtered.length / query.pageSize));
  const clampedPage = Math.min(query.page, totalPages - 1);
  const pageStart = clampedPage * query.pageSize;
  const pageEnd = pageStart + query.pageSize;
  const pageItems = filtered.slice(pageStart, pageEnd);
  const grouped = connectionsHaveTags(sorted);
  const pageGroups = grouped ? pageGroupsFor(filtered, pageItems) : [];
  const visibleItems = grouped ? pageGroups.flatMap((group) => group.rows) : pageItems;
  return {
    sorted,
    filtered,
    pageItems,
    visibleItems,
    pageGroups,
    grouped,
    totalPages,
    clampedPage,
    pageStart,
    pageEnd,
  };
}

function rangeIds(visibleIds: readonly string[], action: RangeSelectionAction): readonly string[] {
  const clicked = visibleIds.indexOf(action.id);
  if (clicked < 0) return [];
  const anchor = action.shiftKey && action.anchorId ? visibleIds.indexOf(action.anchorId) : -1;
  if (anchor < 0) return [action.id];
  const start = Math.min(anchor, clicked);
  const end = Math.max(anchor, clicked);
  return visibleIds.slice(start, end + 1);
}

function applyChecked(selected: Set<string>, ids: readonly string[], checked: boolean) {
  for (const id of ids) {
    if (checked) selected.add(id);
    else selected.delete(id);
  }
}

export function applyConnectionRangeSelection(
  visibleIds: readonly string[],
  selectedIds: Iterable<string>,
  action: RangeSelectionAction
): string[] {
  const selected = new Set(selectedIds);
  if (!visibleIds.includes(action.id)) return [...selected];
  applyChecked(selected, rangeIds(visibleIds, action), action.checked);
  const visibleSelected = visibleIds.filter((id) => selected.has(id));
  const hiddenSelected = [...selected].filter((id) => !visibleIds.includes(id));
  return [...visibleSelected, ...hiddenSelected];
}
