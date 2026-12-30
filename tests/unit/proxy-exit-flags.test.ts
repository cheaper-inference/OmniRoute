import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { proxyExitFlagCodes } from "../../src/shared/constants/proxyExitFlags.ts";

const directory = new URL("../../public/flags/3x2/", import.meta.url);

test("the proxy exit flag list matches the packaged SVGs, including Palestine and North Korea", () => {
  const files = readdirSync(directory).filter((file) => file.endsWith(".svg"));
  assert.equal(files.length, 254);
  assert.deepEqual(new Set(files), new Set([...proxyExitFlagCodes].map((code) => code + ".svg")));
  assert.ok(proxyExitFlagCodes.has("PS"));
  assert.ok(proxyExitFlagCodes.has("KP"));

  for (const file of files) {
    assert.match(file, /^[A-Z]{2}\.svg$/);
    const svg = readFileSync(new URL(file, directory), "utf8");
    assert.match(svg, /^<svg\b[^>]*\bviewBox="/, file);
    assert.doesNotMatch(svg, /<script\b|<foreignObject\b|\b(?:href|src|on\w+)\s*=/i, file);
  }
});
