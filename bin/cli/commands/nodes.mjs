import { createInterface } from "node:readline";
import { InvalidArgumentError, Option } from "commander";
import { apiFetch } from "../api.mjs";
import { typedConnection } from "../connection.mjs";
import { emit } from "../output.mjs";
import { t } from "../i18n.mjs";

function fmtTs(v) {
  if (!v) return "-";
  return new Date(typeof v === "number" ? v * 1000 : v).toLocaleString();
}

async function confirm(q) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(`${q} [y/N] `, (a) => {
      rl.close();
      resolve(a.trim().toLowerCase() === "y");
    });
  });
}

function addHeader(kv, headers = {}) {
  const [name, ...value] = kv.split("=");
  if (!name || value.length === 0) throw new InvalidArgumentError("Expected <name>=<value>.");
  return { ...headers, [name]: value.join("=") };
}

/** Keeps the names of the custom headers only, since the values are often credentials. */
function withoutHeaderValues(node) {
  return node.customHeaders ? { ...node, customHeaders: Object.keys(node.customHeaders) } : node;
}

function emitNode(node, opts) {
  emit(withoutHeaderValues(node), opts);
}

/** The node's address and the request's options. With --endpoint, a --base-url is the server's. */
function resolveNodeEndpoint(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  if (!opts.endpoint) return { endpoint: opts.baseUrl, apiFetchOpts: globalOpts };
  const baseUrl = typedConnection().baseUrl ?? opts.baseUrl;
  return { endpoint: opts.endpoint, apiFetchOpts: { ...globalOpts, baseUrl } };
}

async function failWithReason(res) {
  const { error } = await res.json().catch(() => ({}));
  const reason =
    error?.details?.map((d) => `${d.field}: ${d.message}`).join("\n") || error?.message || error;
  process.stderr.write(`Error: ${res.status}${reason ? ` ${reason}` : ""}\n`);
  process.exit(1);
}

/** The server lists the nodes, and has no route that reads one. */
async function findNode(id, apiFetchOpts) {
  const res = await apiFetch("/api/provider-nodes", apiFetchOpts);
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const { nodes = [] } = await res.json();
  const node = nodes.find((n) => n.id === id);
  if (!node) {
    process.stderr.write(`Node not found: ${id}\n`);
    process.exit(1);
  }
  return node;
}

// PUT replaces the node, so an update sends these back with the new values
const NODE_SETTINGS = [
  "name",
  "prefix",
  "apiType",
  "baseUrl",
  "chatPath",
  "modelsPath",
  "iconUrl",
  "dailyQuotaResetTimezone",
  "dailyQuotaResetHour",
];

const nodeSchema = [
  { key: "id", header: "Node ID" },
  { key: "type", header: "Type" },
  { key: "name", header: "Name", width: 24 },
  { key: "baseUrl", header: "Base URL", width: 38 },
];

export function registerNodes(program) {
  const nodes = program
    .command("nodes")
    .alias("provider-nodes")
    .description(t("nodes.description"));

  nodes
    .command("list")
    .option("--provider <p>", t("nodes.list.provider"))
    .option("--enabled", t("nodes.list.enabled"))
    .action(async (opts, cmd) => {
      const params = new URLSearchParams();
      if (opts.provider) params.set("provider", opts.provider);
      if (opts.enabled) params.set("enabled", "true");
      const res = await apiFetch(`/api/provider-nodes?${params}`);
      if (!res.ok) {
        process.stderr.write(`Error: ${res.status}\n`);
        process.exit(1);
      }
      const data = await res.json();
      const nodes = data.nodes.map(withoutHeaderValues);
      emit({ ...data, nodes }, cmd.optsWithGlobals(), nodeSchema, nodes);
    });

  nodes.command("get <nodeId>").action(async (id, opts, cmd) => {
    const globalOpts = cmd.optsWithGlobals();
    emitNode(await findNode(id, globalOpts), globalOpts);
  });

  nodes
    .command("add")
    .requiredOption("--provider <p>", t("nodes.add.provider"))
    .option("--endpoint <url>", t("nodes.add.baseUrl"))
    .option("--base-url <url>", t("nodes.add.baseUrl"))
    .option("--name <n>", t("nodes.add.name"))
    .addOption(
      new Option("--type <t>", t("nodes.add.type"))
        .choices(["openai-compatible", "anthropic-compatible"])
        .default("openai-compatible")
    )
    .option("--api-type <t>", t("nodes.add.apiType"), "chat")
    .option("--auth-header <kv>", t("nodes.add.authHeader"), addHeader)
    .action(async (opts, cmd) => {
      const { endpoint, apiFetchOpts } = resolveNodeEndpoint(opts, cmd);
      if (!endpoint) {
        process.stderr.write(
          `error: required option '--endpoint <url>' or '--base-url <url>' not specified\n`
        );
        process.exit(1);
      }
      const body = {
        name: opts.name ?? opts.provider,
        prefix: opts.provider,
        type: opts.type,
        apiType: opts.type === "openai-compatible" ? opts.apiType : undefined,
        baseUrl: endpoint,
        customHeaders: opts.authHeader,
      };
      const res = await apiFetch("/api/provider-nodes", {
        ...apiFetchOpts,
        method: "POST",
        body,
        retry: false,
      });
      if (!res.ok) await failWithReason(res);
      emitNode((await res.json()).node, apiFetchOpts);
    });

  nodes
    .command("update <nodeId>")
    .option("--endpoint <url>", t("nodes.update.baseUrl"))
    .option("--base-url <url>", t("nodes.update.baseUrl"))
    .option("--name <n>", t("nodes.update.name"))
    .action(async (id, opts, cmd) => {
      const { endpoint, apiFetchOpts } = resolveNodeEndpoint(opts, cmd);
      const node = await findNode(id, apiFetchOpts);
      const body = Object.fromEntries(
        NODE_SETTINGS.filter((k) => node[k] != null).map((k) => [k, node[k]])
      );
      if (endpoint !== undefined) body.baseUrl = endpoint;
      if (opts.name !== undefined) body.name = opts.name;
      const res = await apiFetch(`/api/provider-nodes/${id}`, {
        ...apiFetchOpts,
        method: "PUT",
        body,
      });
      if (!res.ok) await failWithReason(res);
      emitNode((await res.json()).node, apiFetchOpts);
    });

  nodes
    .command("remove <nodeId>")
    .option("--yes", t("nodes.remove.yes"))
    .action(async (id, opts, cmd) => {
      if (!opts.yes) {
        const ok = await confirm(`Remove node ${id}?`);
        if (!ok) return;
      }
      const res = await apiFetch(`/api/provider-nodes/${id}`, { method: "DELETE" });
      if (!res.ok) {
        process.stderr.write(`Error: ${res.status}\n`);
        process.exit(1);
      }
      process.stdout.write("Removed\n");
    });

  nodes
    .command("validate")
    .option("--endpoint <url>", t("nodes.validate.baseUrl"))
    .option("--base-url <url>", t("nodes.validate.baseUrl"))
    .requiredOption("--provider <p>", t("nodes.validate.provider"))
    .action(async (opts, cmd) => {
      const { endpoint, apiFetchOpts } = resolveNodeEndpoint(opts, cmd);
      if (!endpoint) {
        process.stderr.write(
          `error: required option '--endpoint <url>' or '--base-url <url>' not specified\n`
        );
        process.exit(1);
      }
      const res = await apiFetch("/api/provider-nodes/validate", {
        ...apiFetchOpts,
        method: "POST",
        body: { baseUrl: endpoint, provider: opts.provider },
      });
      if (!res.ok) {
        process.stderr.write(`Error: ${res.status}\n`);
        process.exit(1);
      }
      emit(await res.json(), apiFetchOpts);
    });

  nodes
    .command("test <nodeId>")
    .description(t("nodes.test.description"))
    .action(async (id, opts, cmd) => {
      const res = await apiFetch(`/api/provider-nodes/${id}?test=true`);
      if (!res.ok) {
        process.stderr.write(`Error: ${res.status}\n`);
        process.exit(1);
      }
      emit(await res.json(), cmd.optsWithGlobals());
    });

  nodes
    .command("metrics <nodeId>")
    .description(t("nodes.metrics.description"))
    .option("--period <p>", t("nodes.metrics.period"), "24h")
    .action(async (id, opts, cmd) => {
      const res = await apiFetch(`/api/provider-nodes/${id}?metrics=true&period=${opts.period}`);
      if (!res.ok) {
        process.stderr.write(`Error: ${res.status}\n`);
        process.exit(1);
      }
      emit(await res.json(), cmd.optsWithGlobals());
    });
}
