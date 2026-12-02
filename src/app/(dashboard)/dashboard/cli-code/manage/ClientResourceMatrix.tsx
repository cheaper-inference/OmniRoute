"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@omniroute/ui-kit/dialog";
import { Button } from "@/shared/components";
import Checkbox from "@/shared/components/Checkbox";
import { matchesSearch } from "@/shared/utils/turkishText";
import styles from "./ClientResourceMatrix.module.css";

type Resource = "skills" | "mcp" | "plugins";
type Action = "import" | "enable" | "disable" | "update" | "uninstall";
type Assignment = {
  enabled: boolean;
  canEnable: boolean;
  canDisable: boolean;
  nativeToggle?: boolean;
  canUpdate?: boolean;
  canUninstall?: boolean;
  reason?: string;
};
type Item = {
  id: string;
  name: string;
  label?: string;
  canImport?: boolean;
  importReason?: string;
  description?: string;
  managed: boolean;
  shared?: boolean;
  sourceClient?: string;
  source?: string;
  version?: string;
  nativeStatus?: string;
  ambiguous?: boolean;
  clients: Partial<Record<string, Assignment>>;
};
type Library = {
  items: Item[];
  errors?: Record<string, string>;
  results?: { id: string; ok: boolean; error?: string }[];
};
type MatrixProps = {
  resource: Resource;
  clients: Record<string, string>;
  refresh?: number;
  onNativeChange?: () => void;
};
type ChangeLibrary = (action: Action, target: Item[], client?: string) => Promise<void>;

const endpoints = {
  skills: "/api/local/client-skill-library",
  mcp: "/api/local/client-mcp-library",
  plugins: "/api/local/client-plugin-library",
};
const unmanagedMessage = {
  skills: "unmanagedSkills",
  mcp: "unmanagedMcp",
  plugins: "unmanagedPlugins",
} as const;
const actionSelect = "rounded-md border border-border bg-surface px-2 py-1.5 text-sm";

async function readLibrary(endpoint: string, init?: RequestInit): Promise<Library> {
  const response = await fetch(endpoint, { cache: "no-store", ...init });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message ?? data.error ?? String(response.status));
  return data;
}

function mergePluginScope(
  previous: Library | undefined,
  part: Library,
  scope: ReadonlySet<string>
) {
  const outside = (client?: string) => !client || !scope.has(client);
  return {
    results: part.results ?? previous?.results,
    items: [
      ...(previous?.items ?? []).filter(({ sourceClient }) => outside(sourceClient)),
      ...part.items,
    ],
    errors: {
      ...Object.fromEntries(
        Object.entries(previous?.errors ?? {}).filter(([client]) => outside(client))
      ),
      ...part.errors,
    },
  };
}

const clientFilter = (clients: Iterable<string>) =>
  new URLSearchParams([...clients].map((id) => ["client", id]));

const sourceName = (item: Item, clients: MatrixProps["clients"]) =>
  item.sourceClient === "cc-switch" ? "CC Switch" : item.sourceClient && clients[item.sourceClient];
function canChange(resource: Resource, item: Item, client: string, action: "enable" | "disable") {
  const state = item.clients[client];
  if (!state || item.ambiguous || state.enabled === (action === "enable")) return false;
  if (action === "enable" ? state.canEnable : state.canDisable) return true;
  if (state.nativeToggle) return false;
  return (
    resource === "skills" &&
    !item.managed &&
    (action === "enable" ? !state.reason : item.sourceClient === client)
  );
}
const selectableItem = (item: Item) =>
  !item.ambiguous && (item.managed || item.canImport !== false);

function useLibrary(
  resource: Resource,
  clientIds: string,
  refresh: number,
  onChange: (action: Action, result: Library) => void
) {
  const [library, setLibrary] = useState<Library>();
  const [busy, setBusy] = useState(true);
  const splitPlugins = resource === "plugins" && clientIds.split(",").includes("hermes");
  const [hermesLoading, setHermesLoading] = useState(splitPlugins);
  const [error, setError] = useState("");
  const endpoint = endpoints[resource];

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const scope = new Set(clientIds.split(",").filter((id) => id !== "hermes"));
    if (splitPlugins) {
      const hermes = new Set(["hermes"]);
      void readLibrary(`${endpoint}?client=hermes`, options)
        .catch((error: unknown) => ({ items: [], errors: { hermes: String(error) } }))
        .then((result) => {
          if (controller.signal.aborted) return;
          setLibrary((previous) => mergePluginScope(previous, result, hermes));
          setHermesLoading(false);
        });
    }
    const main = splitPlugins
      ? scope.size
        ? readLibrary(`${endpoint}?${clientFilter(scope)}`, options)
        : Promise.resolve({ items: [] })
      : readLibrary(endpoint, options);
    void main
      .then((result) => {
        if (controller.signal.aborted) return;
        setLibrary((previous) =>
          splitPlugins ? mergePluginScope(previous, result, scope) : result
        );
        setError("");
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setError(String(error));
      })
      .finally(() => {
        if (!controller.signal.aborted) setBusy(false);
      });
    return () => controller.abort();
  }, [endpoint, refresh, clientIds, splitPlugins]);

  async function change(action: Action, target: Item[], client?: string) {
    setBusy(true);
    setError("");
    try {
      const scope = new Set(
        resource !== "plugins"
          ? []
          : client
            ? [client]
            : target.flatMap(({ sourceClient }) => (sourceClient ? [sourceClient] : []))
      );
      const affectedEndpoint = scope.size ? `${endpoint}?${clientFilter(scope)}` : endpoint;
      const send = (operation: Action, batch: Item[], destination?: string) =>
        readLibrary(affectedEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: operation,
            ids: batch.map(({ id }) => id),
            client: destination,
          }),
        });
      const results: NonNullable<Library["results"]> = [];
      let latest: Library | undefined;
      try {
        for (let offset = 0; offset < target.length; offset += 50) {
          const batch = target.slice(offset, offset + 50);
          let pending = batch;
          if (resource === "skills" && (action === "enable" || action === "disable") && client) {
            const needsImport = (item: Item) =>
              !item.managed && !item.clients[client]?.nativeToggle;
            const local = batch.filter(needsImport);
            if (local.length) {
              latest = await send("import", local);
              const states = new Map(latest.items.map((item) => [item.id, item]));
              const failureById = new Map(
                latest.results?.filter(({ ok }) => !ok).map((result) => [result.id, result])
              );
              pending = batch.filter((item) => {
                if (!needsImport(item)) return true;
                const current = states.get(item.id);
                if (
                  current &&
                  !failureById.has(item.id) &&
                  canChange(resource, current, client, action)
                )
                  return true;
                results.push(
                  failureById.get(item.id) ?? {
                    id: item.id,
                    ok: false,
                    error: current?.clients[client]?.reason,
                  }
                );
                return false;
              });
            }
          }
          if (pending.length) {
            latest = await send(action, pending, client);
            results.push(...(latest.results ?? []));
          }
        }
      } catch (error) {
        if (!latest) throw error;
        setError(String(error));
      }
      if (!latest) return;
      const result = { ...latest, results };
      setLibrary((previous) => (scope.size ? mergePluginScope(previous, result, scope) : result));
      onChange(action, result);
    } catch (error) {
      setError(String(error));
    } finally {
      setBusy(false);
    }
  }

  return { library, busy, hermesLoading, error, change };
}

export default function ClientResourceMatrix({
  resource,
  clients,
  refresh = 0,
  onNativeChange,
}: MatrixProps) {
  const t = useTranslations("clientManagement");
  const [selected, setSelected] = useState<string[]>([]);
  const [review, setReview] = useState(false);
  const [importIds, setImportIds] = useState<string[]>([]);
  const [importQuery, setImportQuery] = useState("");
  const [query, setQuery] = useState("");
  const { library, busy, hermesLoading, error, change } = useLibrary(
    resource,
    Object.keys(clients).join(","),
    refresh,
    (action, result) => {
      const succeeded = new Set(result.results?.filter(({ ok }) => ok).map(({ id }) => id));
      setSelected((current) => current.filter((id) => !succeeded.has(id)));
      if (action === "import" && review) {
        setImportIds((current) => current.filter((id) => !succeeded.has(id)));
        if (importIds.every((id) => succeeded.has(id))) setReview(false);
      }
      if ((action === "enable" || action === "disable") && succeeded.size) onNativeChange?.();
    }
  );
  const items = library?.items ?? [];
  const unmanaged = items.filter((item) => !item.managed && !item.ambiguous);
  const selection = items.filter((item) => selected.includes(item.id));
  const filtered = (item: Item, value: string) =>
    matchesSearch(`${item.label ?? ""} ${item.name} ${item.description ?? ""}`, value.trim());
  const visible = items.filter((item) => filtered(item, query));
  const candidates = unmanaged.filter((item) => filtered(item, importQuery));
  const importable = candidates.filter((item) => item.canImport !== false);
  const selectedImports = unmanaged.filter((item) => importIds.includes(item.id));
  const names = new Map(items.map((item) => [item.id, item.name]));
  const failures = library?.results?.filter((result) => !result.ok) ?? [];

  return (
    <div className={`${styles.matrix} space-y-3`}>
      {unmanaged.length > 0 && (
        <Dialog
          open={review}
          onOpenChange={(open) => {
            if (busy) return;
            setReview(open);
            if (open) {
              setImportQuery("");
              setImportIds(
                resource === "skills"
                  ? []
                  : unmanaged.filter((item) => item.canImport !== false).map(({ id }) => id)
              );
            }
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-sm">
            <p>{t(unmanagedMessage[resource], { count: unmanaged.length })}</p>
            <DialogTrigger asChild>
              <Button size="sm" variant="secondary" disabled={busy}>
                {t("reviewImport")}
              </Button>
            </DialogTrigger>
          </div>
          <DialogContent size="wide" closeLabel={t("cancel")}>
            <DialogTitle>{t("importLocalTitle")}</DialogTitle>
            <DialogDescription>
              {t(resource === "skills" ? "importSkillsDescription" : "importLocalDescription")}
            </DialogDescription>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                className={actionSelect}
                aria-label={t("searchLibrary")}
                placeholder={t("searchLibrary")}
                value={importQuery}
                onChange={(event) => setImportQuery(event.target.value)}
              />
              <Button
                size="sm"
                variant="secondary"
                disabled={busy || !importable.length}
                onClick={() =>
                  setImportIds([...new Set([...importIds, ...importable.map(({ id }) => id)])])
                }
              >
                {t("selectAll")}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                disabled={busy || !importIds.length}
                onClick={() => setImportIds([])}
              >
                {t("selectNone")}
              </Button>
            </div>
            <ul className="max-h-64 divide-y divide-border overflow-y-auto">
              {candidates.map((item) => (
                <li key={item.id} className="px-2 py-2">
                  <Checkbox
                    aria-label={t("selectNamedEntry", { name: item.name })}
                    label={
                      item.label && item.label !== item.name
                        ? `${item.label} (${item.name})`
                        : item.name
                    }
                    checked={importIds.includes(item.id)}
                    disabled={busy || item.canImport === false}
                    onChange={(event) =>
                      setImportIds((current) =>
                        event.target.checked
                          ? [...current, item.id]
                          : current.filter((id) => id !== item.id)
                      )
                    }
                  />
                  <p className="text-xs text-text-muted">
                    {[sourceName(item, clients), item.importReason].filter(Boolean).join(" � ")}
                  </p>
                </li>
              ))}
            </ul>
            {!candidates.length && <p className="text-sm text-text-muted">{t("empty")}</p>}
            {busy && <p role="status">{t("working")}</p>}
            {(error || failures.length > 0) && (
              <div role="alert" className="text-sm text-danger">
                {error && <p>{error}</p>}
                {failures.map(({ id, error: detail }) => (
                  <p key={id}>
                    {names.get(id) ?? id} � {detail || t("changeFailed")}
                  </p>
                ))}
              </div>
            )}
            <DialogFooter>
              <Button
                size="sm"
                variant="secondary"
                disabled={busy}
                onClick={() => setReview(false)}
              >
                {t("cancel")}
              </Button>
              <Button
                size="sm"
                disabled={busy || !selectedImports.length}
                onClick={() => void change("import", selectedImports)}
              >
                {t("importCount", { count: selectedImports.length })}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          aria-label={t("searchLibrary")}
          placeholder={t("searchLibrary")}
          className="w-full max-w-xs rounded-md border border-border bg-surface px-3 py-1.5 text-sm"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      {selection.length > 0 && (
        <SelectionActions
          resource={resource}
          clients={clients}
          items={selection}
          busy={busy}
          change={change}
          onClear={() => setSelected([])}
        />
      )}
      <LibraryStatus library={library} clients={clients} busy={busy} error={error} />
      {hermesLoading && (
        <p role="status" className="text-sm text-text-muted">
          {t("loadingHermesPlugins")}
        </p>
      )}
      {visible.length > 0 ? (
        <LibraryTable
          items={items}
          visible={visible}
          clients={clients}
          busy={busy}
          selected={selected}
          resource={resource}
          onSelectAll={(checked) => {
            const ids = new Set(visible.filter(selectableItem).map(({ id }) => id));
            setSelected((current) =>
              checked ? [...new Set([...current, ...ids])] : current.filter((id) => !ids.has(id))
            );
          }}
          onSelect={(id) =>
            setSelected(
              selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]
            )
          }
          change={change}
        />
      ) : (
        !busy && !hermesLoading && !error && <p className="text-sm text-text-muted">{t("empty")}</p>
      )}
    </div>
  );
}

type SelectionProps = MatrixProps & { items: Item[]; busy: boolean; change: ChangeLibrary };

function SelectionActions({
  items,
  onClear,
  ...actions
}: SelectionProps & { onClear: () => void }) {
  const t = useTranslations("clientManagement");
  const { busy, change } = actions;
  const managed = items.filter((item) => item.managed);
  const unmanaged = items.filter((item) => !item.managed && item.canImport !== false);
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-md border border-border px-3 py-2 text-sm">
      <span>{t("selectedCount", { count: items.length })}</span>
      {unmanaged.length > 0 && (
        <Button size="sm" disabled={busy} onClick={() => void change("import", unmanaged)}>
          {t("importSelected")}
        </Button>
      )}
      {(["enable", "disable"] as const).map((action) => (
        <BulkAssignmentSelect key={action} {...actions} items={items} action={action} />
      ))}
      {managed.length > 0 && <ManagedActions {...actions} items={managed} />}
      <Button size="sm" variant="secondary" disabled={busy} onClick={onClear}>
        {t("cancel")}
      </Button>
    </div>
  );
}

function ManagedActions({ resource, items, busy, change }: SelectionProps) {
  const t = useTranslations("clientManagement");
  const mcp = resource === "mcp";
  const pluginActionDisabled = (permission: "canUpdate" | "canUninstall") =>
    busy ||
    (resource === "plugins" &&
      !items.some((item) => Object.values(item.clients).some((state) => state?.[permission])));
  return (
    <>
      <Button
        size="sm"
        variant="secondary"
        disabled={pluginActionDisabled("canUpdate")}
        onClick={() => void change("update", items)}
      >
        {t(mcp ? "refreshLocal" : "updateSelected")}
      </Button>
      <Button
        size="sm"
        variant="secondary"
        disabled={pluginActionDisabled("canUninstall")}
        onClick={() => {
          if (window.confirm(t(mcp ? "unregisterConfirm" : "uninstallConfirm"))) {
            void change("uninstall", items);
          }
        }}
      >
        {t(mcp ? "unregisterSelected" : "uninstallSelected")}
      </Button>
    </>
  );
}

function BulkAssignmentSelect({
  action,
  resource,
  clients,
  items,
  busy,
  change,
}: SelectionProps & { action: "enable" | "disable" }) {
  const t = useTranslations("clientManagement");
  const enabling = action === "enable";
  const label = t(enabling ? "enableIn" : "disableIn");
  const eligible = (id: string) => items.filter((item) => canChange(resource, item, id, action));
  return (
    <select
      className={actionSelect}
      aria-label={label}
      value=""
      disabled={busy || !Object.keys(clients).some((id) => eligible(id).length)}
      onChange={(event) => void change(action, eligible(event.target.value), event.target.value)}
    >
      <option value="" disabled>
        {label}
      </option>
      {Object.entries(clients).map(([id, name]) => (
        <option key={id} value={id} disabled={!eligible(id).length}>
          {name}
        </option>
      ))}
    </select>
  );
}

function LibraryStatus({
  library,
  clients,
  busy,
  error,
}: Pick<MatrixProps, "clients"> & { library?: Library; busy: boolean; error: string }) {
  const t = useTranslations("clientManagement");
  const names = new Map((library?.items ?? []).map((item) => [item.id, item.name]));
  const results = library?.results ?? [];
  const failures = results.filter((result) => !result.ok);
  const done = results.length - failures.length;
  const errors = Object.entries(library?.errors ?? {});
  return (
    <>
      {busy && (
        <p role="status" className="text-sm text-text-muted">
          {t("working")}
        </p>
      )}
      {done > 0 && (
        <p role="status" className="text-sm text-text-muted">
          {t("changedCount", { count: done })}
        </p>
      )}
      {(error || failures.length > 0 || errors.length > 0) && (
        <div role="alert" className="space-y-1 text-sm text-danger">
          {error && <p>{error}</p>}
          {failures.map(({ id, error: detail }) => (
            <p key={id}>
              {names.get(id) ?? id} · {detail || t("changeFailed")}
            </p>
          ))}
          {errors.map(([id, detail]) => (
            <p key={id}>
              {id === "cc-switch" ? "CC Switch" : (clients[id] ?? id)} · {detail}
            </p>
          ))}
        </div>
      )}
    </>
  );
}

type TableSelection = {
  selected: string[];
  onSelect: (id: string) => void;
};

function LibraryTable({
  items,
  visible,
  onSelectAll,
  ...row
}: SelectionProps & TableSelection & { visible: Item[]; onSelectAll: (checked: boolean) => void }) {
  const t = useTranslations("clientManagement");
  const selectable = visible.filter(selectableItem);
  const selectedCount = selectable.filter(({ id }) => row.selected.includes(id)).length;
  return (
    <div className="overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-[42rem] table-fixed text-sm">
        <thead className="bg-surface text-text-muted">
          <tr>
            <th scope="col" className="w-12 px-3 py-2">
              <Checkbox
                aria-label={t("selectAll")}
                checked={selectable.length > 0 && selectedCount === selectable.length}
                indeterminate={selectedCount > 0 && selectedCount < selectable.length}
                disabled={row.busy || !selectable.length}
                onChange={(event) => onSelectAll(event.target.checked)}
              />
            </th>
            <th scope="col" className="px-2 py-2 text-left">
              {t("name")}
            </th>
            {Object.entries(row.clients).map(([id, name]) => (
              <th key={id} scope="col" className="w-24 px-2 py-2 text-center">
                {name}
                <span className="block text-xs font-normal">
                  {items.filter((item) => item.clients[id]?.enabled).length}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {visible.map((item) => (
            <LibraryRow key={item.id} item={item} {...row} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LibraryRow({
  item,
  resource,
  clients,
  busy,
  selected,
  onSelect,
  change,
}: Omit<SelectionProps, "items"> & TableSelection & { item: Item }) {
  const t = useTranslations("clientManagement");
  const chosen = selected.includes(item.id);
  const origin = sourceName(item, clients) ?? (item.shared ? t("shared") : undefined);
  return (
    <tr>
      <td className="px-3 py-2">
        <Checkbox
          aria-label={t("selectNamedEntry", { name: item.name })}
          checked={chosen}
          disabled={busy || !selectableItem(item)}
          onChange={() => onSelect(item.id)}
        />
      </td>
      <th scope="row" className="px-2 py-2 text-left font-normal">
        <span className="block break-words font-medium">{item.label ?? item.name}</span>
        {(origin || item.importReason) && (
          <span className="text-xs text-text-muted">
            {[origin, item.importReason].filter(Boolean).join(" · ")}
          </span>
        )}
        {item.ambiguous && (
          <p className="break-words text-xs text-text-muted">
            {[item.source, item.version, item.nativeStatus, t("ambiguousPlugin")]
              .filter(Boolean)
              .join(" · ")}
          </p>
        )}
        {item.description && (
          <p className="break-words text-xs text-text-muted">{item.description}</p>
        )}
      </th>
      {Object.entries(clients).map(([id, name]) => {
        const state = item.clients[id];
        return (
          <td key={id} className="px-2 py-2 text-center" title={state?.reason}>
            {state ? (
              <Checkbox
                aria-label={t("assignmentLabel", { name: item.name, client: name })}
                checked={state.enabled}
                disabled={
                  busy || !canChange(resource, item, id, state.enabled ? "disable" : "enable")
                }
                onChange={() => void change(state.enabled ? "disable" : "enable", [item], id)}
              />
            ) : (
              <span className="text-text-muted" aria-label={t("unavailable")}>
                –
              </span>
            )}
          </td>
        );
      })}
    </tr>
  );
}
