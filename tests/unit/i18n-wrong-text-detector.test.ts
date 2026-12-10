// KEA-10562: a locale value that is not a translation but a leftover — the key name turned into
// words, the raw key itself, or an English sentence en.json no longer has. The ratio gate cannot
// see these: the value differs from today's English, so it counts as translated.
import test from "node:test";
import assert from "node:assert/strict";
import {
  classifyWrongText,
  findWrongText,
  formatWrongTextAdvisory,
  humanizeKeySegment,
  keyShape,
} from "../../scripts/i18n/lib/wrong-text.mjs";
import { runWrongTextCheck } from "../../scripts/i18n/check-wrong-text.mjs";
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
