import test from "node:test";
import assert from "node:assert/strict";

import { readFileSync } from "node:fs";
// KEA-10838: API_REFERENCE.md documents a no-thinking prefix the code no longer accepts.
const { NO_THINKING_PREFIX, isNoThinkingAlias } =
  await import("../../open-sse/utils/noThinkingAlias.ts");

test("KEA-10838: the documented no-thinking prefix is one the router accepts", () => {
  const doc = readFileSync("docs/reference/API_REFERENCE.md", "utf8");
  const section = doc.slice(doc.indexOf("### No-thinking model variants"));
  const documented = /prefixed with `([^`]+)`/.exec(section)?.[1];
  assert.ok(documented, "the section names a prefix");
  assert.ok(
    isNoThinkingAlias(`${documented}cheaperinference/claude-haiku-4.5`),
    `documented ${documented} but the code accepts ${NO_THINKING_PREFIX}`
  );
});
