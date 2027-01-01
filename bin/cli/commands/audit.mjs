import { writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { stringify as csvStringify } from "csv-stringify/sync";
import { apiFetch } from "../api.mjs";
import { emit, EXIT_CODES } from "../output.mjs";
import { t } from "../i18n.mjs";
import { parsePositiveInt } from "../utils/positiveInteger.mjs";

function textOf(v) {
  if (v == null) return "";
  return typeof v === "object" ? JSON.stringify(v) : String(v);
}

function truncate(v, len = 40) {
  if (v == null) return "-";
  const s = textOf(v);
  return s.length > len ? s.slice(0, len - 1) + "…" : s;
}

function fmtTs(v) {
  if (!v) return "-";
  try {
    return new Date(v).toLocaleString();
  } catch {
    return String(v);
  }
}

function maskActor(v) {
  if (!v) return "-";
  const s = String(v);
  if (s.length <= 8) return s;
  return `${s.slice(0, 4)}****${s.slice(-4)}`;
}

const auditSchema = [
  { key: "timestamp", header: "Time", width: 22, formatter: fmtTs },
  { key: "source", header: "Source", width: 10 },
  { key: "actor", header: "Actor", width: 16, formatter: maskActor },
  { key: "action", header: "Action", width: 28 },
  { key: "resource", header: "Resource", width: 32, formatter: truncate },
  { key: "result", header: "Result", formatter: (v) => (v === "success" ? "✓" : String(v)) },
  { key: "details", header: "Details", formatter: truncate },
];

function endpointFor(source) {
  return source === "mcp" ? "/api/mcp/audit" : "/api/compliance/audit-log";
}

/** The compliance route answers with a bare list, the MCP one with { entries, total, … }. */
function rowsOf(data) {
  return Array.isArray(data) ? data : (data?.entries ?? []);
}

/** SQLite's own "YYYY-MM-DD HH:MM:SS" is UTC, but Date reads it as local time. */
function toIsoUtc(v) {
  return /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(v ?? "") ? `${v.replace(" ", "T")}.000Z` : v;
}

/** Adds the names auditSchema shows to a row, whichever log it came from. */
function toEntry(row, source) {
  if (source === "mcp") {
    return {
      ...row,
      timestamp: toIsoUtc(row.createdAt),
      actor: row.apiKeyId,
      action: row.toolName,
      result: row.success ? "success" : "failed",
      details: row.errorCode ?? row.outputSummary,
      source,
    };
  }
  return {
    ...row,
    timestamp: toIsoUtc(row.timestamp),
    resource: row.target ?? row.resourceType,
    result: row.status,
    source,
  };
}

/** The MCP route reads none of these, so its rows come back unfiltered. */
function warnMcpIgnoresFilters(sources, opts) {
  const ignored = ["since", "until", "actor", "action"].filter((name) => opts[name]);
  if (!sources.includes("mcp") || ignored.length === 0) return;
  const flags = ignored.map((name) => `--${name}`).join(", ");
  process.stderr.write(`The MCP log cannot be filtered: ${flags} ignored there.\n`);
}

function reportFetchError(source, res) {
  process.stderr.write(`Error fetching ${source}: ${res.status}\n`);
  process.exitCode = res.exitCode ?? EXIT_CODES.ERROR;
}

async function fetchAuditEntries(sources, params) {
  const entries = [];
  for (const src of sources) {
    const res = await apiFetch(`${endpointFor(src)}?${params}`);
    if (!res.ok) {
      reportFetchError(src, res);
      continue;
    }
    for (const row of rowsOf(await res.json())) entries.push(toEntry(row, src));
  }
  return entries;
}

const EXPORT_PAGE_SIZE = 500;

const EXPORT_CSV_COLUMNS = {
  compliance: [
    "id",
    "timestamp",
    "action",
    "actor",
    "target",
    "resourceType",
    "status",
    "ip",
    "requestId",
    "details",
    "metadata",
  ],
  mcp: [
    "id",
    "createdAt",
    "toolName",
    "apiKeyId",
    "success",
    "errorCode",
    "durationMs",
    "inputHash",
    "outputSummary",
  ],
};

function serializeExport(rows, format, source) {
  if (format === "jsonl") return rows.map((row) => `${JSON.stringify(row)}\n`).join("");
  const columns = EXPORT_CSV_COLUMNS[source] ?? EXPORT_CSV_COLUMNS.compliance;
  const records = rows.map((row) => columns.map((key) => textOf(row[key])));
  // Actors and targets come from requests: a spreadsheet must not run them as formulas.
  return csvStringify([columns, ...records], { escape_formulas: true });
}

/**
 * Reads the log page by page. The compliance route answers any offset past its
 * ceiling with the last page it allows, so the offset it reports back is what
 * tells the end of the log from the end of what the route can reach.
 */
async function fetchAllAuditRows(source, params) {
  const rows = new Map();
  let total;
  for (let offset = 0; ; offset += EXPORT_PAGE_SIZE) {
    params.set("limit", String(EXPORT_PAGE_SIZE));
    params.set("offset", String(offset));
    const res = await apiFetch(`${endpointFor(source)}?${params}`);
    if (!res.ok) return { res };
    const data = await res.json();
    const page = rowsOf(data);
    // The first count is the one to reach: entries logged meanwhile are not missing.
    total ??= Number(data?.total ?? res.headers.get("x-total-count") ?? 0);
    const served = Number(data?.offset ?? res.headers.get("x-page-offset") ?? offset);
    // New entries push older ones onto the next page, so a row can come twice.
    const before = rows.size;
    if (served === offset) for (const row of page) rows.set(row.id, row);
    const stuck = page.length > 0 && rows.size === before;
    if (stuck || page.length < EXPORT_PAGE_SIZE) {
      return { rows: [...rows.values()], total, cut: total ? rows.size < total : stuck };
    }
  }
}

function resolveSources(source) {
  if (source === "all") return ["compliance", "mcp"];
  return [source ?? "compliance"];
}

export async function runAuditTail(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const sources = resolveSources(opts.source);
  const params = new URLSearchParams({ limit: String(opts.limit ?? 100) });
  const entries = await fetchAuditEntries(sources, params);
  entries.sort((a, b) => String(b.timestamp ?? "").localeCompare(String(a.timestamp ?? "")));
  emit(entries.slice(0, opts.limit ?? 100), globalOpts, auditSchema);

  if (opts.follow) {
    process.stderr.write("\n[following — Ctrl+C to exit]\n");
    // One mark per log: ids only grow within a log, while the two clocks do not line up.
    const lastIds = new Map(sources.map((src) => [src, 0]));
    for (const e of entries) lastIds.set(e.source, Math.max(lastIds.get(e.source), e.id));
    const loop = async () => {
      while (true) {
        await sleep(2000);
        for (const src of sources) {
          const endpoint = endpointFor(src);
          const res = await apiFetch(`${endpoint}?limit=50`);
          if (!res.ok) continue;
          const data = await res.json();
          const newEntries = rowsOf(data)
            .map((e) => toEntry(e, src))
            .filter((e) => e.id > lastIds.get(src))
            .sort((a, b) => a.id - b.id);
          for (const e of newEntries) {
            lastIds.set(src, e.id);
            emit([e], globalOpts, auditSchema);
          }
        }
      }
    };
    process.on("SIGINT", () => process.exit(0));
    await loop();
  }
}

export async function runAuditSearch(query, opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const sources = resolveSources(opts.source);
  const params = new URLSearchParams({ q: query, limit: String(opts.limit ?? 200) });
  if (opts.since) params.set("since", opts.since);
  if (opts.until) params.set("until", opts.until);
  if (opts.actor) params.set("actor", opts.actor);
  if (opts.action) params.set("action", opts.action);
  warnMcpIgnoresFilters(sources, opts);
  const entries = await fetchAuditEntries(sources, params);
  entries.sort((a, b) => String(b.timestamp ?? "").localeCompare(String(a.timestamp ?? "")));
  emit(entries, globalOpts, auditSchema);
}

export async function runAuditExport(file, opts, cmd) {
  const [source] = resolveSources(opts.source === "all" ? "compliance" : opts.source);
  const format = opts.format ?? "jsonl";
  if (format !== "jsonl" && format !== "csv") {
    process.stderr.write(`Unknown format: ${format}. Use jsonl or csv.\n`);
    process.exitCode = EXIT_CODES.INVALID_ARG;
    return;
  }
  const params = new URLSearchParams();
  if (opts.since) params.set("since", opts.since);
  if (opts.until) params.set("until", opts.until);

  warnMcpIgnoresFilters([source], opts);
  const { res, rows, total, cut } = await fetchAllAuditRows(source, params);
  if (res) {
    reportFetchError(source, res);
    return;
  }

  writeFileSync(file, serializeExport(rows, format, source));
  process.stdout.write(`Exported ${rows.length} ${source} entries to ${file}\n`);
  if (cut) {
    const advice =
      source === "mcp"
        ? "Run the export again."
        : "Run it again, or export shorter periods with --since and --until.";
    process.stderr.write(
      `Incomplete export: ${rows.length} of ${total || "an unknown number of"} entries. ${advice}\n`
    );
    process.exitCode = EXIT_CODES.ERROR;
  }
}

export async function runAuditStats(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const source = opts.source ?? "mcp";
  const params = new URLSearchParams({ period: opts.period ?? "7d" });
  const endpoint = source === "mcp" ? "/api/mcp/audit/stats" : "/api/compliance/audit-log/stats";
  const res = await apiFetch(`${endpoint}?${params}`);
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const data = await res.json();
  emit(data, globalOpts);
}

export async function runAuditGet(id, opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const source = opts.source ?? "compliance";
  const endpoint = endpointFor(source);
  const res = await apiFetch(`${endpoint}/${id}`);
  if (!res.ok) {
    process.stderr.write(`Not found: ${id}\n`);
    process.exit(1);
  }
  const data = await res.json();
  emit(data, globalOpts, auditSchema);
}

export function registerAudit(program) {
  const audit = program.command("audit").description(t("audit.description"));

  audit
    .command("tail")
    .description(t("audit.tail.description"))
    .option("--source <s>", t("audit.source"), "all")
    .option("--follow", t("audit.tail.follow"))
    .option("--limit <n>", t("audit.tail.limit"), parsePositiveInt, 100)
    .action(runAuditTail);

  audit
    .command("search <query>")
    .description(t("audit.search.description"))
    .option("--source <s>", t("audit.source"), "all")
    .option("--since <ts>", t("audit.since"))
    .option("--until <ts>", t("audit.until"))
    .option("--limit <n>", t("audit.search.limit"), parsePositiveInt, 200)
    .option("--actor <id>", t("audit.search.actor"))
    .option("--action <a>", t("audit.search.action"))
    .action(runAuditSearch);

  audit
    .command("export <file>")
    .description(t("audit.export.description"))
    .option("--source <s>", t("audit.source"), "all")
    .option("--format <f>", t("audit.export.format"), "jsonl")
    .option("--since <ts>", t("audit.since"))
    .option("--until <ts>", t("audit.until"))
    .action(runAuditExport);

  audit
    .command("stats")
    .description(t("audit.stats.description"))
    .option("--source <s>", t("audit.source"), "mcp")
    .option("--period <p>", t("audit.stats.period"), "7d")
    .action(runAuditStats);

  audit
    .command("get <id>")
    .description(t("audit.get.description"))
    .option("--source <s>", t("audit.source"), "compliance")
    .action(runAuditGet);
}
