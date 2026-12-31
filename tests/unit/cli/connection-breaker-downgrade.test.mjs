import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";

import {
  CONNECTION_BREAKER_MIGRATION_NAME as NAME,
  CONNECTION_BREAKER_MIGRATION_VERSION as VERSION,
  reverseConnectionBreakerKeys,
} from "../../../bin/cli/connectionBreakerDowngrade.mjs";

function key(provider, id) {
  const field = (s) => Buffer.from(s, "utf16le").toString("base64url");
  return `v2:conn:u16:${field(provider)}:${field(id)}`;
}

function fixture(t, marker = NAME) {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  db.exec(`
    CREATE TABLE _omniroute_migrations (version TEXT PRIMARY KEY, name TEXT NOT NULL);
    CREATE TABLE domain_circuit_breakers (
      name TEXT PRIMARY KEY, state TEXT NOT NULL, failure_count INTEGER, last_failure_time INTEGER, options TEXT
    );
    CREATE TABLE provider_connections (id TEXT PRIMARY KEY, provider TEXT NOT NULL);
    CREATE TABLE provider_nodes (id TEXT PRIMARY KEY);
  `);
  if (marker) db.prepare("INSERT INTO _omniroute_migrations VALUES (?, ?)").run(VERSION, marker);
  return db;
}

function add(db, name, state = "OPEN") {
  db.prepare("INSERT INTO domain_circuit_breakers VALUES (?, ?, 5, 19, '{\"raw\":true}')").run(
    name,
    state
  );
}

function state(db) {
  return {
    rows: db.prepare("SELECT * FROM domain_circuit_breakers ORDER BY name").all(),
    ledger: db.prepare("SELECT * FROM _omniroute_migrations ORDER BY version").all(),
  };
}

const verified = { allowVersionPair: true, targetVersion: "3.8.56" };

test("reverse converts current v2 OPEN and exact metadata; one-time marker clears with it", (t) => {
  const db = fixture(t);
  add(db, key("openai", "  exact ±  "));
  add(db, key("openai", "after-upgrade"));
  add(db, "openai", "CLOSED");
  add(db, "v2:conn:u16:custom-name", "OPEN");
  db.prepare("INSERT INTO provider_nodes VALUES (?)").run("v2:conn:u16:custom-name");
  db.prepare("INSERT INTO _omniroute_migrations VALUES ('001','baseline')").run();
  const before = state(db);
  assert.deepEqual(reverseConnectionBreakerKeys(db, verified), { status: "reversed", rows: 2 });
  const after = state(db);
  assert.deepEqual(
    after.rows.filter(({ name }) => name.includes("::conn::")),
    [
      {
        ...before.rows.find((r) => r.name === key("openai", "  exact ±  ")),
        name: "openai::conn::  exact ±  ",
      },
      {
        ...before.rows.find((r) => r.name === key("openai", "after-upgrade")),
        name: "openai::conn::after-upgrade",
      },
    ].map((row) => Object.assign(Object.create(null), row))
  );
  assert.equal(after.ledger.length, 1);
  assert.equal(after.ledger[0].version, "001");
  assert.equal(after.rows.find((r) => r.name === "openai")?.state, "CLOSED");
  assert.equal(after.rows.find((r) => r.name === "v2:conn:u16:custom-name")?.state, "OPEN");
  assert.deepEqual(reverseConnectionBreakerKeys(db, verified), { status: "not-applied", rows: 0 });
});

test("not-applied requires that no unattributed v2 rows exist and wrong marker fails", (t) => {
  const db = fixture(t, null);
  assert.deepEqual(reverseConnectionBreakerKeys(db, verified), { status: "not-applied", rows: 0 });
  add(db, key("openai", "account"));
  assert.throws(() => reverseConnectionBreakerKeys(db, verified), /Unversioned/);
  db.prepare("INSERT INTO _omniroute_migrations VALUES (?, 'foreign_schema')").run(VERSION);
  assert.throws(() => reverseConnectionBreakerKeys(db, verified), /Unexpected.*marker/);
});

test("unsupported version pair and schema are refused before rewriting state", (t) => {
  const db = fixture(t);
  add(db, key("a", "b"));
  const before = state(db);
  assert.throws(() => reverseConnectionBreakerKeys(db), /Unverified/);
  assert.deepEqual(state(db), before);
  db.exec("DROP TABLE provider_nodes; CREATE VIEW provider_nodes AS SELECT 'a' AS id");
  assert.throws(() => reverseConnectionBreakerKeys(db, verified), /schema/);
  assert.deepEqual(state(db), before);
});

for (const [label, decorate, error] of [
  ["a remaining old key", (db) => add(db, "openai::conn::account"), /overwrite/],
  [
    "provider target ownership",
    (db) => {
      db.prepare("INSERT INTO provider_nodes VALUES ('openai::conn::account')").run();
    },
    /overwrite/,
  ],
  [
    "provider source ownership",
    (db) => {
      db.prepare("INSERT INTO provider_connections VALUES ('other', ?)").run(
        key("openai", "account")
      );
    },
    /source also belongs/,
  ],
  [
    "two v2 keys need the same old key",
    (db) => {
      add(db, key("a", "b::conn::c"));
      add(db, key("a::conn::b", "c"));
    },
    /overwrite/,
  ],
  [
    "unpersisted live split would share the old name",
    (db) => {
      add(db, key("a", "b::conn::c"));
      db.prepare("INSERT INTO provider_connections VALUES ('c', 'a::conn::b')").run();
    },
    /ambiguous legacy owner/,
  ],
  ["noncanonical v2 packed field", (db) => add(db, "v2:conn:u16:A:A"), /Invalid v2/],
  [
    "isolated surrogate in a valid v2 key",
    (db) => add(db, key("a", "\uD800")),
    /cannot be represented/,
  ],
  ["embedded NUL in a valid v2 key", (db) => add(db, key("a", "nul\0id")), /cannot be represented/],
]) {
  test(`refuses ${label} without committing any rename or deleting the marker`, (t) => {
    const db = fixture(t);
    add(db, key("openai", "account"));
    decorate(db);
    const before = state(db);
    assert.throws(() => reverseConnectionBreakerKeys(db, verified), error);
    assert.deepEqual(state(db), before);
  });
}

test("a SQLite error while clearing the ledger rolls back already-run renames", (t) => {
  const db = fixture(t);
  add(db, key("openai", "known"));
  db.exec(`
    CREATE TRIGGER refuse_ledger_delete BEFORE DELETE ON _omniroute_migrations
    BEGIN SELECT RAISE(ABORT, 'forced ledger failure'); END
  `);
  const before = state(db);
  assert.throws(() => reverseConnectionBreakerKeys(db, verified), /forced ledger failure/);
  assert.deepEqual(state(db), before);
});

test("rollback retains the newer ledger rows shared by both adjacent releases", (t) => {
  const db = fixture(t);
  const shared = [
    ["20261216183000", "persistent_responses"],
    ["20261217172717", "retire_logfare_provider"],
    ["20261219020800", "usage_account_label_latest"],
    ["20261219162617", "retire_tencent_aistudio_web"],
    ["20261221123643", "retire_tinycms_web"],
  ];
  const insert = db.prepare("INSERT INTO _omniroute_migrations VALUES (?, ?)");
  for (const pair of shared) insert.run(...pair);
  add(db, key("openai", "loaded"));
  const before = state(db);
  assert.throws(
    () => reverseConnectionBreakerKeys(db, { ...verified, targetVersion: "3.8.55" }),
    /later migration/
  );
  assert.deepEqual(state(db), before);
  reverseConnectionBreakerKeys(db, verified);
  const after = state(db);
  assert.deepEqual(
    after.ledger.map((row) => [row.version, row.name]),
    shared
  );
  assert.equal(after.rows[0].name, "openai::conn::loaded");
  assert.equal(after.rows[0].state, "OPEN");
});

test("a different migration at a shared timestamp must still block rollback", (t) => {
  const db = fixture(t);
  db.prepare("INSERT INTO _omniroute_migrations VALUES ('20261216183000', 'different')").run();
  const before = state(db);
  assert.throws(() => reverseConnectionBreakerKeys(db, verified), /later migration/);
  assert.deepEqual(state(db), before);
});

test("a later data migration blocks the reverse transaction", (t) => {
  const db = fixture(t);
  add(db, key("openai", "still-open"));
  db.prepare("INSERT INTO _omniroute_migrations VALUES ('20261216152101', 'later_data')").run();
  const before = state(db);
  assert.throws(() => reverseConnectionBreakerKeys(db, verified), /later migration/);
  assert.deepEqual(state(db), before);
});
