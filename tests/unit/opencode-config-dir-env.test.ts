// OpenCode reads its global config from $OPENCODE_CONFIG_DIR when set, then from
// $XDG_CONFIG_HOME/opencode, then from ~/.config/opencode. OmniRoute must edit the file
// OpenCode reads, so the resolver follows the same order. Pure path logic: nothing is
// written; the jsonc-over-json precedence is pinned against a throwaway directory.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import {
  resolveOpencodeConfigDir,
  resolveOpencodeConfigPath,
} from "../../src/shared/services/opencodeConfigPath.ts";

test("OPENCODE_CONFIG_DIR is the config directory itself", () => {
  assert.equal(
    resolveOpencodeConfigDir({ OPENCODE_CONFIG_DIR: "/custom/oc" }, "/home/u"),
    "/custom/oc"
  );
  assert.equal(
    resolveOpencodeConfigPath({ OPENCODE_CONFIG_DIR: "/custom/oc" }, "/home/u"),
    path.join("/custom/oc", "opencode.json")
  );
});

test("OPENCODE_CONFIG_DIR wins over XDG_CONFIG_HOME", () => {
  assert.equal(
    resolveOpencodeConfigDir(
      { OPENCODE_CONFIG_DIR: "/custom/oc", XDG_CONFIG_HOME: "/xdg" },
      "/home/u"
    ),
    "/custom/oc"
  );
});

test("a blank OPENCODE_CONFIG_DIR falls back to XDG_CONFIG_HOME, then ~/.config", () => {
  assert.equal(
    resolveOpencodeConfigDir({ OPENCODE_CONFIG_DIR: "  ", XDG_CONFIG_HOME: "/xdg" }, "/home/u"),
    path.join("/xdg", "opencode")
  );
  assert.equal(
    resolveOpencodeConfigDir({ OPENCODE_CONFIG_DIR: "" }, "/home/u"),
    path.join("/home/u", ".config", "opencode")
  );
});

test("without OPENCODE_CONFIG_DIR the XDG and home fallbacks are unchanged", () => {
  assert.equal(
    resolveOpencodeConfigDir({ XDG_CONFIG_HOME: "/xdg" }, "/home/u"),
    path.join("/xdg", "opencode")
  );
  assert.equal(
    resolveOpencodeConfigDir({}, "/home/u"),
    path.join("/home/u", ".config", "opencode")
  );
});

test("opencode.jsonc still wins over opencode.json inside OPENCODE_CONFIG_DIR", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omr-oc-dir-"));
  try {
    fs.writeFileSync(path.join(dir, "opencode.json"), "{}");
    fs.writeFileSync(path.join(dir, "opencode.jsonc"), "{}");
    assert.equal(
      resolveOpencodeConfigPath({ OPENCODE_CONFIG_DIR: dir }, "/home/u"),
      path.join(dir, "opencode.jsonc")
    );
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
