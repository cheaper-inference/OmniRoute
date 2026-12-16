import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";

const providerIconSource = await readFile(
  new URL("../../src/shared/components/ProviderIcon.tsx", import.meta.url),
  "utf8",
);

test("nous-research is a known local SVG so the asset tier is used", () => {
  const known = providerIconSource.match(/const KNOWN_SVGS = new Set\(\[([\s\S]*?)\]\);/);
  assert.ok(known, "expected ProviderIcon KNOWN_SVGS declaration");
  assert.match(known[1], /["']nous-research["']/);
});

test("nous-oauth reuses the nous-research local asset", () => {
  const aliases = providerIconSource.match(
    /const LOCAL_SVG_ALIASES: Record<string, string> = \{([\s\S]*?)\};/,
  );
  assert.ok(aliases, "expected ProviderIcon LOCAL_SVG_ALIASES declaration");
  assert.match(aliases[1], /["']nous-oauth["']:\s*["']nous-research["']/);
});

test("the nous-research asset ships in public/providers", async () => {
  const file = new URL("../../public/providers/nous-research.svg", import.meta.url);
  const info = await stat(file);
  assert.ok(info.size > 100, "expected a non-trivial SVG asset");
  const svg = await readFile(file, "utf8");
  assert.match(svg, /<svg[^>]*viewBox="0 0 24 24"/);
});
