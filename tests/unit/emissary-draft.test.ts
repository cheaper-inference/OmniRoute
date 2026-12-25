/** The combo builder's draft of a combo's `emissary` block: presets, target picks and what is sent. */
import assert from "node:assert/strict";
import { test } from "node:test";

import type { EmissaryRouterModel } from "../../open-sse/services/emissary/client.ts";
import {
  activePreset,
  applyLoadedRouterModels,
  applyPreset,
  applyRouterModel,
  cleanEmissaryBlocks,
  emissaryDraftProblem,
  emissarySaveProblem,
  patchEmissaryDraft,
  readEmissaryDraft,
  routerStrategyPatch,
  setLabelTargets,
  toEmissaryConnections,
  toEmissarySteps,
  type EmissaryDraft,
} from "../../src/lib/combos/emissaryDraft.ts";
import { emissaryRoutingConfigSchema } from "../../open-sse/services/emissary/schema.ts";
import {
  comboRuntimeConfigSchema,
  emissaryRouterModelsSchema,
} from "../../src/shared/validation/schemas/combo.ts";

const label = (name: string, efforts: string[] = []) => ({
  label: name,
  providers: {},
  efforts,
  inputPerMtok: 1,
});

const balanced = {
  id: "balanced",
  name: "Balanced",
  description: "",
  default: "large",
  models: ["large", "small"],
  effortRouting: ["large", "small"],
  confidence: 0.6,
};
const cheap = {
  id: "cheap",
  name: "Cheap",
  description: "",
  default: "medium",
  models: ["small", "medium"],
  effortRouting: [],
  confidence: null,
};

function routerModel(overrides: Partial<EmissaryRouterModel> = {}): EmissaryRouterModel {
  return {
    id: "router-a",
    displayName: "Router A",
    status: "active",
    stage: "stable",
    recommendedConfidence: 0.7,
    presets: [balanced, cheap],
    models: [label("large", ["low", "high"]), label("medium", ["low"]), label("small")],
    ...overrides,
  };
}

const suggested = { large: ["acme/large"], small: ["acme/small", "other/small"] };
const mapping = (name: string, targets: string[], effortRouting = false) => ({
  label: name,
  targets,
  effortRouting,
});

test("applyRouterModel applies the first preset", () => {
  assert.deepEqual(applyRouterModel({ connectionId: "c1" }, routerModel(), suggested), {
    connectionId: "c1",
    routerModel: "router-a",
    models: [
      mapping("large", ["acme/large"], true),
      // "small" lists no efforts, so its flag stays off although the preset asks for it.
      mapping("small", ["acme/small", "other/small"]),
    ],
    default: "large",
    confidence: 0.6,
  });
});

test("applyRouterModel without presets routes every label with a suggestion", () => {
  assert.deepEqual(applyRouterModel({}, routerModel({ presets: [] }), suggested), {
    routerModel: "router-a",
    models: [mapping("large", ["acme/large"]), mapping("small", ["acme/small", "other/small"])],
    default: "large",
    confidence: 0.7,
  });
});

test("applyRouterModel keeps the targets already picked and drops labels the release lacks", () => {
  const draft: EmissaryDraft = {
    routerModel: "router-old",
    default: "small",
    models: [
      mapping("small", ["mine/small"]),
      mapping("medium", ["mine/medium"], true),
      mapping("retired", ["mine/retired"]),
    ],
  };
  assert.deepEqual(applyRouterModel(draft, routerModel({ presets: [] }), suggested), {
    routerModel: "router-a",
    models: [
      mapping("large", ["acme/large"]),
      mapping("medium", ["mine/medium"], true),
      mapping("small", ["mine/small"]),
    ],
    default: "small",
    confidence: 0.7,
  });
});

test("the recommended confidence applies when the preset has none, else the current one stays", () => {
  const onlyCheap = routerModel({ presets: [cheap] });
  assert.equal(applyRouterModel({ confidence: 0.2 }, onlyCheap, suggested).confidence, 0.7);
  const none = routerModel({ presets: [cheap], recommendedConfidence: null });
  assert.equal(applyRouterModel({ confidence: 0.2 }, none, suggested).confidence, 0.2);
  assert.equal("confidence" in applyRouterModel({}, none, suggested), false);
});

test("applyPreset routes its labels and leaves out one without a target", () => {
  const draft: EmissaryDraft = { models: [mapping("large", ["acme/large"], true)] };
  assert.deepEqual(applyPreset(draft, cheap, routerModel(), suggested), {
    routerModel: "router-a",
    models: [mapping("small", ["acme/small", "other/small"])],
    // The preset's default "medium" has no target: the first routed label takes over.
    default: "small",
    confidence: 0.7,
  });
});

test("applyPreset does not suggest a target that is already picked for another label", () => {
  const draft: EmissaryDraft = { models: [mapping("large", ["acme/large", "acme/small"])] };
  assert.deepEqual(applyPreset(draft, balanced, routerModel(), suggested).models, [
    mapping("large", ["acme/large", "acme/small"], true),
    mapping("small", ["other/small"]),
  ]);
});

test("activePreset names the preset the draft still equals", () => {
  const draft = applyRouterModel({}, routerModel(), suggested);
  assert.equal(activePreset(draft, routerModel(), suggested)?.id, "balanced");
  const reordered = { ...draft, models: [...(draft.models ?? [])].reverse() };
  assert.equal(activePreset(reordered, routerModel(), suggested)?.id, "balanced");
  const edited = patchEmissaryDraft(draft, { confidence: 0.1 });
  assert.equal(activePreset(edited, routerModel(), suggested), undefined);
});

test("setLabelTargets routes a label, and an empty list unroutes it", () => {
  const routed = setLabelTargets({}, "large", ["acme/large"]);
  assert.deepEqual(routed, { models: [mapping("large", ["acme/large"])], default: "large" });
  assert.deepEqual(setLabelTargets(routed, "large", []).models, []);
});

test("setLabelTargets gives a newly routed label the effort flag it is told, and keeps others", () => {
  const routed = setLabelTargets({}, "large", ["acme/large"], true);
  assert.deepEqual(routed.models, [mapping("large", ["acme/large"], true)]);
  const more = setLabelTargets(routed, "large", ["acme/large", "acme/small"], false);
  assert.deepEqual(more.models, [mapping("large", ["acme/large", "acme/small"], true)]);
});

test("setLabelTargets moves a target away from the other labels", () => {
  const draft: EmissaryDraft = {
    default: "large",
    models: [
      mapping("large", ["acme/large", "acme/shared"], true),
      mapping("small", ["acme/small"]),
    ],
  };
  assert.deepEqual(setLabelTargets(draft, "small", ["acme/small", "acme/shared"]).models, [
    mapping("large", ["acme/large"], true),
    mapping("small", ["acme/small", "acme/shared"]),
  ]);
  // The other label loses its only target: it is unrouted, not left empty.
  assert.deepEqual(setLabelTargets(draft, "large", ["acme/small"]).models, [
    mapping("large", ["acme/small"], true),
  ]);
});

test("unrouting the default label keeps it as the default, so the form can point at it", () => {
  const draft: EmissaryDraft = {
    routerModel: "router-a",
    default: "large",
    models: [mapping("large", ["acme/large"]), mapping("small", ["acme/small"])],
  };
  const next = setLabelTargets(draft, "large", []);
  assert.equal(next.default, "large");
  assert.equal(emissaryDraftProblem(next)?.field, "default");
  assert.equal(emissaryDraftProblem(draft), null);
});

test("loading fills a new draft with Emissary's default router model", () => {
  const payload = {
    default: "router-b",
    routerModels: [routerModel(), routerModel({ id: "router-b", presets: [] })],
    suggestedMapping: { "router-a": {}, "router-b": suggested },
    unpricedLabels: {},
    usageProblems: {},
  };
  const filled = applyLoadedRouterModels({ connectionId: "c1" }, payload);
  assert.equal(filled.routerModel, "router-b");
  assert.deepEqual(
    filled.models?.map((entry) => entry.label),
    ["large", "small"]
  );
  const first = applyLoadedRouterModels({}, { ...payload, default: null });
  assert.equal(first.routerModel, "router-a");
  assert.deepEqual(applyLoadedRouterModels({}, { ...payload, routerModels: [] }), {});
});

test("loading keeps a saved mapping and turns effort off where the release lists none", () => {
  const saved: EmissaryDraft = {
    routerModel: "router-a",
    default: "small",
    models: [mapping("small", ["mine/small"], true), mapping("large", ["mine/large"], true)],
  };
  const payload = {
    default: "router-b",
    routerModels: [routerModel()],
    suggestedMapping: { "router-a": suggested },
    unpricedLabels: {},
    usageProblems: {},
  };
  assert.deepEqual(applyLoadedRouterModels(saved, payload), {
    ...saved,
    models: [mapping("small", ["mine/small"]), mapping("large", ["mine/large"], true)],
  });
  const retired = { ...saved, routerModel: "router-gone" };
  assert.deepEqual(applyLoadedRouterModels(retired, payload), retired);
});

test("an empty number is left out, never sent as 0", () => {
  const draft = patchEmissaryDraft(
    { confidence: 0.5, timeoutMs: 900, circuitBreakerCooldownSeconds: 9 },
    { confidence: undefined, timeoutMs: undefined, circuitBreakerCooldownSeconds: undefined }
  );
  assert.deepEqual(draft, {});
});

test("readEmissaryDraft keeps known fields only and survives a malformed block", () => {
  const read = readEmissaryDraft({
    routerModel: "router-a",
    confidence: "",
    timeoutMs: null,
    isZdr: false,
    apiKey: "secret",
    baseUrl: "https://example.com",
    models: [mapping("large", ["acme/large"], true), { label: "broken" }, null],
  });
  assert.deepEqual(read, {
    routerModel: "router-a",
    isZdr: false,
    models: [mapping("large", ["acme/large"], true)],
  });
  for (const value of [undefined, null, "x", []]) assert.deepEqual(readEmissaryDraft(value), {});
});

test("toEmissarySteps sends the four fields the route takes, for model steps only", () => {
  const steps = toEmissarySteps([
    {
      id: "s1",
      kind: "model",
      model: "acme/large",
      providerId: "acme",
      connectionId: null,
      allowedConnectionIds: ["a1", "a2"],
      weight: 0,
      label: "x",
    },
    { kind: "model", model: "small", providerId: "acme", connectionId: "a1", weight: 0 },
    { kind: "combo-ref", comboName: "other", model: "other", weight: 0 },
    { kind: "provider-wildcard", providerId: "acme", modelPattern: "*", model: "acme/*" },
    { model: "acme/*", weight: 0 },
    "cx/m",
  ]);
  assert.deepEqual(steps, [
    { model: "acme/large", providerId: "acme", allowedConnectionIds: ["a1", "a2"] },
    { model: "acme/small", providerId: "acme", connectionId: "a1" },
    { model: "cx/m" },
  ]);
  assert.equal(emissaryRouterModelsSchema.safeParse({ steps }).success, true);
});

test("toEmissaryConnections passes an id and a display name, never a credential", () => {
  const connections = toEmissaryConnections(
    [
      { id: "e1", provider: "emissary", name: "prod key", apiKey: "secret" },
      { id: "e2", provider: "emissary", name: "someone@example.com" },
      { id: "e3-long-id", provider: "emissary" },
      { id: "o1", provider: "openai", name: "other" },
    ],
    false
  );
  assert.deepEqual(
    connections.map(({ id }) => id),
    ["e1", "e2", "e3-long-id"]
  );
  assert.deepEqual(connections[0], { id: "e1", name: "prod key" });
  assert.doesNotMatch(connections[1].name, /someone@example\.com/);
  assert.equal(connections[2].name, "Account #e3-lon");
});

test("picking the strategy the first time starts on the first saved key", () => {
  const connections = [{ id: "e1", name: "prod key" }];
  assert.deepEqual(routerStrategyPatch("emissary", {}, connections), {
    routerStrategy: "emissary",
    emissary: { connectionId: "e1" },
  });
  const emissary = { routerModel: "router-a" };
  for (const [strategy, config, keys] of [
    ["emissary", { emissary }, connections],
    ["emissary", {}, []],
    ["rules", {}, connections],
  ] as const) {
    assert.deepEqual(routerStrategyPatch(strategy, config, [...keys]), {
      routerStrategy: strategy,
    });
  }
});

test("an unfinished block blocks the save only while the emissary router is in use", () => {
  const partial: EmissaryDraft = { connectionId: "c1", routerModel: "router-a", models: [] };
  const plan = (over: Record<string, unknown> = {}) => ({
    models: ["acme/large", "acme/small", "other/small"],
    strategy: "auto",
    config: { routerStrategy: "emissary", emissary: partial },
    ...over,
  });
  assert.equal(emissarySaveProblem(plan())?.field, "models");
  assert.deepEqual(emissarySaveProblem(plan()), emissaryDraftProblem(partial));
  const missing = plan({ config: { routerStrategy: "emissary" } });
  assert.equal(emissarySaveProblem(missing)?.field, "routerModel");

  const full = applyRouterModel({}, routerModel(), suggested);
  for (const free of [
    plan({ config: { routerStrategy: "emissary", emissary: full } }),
    plan({ config: { routerStrategy: "rules", emissary: partial } }),
    plan({ config: { emissary: partial } }),
    plan({ strategy: "lkgp" }),
    plan({ strategy: "priority" }),
    plan({ models: [] }),
    undefined,
  ]) {
    assert.equal(emissarySaveProblem(free), null);
  }
});

test("a mapped model that left the combo blocks the save", () => {
  const full = applyRouterModel({}, routerModel(), suggested);
  const [gone, ...left] = [...new Set((full.models ?? []).flatMap(({ targets }) => targets))];
  const plan = (models: unknown[]) => ({
    models,
    strategy: "auto",
    config: { routerStrategy: "emissary", emissary: full },
  });
  assert.equal(emissarySaveProblem(plan([gone, ...left])), null);
  assert.deepEqual(emissarySaveProblem(plan([...left, "acme/other"])), {
    field: "targets",
    message: gone,
  });
  const nested = { kind: "combo-ref", comboName: gone };
  assert.equal(emissarySaveProblem(plan([...left, nested]))?.message, gone);
  // The save compares resolved provider aliases, which the browser can't: it decides about these.
  const aliased = `alias/${gone.slice(gone.indexOf("/") + 1)}`;
  assert.equal(emissarySaveProblem(plan([...left, aliased])), null);
});

test("a finished stored block is never dropped", () => {
  const emissary = emissaryRoutingConfigSchema.parse(
    applyRouterModel({}, routerModel(), suggested)
  );
  for (const strategy of ["auto", "lkgp", "priority"]) {
    for (const routerStrategy of ["emissary", "rules"]) {
      const drafts = { chat: { models: [], strategy, config: { routerStrategy, emissary } } };
      assert.deepEqual(cleanEmissaryBlocks(drafts), drafts);
    }
  }
});

test("fields the form doesn't know neither block the save nor reach it", () => {
  const full = applyRouterModel({}, routerModel(), suggested);
  const [first, ...rest] = full.models ?? [];
  const stored = { ...full, extra: 1, models: [{ ...first, note: "x" }, ...rest] };
  for (const routerStrategy of ["emissary", "rules"]) {
    const plan = (emissary: unknown) => ({
      models: ["acme/large", "acme/small", "other/small"],
      strategy: "auto",
      config: { routerStrategy, emissary },
    });
    assert.equal(emissarySaveProblem(plan(stored)), null);
    const saved = cleanEmissaryBlocks({ chat: plan(stored) });
    assert.deepEqual(saved, { chat: plan(full) });
    assert.equal(comboRuntimeConfigSchema.safeParse(saved.chat.config).success, true);
  }
});

test("an unfinished block is left out of the save, in every plan", () => {
  const partial: EmissaryDraft = { connectionId: "c1" };
  const full = applyRouterModel({}, routerModel(), suggested);
  const plan = (routerStrategy: string, emissary?: EmissaryDraft) => ({
    models: [],
    strategy: "auto",
    config: { routerStrategy, ...(emissary ? { emissary } : {}) },
  });
  const saved = cleanEmissaryBlocks({
    // Left over from another strategy: the schema would refuse a field the user can't see.
    chat: plan("rules", partial),
    // A plan without models serves nothing, so it doesn't block the save either.
    images: plan("emissary", partial),
    search: plan("rules", full),
    ocr: plan("rules"),
  });
  assert.deepEqual(saved, {
    chat: plan("rules"),
    images: plan("emissary"),
    search: plan("rules", full),
    ocr: plan("rules"),
  });
  assert.equal(comboRuntimeConfigSchema.safeParse(saved.chat.config).success, true);
});
