import test from "node:test";
import assert from "node:assert/strict";
import {
  addToCurrent,
  buildOverrideBody,
  endsAtFromDate,
  personName,
  statusKey,
  statusVariant,
  usagePercent,
  validatePersonForm,
  type PersonFormInput,
} from "../../src/app/(dashboard)/dashboard/costs/budget-rules/helpers.ts";

const base: PersonFormInput = { mode: "set", amount: "50", period: "monthly", endsAt: "" };

test("usagePercent clamps and treats a zero budget as full", () => {
  assert.equal(usagePercent(25, 100), 25);
  assert.equal(usagePercent(250, 100), 100);
  assert.equal(usagePercent(5, 0), 100);
  assert.equal(usagePercent(5, null), 0);
});

test("addToCurrent adds to the current amount, or to zero", () => {
  assert.equal(addToCurrent(300, 100), 400);
  assert.equal(addToCurrent(null, 25.5), 25.5);
  assert.equal(addToCurrent(0.1, 0.2), 0.3);
});

test("status labels and tones", () => {
  assert.equal(statusKey("near"), "statusNear");
  assert.equal(statusVariant("blocked"), "error");
  assert.equal(statusVariant("exempt"), "default");
});

test("personName prefers display name, then key name", () => {
  assert.equal(personName({ displayName: "Ada", keyName: "k1", upn: null }), "Ada");
  assert.equal(personName({ displayName: null, keyName: "k1", upn: "a@x" }), "k1");
});

test("endsAtFromDate returns the end of the local day", () => {
  assert.equal(endsAtFromDate(""), null);
  assert.equal(endsAtFromDate("nope"), null);
  const d = new Date(endsAtFromDate("2030-05-01")!);
  assert.equal(d.getHours(), 23);
  assert.equal(d.getDate(), 1);
});

test("validatePersonForm", () => {
  assert.equal(validatePersonForm(base), "");
  assert.equal(validatePersonForm({ ...base, amount: "" }), "invalidAmount");
  assert.equal(validatePersonForm({ ...base, amount: "0" }), "invalidAmount");
  assert.equal(validatePersonForm({ ...base, mode: "none", amount: "" }), "");
  assert.equal(validatePersonForm({ ...base, mode: "block", amount: "" }), "");
  assert.equal(validatePersonForm({ ...base, endsAt: "2001-01-01" }), "invalidEndsAt");
  assert.equal(validatePersonForm({ ...base, endsAt: "2999-01-01" }), "");
});

test("buildOverrideBody maps modes onto the overrides API", () => {
  assert.deepEqual(buildOverrideBody(["a"], base), {
    keyIds: ["a"],
    period: "monthly",
    op: "set",
    amountUsd: 50,
  });
  assert.equal(buildOverrideBody(["a"], { ...base, mode: "add" }).op, "add");
  assert.deepEqual(buildOverrideBody(["a", "b"], { ...base, mode: "none" }), {
    keyIds: ["a", "b"],
    op: "exempt",
    period: "total",
  });
  const block = buildOverrideBody(["a"], { ...base, mode: "block" });
  assert.equal(block.op, "set");
  assert.equal((block as { amountUsd: number }).amountUsd, 0);
  assert.ok("endsAt" in buildOverrideBody(["a"], { ...base, endsAt: "2999-01-01" }));
});
