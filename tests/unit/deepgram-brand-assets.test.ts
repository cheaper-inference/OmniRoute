import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { AUDIO_ONLY_PROVIDERS } = await import("../../src/shared/constants/providers.ts");

const DEEPGRAM_SVG = readFileSync(
  new URL("../../public/providers/deepgram.svg", import.meta.url),
  "utf8"
);

// Current Deepgram serif "D" mark (issue #23900 / https://deepgram.com/icon.svg).
const CURRENT_DEEPGRAM_PATH =
  "M0 21.326c3.731-.777 4.477-2.269 4.477-6.373V9.047c0-4.104-.746-5.596-4.477-6.373L.684.497c2.86.622 4.197.622 5.534.622 1.088 0 2.176-.124 3.233-.249 1.057-.124 2.114-.248 3.233-.248C19.119.622 24 5.409 24 12s-4.881 11.378-11.316 11.378c-1.119 0-2.176-.124-3.233-.248-1.057-.125-2.145-.249-3.233-.249-1.337 0-2.674 0-5.534.622zm12.684-.404c4.321 0 6.839-3.326 6.839-8.922s-2.518-8.922-6.839-8.922c-2.674 0-4.352 1.461-4.352 5.969v5.906c0 4.508 1.678 5.969 4.352 5.969";

test("Deepgram provider uses the current brand color", () => {
  assert.equal(AUDIO_ONLY_PROVIDERS.deepgram.color, "#E042FF");
});

test("Deepgram provider asset uses the current serif mark in the brand color", () => {
  assert.match(DEEPGRAM_SVG, /<svg\b[^>]*\bfill="#E042FF"/);
  assert.match(DEEPGRAM_SVG, /viewBox="0 0 24 24"/);
  assert.match(DEEPGRAM_SVG, /<title>Deepgram<\/title>/);
  assert.doesNotMatch(DEEPGRAM_SVG, /#13EF93/i, "the retired mint brand color must be gone");
  assert.equal((DEEPGRAM_SVG.match(/<path\b/g) ?? []).length, 1, "single-path 24x24 mark");
  const pathData = DEEPGRAM_SVG.match(/<path\b[^>]*\bd="([^"]+)"/)?.[1];
  assert.equal(pathData, CURRENT_DEEPGRAM_PATH);
});
