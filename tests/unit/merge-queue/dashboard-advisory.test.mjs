// omni-queue dashboard: a failed advisory check survives the cut of an event's detail. The tick
// names the ignored advisory failures at the END of a checks-green / checks-red detail, and the
// dashboard cuts each detail at 160 characters: on a red candidate with many failed jobs the cut
// takes exactly that part. The row then says it from the event's `advisoryFailures` field.
import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../../../scripts/merge-queue/config.mjs";
import { initialState, validateState } from "../../../scripts/merge-queue/contracts.mjs";
import { renderDashboard } from "../../../scripts/merge-queue/dashboard.mjs";

const BASE = "release/v3.8.55";
const NOW = "2026-11-29T10:00:00Z";
const config = { ...loadConfig(), mode: "live" };
const DOCS_LINT = "Docs Lint (prose — advisory)";
const I18N = "i18n Validation (all languages)";
const SUFFIX = "advisory failure ignored";

/** The row of the dashboard's event table for one stored event. */
function eventRow(event) {
  const state = {
    ...initialState(BASE, "2026-11-29T09:00:00Z"),
    history: [{ at: "2026-11-29T09:30:00Z", batchId: "b9", prs: [7], ...event }],
  };
  assert.deepEqual(validateState(state), []);
  const body = renderDashboard({ base: BASE, state, queue: [], config, now: NOW, runUrl: null });
  const rows = body.split("\n").filter((line) => line.includes(`\`${event.type}\``));
  assert.equal(rows.length, 1, body);
  return rows[0];
}

const shards = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `Unit Tests (${n}/8)`).join(", ");
const LONG_RED = `Gate / CI, ${shards}, Integration Tests (1/2), Integration Tests (2/2)`;

test("a checks-red detail longer than the cut still shows the failed advisory checks", () => {
  const detail = `${LONG_RED}; ${SUFFIX}: ${DOCS_LINT}, ${I18N}`;
  assert.ok(LONG_RED.length > 160, "the failed jobs alone fill the row");
  const row = eventRow({
    type: "checks-red",
    detail,
    advisoryFailures: [
      { name: DOCS_LINT, conclusion: "failure" },
      { name: I18N, conclusion: "cancelled" },
    ],
  });
  assert.equal(row.includes(SUFFIX), false, "the cut took the end of the detail");
  assert.ok(row.includes("..."), "the detail is cut");
  assert.ok(
    row.includes(
      "· advisory failed: Docs Lint \\(prose — advisory\\), i18n Validation \\(all languages\\)"
    ),
    row
  );
});

test("a detail that fits is shown as it is: the advisory checks are not said twice", () => {
  const detail = `Gate / CI; ${SUFFIX}: ${DOCS_LINT}`;
  const row = eventRow({
    type: "checks-red",
    detail,
    advisoryFailures: [{ name: DOCS_LINT, conclusion: "failure" }],
  });
  assert.ok(row.includes(`${SUFFIX}: Docs Lint`), row);
  assert.equal(row.includes("advisory failed:"), false, row);
  const green = eventRow({
    type: "checks-green",
    detail: `${SUFFIX}: ${DOCS_LINT}`,
    advisoryFailures: [{ name: DOCS_LINT, conclusion: "failure" }],
  });
  assert.equal(green.includes("advisory failed:"), false, green);
});

test("a cut detail without advisoryFailures gets no marker, nor does an empty list", () => {
  assert.equal(eventRow({ type: "checks-red", detail: LONG_RED }).includes("advisory"), false);
  const empty = eventRow({ type: "checks-red", detail: LONG_RED, advisoryFailures: [] });
  assert.equal(empty.includes("advisory"), false);
});

test("the marker is escaped and bounded like every other text of the dashboard", () => {
  const evil = "x | [a](http://evil) @user";
  const many = Array.from({ length: 30 }, (_, i) => ({
    name: `Advisory job number ${i}`,
    conclusion: "failure",
  }));
  const row = eventRow({
    type: "checks-red",
    detail: LONG_RED,
    advisoryFailures: [{ name: evil, conclusion: "failure" }, ...many],
  });
  const marker = row.slice(row.indexOf("· advisory failed:"));
  assert.ok(
    marker.startsWith("· advisory failed: x \\| \\[a\\]\\(http:&#8203;//evil\\) @&#8203;user"),
    marker
  );
  const inside = marker.slice(0, marker.lastIndexOf(" |"));
  assert.equal(/(^|[^\\])\|/.test(inside), false, "no live pipe inside the cell");
  assert.ok(marker.length < 300, "bounded");
  // a name repeated (two shards, two conclusions) is said once
  const twice = eventRow({
    type: "checks-red",
    detail: LONG_RED,
    advisoryFailures: [
      { name: DOCS_LINT, conclusion: "failure" },
      { name: DOCS_LINT, conclusion: "cancelled" },
    ],
  });
  assert.equal(twice.split("Docs Lint").length - 1, 1, twice);
});
