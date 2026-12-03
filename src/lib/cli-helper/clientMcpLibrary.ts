import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { z } from "zod";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

import { resolveDataDir } from "@/lib/dataPaths";
import { ensureCliConfigWriteAllowed } from "@/shared/services/cliRuntime";
import {
  ClientMcpCommittedError,
  ClientMcpError,
  clientMcpClient,
  clientMcpName,
  clientMcpPortableServer,
  nativeMcpDefinition,
  readClientMcpEntries,
  readOptional,
  setClientMcpMembership,
  unsupportedMcpSetting,
  type Client,
  type McpInstall,
} from "./clientMcp";
import { writePrivateConfigFile } from "./privateConfigFile";

const id = z.string().regex(/^[a-f0-9]{64}$/);
const clients = clientMcpClient.options;
const sourceClientSchema = z.union([clientMcpClient, z.literal("cc-switch")]);
type Source = z.infer<typeof sourceClientSchema>;
const indexed = z.strictObject({
  sourceClient: sourceClientSchema,
  sourceHash: id.optional(),
  name: clientMcpName,
  links: z.partialRecord(clientMcpClient, id),
});
const indexSchema = z.array(indexed).max(2048);
export const clientMcpLibraryRequest = z
  .strictObject({
    action: z.enum(["import", "enable", "disable", "update", "uninstall"]),
    ids: z
      .array(id)
      .min(1)
      .max(256)
      .refine((ids) => new Set(ids).size === ids.length),
    client: clientMcpClient.optional(),
  })
  .refine(({ action, client }) => !["enable", "disable"].includes(action) || client !== undefined);

type Indexed = z.infer<typeof indexed>;
type Native = ReturnType<typeof readClientMcpEntries>["entries"][number];
type Settings = McpInstall;
type Result = { id: string; ok: boolean; error?: string };
type LibraryRow = { sourceClient: Source; name: string; record?: Indexed };
type LibraryRequest = z.infer<typeof clientMcpLibraryRequest>;

function digest(value: unknown): string {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

function identity(client: Source, name: string): string {
  return digest([client, name]);
}

function orderKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(orderKeys);
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, item]) => [key, orderKeys(item)])
    );
  }
  return value;
}

function catalogFingerprint(settings: Settings): string {
  // Keep the existing hash for simple entries and normalize new nested maps.
  return digest({
    ...settings,
    ...(settings.env && { env: orderKeys(settings.env) }),
    ...(settings.headers && { headers: orderKeys(settings.headers) }),
  });
}

function fingerprint(definition: Native["definition"], codeBuddyIde = false): string {
  const fields = { ...definition };
  delete fields.enabled;
  if (codeBuddyIde && typeof fields.disabled === "boolean") delete fields.disabled;
  return digest(orderKeys(fields));
}

function matchesFingerprint(entry: Native, link: string | undefined): boolean {
  if (!link) return false;
  if (link === fingerprint(entry.definition, entry.codeBuddyIde)) return true;
  // Older IDE links included the server's boolean state in their digest.
  return (
    entry.codeBuddyIde &&
    [true, false].some((disabled) => link === fingerprint({ ...entry.definition, disabled }))
  );
}

const environmentName = z.string().regex(/^[A-Za-z_][A-Za-z0-9_]{0,255}$/);
const configValue = z
  .string()
  .max(4096)
  .regex(/^[^\x00\r\n]*$/);
const headerName = z.string().regex(/^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,256}$/);
const settingMap = (key: typeof environmentName) =>
  z.record(
    key.refine((value) => !Object.hasOwn(Object.prototype, value)),
    configValue
  );
const stdioSettings = z.strictObject({
  env: settingMap(environmentName).optional(),
  cwd: configValue.min(1).optional(),
  env_vars: z.array(environmentName).max(64).optional(),
  startup_timeout_sec: z.number().positive().max(86400).optional(),
});
const httpSettings = z.strictObject({
  headers: settingMap(headerName).optional(),
  startup_timeout_sec: z.number().positive().max(86400).optional(),
});

function portable(
  entry: Pick<Native, "definition" | "transport" | "codeBuddyIde"> | undefined,
  fromCcSwitch = false
): Settings | undefined {
  if (!entry || entry.transport === "unknown") return undefined;
  const definition = entry.definition;
  const { url, command, args, type, transport, enabled: _enabled, ...extra } = definition;
  if (entry.codeBuddyIde && typeof extra.disabled === "boolean") delete extra.disabled;
  if (!fromCcSwitch && Object.keys(extra).length) return undefined;
  const transports =
    entry.transport === "stdio" ? ["stdio"] : ["http", "streamable-http", "streamableHttp"];
  if (
    [type, transport].some(
      (value) => value !== undefined && !transports.includes(value as string)
    ) ||
    (entry.transport === "stdio" ? url !== undefined : command !== undefined || args !== undefined)
  )
    return undefined;
  const result = clientMcpPortableServer.safeParse(
    entry.transport === "stdio"
      ? { transport: "stdio", command, args: args ?? [] }
      : { transport: "http", url }
  );
  const options = (entry.transport === "stdio" ? stdioSettings : httpSettings).safeParse(extra);
  return result.success && options.success ? { ...result.data, ...options.data } : undefined;
}

function readCcSwitch() {
  const directory = path.join(os.homedir(), ".cc-switch");
  const file = path.join(directory, "cc-switch.db");
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (!stat) return new Map<string, { label: string; settings?: Settings }>();
  if (!stat.isFile() || !fs.lstatSync(directory).isDirectory())
    throw new Error("CC Switch catalog must be a regular file in a local directory");

  const db = new DatabaseSync(file, { readOnly: true });
  try {
    const rows = db
      .prepare(
        `SELECT id, substr(name, 1, 200) AS name,
        CASE WHEN length(server_config) <= 16384 THEN server_config END AS config
        FROM mcp_servers ORDER BY id LIMIT 513`
      )
      .all();
    if (rows.length > 512) throw new Error("CC Switch MCP catalog is too large");
    const result = new Map<string, { label: string; settings?: Settings }>();
    for (const row of rows) {
      const key = clientMcpName.safeParse(row.id);
      if (!key.success) continue;
      let settings: Settings | undefined;
      if (typeof row.config === "string") {
        try {
          const definition = z.record(z.string(), z.unknown()).parse(JSON.parse(row.config));
          settings = portable(
            {
              transport: typeof definition.command === "string" ? "stdio" : "http",
              codeBuddyIde: false,
              definition,
            },
            true
          );
        } catch {
          // Keep the entry visible for review even when the configuration cannot be copied.
        }
      }
      result.set(key.data, { label: typeof row.name === "string" ? row.name : key.data, settings });
    }
    return result;
  } finally {
    db.close();
  }
}

function readNativeClients() {
  const errors: Partial<Record<Source, string>> = {};
  const native = new Map<Client, ReturnType<typeof readClientMcpEntries>>();
  const entries = new Map<Client, Map<string, Native>>();
  for (const client of clients) {
    try {
      const state = readClientMcpEntries(client);
      native.set(client, state);
      entries.set(client, new Map(state.entries.map((entry) => [entry.name, entry])));
    } catch (error) {
      errors[client] =
        error instanceof ClientMcpError ? error.message : "Could not read native MCP configuration";
    }
  }
  const entry = (client: Client, name: string) => entries.get(client)?.get(name);
  return { native, entry, errors };
}

function indexRows(index: Indexed[]) {
  const rows = new Map<string, LibraryRow>();
  const owned = new Map<string, string>();
  for (const record of index) {
    const key = identity(record.sourceClient, record.name);
    if (rows.has(key)) throw new ClientMcpError("Duplicate local MCP library index entry", 422);
    rows.set(key, { sourceClient: record.sourceClient, name: record.name, record });
    for (const client of clients) {
      if (!record.links[client]) continue;
      const ownedKey = identity(client, record.name);
      if (owned.has(ownedKey))
        throw new ClientMcpError("Conflicting local MCP library index entries", 422);
      owned.set(ownedKey, key);
    }
  }
  return { rows, owned };
}

function readLibrary() {
  const file = path.resolve(resolveDataDir(), "client-mcp-library.json");
  const original = readOptional(file);
  let index: Indexed[];
  try {
    index = original === null ? [] : indexSchema.parse(JSON.parse(original));
  } catch {
    throw new ClientMcpError("Malformed local MCP library index", 422);
  }
  const { native, entry, errors } = readNativeClients();
  const { rows, owned } = indexRows(index);
  for (const [client, state] of native) {
    for (const discovered of state.entries) {
      if (!clientMcpName.safeParse(discovered.name).success) continue;
      const key = identity(client, discovered.name);
      if (!owned.has(key) && !rows.has(key))
        rows.set(key, { sourceClient: client, name: discovered.name });
    }
  }
  let catalog: ReturnType<typeof readCcSwitch> = new Map();
  try {
    catalog = readCcSwitch();
    for (const [name, candidate] of catalog) {
      const key = identity("cc-switch", name);
      if (rows.has(key)) continue;
      const equivalent =
        candidate.settings &&
        clients.some((client) => {
          const settings = portable(entry(client, name));
          return (
            settings && catalogFingerprint(settings) === catalogFingerprint(candidate.settings)
          );
        });
      if (!equivalent) rows.set(key, { name, sourceClient: "cc-switch" });
    }
  } catch {
    errors["cc-switch"] = "Could not read the CC Switch MCP catalog";
  }
  return { file, original, index, rows, native, entry, owned, catalog, errors };
}

type Library = ReturnType<typeof readLibrary>;

function sourceSettings(
  library: ReturnType<typeof readLibrary>,
  row: {
    sourceClient: Source;
    name: string;
    record?: Indexed;
  }
): Settings | undefined {
  const { sourceClient, name, record } = row;
  if (sourceClient === "cc-switch") {
    const settings = library.catalog.get(name)?.settings;
    return settings && (!record || record.sourceHash === catalogFingerprint(settings))
      ? settings
      : undefined;
  }
  const source = library.entry(sourceClient, name);
  return !record || (source && matchesFingerprint(source, record.links[sourceClient]))
    ? portable(source)
    : undefined;
}

function describeMembership(
  library: Library,
  client: Client,
  id: string,
  row: LibraryRow,
  settings: Settings | undefined
) {
  const { name, record, sourceClient } = row;
  const existing = library.entry(client, name);
  if (
    existing &&
    (record ? matchesFingerprint(existing, record.links[client]) : client === sourceClient)
  ) {
    const enableSupported =
      existing.canToggle &&
      (client !== "codebuddy" || existing.codeBuddyIde || existing.definition.enabled !== false);
    return {
      enabled: existing.enabled,
      canEnable: !existing.enabled && enableSupported,
      canDisable: existing.enabled && existing.canToggle,
      reason:
        !existing.canToggle || (!existing.enabled && !enableSupported)
          ? "Use the native client to change this MCP definition"
          : undefined,
    };
  }
  const owner = library.owned.get(identity(client, name));
  const unsupported = settings && unsupportedMcpSetting(client, settings);
  return {
    enabled: false,
    canEnable: Boolean(!existing && settings && !unsupported && (!owner || owner === id)),
    canDisable: false,
    reason: existing
      ? "A server with this name already exists in this client"
      : unsupported
        ? "This client does not support " + unsupported
        : !settings
          ? "This definition cannot be copied to another client"
          : undefined,
  };
}

function describe(library: Library) {
  const items = [...library.rows.entries()].map(([id, row]) => {
    const { name, sourceClient, record } = row;
    const settings = sourceSettings(library, row);
    const membership: Partial<Record<Client, ReturnType<typeof describeMembership>>> = {};
    for (const client of clients) {
      if (!library.native.has(client)) continue;
      membership[client] = describeMembership(library, client, id, row, settings);
    }
    const label = sourceClient === "cc-switch" ? library.catalog.get(name)?.label : undefined;
    return {
      id,
      name,
      label,
      sourceClient,
      managed: Boolean(record),
      clients: membership,
      canImport: sourceClient !== "cc-switch" || Boolean(settings),
      importReason:
        sourceClient === "cc-switch" && !settings
          ? "Review this definition in CC Switch. Its transport or extra settings cannot be copied safely."
          : undefined,
    };
  });
  return { items, errors: library.errors };
}

export function getClientMcpLibrary() {
  return describe(readLibrary());
}

type LibraryChanges = {
  library: Library;
  view: Map<string, ReturnType<typeof describe>["items"][number]>;
  proposed: Map<string, Indexed>;
  operations: Parameters<typeof setClientMcpMembership>[2];
};

function planMembership(
  { library, view, proposed, operations }: LibraryChanges,
  id: string,
  { sourceClient, name, record }: LibraryRow,
  client: Client | undefined,
  enabled: boolean
) {
  const cell = client && view.get(id)?.clients[client];
  if (
    !client ||
    (enabled ? !cell?.canEnable : !cell?.canDisable) ||
    operations.some((operation) => operation.name === name)
  ) {
    return "MCP membership is unavailable or conflicts with another selection";
  }
  const install = library.entry(client, name)
    ? undefined
    : sourceSettings(library, { sourceClient, name, record });
  const nextRecord = record ?? { sourceClient, name, links: {} };
  const links: Indexed["links"] = { ...nextRecord.links };
  let sourceHash = record?.sourceHash;
  if (!record && sourceClient !== "cc-switch") {
    const source = library.entry(sourceClient, name);
    if (source) links[sourceClient] = fingerprint(source.definition, source.codeBuddyIde);
  }
  if (!record && sourceClient === "cc-switch" && install) sourceHash = catalogFingerprint(install);
  if (install) {
    const codeBuddyIde = library.native.get(client).codeBuddyIde;
    links[client] = fingerprint(nativeMcpDefinition(client, install, codeBuddyIde), codeBuddyIde);
  }
  operations.push({ name, enabled, install });
  proposed.set(id, { ...nextRecord, links, sourceHash });
}

function planSelection(changes: LibraryChanges, input: LibraryRequest, id: string) {
  const { library, proposed } = changes;
  const row = library.rows.get(id);
  if (!row) return "MCP server was not found";
  if (input.action === "uninstall") {
    if (!proposed.delete(id)) return "MCP server has not been imported";
    return;
  }
  if (input.action !== "import" && input.action !== "update")
    return planMembership(changes, id, row, input.client, input.action === "enable");
  const { sourceClient, name, record } = row;
  const update = input.action === "update";
  if (update && !record) return "MCP server has not been imported";
  if (sourceClient === "cc-switch" && (!update || !input.client)) {
    const settings = library.catalog.get(name)?.settings;
    if (!settings) return "The CC Switch definition cannot be copied safely";
    if (!record || update)
      proposed.set(id, {
        sourceClient,
        name,
        sourceHash: catalogFingerprint(settings),
        links: record?.links ?? {},
      });
    return;
  }
  const clients = update
    ? input.client
      ? [input.client]
      : clientMcpClient.options.filter((client) => record?.links[client])
    : sourceClient === "cc-switch"
      ? []
      : [sourceClient];
  const links = { ...record?.links };
  let refreshed = false;
  for (const client of clients) {
    const source = library.entry(client, name);
    if (!source || (update && !links[client])) continue;
    links[client] = fingerprint(source.definition, source.codeBuddyIde);
    refreshed = true;
  }
  if (!refreshed) return "Native MCP definition is unavailable";
  if (!record || update) proposed.set(id, { sourceClient, name, links });
}

function saveLibraryChanges(
  { library, proposed, operations }: LibraryChanges,
  client: Client | undefined
) {
  const destination = operations.length && client ? library.native.get(client) : undefined;
  const writeGuard = destination && ensureCliConfigWriteAllowed(destination.file);
  if (writeGuard) throw new ClientMcpError(writeGuard, 403);
  const checked = indexSchema.safeParse([...proposed.values()]);
  if (!checked.success)
    throw new ClientMcpError("Local MCP library index exceeds the supported size", 422);
  const next = JSON.stringify(checked.data);
  const before = JSON.stringify(library.index);
  const indexChanged = next !== before;
  if (readOptional(library.file) !== library.original) {
    throw new ClientMcpError("MCP library changed; refresh it first", 409);
  }
  try {
    // Save the ownership record before native installation so a successful write remains attributable.
    if (indexChanged) writePrivateConfigFile(library.file, next);
    if (!operations.length) return;
    if (!client || !destination) throw new Error("Native MCP destination is unavailable");
    setClientMcpMembership(client, destination.revision, operations);
  } catch (error) {
    if (
      !(error instanceof ClientMcpCommittedError) &&
      indexChanged &&
      readOptional(library.file) === next
    )
      writePrivateConfigFile(library.file, before);
    return error instanceof ClientMcpError
      ? sanitizeErrorMessage(error.message)
      : "Could not update the MCP library";
  }
}

export function changeClientMcpLibrary(input: LibraryRequest) {
  const library = readLibrary();
  const changes: LibraryChanges = {
    library,
    view: new Map(describe(library).items.map((item) => [item.id, item])),
    proposed: new Map(
      library.index.map((record) => [identity(record.sourceClient, record.name), record])
    ),
    operations: [],
  };
  const results = input.ids.map((id): Result => {
    const error = planSelection(changes, input, id);
    return error === undefined ? { id, ok: true } : { id, ok: false, error };
  });
  const writeError = saveLibraryChanges(changes, input.client);
  if (writeError !== undefined) {
    for (const result of results) {
      if (result.ok) Object.assign(result, { ok: false, error: writeError });
    }
  }
  return { results, ...getClientMcpLibrary() };
}
