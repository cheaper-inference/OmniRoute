import fs from "fs/promises";
import path from "path";
import { randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { dump as yamlDump, load as yamlLoad } from "js-yaml";

/**
 * Text-level editing of omp's `~/.omp/agent/config.yml`.
 *
 * Re-dumping the whole parsed document would drop the user's comments, key order
 * and list style, so a role save rewrites ONLY the top-level `modelRoles` block
 * and proves it by re-parsing: everything outside the block must stay deep-equal
 * and `modelRoles` must equal the requested map exactly.
 */

type YamlMap = Record<string, unknown>;

const asMap = (value: unknown): YamlMap =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as YamlMap) : {};

const parseDoc = (text: string): YamlMap => asMap(text.trim() ? yamlLoad(text) : {});

/** One `modelRoles` entry, indented under the block; js-yaml quotes `@alias` and friends. */
const roleLines = (role: string, value: unknown): string =>
  yamlDump({ [role]: value }, { lineWidth: -1 })
    .trimEnd()
    .split("\n")
    .map((line) => `  ${line}\n`)
    .join("");

/**
 * Return `configText` with its top-level `modelRoles` block replaced by `roles`
 * (insertion order; an empty map removes the block). Throws, writing nothing,
 * when the result would change anything outside `modelRoles` or would not
 * round-trip to `roles`.
 */
export function rewriteModelRolesBlock(configText: string, roles: Record<string, unknown>): string {
  const lines = configText.length ? configText.split(/(?<=\n)/) : [];
  const block =
    Object.keys(roles).length === 0
      ? []
      : ["modelRoles:\n", ...Object.entries(roles).map(([k, v]) => roleLines(k, v))];

  const start = lines.findIndex((l) => /^modelRoles:(\s|$)/.test(l));
  let next: string[];
  if (start === -1) {
    const tail = lines.length && !lines[lines.length - 1].endsWith("\n") ? ["\n"] : [];
    next = [...lines, ...tail, ...block];
  } else {
    let end = start + 1;
    while (end < lines.length && (/^[ \t]/.test(lines[end]) || lines[end].trim() === "")) end++;
    // Blank lines after the block belong to what follows it, not to the block.
    while (end > start + 1 && lines[end - 1].trim() === "") end--;
    next = [...lines.slice(0, start), ...block, ...lines.slice(end)];
  }
  const out = next.join("");

  const before = parseDoc(configText);
  const after = parseDoc(out);
  const withoutRoles = (doc: YamlMap): YamlMap => {
    const { modelRoles: _roles, ...rest } = doc;
    return rest;
  };
  if (!isDeepStrictEqual(withoutRoles(before), withoutRoles(after))) {
    throw new Error("Refusing to write: content outside modelRoles would change");
  }
  if (!isDeepStrictEqual(asMap(after.modelRoles), roles)) {
    throw new Error("Refusing to write: modelRoles did not round-trip");
  }
  return out;
}

/** Write via temp file + rename so a crash never leaves a half-written config; keeps the file mode. */
export async function writeFileAtomic(filePath: string, content: string): Promise<void> {
  let mode = 0o600;
  try {
    mode = (await fs.stat(filePath)).mode & 0o777;
  } catch {
    // New file keeps 0600.
  }
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.${process.pid}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(tempPath, content, { encoding: "utf8", mode });
    await fs.chmod(tempPath, mode);
    await fs.rename(tempPath, filePath);
  } catch (error) {
    await fs.unlink(tempPath).catch(() => {});
    throw error;
  }
}
