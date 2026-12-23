import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

const stub =
  "data:text/javascript," +
  encodeURIComponent(`
 export const data={version:1,ids:[],pricing:{},failure:null,calls:[]};
 function read(name){
  data.calls.push(name);
  if(data.failure===name) throw new Error(name);
 }
 export function getModelCatalogCacheVersion(){read("version");return data.version}
 export function readSyncedOpencodeFamilyModelIds(){read("ids");return new Set(data.ids)}
 export function getModelsDevPricing(){read("pricing");return data.pricing}
 export function getSyncedCapability(provider,id){
  read(provider+":"+id);
  if(id==="retired")return {status:"deprecated"};
  return null;
 }
`);
const modules = new Set([
  "@/lib/db/models",
  "@/lib/db/readCache",
  "@/lib/modelsDevSync",
  "./models",
  "./readCache",
  "../modelsDevSync",
]);
const hook = registerHooks({
  resolve(id, context, next) {
    if (
      modules.has(id) &&
      /\/(opencodeFreeTierContract|opencodeFamilyCatalog)\.ts$/.test(context.parentURL ?? "")
    )
      return { shortCircuit: true, url: stub };
    return next(id, context);
  },
});
const { data } = await import(stub);
const { isPremiumOpencodeModel: premium, _setOpencodeFreeModelsForTests: override } =
  await import("../../open-sse/executors/opencodeFreeTierContract.ts");
test.after(() => hook.deregister());
const zero = { input: 0, output: 0 };
test.beforeEach(() => {
  override(null);
  Object.assign(data, {
    ids: ["plain"],
    pricing: { opencode: { plain: zero } },
    failure: null,
    calls: [],
  });
});

test("Zen pricing takes precedence and only available zero-cost models reach capability checks", () => {
  data.ids = ["plain", "retired", "input", "output", "unknown-free", "alias"];
  data.pricing = {
    "opencode-zen": {
      plain: zero,
      retired: zero,
      input: { input: 1, output: 0 },
      output: { input: 0, output: 1 },
      absent: zero,
    },
    opencode: { alias: zero },
  };
  assert.equal(premium(" plain ", "opencode"), false);
  assert.deepEqual(data.calls, [
    "version",
    "ids",
    "pricing",
    "opencode-zen:plain",
    "opencode-zen:retired",
  ]);
  for (const id of ["retired", "input", "output", "unknown-free", "alias", "absent"])
    assert.equal(premium(id, "opencode-zen"), true);
});

test("unsynced fallback, empty free set and alias pricing are distinct versioned results", () => {
  data.ids = [];
  assert.equal(premium("big-pickle", "opencode"), false);
  data.ids = ["plain"];
  assert.equal(premium("legacy-free", "opencode"), false);
  assert.deepEqual(data.calls, ["version", "ids", "version"]);
  data.version++;
  data.pricing = {};
  assert.equal(premium("legacy-free", "opencode"), true);
  data.pricing = { opencode: { plain: zero } };
  assert.equal(premium("plain", "opencode"), true);
  data.version++;
  assert.equal(premium("plain", "opencode"), false);
});

test("Go and overrides bypass reads and clearing an override invalidates the snapshot", () => {
  assert.equal(premium("plain", "opencode"), false);
  data.calls = [];
  override(["plain"]);
  assert.equal(premium("plain", "opencode-go"), true);
  assert.equal(premium("plain", "opencode"), false);
  override([]);
  assert.equal(premium("plain", "opencode"), true);
  assert.deepEqual(data.calls, []);
  override(null);
  data.pricing = {};
  assert.equal(premium("plain", "opencode"), true);
});

test("catalog failures cache the legacy fallback while version errors propagate", () => {
  for (const failure of ["ids", "pricing", "opencode-zen:plain"]) {
    data.version++;
    data.failure = failure;
    assert.equal(premium("legacy-free", "opencode"), false);
    data.failure = null;
    assert.equal(premium("plain", "opencode"), true);
  }
  data.failure = "version";
  assert.throws(() => premium("plain", "opencode"), /version/);
});
