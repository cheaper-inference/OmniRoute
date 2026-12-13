// omni-queue runbook (docs/ops/OMNI_QUEUE.md): its event table and its configuration-key table
// name exactly what the code has. The lists come from the code, never from a copy typed here:
// the event types from EVENT_TYPES (contracts.mjs), the configuration keys from what
// validateConfig (config.mjs) reads, recorded through a Proxy.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadConfig, validateConfig } from "../../../scripts/merge-queue/config.mjs";
import { EVENT_TYPES, INELIGIBLE_REASONS } from "../../../scripts/merge-queue/contracts.mjs";
import { NOT_COMPOSABLE_CAUSES, noVerdictReason } from "../../../scripts/merge-queue/preflight.mjs";

const RUNBOOK = readFileSync(new URL("../../../docs/ops/OMNI_QUEUE.md", import.meta.url), "utf8");

/**
 * The first cell of every body row of the table(s) under the level-2 heading `heading`, without
 * its backticks. Fails when the section or its table is missing, or a first cell is not exactly
 * one name in backticks.
 */
function firstCells(heading) {
  const lines = RUNBOOK.split("\n");
  const start = lines.indexOf(`## ${heading}`);
  assert.notEqual(start, -1, `the runbook has a "## ${heading}" section`);
  const end = lines.findIndex((line, i) => i > start && line.startsWith("## "));
  const section = lines.slice(start + 1, end === -1 ? undefined : end);
  const isRow = (line) => line?.startsWith("|");
  const isSeparator = (line) => isRow(line) && /^\|(?:\s*:?-+:?\s*\|)+$/.test(line.trim());
  // A table is a header row, a separator row, then body rows: keep only the body rows.
  const body = section
    .filter((line, i) => isRow(line) && !isSeparator(line) && !isSeparator(section[i + 1]))
    .map((line) => line.split("|")[1].trim());
  assert.ok(body.length > 0, `the "## ${heading}" section has a table`);
  return body.map((cell) => {
    const match = /^`([^`]+)`$/.exec(cell);
    assert.ok(
      match,
      `"## ${heading}": first cell ${JSON.stringify(cell)} is one name in backticks`
    );
    return match[1];
  });
}

/**
 * Every configuration key validateConfig reads, nested ones written with dots (`batch.minSize`).
 * The validator is given a Proxy that owns no key: each property it reads or tests with
 * Object.hasOwn is recorded under its path, and a read answers a nested Proxy, so the keys of
 * `batch` and `landing` are recorded too, optional ones (`landing.actor`) included. A path whose
 * own keys were read is a group (`batch`), not a key.
 *
 * The probe finds only the keys validateConfig reads. It assumes every accepted key is also
 * validated: a key that only sits in an allowlist (accepted as known, its value never read) would
 * be missed here, and its missing row would go unnoticed.
 */
function configKeys() {
  const seen = new Set();
  const probe = (path) => {
    const children = new Map();
    const record = (key) => {
      if (typeof key !== "string") return null;
      const child = path ? `${path}.${key}` : key;
      seen.add(child);
      return child;
    };
    return new Proxy(
      {},
      {
        get(_target, key) {
          const child = record(key);
          if (child === null) return undefined;
          if (!children.has(key)) children.set(key, probe(child));
          return children.get(key);
        },
        has(_target, key) {
          record(key);
          return false;
        },
        getOwnPropertyDescriptor(_target, key) {
          record(key);
          return undefined;
        },
        ownKeys: () => [],
      }
    );
  };
  const result = validateConfig(probe(""));
  assert.equal(result.ok, false, "the probe is not a valid config");
  const keys = [...seen].filter((key) => ![...seen].some((other) => other.startsWith(`${key}.`)));
  return keys.sort();
}

/**
 * The keys validateConfig reads that config.json leaves out on purpose: an option with no "off"
 * value, which ships off by being absent. parallel.stackReadMinutes (the periodic full read that
 * lets a stacked chain grow) was one until config.json came to write it, and so were the five
 * keys of the `preflight` block (the pre-admission) until config.json came to write the block
 * with `enabled: false`. Today: none. A key that config.json comes to write leaves this list:
 * the test below fails until it does.
 */
const NOT_SHIPPED = [];

test("the config-key probe records top-level, nested and optional keys", () => {
  const keys = configKeys();
  // Spot checks of the probe itself: one plain key, one nested, one optional nested.
  for (const key of ["mode", "batch.minSize", "landing.actor"]) assert.ok(keys.includes(key), key);
  assert.ok(!keys.includes("batch"), "a group is not a key");
  // The probe finds real keys, not stray reads: each one is written in the shipped config, which
  // is valid (every config key, optional ones included, is written in config.json, except the
  // ones NOT_SHIPPED names).
  const shipped = JSON.parse(
    readFileSync(new URL("../../../config/merge-queue/config.json", import.meta.url), "utf8")
  );
  assert.deepEqual(validateConfig(shipped).errors, [], "the shipped config is valid");
  const inShipped = (key) =>
    key
      .split(".")
      .reduce(
        (node, part) => (node && Object.hasOwn(node, part) ? node[part] : undefined),
        shipped
      ) !== undefined;
  assert.deepEqual(
    keys.filter((key) => !inShipped(key)),
    NOT_SHIPPED,
    "keys the probe found that the shipped config does not write, against NOT_SHIPPED"
  );
});

test("every event type is in the runbook's event table, and the table names no other", () => {
  const documented = firstCells("Events");
  const missing = EVENT_TYPES.filter((type) => !documented.includes(type));
  assert.deepEqual(missing, [], "event types missing from the runbook's ## Events table");
  const unknown = documented.filter((type) => !EVENT_TYPES.includes(type));
  assert.deepEqual(unknown, [], "rows of ## Events that are not in EVENT_TYPES");
  assert.equal(new Set(documented).size, documented.length, "one row per event type");
});

test("every config key is in the runbook's key table, and the table names no other", () => {
  const keys = configKeys();
  const documented = firstCells("Configuration keys");
  const missing = keys.filter((key) => !documented.includes(key));
  assert.deepEqual(
    missing,
    [],
    "config keys missing from the runbook's ## Configuration keys table"
  );
  const unknown = documented.filter((key) => !keys.includes(key));
  assert.deepEqual(unknown, [], "rows of ## Configuration keys that validateConfig does not read");
  assert.equal(new Set(documented).size, documented.length, "one row per key");
});

test("the rollback section names the config keys the code before them refuses", () => {
  // Rollback: validateConfig refuses a key it does not know, so a key added by a series of pull
  // requests goes back with its code. The sentence that lists them, as one paragraph.
  const text = RUNBOOK.replace(/\s+/g, " ");
  const start = text.indexOf("The keys the latest series of pull requests added are");
  assert.notEqual(start, -1, "the rollback list is in the runbook");
  const sentence = text.slice(start, text.indexOf("refuses each of them", start));
  for (const key of ["snapshotConcurrency", "inFlightSnapshot", "preflight"]) {
    assert.ok(sentence.includes(`\`${key}\``), `${key} is in the rollback list`);
  }
});

test("the pre-admission is in the runbook's tables: both reasons, who waits, and the rollback rows", () => {
  const reasons = ["preflight-pending", "preflight-red"];
  for (const code of reasons) assert.ok(INELIGIBLE_REASONS.includes(code), code);
  const lines = RUNBOOK.split("\n");
  const rowsWith = (text) => lines.filter((line) => line.startsWith("|") && line.includes(text));
  // Eligibility: one rule row names both codes, and the "who" table places each of them.
  const rule = rowsWith("`preflight-pending`, `preflight-red`");
  assert.equal(rule.length, 1, "one rule row of ## Eligibility names both reason codes");
  assert.ok(
    rowsWith("| nobody (it settles by itself)")[0].includes("`preflight-pending`"),
    "preflight-pending waits on nobody"
  );
  assert.ok(rowsWith("| the author ")[0].includes("`preflight-red`"), "preflight-red: the author");
  // Rollback: the two event types the older code refuses, and the two state fields it carries.
  const added = (text) => rowsWith(text).filter((line) => line.split("|").length === 6);
  const events = added("`preflight-red` and `preflight-infra` events");
  assert.equal(events.length, 1, "the rollback row of the two event types");
  assert.ok(events[0].includes("refuses the document"), events[0]);
  const fields = added("`preflight`, `preflightStats`");
  assert.equal(fields.length, 1, "the rollback row of the two state fields");
  // The section the others point to.
  assert.ok(lines.includes("## Preflight (`preflight`)"), "the runbook has a Preflight section");
});

test("the Preflight section quotes the reasons and the why values as the code writes them", () => {
  const start = RUNBOOK.indexOf("\n## Preflight (`preflight`)\n");
  const end = RUNBOOK.indexOf("\n## Configuration keys\n");
  assert.ok(start !== -1 && end > start, "the section is there, before the configuration keys");
  const section = RUNBOOK.slice(start, end).replace(/\s+/g, " ");
  // The reason of each cause of "no verdict", from the table the tick builds them with.
  for (const reason of [
    noVerdictReason.couldNotStart("<cause>"),
    noVerdictReason.inTime("<N>"),
    noVerdictReason.baseNotGreen("<sha12>"),
    noVerdictReason.notComposable("<sha12>", NOT_COMPOSABLE_CAUSES.conflict),
  ]) {
    assert.ok(section.includes(`\`${reason}\``), reason);
  }
  for (const why of Object.values(NOT_COMPOSABLE_CAUSES)) assert.ok(section.includes(why), why);
  // Every value of the `preflight:` line of `why` that is not one of the five statuses.
  for (const value of [
    "preflight: off",
    "preflight: no entry for this head yet",
    "labeled again at <time>: waits for a new run",
    "preflight: red without its base or its commit: it holds nothing",
    "preflight: status <status>, which this version does not read: it holds nothing",
  ]) {
    assert.ok(section.includes(value), value);
  }
  // The older CLI and the events: said for the day the shadow period starts.
  assert.ok(section.includes("`state of <base> is invalid`"), "what an older checkout prints");
  // Health: the wait counts only when no eligible PR waits next to it.
  const health = RUNBOOK.slice(RUNBOOK.indexOf("**Waiting on a preflight.**")).replace(/\s+/g, " ");
  assert.ok(health.startsWith("**Waiting on a preflight.**"));
  assert.ok(health.slice(0, 400).includes("no pause and no eligible PR"), health.slice(0, 400));
});

test("the root hint ships in shadow and its runbook covers state, event and rollback compatibility", () => {
  assert.equal(loadConfig().parallel.rootHint, "shadow");
  const sections = RUNBOOK.split(/^## /m);
  const suspect = sections.findIndex((section) => section.startsWith("Suspect-first order"));
  assert.ok(suspect !== -1 && sections[suspect + 1].startsWith("Root hint (`parallel.rootHint`)"));
  const state = sections.find((section) => section.startsWith("State\n"));
  assert.match(state, /^\| `inFlight\.bisect\.rootHint` +\|/m);
  assert.match(state, /^\| `rootHintStats` +\|/m);
  const rows = RUNBOOK.split("\n").filter((line) => line.startsWith("|"));
  const [event] = rows.filter(
    (line) => line.includes("`root-hint` events") && line.includes("refuses the document")
  );
  assert.ok(event, "older engines refuse the event in stored history");
  assert.ok(
    rows.some(
      (line) =>
        line.includes("`inFlight.bisect.rootHint`, `rootHintStats`") && line.includes("unread")
    )
  );
  const rollback = sections.find((section) => section.startsWith("Cut-over and rollback"));
  assert.match(
    rollback.replace(/\s+/g, " "),
    /remove `parallel\.rootHint` from the config in the same revert/
  );
});

test("the root hint runbook documents parked overflow, idle off and actual merges", () => {
  const [, section] = RUNBOOK.split("## Root hint (`parallel.rootHint`)");
  const rootHint = section.split("\n## ", 1)[0].replace(/\s+/g, " ");
  assert.match(rootHint, /50 check\/path pairs.*1,024 characters.*only an overflow marker/);
  assert.match(rootHint, /overflow.*counts the root red in `reds`/);
  assert.match(rootHint, /only.*joined.*`mergedAfter`.*`merged leftover`/);
  assert.match(rootHint, /Turning it off does not itself write the state/);
  assert.match(rootHint, /`rootHintStats`.*next state save for another reason/);
  assert.match(rootHint, /The queue uses its stored state to decide the metrics period/);
  assert.match(rootHint, /Changing between .* resets the counters/);
  assert.match(
    rootHint,
    /Re-enabling the same mode starts a new period only if the queue saved state while the hint was off/
  );
  assert.match(rootHint, /An idle queue saves at the hourly heartbeat/);
  assert.match(rootHint, /An idle off interval without a save keeps the period and its counters/);
  assert.match(
    rootHint,
    /Shadow uses the annotations the queue already reads to classify the failure/
  );
  assert.match(
    RUNBOOK.replace(/\s+/g, " "),
    /keeps the named PRs in separate segments after a withdrawal when `parallel\.rootHint` is `true` on that tick\. With the hint off or in shadow, the ordinary merge of the leftover segments applies/
  );
});
