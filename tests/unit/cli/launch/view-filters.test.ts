import assert from "node:assert/strict";
import test from "node:test";

import opencode from "../../../../bin/cli/launch/adapters/opencode.mjs";
import { viewHash } from "../../../../bin/cli/launch/contract.mjs";
import type { LaunchModelRow, ViewSelectSpec } from "../../../../bin/cli/launch/contract.d.ts";
import { computeView } from "../../../../bin/cli/launch/core/view.mjs";

function adapter(filter: ViewSelectSpec["filter"]) {
  const { capabilities } = opencode;
  return {
    ...opencode,
    capabilities: {
      ...capabilities,
      modelList: { ...capabilities.modelList, view: { name: "filtered", filter } },
    },
  };
}

test("a pinned model reports the first incompatible filter even when several fail", () => {
  const pin = "other/choice";
  const target = adapter({ combos: false, requireKnownContext: true });
  const row = { id: pin, capabilities: [], kind: "model" as const };
  for (const [changes, reason] of [
    [{ type: "image" }, /kinds .*chat/],
    [{ kind: "combo" }, /combos false/],
    [{}, /requireKnownContext/],
  ] as const) {
    assert.throws(
      () => computeView([{ ...row, ...changes }], target, {}, { pin, providers: ["connected"] }),
      { code: "ModelUnsuitable", message: reason }
    );
  }
});

test("connected views keep user combos and an explicit outside pin but omit automatic rows and mirrors", () => {
  const pin = "no-think/other/model";
  const rows = [
    { id: "connected/model", kind: "model", capabilities: [] },
    { id: "other/hidden", kind: "model", capabilities: [] },
    { id: pin, kind: "model", capabilities: [] },
    {
      id: "no-think/connected/mirror",
      parent: "other/model",
      provider: "connected",
      kind: "model",
      capabilities: [],
    },
    { id: "my-combo", kind: "combo", capabilities: [] },
    { id: "auto/default", kind: "auto", capabilities: [] },
  ] as const;
  const { ids, view } = computeView(rows, adapter({}), {}, { pin, providers: ["connected"] });
  assert.equal(ids[0], pin);
  assert.deepEqual(ids.slice(1).sort(), ["connected/model", "my-combo"]);
  assert.deepEqual(
    view.rows.map((row: LaunchModelRow) => row.id),
    ids
  );
  assert.equal(view.hash, viewHash(ids));
});

test("an empty connected provider list keeps an unpinned user combo only", () => {
  const rows = [
    { id: "p/model", kind: "model", capabilities: [] },
    { id: "manual", kind: "combo", capabilities: [] },
  ] as const;
  assert.deepEqual(computeView(rows, adapter({}), {}, { providers: [] }).ids, ["manual"]);
});
