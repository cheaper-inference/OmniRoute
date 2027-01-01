import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";

import { zodToTsSignature } from "../../open-sse/mcp-server/toolSearch/signature.ts";

test("MCP tool signatures preserve nested optional fields and stop after two object levels", () => {
  const schema = z.object({
    rows: z.array(
      z.object({
        label: z.string().optional(),
        info: z.object({ enabled: z.boolean(), deeper: z.object({ id: z.number() }) }),
      })
    ),
    limit: z.number().default(5),
  });
  assert.equal(
    zodToTsSignature("search", schema),
    "search(args: { rows: { label?: string; info: { enabled: boolean; deeper: unknown } }[]; limit: number })"
  );
});

test("MCP tool signatures keep fallback types for incomplete field metadata", () => {
  const schema = {
    type: "object",
    shape: { mode: { type: "enum" }, values: { type: "array" }, data: { type: "object" } },
  };
  assert.equal(
    zodToTsSignature("read", schema),
    "read(args: { mode: string; values: unknown[]; data: unknown })"
  );
});
