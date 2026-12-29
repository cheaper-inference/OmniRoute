import assert from "node:assert/strict";
import test from "node:test";

import { listLaunchTools, renderList } from "../../../../bin/cli/launch/command/list.mjs";

test("launch --list with an empty eager registry prints only the header", async () => {
  const rows = await listLaunchTools({ list: () => [] });
  assert.deepEqual(rows, []);
  assert.equal(renderList(rows), "TOOL  TIER  INSTALLED  VERSION  NOTE\n");
});

test("launch --list aligns missing versions and failure notes with the widest cells", () => {
  const output = renderList([
    {
      id: "long-tool-name",
      tier: "core",
      installed: true,
      version: "12.34.56-beta",
      launchable: true,
      reason: "stale note",
    },
    {
      id: "short",
      tier: "optional",
      installed: false,
      version: null,
      launchable: false,
      reason: "not installed",
    },
    {
      id: "other",
      tier: "core",
      installed: true,
      version: null,
      launchable: false,
      reason: null,
    },
  ]);

  const [header, ready, missing, other, end] = output.split("\n");
  assert.equal(end, "");
  assert.equal(ready.trimEnd(), ready);
  assert.ok(ready.endsWith("12.34.56-beta"));
  assert.equal(ready.indexOf("core"), header.indexOf("TIER"));
  assert.equal(missing.indexOf("optional"), header.indexOf("TIER"));
  assert.equal(missing.indexOf("no"), header.indexOf("INSTALLED"));
  assert.equal(missing.indexOf("-"), header.indexOf("VERSION"));
  assert.equal(missing.slice(header.indexOf("NOTE")), "not installed");
  assert.equal(other.indexOf("yes"), header.indexOf("INSTALLED"));
  assert.equal(other.slice(header.indexOf("VERSION")), "-");
});
