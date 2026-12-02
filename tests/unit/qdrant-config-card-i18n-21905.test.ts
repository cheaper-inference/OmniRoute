/**
 * Regression for #21905 — the Qdrant card on Agentic Features → Memory → Engine rendered
 * hardcoded Brazilian Portuguese copy ("Como configurar o Qdrant corretamente", the
 * "run a search test before enabling" warning and the collection-dimension notes) to every
 * locale, including English. All visible copy must come from the `memory` catalog.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const source = readFileSync(
  new URL(
    "../../src/app/(dashboard)/dashboard/memory/components/QdrantConfigCard.tsx",
    import.meta.url
  ),
  "utf8"
);
const { memory } = JSON.parse(
  readFileSync(new URL("../../src/i18n/messages/en.json", import.meta.url), "utf8")
);

test("QdrantConfigCard has no hardcoded Portuguese copy (#21905)", () => {
  for (const literal of [
    "Como configurar o Qdrant corretamente",
    "Execute um teste de busca",
    "Coleção compatível",
    "vetor:",
    "A coleção ainda não existe",
  ]) {
    assert.ok(!source.includes(literal), `Hardcoded Portuguese UI copy: ${literal}`);
  }
  // Portuguese-only diacritics never appear in this component's English source.
  assert.equal(source.match(/[ãõçÃÕÇ]/u)?.[0], undefined);
});

test("QdrantConfigCard reads the migrated copy from the memory catalog (#21905)", () => {
  for (const call of [
    't("qdrantTutorialTitle")',
    't("qdrant.searchTestRequired")',
    't.rich("qdrant.collectionCompatible"',
    't("qdrant.collectionVectorName"',
    't("qdrant.collectionMissing")',
  ]) {
    assert.ok(source.includes(call), `Expected ${call} in QdrantConfigCard`);
  }
});

test("the English catalog has every Qdrant card string (#21905)", () => {
  for (const key of [
    "searchTestRequired",
    "collectionCompatible",
    "collectionVectorName",
    "collectionMissing",
  ]) {
    assert.equal(typeof memory.qdrant[key], "string", `Missing memory.qdrant.${key}`);
    assert.doesNotMatch(memory.qdrant[key], /[ãõçáéíóú]/u, `memory.qdrant.${key} is not English`);
  }
  assert.match(memory.qdrant.collectionCompatible, /<strong>\{vectorSize\}<\/strong>/);
  assert.match(memory.qdrant.collectionVectorName, /\{vectorName\}/);
});
