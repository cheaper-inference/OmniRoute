import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

import {
  analyze,
  classifyKey,
  collectTokens,
  flattenKeys,
} from "../../scripts/i18n/find-unreferenced-keys.mjs";

import en from "../../src/i18n/messages/en.json" with { type: "json" };

const SCRIPT = path.resolve("scripts/i18n/find-unreferenced-keys.mjs");
const MESSAGES_DIR = path.resolve("src/i18n/messages");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseCatalog(text: string) {
  const data: unknown = JSON.parse(text);
  assert.ok(isRecord(data), "Expected a translation catalog object");
  return data;
}

function keyList(value: unknown): string[] {
  assert.ok(Array.isArray(value), "Expected a list of translation keys");
  const keys: unknown[] = value;
  assert.ok(keys.every((key): key is string => typeof key === "string"));
  return keys;
}

function makeFixture(): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "i18n-unref-"));
  fs.mkdirSync(path.join(root, "src/i18n/messages"), { recursive: true });
  fs.mkdirSync(path.join(root, "src/app"), { recursive: true });
  const catalog = {
    settings: { themeCoral: "Coral", themeLight: "Light", dynamicStatus: { ok: "OK" } },
    retiredPage: { title: "Old", description: "Old page" },
  };
  for (const locale of ["en", "pt-BR"]) {
    fs.writeFileSync(
      path.join(root, `src/i18n/messages/${locale}.json`),
      `${JSON.stringify(catalog, null, 2)}\n`
    );
  }
  fs.writeFileSync(
    path.join(root, "src/app/page.tsx"),
    [
      'const t = useTranslations("settings");',
      't("themeLight");',
      "t(`dynamicStatus.${status}`);",
      'const heading = t("title");',
    ].join("\n")
  );
  return root;
}

test("collectTokens + classifyKey: literal, namespace and template-prefix rules", () => {
  const tokens = collectTokens([
    'useTranslations("settings"); t("themeLight"); t(`dynamicStatus.${s}`); `s${n}`; t("title");',
  ]);
  assert.equal(classifyKey("settings.themeLight", tokens), "referenced");
  assert.equal(classifyKey("settings.themeCoral", tokens), "unreferenced");
  assert.equal(classifyKey("settings.dynamicStatus.ok", tokens), "maybe-dynamic");
  // "title" is a literal, but no source file names the `retiredPage` namespace.
  assert.equal(classifyKey("retiredPage.title", tokens), "unreferenced");
  // One-letter template prefixes (`s${n}`) must not mark `settings.*` as dynamic.
  assert.equal(classifyKey("settings.themeCoral", tokens), "unreferenced");
});

test("--remove deletes only unreferenced keys from every catalog and drops empty namespaces", () => {
  const root = makeFixture();
  try {
    const report: unknown = analyze(root);
    assert.ok(isRecord(report));
    assert.deepEqual(keyList(report.unreferenced).sort(), [
      "retiredPage.description",
      "retiredPage.title",
      "settings.themeCoral",
    ]);

    const refused = spawnSync(
      process.execPath,
      [SCRIPT, "--root", root, "--remove", "settings.themeLight"],
      { encoding: "utf8" }
    );
    assert.equal(refused.status, 1);
    assert.match(refused.stderr, /refusing/);

    execFileSync(process.execPath, [
      SCRIPT,
      "--root",
      root,
      "--remove",
      "settings.themeCoral,retiredPage.title,retiredPage.description",
    ]);
    for (const locale of ["en", "pt-BR"]) {
      const text = fs.readFileSync(path.join(root, `src/i18n/messages/${locale}.json`), "utf8");
      const data = parseCatalog(text);
      assert.equal(text, `${JSON.stringify(data, null, 2)}\n`);
      assert.deepEqual(keyList(flattenKeys(data)).sort(), [
        "settings.dynamicStatus.ok",
        "settings.themeLight",
      ]);
    }
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("retired theme-preset keys and playground.closeExportModal are gone from all catalogs", () => {
  const retired = [
    "settings.themeAccent",
    "settings.themeCoral",
    "sidebar.themeCoral",
    "sidebar.presetColors",
    "header.themesDescription",
    "playground.closeExportModal",
  ];
  const files = fs.readdirSync(MESSAGES_DIR).filter((f: string) => f.endsWith(".json"));
  assert.ok(files.length >= 67);
  for (const file of files) {
    const data = parseCatalog(fs.readFileSync(path.join(MESSAGES_DIR, file), "utf8"));
    const keys = new Set(keyList(flattenKeys(data)));
    assert.equal(data.themesPage, undefined, `${file}: themesPage namespace`);
    for (const key of retired) assert.ok(!keys.has(key), `${file}: ${key}`);
    // Theme-mode keys the settings page still renders stay.
    assert.ok(keys.has("settings.themeLight"), `${file}: settings.themeLight`);
  }
});

test("en.json providers.apiRegion* carries real copy, not the key-derived placeholder", () => {
  for (const key of [
    "apiRegionLabel",
    "apiRegionInternational",
    "apiRegionChina",
    "apiRegionHint",
  ] as const) {
    assert.doesNotMatch(en.providers[key], /^Api Region/, key);
  }
});
