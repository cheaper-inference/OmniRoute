import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const main = readFileSync(new URL("../../electron/main.js", import.meta.url), "utf8");
const pkg = require("../../electron/package.json");

test("Electron detects a Store package or an explicit Store edition flag", () => {
  const { isStoreEdition } = require("../../electron/lib/storeEdition.js");
  assert.equal(isStoreEdition({ windowsStore: true }, { OMNIROUTE_STORE_EDITION: "false" }), true);
  assert.equal(isStoreEdition({}, { OMNIROUTE_STORE_EDITION: "1" }), true);
  assert.equal(isStoreEdition({ windowsStore: false }, { OMNIROUTE_STORE_EDITION: "true" }), true);
  assert.equal(isStoreEdition({}, {}), false);
  assert.equal(
    isStoreEdition({ windowsStore: false }, { OMNIROUTE_STORE_EDITION: "false" }),
    false
  );
  assert.equal(isStoreEdition({ windowsStore: "true" }, { OMNIROUTE_STORE_EDITION: "0" }), false);
});

test("Store edition hands updates to the Store and sets the embedded server flag", () => {
  assert.match(main, /const storeEdition = isStoreEdition\(\)/);
  assert.match(main, /storeEdition \? \{\} : require\("electron-updater"\)/);
  assert.match(main, /function setupAutoUpdater\(\) \{\s*if \(storeEdition\) return;/);
  assert.match(
    main,
    /function checkForUpdates\(silent = false\) \{\s*if \(storeEdition\) \{[\s\S]*?if \(!silent\) \{\s*sendToRenderer\("update-status", \{ status: "error", message: STORE_UPDATE_MESSAGE \}\);\s*\}\s*return;/
  );
  assert.match(main, /STORE_UPDATE_MESSAGE = "Updates are delivered by the Microsoft Store\."/);
  assert.match(main, /function downloadUpdate\(\) \{\s*if \(storeEdition\) throw/);
  assert.match(main, /function installUpdate\(\) \{\s*if \(storeEdition\) return;/);
});

test("only the Electron main process selects the embedded server's edition", () => {
  assert.match(
    main,
    /const serverEnv = \{ \.\.\.persisted, \.\.\.preferredEnv, \.\.\.process\.env \};\s*(?:\/\/[^\n]*\n\s*)*for \(const key of Object\.keys\(serverEnv\)\) \{\s*if \(key\.toUpperCase\(\) === "OMNIROUTE_STORE_EDITION"\) delete serverEnv\[key\];/
  );
  assert.match(
    main,
    /const buildChildEnv = \(port\) => \(\{\s*\.\.\.serverEnv,\s*(?:\/\/[^\n]*\n\s*)*OMNIROUTE_STORE_EDITION: storeEdition \? "1" : "0",/
  );
});

test("all Store edition autostart handlers return false before accessing login settings", () => {
  for (const channel of ["get-autostart-status", "enable-autostart", "disable-autostart"]) {
    assert.match(
      main,
      new RegExp(
        `ipcMain\\.handle\\("${channel}", \\(\\) => \\{\\s*if \\(storeEdition\\) return reportStoreAutostartUnavailable\\(\\);`
      )
    );
  }
  assert.match(
    main,
    /function reportStoreAutostartUnavailable\(\) \{\s*console\.info\([^\n]*Microsoft Store edition[^\n]*\);\s*return false;/
  );
});

test("the Store manifest ships its runtime flag and keeps regular Windows targets", () => {
  assert.ok(pkg.build.files.includes("lib/storeEdition.js"));
  assert.deepEqual(pkg.build.win.target, [
    { target: "nsis", arch: ["x64"] },
    { target: "portable", arch: ["x64"] },
  ]);
  const appx = pkg.build.appx;
  assert.ok(appx.applicationId);
  assert.equal(appx.minVersion, "10.0.17763.0");
  assert.match(appx.maxVersionTested, /^\d+\.\d+\.\d+\.\d+$/);
  assert.match(appx.artifactName, /\.msix$/);
  assert.equal(appx.displayName, "OmniRoute");
  assert.equal(appx.addAutoLaunchExtension, false);
  for (const key of ["identityName", "publisher", "publisherDisplayName"]) {
    assert.equal(Object.hasOwn(appx, key), false);
  }
});
