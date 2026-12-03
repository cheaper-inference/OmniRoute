import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { parse } from "smol-toml";
import { z } from "zod";
import { readOptional } from "./clientMcp";
import { writePrivateConfigFile } from "./privateConfigFile";

const configSize = 1024 * 1024;

const configSchema = z.object({
  skills: z
    .object({
      config: z
        .array(
          z.object({
            path: z.string().optional(),
            name: z.string().optional(),
            enabled: z.boolean(),
          })
        )
        .optional(),
    })
    .optional(),
});

function pathKey(file: string) {
  const resolved = path.normalize(file);
  return process.platform === "win32" ? resolved.toLowerCase() : resolved;
}

function readRules(config: ReturnType<typeof parse>) {
  return configSchema.parse(config).skills?.config ?? [];
}

type Target = { name: string; file: string };

export function readCodexSkillConfig(root: string) {
  const file = path.join(path.dirname(root), "config.toml");
  const source = readOptional(file, configSize);
  const config = parse(source ?? "");
  const rules = readRules(config);
  const enabled = (target: Target) => effectiveEnabled(rules, target);
  const configured = (target: Target) => matchingRule(rules, target) !== undefined;
  let writable = true;
  if (config.skills !== undefined) {
    try {
      parse(`${source}\n[[skills.config]]\npath = "/"\nenabled = false\n`);
    } catch {
      writable = false;
    }
  }
  return { file, source, enabled, configured, config, rules, writable };
}

function effectiveEnabled(rules: ReturnType<typeof readRules>, { file, name }: Target) {
  return matchingRule(rules, { file, name })?.enabled ?? true;
}

function matchingRule(rules: ReturnType<typeof readRules>, { file, name }: Target) {
  return rules.findLast((rule) =>
    rule.path !== undefined
      ? rule.name === undefined && pathKey(rule.path) === pathKey(file)
      : rule.name?.trim() === name
  );
}

export function writeCodexSkillConfig(
  current: ReturnType<typeof readCodexSkillConfig>,
  targets: Target[],
  enabled: boolean
) {
  const { file, source } = current;
  const eol = source?.includes("\r\n") ? "\r\n" : "\n";
  let edited = source ?? "";
  for (const target of targets) {
    const header = [
      "# OmniRoute skill assignment",
      "[[skills.config]]",
      `path = ${JSON.stringify(target.file)}`,
    ].join(eol);
    for (const previous of [true, false]) {
      edited = edited.replaceAll(`${header}${eol}enabled = ${previous}${eol}`, "");
    }
    if (edited && !edited.endsWith(eol)) edited += eol;
    edited += `${header}${eol}enabled = ${enabled}${eol}`;
  }
  if (Buffer.byteLength(edited) > configSize) throw new Error("Codex skill settings exceed 1 MiB.");
  const next = parse(edited);
  const nextRules = readRules(next);
  const withoutRules = (config: ReturnType<typeof parse>) => {
    const { skills, ...rest } = config;
    if (skills && typeof skills === "object" && !Array.isArray(skills)) {
      const { config: _rules, ...other } = skills;
      if (Object.keys(other).length) return { ...rest, skills: other };
    }
    return rest;
  };
  const unrelated = (rules: ReturnType<typeof readRules>) =>
    rules.filter(
      (rule) =>
        !rule.path || !targets.some((target) => pathKey(target.file) === pathKey(rule.path!))
    );
  if (
    !isDeepStrictEqual(withoutRules(current.config), withoutRules(next)) ||
    !isDeepStrictEqual(unrelated(current.rules), unrelated(nextRules)) ||
    targets.some((target) => effectiveEnabled(nextRules, target) !== enabled)
  )
    throw new Error("Codex skill settings could not be updated without changing other settings.");
  writePrivateConfigFile(file, edited, () => {
    if (readOptional(file, configSize) !== source)
      throw new Error("Codex skill settings changed. Refresh first.");
  });
  if (readOptional(file, configSize) !== edited)
    throw new Error("Codex skill settings changed during readback.");
}
