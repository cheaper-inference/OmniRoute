import { writeFileSync } from "node:fs";
import { apiFetch } from "../api.mjs";
import { emit } from "../output.mjs";
import { t } from "../i18n.mjs";

function fmtTs(v) {
  if (!v) return "-";
  try {
    return new Date(v).toLocaleString();
  } catch {
    return String(v);
  }
}

const lockoutSchema = [
  { key: "identifier", header: "Locked Identifier" },
  { key: "lockedUntil", header: "Locked Until", formatter: fmtTs },
  { key: "remainingMs", header: "Remaining", formatter: (v) => `${Math.ceil(v / 1000)}s` },
];

export async function runPolicyList(opts, cmd) {
  const res = await apiFetch("/api/policies");
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const data = await res.json();
  emit(data, cmd.optsWithGlobals(), lockoutSchema, data.lockedIdentifiers);
}

export async function runPolicyExport(file, opts, cmd) {
  const res = await apiFetch("/api/policies?export=true");
  if (!res.ok) {
    process.stderr.write(`Error: ${res.status}\n`);
    process.exit(1);
  }
  const data = await res.json();
  writeFileSync(file, JSON.stringify(data, null, 2));
  process.stdout.write(`Exported ${data.lockedIdentifiers.length} locked identifiers to ${file}\n`);
}

export function registerPolicy(program) {
  const policy = program.command("policy").description(t("policy.description"));

  policy.command("list").description(t("policy.list.description")).action(runPolicyList);

  policy
    .command("export <file>")
    .description(t("policy.export.description"))
    .action(runPolicyExport);
}
