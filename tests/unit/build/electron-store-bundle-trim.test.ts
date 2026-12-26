import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

async function checkTrim(t: TestContext, group: string, removed: string[], kept: string[]) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-store-trim-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const file of [...removed, ...kept]) {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, "é");
  }

  const { trimStoreBundle } = await import("../../../scripts/build/electronStoreBundleTrim.mjs");
  const target = { platform: "win32", arch: "x64" };
  const summary = trimStoreBundle(root, target);
  assert.deepEqual(summary[group], {
    removedFiles: removed.length,
    removedBytes: removed.length * 2,
  });
  for (const file of removed) assert.equal(fs.existsSync(path.join(root, file)), false, file);
  for (const file of kept) assert.equal(fs.readFileSync(path.join(root, file), "utf8"), "é", file);
  for (const count of Object.values(trimStoreBundle(root, target))) {
    assert.deepEqual(count, { removedFiles: 0, removedBytes: 0 });
  }
  return root;
}

test("removes source maps throughout the staging bundle", async (t) => {
  await checkTrim(
    t,
    "A1",
    [
      "node_modules/pkg/index.js.map",
      "node_modules/typescript/lib/typescript.js.map",
      ".build/next/server/app.js.map",
    ],
    [".build/next/server/app.js", "node_modules/pkg/map.js", "node_modules/pkg/NOTICE.map"]
  );
});

test("keeps only the runtime sql.js artifacts in dist", async (t) => {
  await checkTrim(
    t,
    "A2",
    [
      "node_modules/sql.js/dist/sql-asm.js",
      "node_modules/sql.js/dist/sql-wasm-browser.wasm",
      "node_modules/sql.js/dist/sql-wasm-debug.js",
      "node_modules/sql.js/dist/sqljs-all.zip",
      ".build/next/node_modules/sql.js/dist/worker.sql-wasm.js",
    ],
    [
      "node_modules/sql.js/package.json",
      "node_modules/sql.js/dist/sql-wasm.js",
      "node_modules/sql.js/dist/sql-wasm.wasm",
      ".build/next/node_modules/sql.js/dist/sql-wasm.wasm",
      "node_modules/unrelated/dist/sql-asm.js",
    ]
  );
});

test("keeps the better-sqlite3 prebuild for the package target", async (t) => {
  await checkTrim(
    t,
    "A3",
    [
      "node_modules/better-sqlite3/prebuilds/win32-arm64.node",
      "node_modules/better-sqlite3/prebuilds/linux-x64.node",
    ],
    [
      "node_modules/better-sqlite3/prebuilds/win32-x64.node",
      "node_modules/better-sqlite3/lib/index.js",
      "node_modules/unrelated/prebuilds/linux-x64.node",
    ]
  );
});

test("removes dependency declarations and Markdown while preserving licenses and TypeScript", async (t) => {
  await checkTrim(
    t,
    "A4",
    [
      "node_modules/pkg/README.md",
      "node_modules/pkg/CHANGELOG.md",
      "node_modules/pkg/index.d.ts",
      "node_modules/@types/pkg/package.json",
      "node_modules/@types/pkg/index.d.ts",
      ".build/next/node_modules/pkg/node_modules/@types/other/index.d.ts",
    ],
    [
      "node_modules/pkg/index.js",
      "node_modules/pkg/LICENSE.md",
      "node_modules/@scope/pkg/license.md",
      "node_modules/pkg/NOTICE.md",
      "node_modules/pkg/LICENSE-MIT.md",
      "node_modules/pkg/Licence.md",
      "node_modules/pkg/COPYING.md",
      "node_modules/@types/pkg/AUTHORS.md",
      "node_modules/typescript/lib/typescript.js",
      "node_modules/typescript/lib/lib.esnext.d.ts",
      "node_modules/typescript/README.md",
      ".build/next/node_modules/typescript/lib/lib.esnext.d.ts",
      "outside/index.d.ts",
      "docs/guides/README.md",
    ]
  );
});

test("keeps only served mirrors and removes all four excluded English pages", async (t) => {
  const excluded = [
    "STEALTH_GUIDE.md",
    "MITM-TPROXY-DECRYPT.md",
    "PUBLIC_CREDS.md",
    "SOCKET_DEV_FINDINGS.md",
  ];
  await checkTrim(
    t,
    "A5",
    [
      "docs/i18n/README.md",
      "docs/i18n/pt-BR/README.md",
      "docs/i18n/pt-BR/docs/research/NOTES.md",
      "docs/i18n/pt-BR/docs/guides/meta.json",
      ...excluded.map((file) => `docs/security/${file}`),
      ...excluded.map((file) => `docs/i18n/pt-BR/docs/security/${file}`),
      "docs/i18n/fr/docs/security/STEALTH_GUIDE.md",
    ],
    [
      "docs/security/GUARDRAILS.md",
      "docs/i18n/pt-BR/docs/security/GUARDRAILS.md",
      "docs/i18n/pt-BR/docs/guides/nested/SETUP.md",
    ]
  );
});

test("prunes non-pt-BR locale directories and keeps the local Portuguese docs", async (t) => {
  const root = await checkTrim(
    t,
    "B1",
    [
      "docs/i18n/es/docs/guides/QUICK-START.md",
      "docs/i18n/pt/docs/guides/QUICK-START.md",
      "docs/i18n/zh-CN/docs/guides/QUICK-START.md",
    ],
    [
      "docs/i18n/pt-BR/docs/guides/QUICK-START.md",
      "docs/guides/QUICK-START.md",
      "docs/i18n/fr/docs/guides/LICENSE.md",
      "docs/i18n/fr/NOTICE.md",
    ]
  );
  assert.deepEqual(fs.readdirSync(path.join(root, "docs/i18n")).sort(), ["fr", "pt-BR"]);
});

test("removes only the three unused WASM variants and their loaders", async (t) => {
  const dist = "node_modules/onnxruntime-web/dist";
  await checkTrim(
    t,
    "C1",
    ["jsep", "jspi", "asyncify"].flatMap((variant) => [
      `${dist}/ort-wasm-simd-threaded.${variant}.wasm`,
      `${dist}/ort-wasm-simd-threaded.${variant}.mjs`,
    ]),
    [
      `${dist}/ort-wasm-simd-threaded.wasm`,
      `${dist}/ort-wasm-simd-threaded.mjs`,
      `${dist}/ort.node.min.mjs`,
      "node_modules/onnxruntime-node/bin/napi-v6/win32/x64/onnxruntime_binding.node",
      "node_modules/other/dist/ort-wasm-simd-threaded.jsep.wasm",
    ]
  );
});
