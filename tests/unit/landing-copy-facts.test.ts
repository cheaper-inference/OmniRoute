import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { IntlMessageFormat } from "intl-messageformat";

import en from "../../src/i18n/messages/en.json" with { type: "json" };
import pkg from "../../package.json" with { type: "json" };

// The landing page (src/app/landing) said "v1.0 is now live", called OmniRoute "a JavaScript port
// of CLIProxyAPI", promised a "unified SDK" and pointed users at ~/.omniroute/db.json. These tests
// tie its copy to the code: the version comes from package.json, the data file is the SQLite
// database the server opens, and every key the components read exists in en.json.

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const LANDING_DIR = path.join(ROOT, "src", "app", "landing");
const landing = (en as { landing: Record<string, string> }).landing;

function readLanding(relative: string): string {
  return readFileSync(path.join(LANDING_DIR, relative), "utf8");
}

function landingSources(): Array<{ file: string; source: string }> {
  const components = readdirSync(path.join(LANDING_DIR, "components"))
    .filter((name) => name.endsWith(".tsx"))
    .map((name) => `components/${name}`);
  return ["page.tsx", ...components].map((file) => ({ file, source: readLanding(file) }));
}

test("the hero's version badge shows the package.json version", () => {
  const hero = readLanding("components/HeroSection.tsx");
  assert.match(hero, /t\("versionBadge",\s*\{\s*version:\s*APP_CONFIG\.version\s*\}\)/);
  assert.ok(landing.versionBadge?.includes("{version}"), "versionBadge interpolates {version}");

  const rendered = new IntlMessageFormat(landing.versionBadge, "en").format({
    version: pkg.version,
  });
  assert.ok(String(rendered).includes(`v${pkg.version}`), `badge renders v${pkg.version}`);
});

test("the landing copy names no hard-coded release", () => {
  const stale = Object.entries(landing).filter(([, value]) => /\bv?\d+\.\d+(\.\d+)?\b/.test(value));
  assert.deepEqual(stale, []);
});

test("the landing copy drops the claims the code cannot back", () => {
  const copy = Object.values(landing).join("\n");
  for (const claim of [/CLIProxyAPI/i, /JavaScript port/i, /\bSDKs?\b/, /seamless/i, /powerful/i]) {
    assert.doesNotMatch(copy, claim);
  }
});

test("the data location points at the SQLite database the server opens", () => {
  const core = readFileSync(path.join(ROOT, "src", "lib", "db", "core.ts"), "utf8");
  assert.match(core, /SQLITE_FILE = [^;]*"storage\.sqlite"/);

  const getStarted = readLanding("components/GetStarted.tsx");
  assert.doesNotMatch(getStarted, /db\.json/);
  assert.match(getStarted, /~\/\.omniroute\/storage\.sqlite/);
  assert.match(getStarted, /%APPDATA%\\omniroute\\storage\.sqlite/);
});

test("every landing key the components read exists in en.json", () => {
  const missing: string[] = [];
  for (const { file, source } of landingSources()) {
    const keys = [
      ...source.matchAll(/\bt\(\s*"([A-Za-z0-9_]+)"/g),
      ...source.matchAll(/\b(?:titleKey|descKey):\s*"([A-Za-z0-9_]+)"/g),
    ].map((match) => match[1]);
    for (const key of keys) {
      if (typeof landing[key] !== "string") missing.push(`${file}: ${key}`);
    }
  }
  assert.deepEqual(missing, []);
});
