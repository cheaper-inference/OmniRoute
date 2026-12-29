// Guard named preferences and prefix precedence in model.ts and declaration order in providers/index.ts.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

import { REGISTRY } from "@omniroute/open-sse/config/providers/index.ts";
import { generateModels, getRegistryEntry } from "@omniroute/open-sse/config/providerRegistry.ts";
import { getModelInfoCore, parseModel } from "@omniroute/open-sse/services/model.ts";

import { SPONSOR_PROVIDER_IDS } from "./_invariance.ts";

function readModelSource() {
  return ts.createSourceFile(
    "model.ts",
    readFileSync(new URL("../../../../open-sse/services/model.ts", import.meta.url), "utf8"),
    ts.ScriptTarget.Latest
  );
}

function getFunctionBody(source: ts.SourceFile, name: string) {
  const declaration = source.statements.find(
    (statement): statement is ts.FunctionDeclaration =>
      ts.isFunctionDeclaration(statement) && statement.name?.text === name
  );
  assert.ok(declaration?.body, `missing ${name} function`);
  return declaration.body;
}

test("bare-model inference names only the approved providers in its preference rules", () => {
  // Bare-model lookup queries active connections and catalogs. Inspect the function body so
  // the inventory covers all named branches without creating a database or counting comments.
  const source = readModelSource();
  const sponsorIds = new Set<string>(SPONSOR_PROVIDER_IDS);
  const providers = new Set<string>();
  const collect = (node: ts.Node) => {
    if (
      ts.isStringLiteralLike(node) &&
      (getRegistryEntry(node.text) || sponsorIds.has(node.text))
    ) {
      providers.add(node.text);
    }
    ts.forEachChild(node, collect);
  };
  collect(getFunctionBody(source, "resolveModelByProviderInference"));
  collect(getFunctionBody(source, "shouldPreferClaudeCodeForUnprefixedClaudeModel"));
  collect(getFunctionBody(source, "resolveSingleActiveDottedClaudeModel"));
  assert.deepEqual([...providers].sort(), [
    "anthropic",
    "claude",
    "codex",
    "gemini",
    "openai",
    "opencode-zen",
  ]);
});

test("explicit catalog prefixes bypass bare-model preferences for shared model IDs", async () => {
  const fixtures = [
    ["cheaperinference", "cheaperinference", "gpt-5.5"],
    ["cinf", "cheaperinference", "gpt-5.5"],
    ["openai", "openai", "gpt-5.5"],
    ["codex", "codex", "gpt-5.5"],
    ["kmc", "kimi-coding", "k3"],
    ["kimi-web", "kimi-web", "k3"],
  ];
  for (const [prefix, provider, model] of fixtures) {
    const qualified = `${prefix}/${model}`;
    const parsed = parseModel(qualified);
    assert.equal(parsed.isAlias, false, qualified);
    assert.equal(parsed.provider, provider, qualified);
    assert.equal(parsed.model, model, qualified);
    // A non-alias parse takes the synchronous, credential-independent branch of getModelInfoCore.
    assert.deepEqual(await getModelInfoCore(qualified, null), {
      provider,
      model,
      extendedContext: false,
    });
  }
});

// Explicit model suffixes can be canonicalized (e.g. anthropic/claude-opus-4.5), and
// a cataloged slashful ID can be treated as an exact model ID when the prefix provider
// does not serve that suffix. See model.ts's shouldTreatAsExactModelId and parseModelUncached.

test("tied active static candidates preserve provider registry declaration order", () => {
  const registryOrder = Object.keys(REGISTRY);
  assert.ok(registryOrder.includes("openrouter") && registryOrder.includes("cheaperinference"));
  assert.ok(registryOrder.indexOf("openrouter") < registryOrder.indexOf("cheaperinference"));
  const catalogOrder = Object.keys(generateModels());
  for (const alias of ["openrouter", "cinf"]) assert.ok(catalogOrder.includes(alias), alias);
  assert.ok(catalogOrder.indexOf("openrouter") < catalogOrder.indexOf("cinf"));

  // The active connection and synced catalog lookups are DB-backed. Follow the static
  // candidate order through indexing, merging and selection. Synced-only candidates
  // are appended in the order supplied by the database.
  const source = readModelSource();
  const modelSource = source.getFullText().replace(/\s+/g, " ");
  const inference = getFunctionBody(source, "resolveModelByProviderInference")
    .getText(source)
    .replace(/\s+/g, " ");
  const reconcile = getFunctionBody(source, "reconcileInferredProvidersWithActiveCatalog")
    .getText(source)
    .replace(/\s+/g, " ");
  assert.match(
    modelSource,
    /for \(const \[aliasOrId, models\] of Object\.entries\(PROVIDER_MODELS\)\).*providers\.push\(providerId\)/
  );
  assert.ok(
    modelSource.includes("[...(MODEL_TO_PROVIDERS.get(modelId) || []), ...dynamicProviders]")
  );
  assert.ok(reconcile.includes("uniqueProviders.map(async (provider) =>"));
  assert.match(reconcile, /reconciliations\s*\.filter\(\(result\) => result\.allowed\)/);
  assert.ok(
    inference.includes(
      "activeCandidates = canonicalCandidates.filter((p) => activeProviders.has(p))"
    )
  );
  assert.ok(
    inference.includes("activeCandidates.length > 0 ? activeCandidates : canonicalCandidates")
  );
  assert.ok(inference.includes("const provider = effectiveCandidates[0]"));
  assert.doesNotMatch(inference, /\.(?:sort|toSorted|reverse|toReversed)\(/);
});
