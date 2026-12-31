import test from "node:test";
import assert from "node:assert/strict";
import Ajv from "ajv";
import schema from "../../config/quality/release-acceptance.schema.json" with { type: "json" };
import failed from "../fixtures/release-acceptance/failed-pack-boot.json" with { type: "json" };
import infra from "../fixtures/release-acceptance/infra-pack-boot.json" with { type: "json" };
import skipped from "../fixtures/release-acceptance/unverified-required-skipped.json" with { type: "json" };
import verified from "../fixtures/release-acceptance/verified.json" with { type: "json" };

function compile() {
  const ajv = new Ajv({ allErrors: true, strict: false });
  return ajv.compile(schema);
}

test("version 1 requires cause when status is classified by a prerequisite", () => {
  const validate = compile();
  const missingCause = structuredClone(failed);
  assert.ok(Reflect.deleteProperty(missingCause.gates[1], "cause"));
  assert.equal(validate(missingCause), false);
});

test("unknown top-level gate field is invalid in version 1", () => {
  const validate = compile();
  const extra = structuredClone(verified);
  Object.assign(extra.gates[0], { unexpected: true });
  assert.equal(validate(extra), false);
});

test("evidence member rejects parent traversal", () => {
  const validate = compile();
  const report = structuredClone(verified);
  report.gates[0].evidence[0].member = "foo/../../etc/passwd";
  assert.equal(validate(report), false);
  report.gates[0].evidence[0].member = "..";
  assert.equal(validate(report), false);
  report.gates[0].evidence[0].member = "foo/..";
  assert.equal(validate(report), false);
  report.gates[0].evidence[0].member = String.raw`foo\..\x`;
  assert.equal(validate(report), false);
});

test("empty required_gates cannot be VERIFIED", () => {
  const validate = compile();
  const report = {
    ...verified,
    required_gates: [],
    gates: [],
    evidence_errors: [],
    verdict: "VERIFIED",
  } as const;
  assert.equal(validate(report), false);
});

test("empty required_gates is valid when UNVERIFIED", () => {
  const validate = compile();
  const report = {
    ...verified,
    required_gates: [],
    gates: [],
    evidence_errors: [
      {
        code: "empty_required_set",
        gate: { gate_id: "schema", suite_id: null, shard_index: null, shard_total: null },
        detail: "required_gates is empty",
      },
    ],
    verdict: "UNVERIFIED",
  };
  assert.equal(validate(report), true, JSON.stringify(validate.errors));
});

test("unknown extensions field is invalid in version 1", () => {
  const validate = compile();
  const extra = structuredClone(verified);
  Object.assign(extra.gates[0], { extensions: { unexpected: true } });
  assert.equal(validate(extra), false);
});

test("known-answer fixtures validate", () => {
  const validate = compile();
  const fixtures = {
    "verified.json": verified,
    "failed-pack-boot.json": failed,
    "unverified-required-skipped.json": skipped,
    "infra-pack-boot.json": infra,
  };
  for (const [name, report] of Object.entries(fixtures)) {
    assert.equal(validate(report), true, `${name}: ${JSON.stringify(validate.errors)}`);
  }
});
