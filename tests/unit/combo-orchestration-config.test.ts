import assert from "node:assert/strict";
import test from "node:test";
import {
  resolveOrchestrationRoleTargets,
  type AgenticOrchestrationConfig,
} from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";
import { buildDuplicateComboPayload } from "../../src/lib/combos/duplicatePayload.ts";
import { buildCombosExport, prepareComboImport } from "../../src/lib/combos/portable.ts";
import {
  createComboSchema,
  updateComboDefaultsSchema,
  updateComboSchema,
} from "../../src/shared/validation/schemas/combo.ts";

const models = [
  { id: "local-planner-account", kind: "model", model: "openai/gpt-5.4", connectionId: "local-p1" },
  {
    id: "local-executor-account",
    kind: "model",
    model: "openai/gpt-5.4",
    allowedConnectionIds: ["local-e1", "local-e2"],
  },
  { id: "local-fallback-account", kind: "combo-ref", comboName: "executor-fallback" },
];

const orchestration = {
  enabled: true,
  version: 2,
  roles: {
    planner: { targetStepIds: ["local-planner-account"] },
    executor: {
      targetStepIds: ["local-executor-account", "local-fallback-account"],
      reasoning: { mode: "explicit", effort: "high" },
    },
    reviewer: {
      targetStepIds: ["local-executor-account"],
      reasoning: { mode: "provider-default" },
    },
  },
  review: { maxRevisions: 0 },
  limits: { maxUpstreamCalls: 9, maxDurationMs: 12000, maxEstimatedCostUsd: 0.005 },
} satisfies AgenticOrchestrationConfig;
const config = { maxRetries: 1, agenticOrchestration: orchestration };
const combo = { name: "role-workflow", models, strategy: "pipeline", config };

test("v2 binds roles to step identity, including a model used by multiple roles", () => {
  assert.equal(createComboSchema.safeParse(combo).success, true);
  const reordered = [models[2], models[0], models[1]];
  const bindings = resolveOrchestrationRoleTargets(orchestration, reordered);
  assert.deepEqual(bindings.planner.targets, [models[0]]);
  assert.deepEqual(bindings.executor.targets, [models[1], models[2]]);
  assert.deepEqual(bindings.reviewer?.targets, [models[1]]);
  assert.deepEqual(bindings.planner.reasoning, { mode: "inherit" });
  assert.deepEqual(bindings.executor.reasoning, { mode: "explicit", effort: "high" });
});

test("legacy orchestration retains its third step as an executor fallback", () => {
  const result = resolveOrchestrationRoleTargets({ enabled: true }, models);
  assert.deepEqual(result.planner.targets, [models[0]]);
  assert.deepEqual(result.executor.targets, [models[1], models[2]]);
  assert.equal(result.reviewer, undefined);
});

test("role configs reject unsupported strategy, versions, unknown options, and application defaults", () => {
  const invalid = [
    { ...orchestration, version: 1 },
    { ...orchestration, version: undefined },
    { ...orchestration, unrecognized: true },
    { ...orchestration, roles: { ...orchestration.roles, writer: orchestration.roles.planner } },
    { ...orchestration, roles: { planner: orchestration.roles.planner } },
    {
      ...orchestration,
      roles: { ...orchestration.roles, executor: { targetStepIds: ["local-executor-account"] } },
    },
    {
      ...orchestration,
      roles: { ...orchestration.roles, executor: { targetStepIds: ["invalid-step"] } },
    },
    {
      ...orchestration,
      roles: {
        ...orchestration.roles,
        executor: { targetStepIds: ["local-executor-account", "local-executor-account"] },
      },
    },
    {
      ...orchestration,
      roles: { planner: orchestration.roles.planner, executor: orchestration.roles.executor },
    },
    { ...orchestration, limits: { maxEstimatedCostUsd: Infinity } },
  ];
  for (const agenticOrchestration of invalid) {
    assert.equal(
      createComboSchema.safeParse({ ...combo, config: { agenticOrchestration } }).success,
      false,
      JSON.stringify(agenticOrchestration)
    );
  }
  assert.equal(createComboSchema.safeParse({ ...combo, strategy: "priority" }).success, false);
  assert.equal(
    createComboSchema.safeParse({ ...combo, models: [...models, models[0]] }).success,
    false
  );
  assert.equal(updateComboDefaultsSchema.safeParse({ comboDefaults: config }).success, false);
  assert.equal(
    updateComboSchema.safeParse({ routes: { images: { strategy: "priority", models, config } } })
      .success,
    false
  );
});

test("local duplication rekeys Chat bindings and retains account restrictions and other routes", () => {
  const routes = {
    chat: { models, strategy: "pipeline", config },
    embeddings: { models: ["openai/text-embedding-3-small"], strategy: "priority" },
  };
  const duplicate = createComboSchema.parse(
    buildDuplicateComboPayload({ ...combo, routes }, "copy", config)
  );
  const duplicateModels = duplicate.models.filter((step) => typeof step !== "string");
  const duplicateConfig = duplicate.config?.agenticOrchestration;
  assert.ok(duplicateConfig);
  assert.deepEqual(duplicate.routes?.chat?.models, duplicate.models);
  assert.deepEqual(duplicate.routes?.embeddings?.models, routes.embeddings.models);
  assert.notDeepEqual(
    duplicateModels.map((step) => step.id),
    models.map((step) => step.id)
  );
  assert.deepEqual(duplicateConfig.roles?.executor?.targetStepIds, [
    duplicateModels[1].id,
    duplicateModels[2].id,
  ]);
  assert.equal("connectionId" in duplicateModels[0] && duplicateModels[0].connectionId, "local-p1");
  assert.deepEqual(
    "allowedConnectionIds" in duplicateModels[1] && duplicateModels[1].allowedConnectionIds,
    ["local-e1", "local-e2"]
  );
});

test("portable v2 export and import share a remap and reject invalid file-local references", () => {
  const transferableConfig = {
    ...config,
    headers: { authorization: "private-value", "x-trace": "keep" },
  };
  const exportFile = buildCombosExport([
    {
      ...combo,
      config: transferableConfig,
      routes: {
        chat: { models, strategy: "pipeline", config: transferableConfig },
        embeddings: {
          strategy: "priority",
          models: [{ model: "openai/text-embedding-3-small", apiKey: "route-private-value" }],
        },
      },
    },
  ]);
  assert.equal(exportFile._meta.version, "omniroute-combos-v1");
  const raw = JSON.stringify(exportFile);
  for (const privateValue of [
    "local-planner-account",
    "local-p1",
    "local-e1",
    "private-value",
    "route-private-value",
  ]) {
    assert.equal(raw.includes(privateValue), false);
  }
  type Exported = {
    models: { id: string }[];
    config: { agenticOrchestration: AgenticOrchestrationConfig };
  };
  const entry = JSON.parse(raw).combos[0] as Exported & { routes: { chat: Exported } };
  assert.deepEqual(
    entry.models.map((step) => step.id),
    ["step-1", "step-2", "step-3"]
  );
  assert.deepEqual(entry.routes.chat.models, entry.models);
  assert.deepEqual(entry.routes.chat.config, entry.config);
  assert.deepEqual(entry.config.agenticOrchestration.roles?.executor?.targetStepIds, [
    "step-2",
    "step-3",
  ]);

  const context = {
    existing: [{ name: "executor-fallback", models: ["openai/gpt-5.4"] }],
    knownProviders: new Set(["openai"]),
    mode: "merge" as const,
  };
  const imported = prepareComboImport(exportFile.combos, context);
  assert.equal(imported.ok, true);
  if (imported.ok === false) throw new Error(imported.message);
  assert.match(imported.value.warnings.join("\n"), /Review account pins and allowlists/);
  const local = createComboSchema.parse(imported.value.toCreate[0]);
  assert.deepEqual(local.routes?.chat?.models, local.models);
  assert.deepEqual(local.routes?.chat?.config, local.config);
  const localIds = local.models.map((step) => (typeof step === "string" ? null : step.id));
  assert.ok(localIds.every((id) => typeof id === "string" && !id.startsWith("step-")));
  assert.deepEqual(
    local.config?.agenticOrchestration?.roles?.executor?.targetStepIds,
    localIds.slice(1)
  );

  const dangling = structuredClone(entry);
  dangling.routes.chat.config.agenticOrchestration.roles!.executor!.targetStepIds = ["step-4"];
  assert.equal(prepareComboImport([dangling], context).ok, false);
  const foreign = structuredClone(entry);
  foreign.routes.chat.models[0].id = "foreign-id";
  foreign.routes.chat.config.agenticOrchestration.roles!.planner!.targetStepIds = ["foreign-id"];
  assert.equal(prepareComboImport([foreign], context).ok, false);
  const ambiguous = structuredClone(entry);
  [ambiguous.models[0], ambiguous.models[1]] = [ambiguous.models[1], ambiguous.models[0]];
  assert.equal(prepareComboImport([ambiguous], context).ok, false);
  const unsupported = {
    ...combo,
    config: undefined,
    routes: {
      chat: {
        strategy: "pipeline",
        models,
        config: { agenticOrchestration: { ...orchestration, version: 3 } },
      },
    },
  };
  assert.equal(prepareComboImport([unsupported], context).ok, false);
});
