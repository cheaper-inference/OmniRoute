import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeMissing } from "../../scripts/i18n/sync-ui-keys.mjs";

function mergeCatalogs(source: Record<string, unknown>, target: Record<string, unknown>) {
  const result: unknown = mergeMissing(source, target);
  assert.ok(result && typeof result === "object" && "merged" in result && "addedPaths" in result);
  const { merged, addedPaths } = result;
  assert.ok(merged && typeof merged === "object" && !Array.isArray(merged));
  assert.ok(Array.isArray(addedPaths));
  const paths: unknown[] = addedPaths;
  assert.ok(paths.every((path) => typeof path === "string"));
  return { merged, addedPaths: paths };
}

test("merges new keys and matches the pre-change snapshot byte for byte", () => {
  const source = {
    common: { save: "Save", cancel: "Cancel", fresh: "Fresh" },
    dashboard: { title: "Title", fresh: "New panel" },
    top: "Top",
  };
  const target = {
    common: { save: "Guardar", cancel: "Cancelar" },
    dashboard: { title: "Titulo" },
    top: "Topo",
  };
  const { merged, addedPaths } = mergeCatalogs(source, target);
  assert.deepEqual(addedPaths, ["common.fresh", "dashboard.fresh"]);
  assert.deepEqual(JSON.parse(JSON.stringify(merged)), {
    common: { save: "Guardar", cancel: "Cancelar", fresh: "__MISSING__:Fresh" },
    dashboard: { title: "Titulo", fresh: "__MISSING__:New panel" },
    top: "Topo",
  });
  assert.equal(
    JSON.stringify({ merged, addedPaths }),
    '{"merged":{"common":{"save":"Guardar","cancel":"Cancelar","fresh":"__MISSING__:Fresh"},' +
      '"dashboard":{"title":"Titulo","fresh":"__MISSING__:New panel"},"top":"Topo"},' +
      '"addedPaths":["common.fresh","dashboard.fresh"]}'
  );
});

test("drops forbidden keys from the merged tree and the added paths", () => {
  // A computed key creates the same own property as parsing JSON.
  const source = { ok: "Ok", ["__proto__"]: "Proto", prototype: "Proto", constructor: "Ctor" };
  assert.ok(Object.hasOwn(source, "__proto__"));
  const { merged, addedPaths } = mergeCatalogs(source, {});
  assert.deepEqual(addedPaths, ["ok"]);
  assert.deepEqual(JSON.parse(JSON.stringify(merged)), { ok: "__MISSING__:Ok" });
  assert.equal(Object.getPrototypeOf(merged), null);
  assert.equal("polluted" in {}, false);
});

test("reports no additions when the target is already in sync", () => {
  const source = { common: { save: "Save" }, top: "Top" };
  const target = { common: { save: "Guardar" }, top: "Topo" };
  const { merged, addedPaths } = mergeCatalogs(source, target);
  assert.deepEqual(addedPaths, []);
  assert.deepEqual(JSON.parse(JSON.stringify(merged)), target);
  assert.equal(JSON.stringify(merged), '{"common":{"save":"Guardar"},"top":"Topo"}');
});

test("keeps the existing value on shape mismatch", () => {
  const leafVsObject = mergeCatalogs({ a: "Alpha" }, { a: { deep: "Profundo" } });
  assert.deepEqual(leafVsObject.addedPaths, []);
  assert.deepEqual(JSON.parse(JSON.stringify(leafVsObject.merged)), { a: { deep: "Profundo" } });

  const objectVsLeaf = mergeCatalogs({ nested: { b: "Bravo" } }, { nested: "Bravo" });
  assert.deepEqual(objectVsLeaf.addedPaths, ["nested.b"]);
  assert.deepEqual(JSON.parse(JSON.stringify(objectVsLeaf.merged)), {
    nested: { b: "__MISSING__:Bravo" },
  });
});

test("a blank translation counts as missing unless the English is blank too", () => {
  const { merged, addedPaths } = mergeMissing(
    { a: "Alpha", nested: { b: "Bravo" }, c: "", d: "Delta" },
    { a: "", nested: { b: " \n" }, c: "", d: "Delta traduzido" }
  );
  assert.deepEqual(addedPaths, ["a", "nested.b"]);
  assert.deepEqual(JSON.parse(JSON.stringify(merged)), {
    a: "__MISSING__:Alpha",
    nested: { b: "__MISSING__:Bravo" },
    c: "",
    d: "Delta traduzido",
  });
});
