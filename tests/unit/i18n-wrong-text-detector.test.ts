// KEA-10562: a locale value that is not a translation but a leftover — the key name turned into
// words, the raw key itself, or an English sentence en.json no longer has. The ratio gate cannot
// see these: the value differs from today's English, so it counts as translated.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  classifyWrongText,
  findWrongText,
  formatWrongTextAdvisory,
  humanizeKeySegment,
  keyShape,
} from "../../scripts/i18n/lib/wrong-text.mjs";
import {
  listWrongTextKeys,
  main,
  parseArgs,
  runWrongTextCheck,
} from "../../scripts/i18n/check-wrong-text.mjs";
import { flattenLeaves } from "../../scripts/i18n/check-translation-ratio.mjs";

const STALE = "Creates a temporary tunnel. URLs change after a restart.";

/** Eight or more locales sharing one English value that en.json no longer has. */
function localesWithSharedValue(count: number, key: string, value: string) {
  const out = new Map<string, Map<string, string>>();
  for (let i = 0; i < count; i += 1) out.set(`l${i}`, flattenLeaves({ [key]: value }));
  return out;
}

test("humanizeKeySegment turns a key segment into the words a placeholder generator writes", () => {
  assert.equal(humanizeKeySegment("codexWeeklyToggleTitle"), "Codex Weekly Toggle Title");
  assert.equal(humanizeKeySegment("apiKeyMgmt"), "Api Key Mgmt");
  assert.equal(humanizeKeySegment("perModelQuotaLabel"), "Per Model Quota Label");
  assert.equal(humanizeKeySegment("content-type"), "Content Type");
  assert.equal(humanizeKeySegment("step2_title"), "Step 2 Title");
});

test("a value equal to the humanized key is flagged when it is not the English value", () => {
  assert.equal(
    classifyWrongText({
      key: "providers.perModelQuotaLabel",
      value: "Per Model Quota Label",
      enValue: "Per-Model Quota",
      sharedLocales: 30,
    }),
    "humanized-key"
  );
});

test("a one-word key is never judged by its humanized form: the word can be a real translation", () => {
  assert.equal(
    classifyWrongText({
      key: "form.name",
      value: "Name",
      enValue: "Display name",
      sharedLocales: 9,
    }),
    null
  );
});

test("a value identical to today's English is left to the ratio gate", () => {
  assert.equal(
    classifyWrongText({
      key: "providers.perModelQuotaLabel",
      value: "Per-Model Quota",
      enValue: "Per-Model Quota",
      sharedLocales: 60,
    }),
    null
  );
});

test("a value equal to the raw identifier-like key is flagged", () => {
  assert.equal(
    classifyWrongText({ key: "common.accountId", value: "accountId", enValue: "Account ID" }),
    "raw-key"
  );
  assert.equal(
    classifyWrongText({
      key: "common.content-type",
      value: "content-type",
      enValue: "Content-Type",
    }),
    "raw-key"
  );
  assert.equal(
    classifyWrongText({ key: "common.email", value: "email", enValue: "Email" }),
    null,
    "a plain lowercase word is a legitimate translation in many locales"
  );
});

test("an English sentence shared by eight or more locales and gone from en.json is stale English", () => {
  const base = { key: "endpoint.notice", value: STALE, enValue: "Creates a Quick Tunnel." };
  assert.equal(classifyWrongText({ ...base, sharedLocales: 8 }), "stale-english");
  assert.equal(classifyWrongText({ ...base, sharedLocales: 7 }), null);
  assert.equal(
    classifyWrongText({ ...base, value: "Proxy MITM", sharedLocales: 20 }),
    null,
    "a short label can be the same real translation in many languages"
  );
  assert.equal(
    classifyWrongText({ ...base, sharedLocales: 3, minSharedLocales: 3 }),
    "stale-english"
  );
});

test("today's English words in another order are a translation, not stale English", () => {
  const ghe = {
    key: "oauthModal.gheUrlLabel",
    enValue: "GitHub Enterprise URL",
    sharedLocales: 12,
  };
  assert.equal(
    classifyWrongText({ ...ghe, value: "URL GitHub Enterprise" }),
    null,
    "fr, pl, ru and nine more put the noun first: a real translation"
  );
  assert.equal(
    classifyWrongText({
      key: "home.showAll",
      value: "Show The Full Dashboard",
      enValue: "Show the full dashboard",
      sharedLocales: 8,
    }),
    "stale-english",
    "the same words in the same order, only recased, are still English"
  );
});

test("findWrongText counts per locale, lists the keys for the wave and skips the allowlist", () => {
  const en = flattenLeaves({
    providers: { perModelQuotaLabel: "Per-Model Quota", cmd: "Install the CLI tool now" },
    common: { accountId: "Account ID", save: "Save" },
    endpoint: { notice: "Creates a Quick Tunnel." },
  });
  const locales = localesWithSharedValue(8, "endpoint.notice", STALE);
  locales.set(
    "pt-BR",
    flattenLeaves({
      providers: { perModelQuotaLabel: "Per Model Quota Label", cmd: "Cmd" },
      common: { accountId: "accountId", save: "__MISSING__:Save" },
      endpoint: { notice: "Cria um túnel." },
    })
  );
  const result = findWrongText(en, locales, { untranslatable: new Set(["providers.cmd"]) });

  assert.deepEqual(result.locales["pt-BR"].counts, {
    "humanized-key": 1,
    "raw-key": 1,
    "stale-english": 0,
    total: 2,
  });
  assert.equal(result.locales.l0.counts["stale-english"], 1);
  assert.deepEqual(result.totals, {
    "humanized-key": 1,
    "raw-key": 1,
    "stale-english": 8,
    total: 10,
    locales: 9,
    keys: 3,
  });
  assert.deepEqual(result.keys["endpoint.notice"], {
    kinds: ["stale-english"],
    locales: ["l0", "l1", "l2", "l3", "l4", "l5", "l6", "l7"],
  });
  assert.equal(result.keys["providers.cmd"], undefined, "allowlisted key");
  assert.equal(result.keys["common.save"], undefined, "a __MISSING__ marker is not wrong text");
});

test("keyShape keeps the humanized form only for multi-word keys and the raw form only for identifiers", () => {
  assert.deepEqual(keyShape("providers.perModelQuotaLabel"), {
    humanized: "Per Model Quota Label",
    raw: "perModelQuotaLabel",
  });
  assert.deepEqual(keyShape("common.email"), { humanized: null, raw: null });
  assert.deepEqual(keyShape("common.content-type"), {
    humanized: "Content Type",
    raw: "content-type",
  });
});

test("the check warns and exits 0 by default, fails only with --strict, and says OK when clean", () => {
  const en = flattenLeaves({ providers: { perModelQuotaLabel: "Per-Model Quota" } });
  const dirty = new Map([
    ["da", flattenLeaves({ providers: { perModelQuotaLabel: "Per Model Quota Label" } })],
  ]);
  const clean = new Map([
    ["da", flattenLeaves({ providers: { perModelQuotaLabel: "Kvote pr. model" } })],
  ]);

  const advisory = runWrongTextCheck({ enFlat: en, localeFlats: dirty });
  assert.equal(advisory.exitCode, 0);
  assert.match(advisory.lines.join("\n"), /WARN da: 1 wrong text/);

  const strict = runWrongTextCheck({ enFlat: en, localeFlats: dirty, strict: true });
  assert.equal(strict.exitCode, 1);
  assert.match(strict.lines.join("\n"), /FAIL da: 1 wrong text/);

  const ok = runWrongTextCheck({ enFlat: en, localeFlats: clean, strict: true });
  assert.equal(ok.exitCode, 0);
  assert.match(ok.lines.join("\n"), /OK — no wrong text in 1 locale/);
});

test("a --locale the catalogs do not have is an error, never a clean verdict", () => {
  const en = flattenLeaves({ providers: { perModelQuotaLabel: "Per-Model Quota" } });
  const flats = new Map([
    ["pt-BR", flattenLeaves({ providers: { perModelQuotaLabel: "Per Model Quota Label" } })],
  ]);
  const typo = runWrongTextCheck({ enFlat: en, localeFlats: flats, strict: true, only: ["pt_BR"] });
  assert.equal(typo.exitCode, 2);
  assert.match(typo.lines.join("\n"), /ERROR .*pt_BR/);
  assert.doesNotMatch(typo.lines.join("\n"), /OK/);

  const empty = runWrongTextCheck({ enFlat: en, localeFlats: flats, only: [] });
  assert.equal(empty.exitCode, 2);

  const known = runWrongTextCheck({ enFlat: en, localeFlats: flats, only: ["pt-BR"] });
  assert.equal(known.exitCode, 0);
  assert.match(known.lines.join("\n"), /WARN pt-BR: 1 wrong text/);
});

test("formatWrongTextAdvisory is one line for the ratio gate, and null on a clean catalog", () => {
  const en = flattenLeaves({ providers: { perModelQuotaLabel: "Per-Model Quota" } });
  const dirty = new Map([
    ["da", flattenLeaves({ providers: { perModelQuotaLabel: "Per Model Quota Label" } })],
  ]);
  const line = formatWrongTextAdvisory(findWrongText(en, dirty));
  assert.ok(line);
  assert.doesNotMatch(line, /\n/);
  assert.match(line, /1 wrong-text cell in 1 locale/);
  assert.match(line, /npm run i18n:check-wrong-text/);
  const clean = new Map([["da", flattenLeaves({ providers: { perModelQuotaLabel: "Kvote" } })]]);
  assert.equal(formatWrongTextAdvisory(findWrongText(en, clean)), null);
});

/** A repo root with config/i18n.json, the allowlist and three catalogs; `ko` has no catalog. */
function makeRoot() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "i18n-wrong-text-"));
  const write = (rel: string, value: unknown) => {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), JSON.stringify(value));
  };
  write("config/i18n.json", {
    locales: [{ code: "en" }, { code: "da" }, { code: "pt-BR" }, { code: "ko" }],
  });
  write("scripts/i18n/untranslatable-keys.json", { keys: ["common.brand"] });
  write("src/i18n/messages/en.json", {
    common: { accountId: "Account ID", brand: "OmniRoute CLI" },
    providers: { perModelQuotaLabel: "Per-Model Quota" },
  });
  write("src/i18n/messages/da.json", {
    common: { accountId: "accountId", brand: "Brand" },
    providers: { perModelQuotaLabel: "Per Model Quota Label" },
  });
  write("src/i18n/messages/pt-BR.json", {
    common: { accountId: "ID da conta", brand: "Brand" },
    providers: { perModelQuotaLabel: "Per Model Quota Label" },
  });
  return root;
}

async function runMain(root: string, ...args: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await main({
    argv: ["node", "check-wrong-text.mjs", ...args],
    root,
    log: (line: string) => out.push(line),
    error: (line: string) => err.push(line),
  });
  return { code, out, err };
}

test("parseArgs reads the mode flags and the locale filter", () => {
  assert.deepEqual(parseArgs(["node", "x", "--strict", "--list", "--locale=pt-BR, ar,"]), {
    strict: true,
    list: true,
    json: false,
    locales: ["pt-BR", "ar"],
  });
  assert.deepEqual(parseArgs(["node", "x", "--json"]), {
    strict: false,
    list: false,
    json: true,
    locales: null,
  });
});

test("the command warns by default and fails with --strict over a repo's catalogs", async () => {
  const root = makeRoot();
  try {
    const advisory = await runMain(root);
    assert.equal(advisory.code, 0);
    assert.deepEqual(advisory.err, []);
    assert.match(advisory.out[0], /WARN da: 2 wrong text \(humanized key 1, raw key 1/);
    assert.match(advisory.out.join("\n"), /WARN pt-BR: 1 wrong text/);
    assert.match(advisory.out.at(-1) ?? "", /2 of 2 locales carry wrong text/);

    const strict = await runMain(root, "--strict");
    assert.equal(strict.code, 1);
    assert.deepEqual(strict.out, []);
    assert.match(strict.err.join("\n"), /FAIL da: 2 wrong text/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("--list prints one tab-separated line per key and --locale narrows it", async () => {
  const root = makeRoot();
  try {
    const all = await runMain(root, "--list");
    assert.equal(all.code, 0);
    assert.deepEqual(all.out, [
      "common.accountId\traw-key\t1\tda",
      "providers.perModelQuotaLabel\thumanized-key\t2\tda,pt-BR",
    ]);
    const pt = await runMain(root, "--list", "--locale=pt-BR");
    assert.deepEqual(pt.out, ["providers.perModelQuotaLabel\thumanized-key\t1\tpt-BR"]);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("--json carries the totals, the entries and the keys; the allowlist is skipped", async () => {
  const root = makeRoot();
  try {
    const run = await runMain(root, "--json", "--locale=da");
    assert.equal(run.code, 0);
    const json = JSON.parse(run.out.join("\n"));
    assert.deepEqual(json.kinds, ["humanized-key", "raw-key", "stale-english"]);
    // The report covers the selected locale only, like the verdict: pt-BR's cell is not counted.
    assert.equal(json.totals.total, 2);
    assert.equal(json.totals.locales, 1);
    assert.deepEqual(json.keys["providers.perModelQuotaLabel"].locales, ["da"]);
    assert.deepEqual(Object.keys(json.locales), ["da"]);
    assert.deepEqual(json.locales.da.entries[0], {
      key: "common.accountId",
      kind: "raw-key",
      value: "accountId",
      en: "Account ID",
    });
    assert.equal(json.keys["common.brand"], undefined);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("listWrongTextKeys drops a key none of the selected locales carries", () => {
  const en = flattenLeaves({ a: { someKey: "Some text" } });
  const result = findWrongText(en, new Map([["da", flattenLeaves({ a: { someKey: "someKey" } })]]));
  assert.deepEqual(listWrongTextKeys(result), ["a.someKey\traw-key\t1\tda"]);
  assert.deepEqual(listWrongTextKeys(result, ["pt-BR"]), []);
});

test("listWrongTextKeys reports only the kinds found in the selected locales", () => {
  const en = flattenLeaves({ common: { accountId: "Account ID" } });
  const result = findWrongText(
    en,
    new Map([
      ["da", flattenLeaves({ common: { accountId: "accountId" } })],
      ["fr", flattenLeaves({ common: { accountId: "Account Id" } })],
    ])
  );
  assert.deepEqual(listWrongTextKeys(result), [
    "common.accountId\traw-key,humanized-key\t2\tda,fr",
  ]);
  assert.deepEqual(listWrongTextKeys(result, ["da"]), ["common.accountId\traw-key\t1\tda"]);
  assert.deepEqual(listWrongTextKeys(result, ["fr"]), ["common.accountId\thumanized-key\t1\tfr"]);
});

test("the command rejects a --locale without a catalog in every output mode", async () => {
  const root = makeRoot();
  try {
    for (const args of [
      ["--strict", "--locale=pt_BR"],
      ["--locale=ko"],
      ["--list", "--locale=xx"],
      ["--json", "--locale=xx"],
    ]) {
      const run = await runMain(root, ...args);
      assert.equal(run.code, 2, args.join(" "));
      assert.deepEqual(run.out, [], args.join(" "));
      assert.match(run.err.join("\n"), /ERROR/, args.join(" "));
    }
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
