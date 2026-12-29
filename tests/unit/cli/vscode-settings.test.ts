import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parse } from "jsonc-parser";
import { runSetupKiloCommand } from "../../../bin/cli/commands/setup-kilo.mjs";
import { runSetupRooCommand } from "../../../bin/cli/commands/setup-roo.mjs";
import {
  mergeVscodeSettings,
  resolveVscodeSettingsPath,
} from "../../../bin/cli/utils/vscodeSettings.mjs";

// What VS Code itself accepts: comments and a trailing comma.
const JSONC_SETTINGS = `{
  // easier on the eyes
  "editor.fontSize": 15,
  "files.autoSave": "onFocusChange",
}
`;

const COMMANDS = [
  {
    name: "setup-kilo",
    run: runSetupKiloCommand,
    ownFile: "authPath",
    key: "kilocode.defaultModel",
  },
  {
    name: "setup-roo",
    run: runSetupRooCommand,
    ownFile: "importPath",
    key: "roo-cline.autoImportSettingsPath",
  },
];

for (const { name, run, ownFile, key } of COMMANDS) {
  const runWith = async (
    settings: string,
    check: (result: { code: number; after: string; ownFileWritten: boolean }) => void
  ) => {
    const directory = mkdtempSync(join(tmpdir(), "omniroute-vscode-settings-"));
    const vscodeSettings = join(directory, "settings.json");
    const ownPath = join(directory, "own.json");
    writeFileSync(vscodeSettings, settings);
    try {
      const code = await run({
        [ownFile]: ownPath,
        vscodeSettings,
        remote: "http://127.0.0.1:20128",
        apiKey: "k",
        model: "glm/glm-5.2",
        yes: true,
        allowContainerWrite: true,
      });
      check({
        code,
        after: readFileSync(vscodeSettings, "utf8"),
        ownFileWritten: existsSync(ownPath),
      });
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  };

  test(`${name} keeps the comments and other settings of a JSONC settings.json`, async () => {
    await runWith(JSONC_SETTINGS, ({ code, after }) => {
      const settings = parse(after);
      assert.equal(code, 0);
      assert.match(after, /\/\/ easier on the eyes/);
      assert.equal(settings["editor.fontSize"], 15);
      assert.equal(settings["files.autoSave"], "onFocusChange");
      assert.ok(settings[key]);
    });
  });

  test(`${name} writes nothing when settings.json does not parse`, async () => {
    const broken = '{ "editor.fontSize": 15, "files.autoSave": ';
    await runWith(broken, ({ code, after, ownFileWritten }) => {
      assert.equal(code, 1);
      assert.equal(after, broken);
      assert.equal(ownFileWritten, false);
    });
  });
}

test("mergeVscodeSettings starts from an empty object when the file has no content", () => {
  assert.deepEqual(parse(mergeVscodeSettings("", { "a.b": 1 })), { "a.b": 1 });
  assert.deepEqual(parse(mergeVscodeSettings("// nothing yet\n", { "a.b": 1 })), { "a.b": 1 });
  assert.deepEqual(parse(mergeVscodeSettings("// nothing yet", { "a.b": 1 })), { "a.b": 1 });
});

test("mergeVscodeSettings keeps a byte order mark", () => {
  const merged = mergeVscodeSettings('\uFEFF{ "a.b": 1 }', { "c.d": 2 });
  assert.equal(merged[0], "\uFEFF");
  assert.deepEqual(parse(merged.slice(1)), { "a.b": 1, "c.d": 2 });
});

test("mergeVscodeSettings replaces every copy of a key that is set twice", () => {
  const twice = '{ "a.b": 1, "c.d": 2, "a.b": 3 }';
  assert.deepEqual(parse(mergeVscodeSettings(twice, { "a.b": 4 })), { "a.b": 4, "c.d": 2 });
  assert.deepEqual(parse(mergeVscodeSettings(twice, { "a.b": undefined })), { "c.d": 2 });
});

test("mergeVscodeSettings refuses a top level that is not an object", () => {
  for (const text of ["[]", "null", "42"]) {
    assert.throws(() => mergeVscodeSettings(text, { "a.b": 1 }), /not a valid JSON object/);
  }
});

test("resolveVscodeSettingsPath follows the platform", () => {
  const homedir = "home";
  const tail = ["Code", "User", "settings.json"];
  const resolve = (platform: string, env = {}) =>
    resolveVscodeSettingsPath({ env, platform, homedir });

  assert.equal(resolve("win32", { APPDATA: "roaming" }), join("roaming", ...tail));
  assert.equal(resolve("win32"), join(homedir, "AppData", "Roaming", ...tail));
  assert.equal(resolve("darwin"), join(homedir, "Library", "Application Support", ...tail));
  assert.equal(resolve("linux"), join(homedir, ".config", ...tail));
  assert.equal(resolve("linux", { XDG_CONFIG_HOME: "xdg" }), join("xdg", ...tail));
});
