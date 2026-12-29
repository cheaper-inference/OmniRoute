/**
 * VS Code's user settings.json: where it is, and how to change it.
 *
 * The file is JSONC (comments, trailing commas), so it is edited in place with
 * jsonc-parser. Reading it with JSON.parse and writing it back would lose the
 * user's comments, or every setting when the parse fails.
 */

import { join } from "node:path";
import os from "node:os";
import {
  applyEdits,
  modify,
  parse,
  parseTree,
  printParseErrorCode,
  stripComments,
} from "jsonc-parser";

const FORMAT = { formattingOptions: { insertSpaces: true, tabSize: 2 } };

/** VS Code's user settings file for this platform. */
export function resolveVscodeSettingsPath({
  env = process.env,
  platform = process.platform,
  homedir = os.homedir(),
} = {}) {
  let configDir;
  if (platform === "win32") configDir = env.APPDATA || join(homedir, "AppData", "Roaming");
  else if (platform === "darwin") configDir = join(homedir, "Library", "Application Support");
  else configDir = env.XDG_CONFIG_HOME || join(homedir, ".config");
  return join(configDir, "Code", "User", "settings.json");
}

/** Set one top-level key, or remove it when `value` is undefined. */
function setKey(text, key, value) {
  // Of a key that is set twice the last one counts, but modify() edits the first.
  const { children } = parseTree(text, [], { allowTrailingComma: true });
  const copies = children.filter(({ children: [name] }) => name.value === key).length;
  let edited = text;
  for (let extra = copies - 1; extra > 0; extra--) {
    edited = applyEdits(edited, modify(edited, [key], undefined, FORMAT));
  }
  return applyEdits(edited, modify(edited, [key], value, FORMAT));
}

/**
 * Set top-level `entries` in the settings text and return the new text, leaving
 * every other setting and comment as it was. An entry that is undefined is
 * removed. Throws when the text is not a JSON object, so the caller never
 * replaces a file it could not read.
 */
export function mergeVscodeSettings(text, entries) {
  const bom = text.startsWith("\uFEFF") ? "\uFEFF" : "";
  let merged = text.slice(bom.length);
  if (!stripComments(merged).trim()) {
    // On its own line, or a comment without a line break would swallow it.
    merged += merged && !merged.endsWith("\n") ? "\n{}\n" : "{}\n";
  }
  const errors = [];
  const settings = parse(merged, errors, { allowTrailingComma: true });
  if (errors.length > 0 || !settings || typeof settings !== "object" || Array.isArray(settings)) {
    const detail = errors[0] ? printParseErrorCode(errors[0].error) : "root must be an object";
    throw new Error(`VS Code settings.json is not a valid JSON object (${detail})`);
  }
  for (const [key, value] of Object.entries(entries)) {
    merged = setKey(merged, key, value);
  }
  return bom + merged;
}
