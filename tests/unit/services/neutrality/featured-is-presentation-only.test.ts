// Keep dashboard featuredProviders.ts out of open-sse/, src/sse/, src/domain/ and src/lib/combos/.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

import { getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import {
  FEATURED_PROVIDER_IDS,
  getFeaturedProviderRank,
} from "@/app/(dashboard)/dashboard/providers/featuredProviders.ts";

import { SPONSOR_PROVIDER_IDS } from "./_invariance.ts";

const root = fileURLToPath(new URL("../../../../", import.meta.url));
const moduleSpecifier = /(?:^|\/)featuredProviders(?:\.[cm]?[jt]sx?)?$/;

test("routing and domain code never import the featured-provider dashboard module", () => {
  const imports: string[] = [];
  for (const directory of ["open-sse", "src/sse", "src/domain", "src/lib/combos"]) {
    const entries = readdirSync(join(root, directory), { recursive: true, withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile() || !/\.[cm]?[jt]sx?$/.test(entry.name)) continue;
      const path = join(entry.parentPath, entry.name);
      const text = readFileSync(path, "utf8");
      if (!text.includes("featuredProviders")) continue;
      const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest);
      const visit = (node: ts.Node) => {
        // Covers static and dynamic imports, re-exports, import types and require calls.
        if (ts.isStringLiteralLike(node) && moduleSpecifier.test(node.text)) {
          const { line } = source.getLineAndCharacterOfPosition(node.getStart(source));
          imports.push(`${relative(root, path)}:${line + 1} imports ${node.text}`);
        }
        ts.forEachChild(node, visit);
      };
      visit(source);
    }
  }
  assert.deepEqual(imports.sort(), []);
});

test("the guarded sponsor IDs cover the dashboard's featured entries and aliases", () => {
  const registeredIds = new Set<string>();
  for (const id of FEATURED_PROVIDER_IDS) {
    const entry = getRegistryEntry(id);
    assert.ok(entry, `${id} must resolve in the provider registry`);
    assert.equal(getFeaturedProviderRank(id), id === "cheaperinference" ? 2 : 1, id);
    // A featured legacy alias can resolve to an entry whose id and alias are both canonical.
    registeredIds.add(id);
    registeredIds.add(entry.id);
    if (entry.alias) registeredIds.add(entry.alias);
  }
  assert.deepEqual([...registeredIds].sort(), [...SPONSOR_PROVIDER_IDS].sort());
});
