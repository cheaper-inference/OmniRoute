import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

// KEA-10111: keyboard focus rings must reach 3:1 (WCAG 2.2, 1.4.11) in the light Editions theme
// and use one style, the kit focus colour at full opacity. Two patterns broke that:
// - focus-visible:ring-primary / outline-primary: --color-primary is the kit ACCENT, #e5ac82 in
//   BOTH themes, 1.76:1 on the light canvas;
// - ring-ring/50 (the shadcn default): the focus colour at 50% alpha, about 2.06:1.
// Focus goes through ring-focus / outline-focus, which globals.css maps to --ci-color-focus.

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const globals = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");
const editions = fs.readFileSync(path.join(root, "packages/ui-kit/src/ci-editions.css"), "utf8");

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// The first declaration in ci-editions.css is the light block; the dark blocks come later.
function editionsLight(token: string): string {
  const m = new RegExp(`--${token}:\\s*(#[0-9a-fA-F]{6})`).exec(editions);
  assert.ok(m, `ci-editions.css declares --${token}`);
  return m[1].toLowerCase();
}

function sourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...sourceFiles(full));
    else if (/\.(tsx?|css)$/.test(entry.name)) out.push(full);
  }
  return out;
}

test("ring-focus / outline-focus read the kit focus colour", () => {
  assert.match(globals, /@theme inline\s*\{[^}]*--color-focus:\s*var\(--ci-color-focus\);/);
});

test("the light Editions focus colour reaches 3:1 and is not the dark-theme copper", () => {
  const focus = editionsLight("ci-color-focus");
  assert.notEqual(focus, "#e5ac82", "light theme must not use the dark focus colour");
  for (const surface of ["ci-color-canvas", "ci-color-surface", "ci-color-surface-subtle"]) {
    const ratio = contrast(focus, editionsLight(surface));
    assert.ok(ratio >= 3, `focus ${focus} on --${surface}: ${ratio.toFixed(2)}:1 < 3:1`);
  }
  // Why primary is banned below: the accent fails as a focus ring on the light canvas.
  assert.ok(contrast(editionsLight("ci-color-accent"), editionsLight("ci-color-canvas")) < 3);
});

test("no focus ring in src/ uses the accent or a half-transparent ring", () => {
  const banned = /focus-visible:(?:after:)?(?:ring|outline)-primary\b|ring-ring\/\d+/;
  const offenders = sourceFiles(path.join(root, "src"))
    .flatMap((file) =>
      fs
        .readFileSync(file, "utf8")
        .split("\n")
        .map((line, i) => (banned.test(line) ? `${path.relative(root, file)}:${i + 1}` : null))
    )
    .filter(Boolean);
  assert.deepEqual(offenders, []);
});
