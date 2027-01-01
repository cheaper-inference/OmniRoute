// tests/unit/combo/comboSort.test.ts
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  PROVIDER_ORDER,
  normalizeSortMethod,
  isValidSortMethod,
  fetchProviderRankings,
  sortComboStepsSync,
  sortComboStepsByScore,
  reapplyCurrentSort,
  type ComboStep,
} from "@/lib/combos/comboSort";

const m = (id: string, providerId: string, model: string): ComboStep => ({
  id,
  kind: "model",
  model,
  providerId,
  weight: 0,
});
const ref = (id: string, comboName: string): ComboStep => ({
  id,
  kind: "combo-ref",
  comboName,
  weight: 0,
});

describe("sortComboStepsSync", () => {
  it("manual returns the input unchanged", () => {
    const steps = [m("a", "openai", "gpt"), m("b", "anthropic", "claude")];
    assert.equal(sortComboStepsSync(steps, "manual"), steps);
  });

  it("provider groups by PROVIDER_ORDER, stable intra-group, combo-ref at end", () => {
    const steps = [
      m("x", "anthropic", "claude-3"),
      m("y", "openai", "gpt-4"),
      ref("r", "other-combo"),
      m("z", "anthropic", "claude-2"),
    ];
    const out = sortComboStepsSync(steps, "provider");
    // combo-ref always last (no providerId).
    assert.equal(out[out.length - 1].id, "r");
    const nonRef = out.filter((s) => s.id !== "r").map((s) => s.id);
    // all three model steps are present, and the two anthropic steps stay grouped.
    assert.deepEqual(nonRef.slice().sort(), ["x", "y", "z"]);
    const ai = nonRef.indexOf("x");
    const zi = nonRef.indexOf("z");
    assert.ok(Math.abs(ai - zi) === 1, "steps of the same provider are adjacent");
  });

  it("name sorts alphabetically with a stable tiebreak", () => {
    const steps = [m("a", "openai", "zeta"), m("b", "openai", "alpha"), m("c", "openai", "alpha")];
    const out = sortComboStepsSync(steps, "name");
    assert.deepEqual(
      out.map((s) => s.id),
      ["b", "c", "a"]
    );
  });

  it("PROVIDER_ORDER is non-empty and stable", () => {
    assert.ok(PROVIDER_ORDER.length > 0);
  });
});

describe("score sort", () => {
  it("sorts scored steps descending, unscored stable at end", async () => {
    const steps = [
      m("a", "openai", "gpt"), // score 90
      m("b", "anthropic", "claude"), // no score
      m("c", "google", "gemini"), // score 70
      ref("r", "other"), // no providerId
    ];
    const rankings = new Map<string, number>([
      ["openai", 90],
      ["google", 70],
    ]);
    const out = await sortComboStepsByScore(steps, rankings);
    assert.deepEqual(
      out.map((s) => s.id),
      ["a", "c", "b", "r"]
    );
  });

  it("reapplyCurrentSort applies score async and sync methods", async () => {
    const steps = [m("a", "openai", "gpt"), m("b", "claude", "claude")];
    const syncOut = await reapplyCurrentSort(steps, "provider");
    assert.deepEqual(
      syncOut.map((s) => s.id),
      ["b", "a"]
    ); // claude (anthropic) before openai
    const rankOut = await reapplyCurrentSort(steps, "score", async () => new Map([["openai", 5]]));
    assert.deepEqual(
      rankOut.map((s) => s.id),
      ["a", "b"]
    );
  });

  it("reapplyCurrentSort after an add keeps provider grouping", async () => {
    const base = [m("a", "anthropic", "claude")];
    const added = [...base, m("b", "openai", "gpt")];
    const out = await reapplyCurrentSort(added, "provider");
    // Expected order derived from PROVIDER_ORDER (robust to provider precedence).
    const expected = ["a", "b"].sort((x, y) => {
      const px = x === "a" ? "anthropic" : "openai";
      const py = y === "a" ? "anthropic" : "openai";
      return PROVIDER_ORDER.indexOf(px) - PROVIDER_ORDER.indexOf(py);
    });
    assert.deepEqual(
      out.map((s) => s.id),
      expected
    );
  });
});

describe("stored sort preferences", () => {
  it("falls back to manual for unsupported values without coercion", () => {
    for (const raw of ["SCORE", " score ", null, ["name"], "constructor"]) {
      assert.equal(isValidSortMethod(raw), false);
      assert.equal(normalizeSortMethod(raw), "manual");
    }
    assert.equal(isValidSortMethod("score"), true);
    assert.equal(normalizeSortMethod("score"), "score");
  });

  it("sorts references and wildcard patterns by name without changing the saved order", async () => {
    const wildcard: ComboStep = {
      id: "pattern",
      kind: "provider-wildcard",
      providerId: "openai",
      modelPattern: "gpt-*",
      weight: 0,
    };
    const steps = [ref("ref", "zeta"), wildcard, m("model", "openai", "alpha")];
    const sorted = await reapplyCurrentSort(steps, "name");
    assert.deepEqual(
      sorted.map((step) => step.id),
      ["model", "pattern", "ref"]
    );
    assert.equal(await reapplyCurrentSort(steps, "manual"), steps);
    assert.deepEqual(await reapplyCurrentSort(steps, "score"), steps);
    assert.deepEqual(
      (await sortComboStepsByScore(steps, { openai: 0 })).map((step) => step.id),
      ["pattern", "model", "ref"]
    );
    assert.deepEqual(
      steps.map((step) => step.id),
      ["ref", "pattern", "model"]
    );
  });
});

describe("provider ranking responses", () => {
  it("retains a zero score and maps rankings by provider ID", async (t) => {
    t.mock.method(globalThis, "fetch", async (url: string) => {
      assert.equal(url, "/api/free-provider-rankings");
      return Response.json({
        rankings: [
          { id: "first", averageScore: 0 },
          { id: "second", averageScore: 8.5 },
        ],
      });
    });
    assert.deepEqual(
      await fetchProviderRankings(),
      new Map([
        ["first", 0],
        ["second", 8.5],
      ])
    );
  });

  it("propagates the ranking status before trying to parse an error page", async (t) => {
    t.mock.method(globalThis, "fetch", async () => new Response("Unavailable", { status: 503 }));
    await assert.rejects(
      reapplyCurrentSort([], "score", fetchProviderRankings),
      /free-provider-rankings 503/
    );
  });
});

it("keeps models without a provider stable with references when grouping by provider", () => {
  const orphan: ComboStep = { id: "orphan", kind: "model", model: "alpha", weight: 0 };
  const steps = [orphan, ref("ref", "bravo"), m("known", "openai", "charlie")];
  assert.deepEqual(
    sortComboStepsSync(steps, "provider").map((step) => step.id),
    ["known", "orphan", "ref"]
  );
  assert.deepEqual(sortComboStepsSync(steps, "name"), steps);
});
