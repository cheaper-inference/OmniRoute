import assert from "node:assert/strict";
import { join } from "node:path";
import { test } from "node:test";

import {
  mergeZedSettings,
  parseZedSettings,
  pickZedModels,
  removeZedProvider,
  resolveZedSettingsPath,
} from "../../../bin/cli/commands/setup-zed.mjs";

test("Zed rejects scalar JSON before merging or removing a provider", () => {
  for (const text of ["null", "true", "42", '"theme"']) {
    const expected = { message: "Zed settings.json is not a valid JSON object" };
    assert.throws(() => mergeZedSettings(text, {}), expected);
    assert.throws(() => removeZedProvider(text), expected);
  }
});

test("removing an absent provider preserves JSONC formatting and adds at most one final newline", () => {
  const text = '{\n  // preferences\n  "theme": "dark",\n}';
  assert.equal(removeZedProvider(text), text + "\n");
  assert.equal(removeZedProvider(text + "\n"), text + "\n");
});

test("removing the final compatible provider retains other language model settings", () => {
  const original = { language_models: { local: { models: ["small"] } } };
  const merged = mergeZedSettings(JSON.stringify(original), { available_models: [] });
  assert.deepEqual(parseZedSettings(removeZedProvider(merged)), original);
});

test("Zed ignores malformed model catalogs and keeps valid rows in a mixed response", () => {
  const chat = { id: "local", type: "chat" };
  assert.deepEqual(pickZedModels({ data: [chat] }), []);
  assert.deepEqual(pickZedModels([null, {}, { id: 123 }, { id: "" }, chat]), [chat]);
});

test("Zed falls back to the Windows roaming directory when APPDATA is unset", () => {
  assert.equal(
    resolveZedSettingsPath({ env: {}, platform: "win32", homedir: "profile" }),
    join("profile", "AppData", "Roaming", "Zed", "settings.json")
  );
});
