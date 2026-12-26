import assert from "node:assert/strict";
import test from "node:test";

import {
  destinationSubmitState,
  getDestinationFormValidator,
} from "../../src/app/(dashboard)/dashboard/log-export/components/destinationFormValidation.ts";
import type { DestinationSubmitPayload } from "../../src/app/(dashboard)/dashboard/log-export/types.ts";

// The validator only needs the message key; the UI test checks the rendered English text.
const t = ((key: string) => key) as unknown as Parameters<
  NonNullable<ReturnType<typeof getDestinationFormValidator>>
>[2];

const validConfig = {
  projectId: "qa-project",
  datasetId: "qa_dataset",
  tableId: "call_logs",
  location: "EU",
  serviceAccountJson: JSON.stringify({ client_email: "exporter@example.test", private_key: "x" }),
  partitionExpirationDays: 0,
};

function bigQueryPayload(
  overrides: Partial<DestinationSubmitPayload> = {},
  config: Record<string, unknown> = {}
): DestinationSubmitPayload {
  return {
    name: "QA BigQuery",
    type: "bigquery",
    enabled: true,
    config: { ...validConfig, ...config },
    batchSize: 500,
    startFromCurrentPosition: false,
    includeBodies: false,
    maxBodyBytes: 262_144,
    maxRowsPerRun: 10_000,
    ...overrides,
  };
}

const validateBigQuery = getDestinationFormValidator("bigquery");

test("only BigQuery has client-side validation", () => {
  assert.equal(typeof validateBigQuery, "function");
  assert.equal(getDestinationFormValidator("otlp-http"), undefined);
  assert.equal(getDestinationFormValidator(undefined), undefined);
});

test("a form with only a name lists every empty required BigQuery field at once (KEA-9787)", () => {
  const errors = validateBigQuery!(
    bigQueryPayload(
      { batchSize: 99_999_999 },
      {
        projectId: "",
        datasetId: "",
        tableId: "",
        serviceAccountJson: "",
        partitionExpirationDays: -5,
      }
    ),
    false,
    t
  );
  for (const key of ["projectId", "datasetId", "tableId", "serviceAccountJson"]) {
    assert.equal(errors.get(key), "validationRequired", key);
  }
  assert.equal(errors.get("partitionExpirationDays"), "validationIntegerRange");
  assert.equal(errors.get("batchSize"), "validationIntegerRange");
  assert.equal(errors.has("name"), false);
});

test("batch size 0 and an empty name are rejected; a complete form has no errors", () => {
  const zeroBatch = validateBigQuery!(bigQueryPayload({ batchSize: 0, name: "" }), false, t);
  assert.equal(zeroBatch.get("batchSize"), "validationIntegerRange");
  assert.equal(zeroBatch.get("name"), "validationRequired");
  assert.equal(validateBigQuery!(bigQueryPayload(), false, t).size, 0);
});

test("Create destination stays disabled while the form has errors, before any edit", () => {
  const errors = new Map([["projectId", "validationRequired"]]);
  const pristine = destinationSubmitState({
    typeId: "bigquery",
    name: "",
    errors,
    attemptedSubmit: false,
    edited: false,
  });
  assert.equal(pristine.submitDisabled, true);
  assert.equal(pristine.fieldError("projectId"), undefined);

  const edited = destinationSubmitState({
    typeId: "bigquery",
    name: "QA",
    errors,
    attemptedSubmit: false,
    edited: true,
  });
  assert.equal(edited.submitDisabled, true);
  assert.equal(edited.fieldError("projectId"), "validationRequired");

  const attempted = destinationSubmitState({
    typeId: "bigquery",
    name: "QA",
    errors,
    attemptedSubmit: true,
    edited: false,
  });
  assert.equal(attempted.fieldError("projectId"), "validationRequired");
});

test("Create destination is enabled once the validated form has no errors", () => {
  const state = destinationSubmitState({
    typeId: "bigquery",
    name: "QA",
    errors: new Map(),
    attemptedSubmit: false,
    edited: true,
  });
  assert.equal(state.submitDisabled, false);
  assert.equal(state.fieldError("projectId"), undefined);
});

test("types without client validation only need a type and a name", () => {
  const base = { typeId: "otlp-http", errors: undefined, attemptedSubmit: false, edited: true };
  assert.equal(destinationSubmitState({ ...base, name: "  " }).submitDisabled, true);
  assert.equal(destinationSubmitState({ ...base, name: "OTLP" }).submitDisabled, false);
  assert.equal(destinationSubmitState({ ...base, name: "OTLP" }).fieldError("endpoint"), undefined);
  assert.equal(destinationSubmitState({ ...base, typeId: "", name: "OTLP" }).submitDisabled, true);
});
