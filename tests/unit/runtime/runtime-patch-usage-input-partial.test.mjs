import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import * as usageInputPartial from "../../../scripts/patches/runtime/usageInputPartial.mjs";

const DIRECT_CHUNK =
  'export function show(t,b){return {hint:t(null===b.inputTokens?"inputSplitUnavailable":"inputTokensHint")}.hint}';

// Mirrors the React compiler memo expression in the npm bundle, with identifiers and slots changed.
const MEMO_CHUNK =
  'export function show(I,L,T){let x;T[6]!==I||T[7]!==L.inputTokens?(x=I(null===L.inputTokens?"inputSplitUnavailable":"inputTokensHint"),T[6]=I,T[7]=L.inputTokens,T[8]=x):x=T[8];return x}';

const partial = {
  inputTokens: 550,
  inputTokensPartial: true,
  cachedInputTokens: 400,
  totalInputTokens: 1950,
};

function setup(t) {
  const root = mkdtempSync(join(tmpdir(), "omniroute-browser-patch-"));
  t.after(() => rmSync(root, { force: true, recursive: true }));
  addFile(root, "dist/server.js", "");
  return root;
}

function addFile(root, name, source) {
  const file = join(root, name);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, source, "utf8");
  return file;
}

function addChunk(root, name, source) {
  return addFile(root, `dist/.build/next/static/chunks/${name}`, source);
}

test("patches the unique browser hint and leaves its server copy alone", async (t) => {
  const root = setup(t);
  const serverChunk = addFile(root, "dist/.build/next/server/chunks/copy.js", DIRECT_CHUNK);
  const browserChunk = addChunk(root, "dashboard/page.js", DIRECT_CHUNK);
  const plan = usageInputPartial.planUsageInputPartial(root);
  assert.equal(plan.status, "ready");
  assert.equal(plan.file, browserChunk);
  assert.equal(plan.original, DIRECT_CHUNK);
  assert.equal(readFileSync(browserChunk, "utf8"), DIRECT_CHUNK, "planning performs no write");
  writeFileSync(browserChunk, plan.source, "utf8");

  const { show } = await import(pathToFileURL(browserChunk).href);
  assert.match(
    show((key) => key, partial),
    /^inputTokensHint · ~.+ input tokens not split$/
  );
  for (const tokens of [
    { ...partial, inputTokensPartial: false },
    { ...partial, totalInputTokens: 950 },
    { ...partial, totalInputTokens: 949 },
    { ...partial, cachedInputTokens: null },
  ]) {
    assert.equal(
      show((key) => key, tokens),
      "inputTokensHint"
    );
  }
  assert.equal(
    show((key) => key, { ...partial, inputTokens: null }),
    "inputSplitUnavailable"
  );
  assert.equal(readFileSync(serverChunk, "utf8"), DIRECT_CHUNK);
  assert.equal(usageInputPartial.planUsageInputPartial(root).status, "missing");
});

test("recomputes the displayed remainder when the other input totals change", async (t) => {
  const root = setup(t);
  const browserChunk = addChunk(root, "browser.js", MEMO_CHUNK);
  const plan = usageInputPartial.planUsageInputPartial(root);
  assert.equal(plan.status, "ready");
  assert.equal(plan.file, browserChunk);
  writeFileSync(browserChunk, plan.source, "utf8");

  const { show } = await import(pathToFileURL(browserChunk).href);
  const translate = (key) => key;
  const memo = [];
  const first = show(translate, partial, memo);
  const revised = show(translate, { ...partial, cachedInputTokens: 600 }, memo);
  assert.match(first, /^inputTokensHint · ~.+ input tokens not split$/);
  assert.notEqual(revised, first);
  assert.equal(show(translate, { ...partial, cachedInputTokens: 1400 }, memo), "inputTokensHint");
});

test("does not plan an edit if two browser seams match", (t) => {
  const root = setup(t);
  const first = addChunk(root, "a.js", DIRECT_CHUNK);
  const second = addChunk(root, "b.js", MEMO_CHUNK);
  assert.deepEqual(usageInputPartial.planUsageInputPartial(root), { status: "ambiguous" });
  assert.equal(readFileSync(first, "utf8"), DIRECT_CHUNK);
  assert.equal(readFileSync(second, "utf8"), MEMO_CHUNK);
});

test("does not modify browser assets protected by subresource integrity", (t) => {
  const root = setup(t);
  const browserChunk = addChunk(root, "page.js", DIRECT_CHUNK);
  addFile(root, "dist/.build/next/server/subresource-integrity-manifest.json", "{}");
  assert.deepEqual(usageInputPartial.planUsageInputPartial(root), { status: "unsupported" });
  assert.equal(readFileSync(browserChunk, "utf8"), DIRECT_CHUNK);
});
