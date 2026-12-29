import test from "node:test";
import assert from "node:assert/strict";

const {
  applyPayloadRules,
  getPayloadRulesConfig,
  resetPayloadRulesConfigForTests,
  setPayloadRulesConfig,
} = await import("../../open-sse/services/payloadRules.ts");
const { updatePayloadRulesSchema } =
  await import("../../src/shared/validation/schemas/payloadRules.ts");

const hasOwnPropertyDescriptor = Object.getOwnPropertyDescriptor(
  Object.prototype,
  "hasOwnProperty"
)!;

// A regression here writes to Object.prototype. Put it back so one failing test cannot break
// the tests that run after it in the same process.
function restoreObjectPrototype() {
  delete (Object.prototype as Record<string, unknown>).polluted;
  delete (Object.prototype as Record<string, unknown>).routeTag;
  Object.defineProperty(Object.prototype, "hasOwnProperty", hasOwnPropertyDescriptor);
}

test.afterEach(() => {
  restoreObjectPrototype();
  resetPayloadRulesConfigForTests();
});

const models = [{ name: "*" }];

test("a rule path through __proto__ does not write to Object.prototype", () => {
  const { payload, applied } = applyPayloadRules({ temperature: 0.4 }, "gpt-5.4", "openai", {
    default: [{ models, params: { "__proto__.routeTag": "default" } }],
    defaultRaw: [],
    override: [{ models, params: { "__proto__.polluted": "yes", temperature: 0 } }],
    filter: [],
  });

  assert.equal(({} as Record<string, unknown>).polluted, undefined);
  assert.equal(({} as Record<string, unknown>).routeTag, undefined);
  assert.deepEqual(payload, { temperature: 0 });
  assert.ok(applied.some((entry) => entry.type === "override" && entry.path === "temperature"));
});

test("a filter path through __proto__ does not delete from Object.prototype", () => {
  const { applied } = applyPayloadRules({ temperature: 0.4 }, "gpt-5.4", "openai", {
    default: [],
    defaultRaw: [],
    override: [],
    filter: [{ models, params: ["__proto__.hasOwnProperty", "constructor.prototype.toString"] }],
  });

  assert.equal(typeof {}.hasOwnProperty, "function");
  assert.equal(typeof {}.toString, "function");
  assert.deepEqual(applied, []);
});

test("normalizing a stored config drops paths with a prototype segment", async () => {
  setPayloadRulesConfig({
    default: [{ models, params: { "__proto__.a": 1 } }],
    override: [{ models, params: { "metadata.tag": "kept", "a.constructor.b": 1 } }],
    filter: [{ models, params: ["prototype.x", "metadata.removeMe"] }],
    "default-raw": [{ models, params: { n: "1" }, when: [{ path: "__proto__.x", op: "exists" }] }],
  });

  assert.deepEqual(await getPayloadRulesConfig(), {
    default: [],
    override: [{ models, params: { "metadata.tag": "kept" } }],
    filter: [{ models, params: ["metadata.removeMe"] }],
    defaultRaw: [],
  });
});

test("the settings schema rejects a path with a prototype segment", () => {
  const rejected = [
    { override: [{ models, params: { "__proto__.polluted": "yes" } }] },
    { default: [{ models, params: { "a.constructor.b": 1 } }] },
    { filter: [{ models, params: ["__proto__.hasOwnProperty"] }] },
    { filter: [{ models, params: ["a"], when: [{ path: "x.prototype", op: "exists" }] }] },
  ];
  for (const body of rejected) {
    assert.equal(updatePayloadRulesSchema.safeParse(body).success, false, JSON.stringify(body));
  }

  assert.equal(
    updatePayloadRulesSchema.safeParse({
      override: [{ models, params: { "generationConfig.thinkingConfig.thinkingLevel": "low" } }],
    }).success,
    true
  );
});
