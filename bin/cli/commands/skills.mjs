import { readFileSync } from "node:fs";
import { apiFetch } from "../api.mjs";
import { emit } from "../output.mjs";
import { t } from "../i18n.mjs";
import { parsePositiveInt, parseTimeoutMs } from "../utils/positiveInteger.mjs";

function fmtTs(v) {
  if (!v) return "-";
  try {
    return new Date(v).toLocaleString();
  } catch {
    return String(v);
  }
}

async function confirm(question) {
  return new Promise((resolve) => {
    process.stdout.write(`${question} (yes/no) `);
    process.stdin.setEncoding("utf8");
    process.stdin.once("data", (chunk) => {
      resolve(chunk.toString().trim().toLowerCase().startsWith("y"));
    });
  });
}

const skillSchema = [
  { key: "id", header: "ID" },
  { key: "name", header: "Name", width: 28 },
  { key: "sourceProvider", header: "Source", width: 12 },
  { key: "version", header: "Ver", width: 8 },
  { key: "enabled", header: "Enabled", formatter: (v) => (v ? "✓" : "✗") },
];

const executionSchema = [
  { key: "id", header: "Exec ID" },
  { key: "skillId", header: "Skill" },
  { key: "status", header: "Status", width: 12 },
  { key: "createdAt", header: "Started", formatter: fmtTs },
  { key: "durationMs", header: "Duration", formatter: (v) => (v != null ? `${v}ms` : "-") },
  { key: "errorMessage", header: "Error", width: 40 },
];

const marketplaceSchema = [
  { key: "id", header: "Package ID" },
  { key: "name", header: "Name", width: 28 },
  { key: "author", header: "Author", width: 18 },
  { key: "stars", header: "Stars" },
  { key: "description", header: "Description", width: 60 },
];

/** Without a search term the server answers its popular list, which has nothing else to show. */
const popularSchema = [
  { key: "name", header: "Name", width: 28 },
  { key: "description", header: "Description", width: 60 },
];

export async function runSkillsList(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const params = new URLSearchParams();
  if (opts.type) params.set("type", opts.type);
  if (opts.enabled) params.set("enabled", "true");
  if (opts.disabled) params.set("enabled", "false");
  const res = await apiFetch(`/api/skills?${params}`);
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const data = await res.json();
  emit(data.items ?? data, globalOpts, skillSchema, data.data);
}

/** The server has no route that reads one skill, only the paged list. */
async function findSkill(id) {
  for (let page = 1, totalPages = 1; page <= totalPages; page++) {
    const res = await apiFetch(`/api/skills?limit=200&page=${page}`);
    if (!res.ok) {
      process.stderr.write(`Error: ${res.status}\n`);
      process.exit(1);
    }
    const data = await res.json();
    const skill = data.skills.find((s) => s.id === id);
    if (skill) return skill;
    totalPages = data.totalPages;
  }
  process.stderr.write(`Not found: ${id}\n`);
  process.exit(1);
}

export async function runSkillsGet(id, opts, cmd) {
  emit(await findSkill(id), cmd.optsWithGlobals(), skillSchema);
}

export async function runSkillsInstall(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  let body = {};
  if (opts.fromFile) {
    body = JSON.parse(readFileSync(opts.fromFile, "utf8"));
  } else if (opts.fromUrl) {
    body = { url: opts.fromUrl };
  } else {
    process.stderr.write("--from-file or --from-url required\n");
    process.exit(2);
  }
  if (opts.type) body.type = opts.type;
  if (opts.enable) body.enabled = true;
  const res = await apiFetch("/api/skills/install", { method: "POST", body });
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const data = await res.json();
  emit(data, globalOpts, skillSchema);
}

async function setSkillEnabled(id, enabled) {
  const res = await apiFetch(`/api/skills/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: { enabled },
    retry: false,
  });
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
}

export async function runSkillsEnable(id, opts, cmd) {
  await setSkillEnabled(id, true);
  process.stdout.write(`Enabled: ${id}\n`);
}

export async function runSkillsDisable(id, opts, cmd) {
  if (!opts.yes) {
    const ok = await confirm(`Disable ${id}?`);
    if (!ok) return;
  }
  await setSkillEnabled(id, false);
  process.stdout.write(`Disabled: ${id}\n`);
}

export async function runSkillsDelete(id, opts, cmd) {
  if (!opts.yes) {
    const ok = await confirm(`Delete skill ${id}?`);
    if (!ok) return;
  }
  const res = await apiFetch(`/api/skills/${id}`, { method: "DELETE" });
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  process.stdout.write(`Deleted: ${id}\n`);
}

export async function runSkillsExecute(id, opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const input = opts.input
    ? JSON.parse(opts.input)
    : opts.inputFile
      ? JSON.parse(readFileSync(opts.inputFile, "utf8"))
      : {};
  const { apiKeyId } = await findSkill(id);
  const res = await apiFetch("/api/skills/executions", {
    method: "POST",
    // the server looks the skill up by ID too, but only among the skills of this owner
    body: { skillName: id, apiKeyId, input },
    timeout: opts.timeout,
    retry: false,
  });
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}${await errorDetail(res)}\n`);
    process.exit(1);
  }
  const { execution } = await res.json();
  emit(execution, globalOpts);
  // the route answers 200 for a skill that throws or times out too
  if (execution.status !== "success") process.exitCode = 1;
}

export async function runSkillsExecutions(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const params = new URLSearchParams({ limit: String(opts.limit ?? 50) });
  if (opts.skill) params.set("skillId", opts.skill);
  if (opts.status) params.set("status", opts.status);
  const res = await apiFetch(`/api/skills/executions?${params}`);
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const data = await res.json();
  emit(data.items ?? data, globalOpts, executionSchema, data.data);
}

const skillsshSchema = [
  { key: "id", header: "ID", width: 48 },
  { key: "name", header: "Name", width: 32 },
  { key: "source", header: "Source", width: 28 },
  { key: "installs", header: "Installs", width: 10 },
];

/** ` <server message>` from a failed response, or "" when the body carries none. */
async function errorDetail(res) {
  try {
    const body = await res.json();
    if (typeof body?.error === "string") return ` ${body.error}`;
  } catch {
    // Non-JSON error body: the status code alone is enough.
  }
  return "";
}

export async function runSkillsshList(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const res = await apiFetch("/api/skills/skillssh");
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}${await errorDetail(res)}\n`);
    process.exit(1);
  }
  const data = await res.json();
  emit(data.skills ?? data.items ?? data, globalOpts, skillsshSchema);
}

const GITHUB_SEGMENT = /^[A-Za-z0-9_.-]+$/;
const SKILL_ID = /^[A-Za-z0-9_-]+$/;

/**
 * Parse `https://skills.sh/<owner>/<repo>/<skillId>` or `<owner>/<repo>/<skillId>` into the
 * `{ source, skillId }` pair the install route validates. Returns null for anything else; the
 * server re-validates, this only keeps obviously wrong input from reaching it.
 */
export function parseSkillsshRef(input) {
  let ref = String(input ?? "").trim();
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(ref)) {
    let parsed;
    try {
      parsed = new URL(ref);
    } catch {
      return null;
    }
    if (parsed.hostname !== "skills.sh" && parsed.hostname !== "www.skills.sh") return null;
    ref = parsed.pathname;
  }
  const parts = ref.split("/").filter(Boolean);
  if (parts.length !== 3) return null;
  const [owner, repo, skillId] = parts;
  for (const segment of [owner, repo]) {
    if (!GITHUB_SEGMENT.test(segment) || segment === "." || segment === "..") return null;
  }
  if (!SKILL_ID.test(skillId) || skillId.length > 100) return null;
  return { source: `${owner}/${repo}`, skillId };
}

export async function runSkillsshInstall(url, opts, cmd) {
  const ref = parseSkillsshRef(url);
  if (!ref) {
    process.stderr.write(
      "Error: expected a skills.sh skill: https://skills.sh/<owner>/<repo>/<skill> or <owner>/<repo>/<skill>\n"
    );
    process.exit(1);
  }
  const res = await apiFetch("/api/skills/skillssh/install", {
    method: "POST",
    body: {
      name: ref.skillId.slice(0, 64),
      description: `Installed from skills.sh (${ref.source})`,
      source: ref.source,
      skillId: ref.skillId,
    },
  });
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}${await errorDetail(res)}\n`);
    process.exit(1);
  }
  const data = await res.json();
  process.stdout.write(`Installed: ${data.id ?? ref.skillId}\n`);
}

export async function runMarketplaceSearch(query, opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const params = new URLSearchParams({ limit: String(opts.limit ?? 30) });
  if (query) params.set("q", query);
  if (opts.category) params.set("category", opts.category);
  if (opts.tag) params.set("tag", opts.tag);
  if (opts.sort) params.set("sort", opts.sort);
  const res = await apiFetch(`/api/skills/marketplace?${params}`);
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const data = await res.json();
  const schema = query?.trim() ? marketplaceSchema : popularSchema;
  emit(data.items ?? data, globalOpts, schema, data.skills);
}

export async function runMarketplaceInfo(packageId, opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const res = await apiFetch(`/api/skills/marketplace?id=${packageId}`);
  if (!res.ok) {
    process.stderr.write(`Not found: ${packageId}\n`);
    process.exit(1);
  }
  const data = await res.json();
  emit(data, globalOpts, marketplaceSchema);
  if (globalOpts.output !== "json" && globalOpts.output !== "jsonl") {
    process.stdout.write("\nReadme:\n");
    process.stdout.write(data.readme ?? "(no readme)");
    process.stdout.write("\n");
  }
}

export async function runMarketplaceInstall(packageId, opts, cmd) {
  if (!opts.yes) {
    const infoRes = await apiFetch(`/api/skills/marketplace?id=${packageId}`);
    if (infoRes.ok) {
      const info = await infoRes.json();
      process.stdout.write(`Installing: ${info.name ?? packageId} v${info.version ?? "?"}\n`);
      process.stdout.write(`Permissions: ${(info.permissions ?? []).join(", ") || "(none)"}\n`);
    }
    const ok = await confirm("Continue?");
    if (!ok) process.exit(0);
  }
  const res = await apiFetch("/api/skills/marketplace/install", {
    method: "POST",
    body: { packageId, version: opts.packageVersion ?? "latest", enable: !!opts.enable },
  });
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const data = await res.json();
  process.stdout.write(`Installed: ${data.skillId ?? packageId}\n`);
}

export async function runMarketplaceCategories(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const res = await apiFetch("/api/skills/marketplace?facets=categories");
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const data = await res.json();
  emit(data.categories ?? data, globalOpts);
}

export async function runMarketplaceFeatured(opts, cmd) {
  const globalOpts = cmd.optsWithGlobals();
  const res = await apiFetch("/api/skills/marketplace?featured=true");
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const data = await res.json();
  emit(data.items ?? data, globalOpts, popularSchema, data.skills);
}

function registerSkillsMarketplace(skills) {
  const mp = skills.command("marketplace").description(t("skills.marketplace.description"));

  mp.command("search [query]")
    .description(t("skills.mp.search.description"))
    .option("--category <c>", t("skills.mp.search.category"))
    .option("--tag <t>", t("skills.mp.search.tag"))
    .option("--limit <n>", t("skills.mp.search.limit"), parsePositiveInt, 30)
    .option("--sort <s>", t("skills.mp.search.sort"))
    .action(runMarketplaceSearch);

  mp.command("info <packageId>")
    .description(t("skills.mp.info.description"))
    .action(runMarketplaceInfo);

  mp.command("install <packageId>")
    .description(t("skills.mp.install.description"))
    .option("--package-version <v>", t("skills.mp.install.version"), "latest")
    .option("--enable", t("skills.mp.install.enable"))
    .option("--yes", t("skills.mp.install.yes"))
    .action(runMarketplaceInstall);

  mp.command("categories")
    .description(t("skills.mp.categories.description"))
    .action(runMarketplaceCategories);

  mp.command("featured")
    .description(t("skills.mp.featured.description"))
    .action(runMarketplaceFeatured);
}

export function registerSkills(program) {
  const skills = program.command("skills").description(t("skills.description"));

  skills
    .command("list")
    .description(t("skills.list.description"))
    .option("--type <type>", t("skills.list.type"))
    .option("--enabled", t("skills.list.enabled"))
    .option("--disabled", t("skills.list.disabled"))
    .action(runSkillsList);

  skills.command("get <id>").description(t("skills.get.description")).action(runSkillsGet);

  skills
    .command("install")
    .description(t("skills.install.description"))
    .option("--from-file <path>", t("skills.install.from_file"))
    .option("--from-url <url>", t("skills.install.from_url"))
    .option("--type <type>", t("skills.install.type"))
    .option("--enable", t("skills.install.enable"))
    .action(runSkillsInstall);

  skills.command("enable <id>").description(t("skills.enable.description")).action(runSkillsEnable);

  skills
    .command("disable <id>")
    .description(t("skills.disable.description"))
    .option("--yes", t("skills.disable.yes"))
    .action(runSkillsDisable);

  skills
    .command("delete <id>")
    .description(t("skills.delete.description"))
    .option("--yes", t("skills.delete.yes"))
    .action(runSkillsDelete);

  skills
    .command("execute <id>")
    .description(t("skills.execute.description"))
    .option("--input <json>", t("skills.execute.input"))
    .option("--input-file <path>", t("skills.execute.input_file"))
    .option("--timeout <ms>", t("skills.execute.timeout"), parseTimeoutMs, 30000)
    .action(runSkillsExecute);

  skills
    .command("executions")
    .description(t("skills.executions.description"))
    .option("--skill <id>", t("skills.executions.skill"))
    .option("--limit <n>", t("skills.executions.limit"), parsePositiveInt, 50)
    .option("--status <s>", t("skills.executions.status"))
    .action(runSkillsExecutions);

  const skillssh = skills.command("skillssh").description(t("skills.skillssh.description"));
  skillssh.command("list").action(runSkillsshList);
  skillssh.command("install <url>").action(runSkillsshInstall);

  registerSkillsMarketplace(skills);
}
