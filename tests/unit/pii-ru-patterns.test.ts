import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { GuardrailContext } from "../../src/lib/guardrails/base";

// Russian PII identifiers (passport_ru, snils_ru, inn_ru, phone_ru, vin):
// strict opt-in pattern table excluded from default `enabledTypes: null` redaction,
// selectable per type or via the "russian" preset, and compatible with the reversible vault.
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-test-pii-ru-"));
process.env.DATA_DIR = tmpDir;
delete process.env.PII_REDACTION_ENABLED;
delete process.env.PII_RESPONSE_SANITIZATION;
delete process.env.PII_RESPONSE_SANITIZATION_MODE;
delete process.env.PII_REVERSIBLE_VAULT_ENABLED;

const { RU_PII_PATTERNS, buildRuPiiRules } = await import("../../src/shared/utils/piiPatterns.ts");
const {
  PII_BUILTIN_TYPES,
  PII_DEFAULT_BUILTIN_TYPES,
  PII_OPT_IN_TYPES,
  PII_TEMPLATES,
  resolveInitialPiiSelection,
  serializePiiSelectionForSave,
} = await import("../../src/shared/constants/piiTypes.ts");
const { updatePiiSettingsSchema } =
  await import("../../src/shared/validation/schemas/piiSettings.ts");
const { setPiiSettings, clearPiiSettingsCache } = await import("../../src/lib/db/piiSettings.ts");
const { clearAllFeatureFlagOverrides } = await import("../../src/lib/db/featureFlags.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { sanitizePII } = await import("../../src/lib/piiSanitizer.ts");
const { createPiiSseTransform } = await import("../../src/lib/streamingPiiTransform.ts");
const { processPII } = await import("../../src/shared/utils/inputSanitizer.ts");
const { PIIMaskerGuardrail } = await import("../../src/lib/guardrails/piiMasker.ts");
const { runWithRequestTokenVault } = await import("../../src/lib/pii/requestTokenVaultScope.ts");
const { getActiveRequestTokenVault } = await import("../../src/lib/pii/tokenVault.ts");
const { buildNonStreamingJsonResponse } =
  await import("../../open-sse/handlers/chatCore/nonStreamingJsonResponse.ts");

const RU_IDS = RU_PII_PATTERNS.map((pattern) => pattern.name);
const RU_LABELS = RU_PII_PATTERNS.map((pattern) => pattern.replacement);
const RU_ENABLED_SET = new Set<string>(RU_IDS);
const CONTEXT = {} as GuardrailContext;

function validate(name: string, value: string, context = ""): boolean {
  const def = RU_PII_PATTERNS.find((pattern) => pattern.name === name);
  assert.ok(def, `unknown pattern ${name}`);
  return def.validate(value, context);
}

function resetAll() {
  clearAllFeatureFlagOverrides();
  setPiiSettings({ enabledTypes: null, customPatterns: [] });
  clearPiiSettingsCache();
  delete process.env.PII_REDACTION_ENABLED;
  delete process.env.PII_RESPONSE_SANITIZATION;
  delete process.env.PII_REVERSIBLE_VAULT_ENABLED;
}

test.after(() => {
  resetAll();
  resetDbInstance();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

const VALID: Array<{ name: string; value: string; context?: string; label: string }> = [
  { name: "phone_ru", value: "+7 999 123-45-67", label: "[RU_PHONE_REDACTED]" },
  { name: "phone_ru", value: "+79991234567", label: "[RU_PHONE_REDACTED]" },
  { name: "phone_ru", value: "8 (999) 123-45-67", label: "[RU_PHONE_REDACTED]" },
  { name: "phone_ru", value: "8-800-555-35-35", label: "[RU_PHONE_REDACTED]" },
  { name: "passport_ru", value: "45 12 123456", label: "[RU_PASSPORT_REDACTED]" },
  {
    name: "passport_ru",
    value: "4512 123456",
    context: "Passport ",
    label: "[RU_PASSPORT_REDACTED]",
  },
  { name: "snils_ru", value: "112-233-445 95", label: "[RU_SNILS_REDACTED]" },
  { name: "snils_ru", value: "087 654 303 00", label: "[RU_SNILS_REDACTED]" },
  { name: "inn_ru", value: "7707083893", label: "[RU_INN_REDACTED]" },
  { name: "inn_ru", value: "500100732259", label: "[RU_INN_REDACTED]" },
  { name: "vin", value: "1HGCM82633A004352", label: "[VIN_REDACTED]" },
  { name: "vin", value: "XTA210990Y2766389", context: "VIN ", label: "[VIN_REDACTED]" },
];

const INVALID: Array<{ name: string; value: string; context?: string }> = [
  { name: "phone_ru", value: "89991234567" }, // bare 11-digit number without separators
  { name: "phone_ru", value: "+7 000 000-00-00" }, // repeated / zero area code
  { name: "phone_ru", value: "8 (012) 345-67-89" }, // invalid leading 0 area code
  { name: "passport_ru", value: "00 12 123456" }, // invalid 00 region series
  { name: "passport_ru", value: "4512 123456" }, // 4+6 digits without passport cue
  { name: "passport_ru", value: "45 12 000000" }, // zero passport number
  { name: "snils_ru", value: "112-233-445 96" }, // mod-101 checksum fails
  { name: "snils_ru", value: "001-001-998 00" }, // below checksum threshold
  { name: "snils_ru", value: "111-111-111 11" }, // repeated digits
  { name: "inn_ru", value: "7707083894" }, // 10-digit checksum fails
  { name: "inn_ru", value: "500100732258" }, // 12-digit checksum fails
  { name: "inn_ru", value: "0007083893" }, // invalid 00 region prefix
  { name: "inn_ru", value: "1760000000" }, // unix timestamp
  { name: "vin", value: "12345678901234567" }, // digits only
  { name: "vin", value: "ABCDEFGHJKLMNPRST" }, // letters only
  { name: "vin", value: "1A2B3C4D5E6F78901" }, // pure hex without VIN cue
  { name: "vin", value: "1HGCM82693A004352" }, // wrong ISO 3779 check digit without cue
];

test("every RU pattern has positive and negative validation cases", () => {
  for (const name of RU_IDS) {
    assert.ok(
      VALID.some((entry) => entry.name === name),
      `${name}: no valid sample`
    );
    assert.ok(
      INVALID.some((entry) => entry.name === name),
      `${name}: no invalid sample`
    );
  }
});

test("validators accept valid RU identifiers and reject invalid checksums/false positives", () => {
  for (const entry of VALID) {
    assert.equal(
      validate(entry.name, entry.value, entry.context),
      true,
      `expected valid: ${entry.name} ${entry.value}`
    );
  }
  for (const entry of INVALID) {
    assert.equal(
      validate(entry.name, entry.value, entry.context),
      false,
      `expected invalid: ${entry.name} ${entry.value}`
    );
  }
});

test("every RU pattern core is bounded, marked optIn, and compiles per call", () => {
  for (const def of RU_PII_PATTERNS) {
    const outsideClasses = def.core.replace(/\[[^\]]*\]/g, "").replace(/\\./g, "");
    assert.ok(!/[*+]/.test(outsideClasses), `${def.name}: unbounded repeat`);
  }
  const first = buildRuPiiRules();
  const second = buildRuPiiRules();
  assert.notEqual(first[0].regex, second[0].regex, "each caller gets its own stateful regex");
  for (const rule of first) {
    assert.equal(rule.optIn, true, `${rule.name} must be marked optIn: true`);
  }
});

// The generic US/BR phone patterns are not part of the Russian opt-in: with the default selection
// they keep hiding any number of their shape, including these two Russian samples.
// Both sanitizers count one detection per rule that matches, even when two rules match the same
// digits. "7707083893" has both shapes on the request side; the response-side phone_br needs a
// Brazilian subscriber number (9xxxx or 2xxx to 5xxx), so only phone_us counts there.
const HIDDEN_AS_GENERIC_PHONE: Record<
  string,
  { text: string; request: string[]; response: string[] }
> = {
  "+79991234567": { text: "+[PHONE_REDACTED]", request: ["phone_br"], response: ["phone_br"] },
  "7707083893": {
    text: "[PHONE_REDACTED]",
    request: ["phone_us", "phone_br"],
    response: ["phone_us"],
  },
};

test("Scenario A1: default enabledTypes=null leaves RU PII untouched and preserves US/BR priority", async () => {
  resetAll();
  process.env.PII_REDACTION_ENABLED = "true";
  process.env.PII_RESPONSE_SANITIZATION = "true";
  try {
    // Zero RU rules or labels fire when RU types are disabled. Samples that do not have the shape
    // of a US/BR phone number remain byte-identical.
    for (const entry of VALID) {
      const input = `${entry.context ?? "id: "}${entry.value} end`;
      const generic = HIDDEN_AS_GENERIC_PHONE[entry.value];
      const expected = generic ? input.replace(entry.value, generic.text) : input;
      const req = processPII(input, true);
      assert.equal(req.text, expected, `default request masker: ${entry.name}`);
      assert.deepEqual(
        req.detections,
        (generic?.request ?? []).map((type) => ({ type, count: 1 })),
        `request: ${entry.name}`
      );

      const res = sanitizePII(input);
      assert.equal(res.text, expected, `default response sanitizer: ${entry.name}`);
      assert.deepEqual(
        res.detections.map(({ pattern, count }) => ({ pattern, count })),
        (generic?.response ?? []).map((pattern) => ({ pattern, count: 1 })),
        `response: ${entry.name}`
      );
    }

    for (const entry of VALID) {
      const input = `${entry.context ?? "id: "}${entry.value} end`;
      const req = processPII(input, true);
      const res = sanitizePII(input);
      for (const label of RU_LABELS) {
        assert.ok(!req.text.includes(label), `default request emitted RU label ${label}`);
        assert.ok(!res.text.includes(label), `default response emitted RU label ${label}`);
      }
      for (const d of req.detections) assert.ok(!RU_IDS.includes(d.type), d.type);
      for (const d of res.detections) assert.ok(!RU_IDS.includes(d.pattern), d.pattern);
    }

    const guardrailRes = await new PIIMaskerGuardrail().preCall(
      {
        messages: [
          {
            role: "user",
            content:
              "RU +7 999 123-45-67 passport 45 12 123456 SNILS 112-233-445 95 INN 500100732259 VIN 1HGCM82633A004352",
          },
        ],
      },
      CONTEXT
    );
    assert.equal(
      (guardrailRes as { modifiedPayload?: unknown }).modifiedPayload,
      undefined,
      "guardrail must leave RU PII untouched when enabledTypes is null"
    );

    // US/BR phone and CPF keep their original labels without interference.
    const usBrInput = "BR (11) 98765-4321 CPF 529.982.247-25 US +1 415-555-0199";
    const reqUsBr = processPII(usBrInput, true);
    assert.ok(reqUsBr.text.includes("[PHONE_REDACTED]"));
    assert.ok(reqUsBr.text.includes("[CPF_REDACTED]"));
    for (const label of RU_LABELS) assert.ok(!reqUsBr.text.includes(label));

    const resUsBr = sanitizePII(usBrInput);
    assert.ok(resUsBr.text.includes("[PHONE_REDACTED]"));
    assert.ok(resUsBr.text.includes("[CPF_REDACTED]"));
    for (const label of RU_LABELS) assert.ok(!resUsBr.text.includes(label));

    // When all 28 types ("full") are explicitly enabled, a valid bare 10-digit INN keeps its own label.
    const fullSet = new Set<string>(PII_BUILTIN_TYPES);
    const reqFull = processPII("7707083893", true, { enabledTypes: fullSet });
    assert.equal(reqFull.text, "[RU_INN_REDACTED]");
    setPiiSettings({ enabledTypes: [...PII_BUILTIN_TYPES], customPatterns: [] });
    clearPiiSettingsCache();
    const resFull = sanitizePII("7707083893");
    assert.equal(resFull.text, "[RU_INN_REDACTED]");
  } finally {
    resetAll();
  }
});

test("Scenario A2: explicit opt-in redacts all 5 RU types with RU labels on both sanitizers", () => {
  resetAll();
  process.env.PII_RESPONSE_SANITIZATION = "true";
  try {
    setPiiSettings({ enabledTypes: [...RU_IDS], customPatterns: [] });
    clearPiiSettingsCache();

    for (const entry of VALID) {
      const input = `${entry.context ?? "id: "}${entry.value} end`;
      const req = processPII(input, true, { enabledTypes: RU_ENABLED_SET });
      assert.ok(req.text.includes(entry.label), `request ${entry.name}: ${req.text}`);
      assert.ok(!req.text.includes(entry.value), `request leaked ${entry.value}`);
      assert.ok(
        req.detections.some((d) => d.type === entry.name),
        `request ${entry.name} not counted`
      );

      const res = sanitizePII(input);
      assert.ok(res.text.includes(entry.label), `response ${entry.name}: ${res.text}`);
      assert.ok(!res.text.includes(entry.value), `response leaked ${entry.value}`);
      assert.ok(
        res.detections.some((d) => d.pattern === entry.name),
        `response ${entry.name} not counted`
      );
    }
  } finally {
    resetAll();
  }
});

test("invalid checksums and ordinary numbers/IDs are left untouched even when RU types are enabled", () => {
  resetAll();
  const falsePositives = [
    "Order 89991234567, timestamp 1760000000, build 2026 123456, sha 1A2B3C4D5E6F78901.",
    "Bad SNILS 112-233-445 96, bad INN 7707083894, bad 12-INN 500100732258, bad passport 00 12 123456.",
  ];
  process.env.PII_RESPONSE_SANITIZATION = "true";
  try {
    setPiiSettings({ enabledTypes: [...RU_IDS], customPatterns: [] });
    clearPiiSettingsCache();

    for (const input of falsePositives) {
      const req = processPII(input, true, { enabledTypes: RU_ENABLED_SET });
      const res = sanitizePII(input);
      for (const label of RU_LABELS) {
        assert.ok(!req.text.includes(label), `request false positive ${label}: ${req.text}`);
        assert.ok(!res.text.includes(label), `response false positive ${label}: ${res.text}`);
      }
      for (const d of req.detections) assert.ok(!RU_IDS.includes(d.type), d.type);
      for (const d of res.detections) assert.ok(!RU_IDS.includes(d.pattern), d.pattern);
    }
  } finally {
    resetAll();
  }
});

test("Scenario A3: catalog split, schema, russian template, i18n, and PiiMaskingCard default/save semantics", () => {
  assert.equal(PII_DEFAULT_BUILTIN_TYPES.length, 23);
  assert.equal(PII_OPT_IN_TYPES.length, 5);
  assert.equal(PII_BUILTIN_TYPES.length, 28);
  for (const id of RU_IDS) {
    assert.ok(
      !(PII_DEFAULT_BUILTIN_TYPES as readonly string[]).includes(id),
      `${id} must not be in default types`
    );
    assert.ok(
      (PII_OPT_IN_TYPES as readonly string[]).includes(id),
      `${id} missing from opt-in types`
    );
    assert.ok((PII_BUILTIN_TYPES as readonly string[]).includes(id), `${id} missing from catalog`);
  }

  const parsed = updatePiiSettingsSchema.safeParse({ enabledTypes: [...RU_IDS] });
  assert.equal(parsed.success, true, "settings schema accepts RU ids");

  const russianTpl = PII_TEMPLATES.find((tpl) => tpl.id === "russian");
  assert.ok(russianTpl, "russian template exists");
  assert.deepEqual(russianTpl.types, [
    "email",
    "passport_ru",
    "snils_ru",
    "inn_ru",
    "phone_ru",
    "vin",
  ]);

  const messages = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "src/i18n/messages/en.json"), "utf8")
  );
  for (const id of PII_BUILTIN_TYPES) {
    assert.equal(typeof messages.settings.piiMasking.types[id], "string", `en.json types.${id}`);
  }
  assert.equal(typeof messages.settings.piiMasking.template.russian, "string");

  // PiiMaskingCard initial/apply state when GET returns enabledTypes: null
  const initial = resolveInitialPiiSelection(null);
  assert.deepEqual(initial, [...PII_DEFAULT_BUILTIN_TYPES]);
  for (const id of RU_IDS) {
    assert.equal(initial.includes(id), false, `${id} must start unchecked`);
  }

  // Saving default selection collapses to null; checking any RU type or clicking russian/full sends explicit array
  assert.equal(serializePiiSelectionForSave(initial), null);
  assert.deepEqual(serializePiiSelectionForSave([...PII_BUILTIN_TYPES]), [...PII_BUILTIN_TYPES]);
  assert.deepEqual(serializePiiSelectionForSave(russianTpl.types), [...russianTpl.types]);
  assert.deepEqual(serializePiiSelectionForSave([...PII_DEFAULT_BUILTIN_TYPES, "phone_ru"]), [
    ...PII_DEFAULT_BUILTIN_TYPES,
    "phone_ru",
  ]);

  // Per-type selection runs only the chosen RU type
  resetAll();
  process.env.PII_RESPONSE_SANITIZATION = "true";
  try {
    const text = "SNILS 112-233-445 95 and INN 7707083893";
    setPiiSettings({ enabledTypes: ["snils_ru"], customPatterns: [] });
    clearPiiSettingsCache();
    const onlySnils = sanitizePII(text);
    assert.ok(onlySnils.text.includes("[RU_SNILS_REDACTED]"));
    assert.ok(onlySnils.text.includes("7707083893"), "deselected inn_ru stays untouched");

    const reqOnlyInn = processPII(text, true, { enabledTypes: new Set(["inn_ru"]) });
    assert.ok(reqOnlyInn.text.includes("112-233-445 95"), "deselected snils_ru stays untouched");
    assert.ok(reqOnlyInn.text.includes("[RU_INN_REDACTED]"));
  } finally {
    resetAll();
  }
});

test("reversible PII vault round-trips RU identifiers end-to-end when opted in", async () => {
  resetAll();
  process.env.PII_REDACTION_ENABLED = "true";
  process.env.PII_REVERSIBLE_VAULT_ENABLED = "true";
  const russianTpl = PII_TEMPLATES.find((tpl) => tpl.id === "russian")!;
  setPiiSettings({ enabledTypes: [...russianTpl.types], customPatterns: [] });
  clearPiiSettingsCache();

  const prompt =
    "Call +7 999 123-45-67, passport 45 12 123456, SNILS 112-233-445 95, INN 7707083893, VIN 1HGCM82633A004352";

  try {
    const response = await runWithRequestTokenVault(
      async () => {
        const result = await new PIIMaskerGuardrail().preCall(
          { messages: [{ role: "user", content: prompt }] },
          { tokenVault: getActiveRequestTokenVault() ?? null }
        );
        const masked = (result.modifiedPayload as { messages: Array<{ content: string }> })
          .messages[0].content;

        assert.ok(!masked.includes("+7 999 123-45-67"));
        assert.ok(!masked.includes("45 12 123456"));
        assert.ok(!masked.includes("112-233-445 95"));
        assert.ok(!masked.includes("7707083893"));
        assert.ok(!masked.includes("1HGCM82633A004352"));
        assert.match(masked, /<<PII_PHONE_RU_[A-Z]{8}_\d+>>/);
        assert.match(masked, /<<PII_PASSPORT_RU_[A-Z]{8}_\d+>>/);
        assert.match(masked, /<<PII_SNILS_RU_[A-Z]{8}_\d+>>/);
        assert.match(masked, /<<PII_INN_RU_[A-Z]{8}_\d+>>/);
        assert.match(masked, /<<PII_VIN_[A-Z]{8}_\d+>>/);

        return buildNonStreamingJsonResponse(
          {
            id: "ru-vault-1",
            choices: [{ index: 0, message: { role: "assistant", content: masked } }],
          },
          { "Content-Type": "application/json" }
        );
      },
      { log: { warn() {} } }
    );

    const body = JSON.parse(await response.text()) as {
      choices: Array<{ message: { content: string } }>;
    };
    assert.equal(body.choices[0].message.content, prompt);
  } finally {
    resetAll();
  }
});

test("VIN supports Cyrillic context cues and lowercase values on both sanitizers", () => {
  resetAll();
  assert.equal(validate("vin", "XTA21099AY2766389", ""), false);
  assert.equal(validate("vin", "XTA21099AY2766389", "кузов: "), true);
  assert.equal(validate("vin", "1hgcm82633a004352", ""), true);
  assert.equal(validate("vin", "xta21099ay2766389", "кузов: "), true);
  assert.equal(validate("passport_ru", "4512 123456", "паспорт: "), true);
  assert.equal(validate("passport_ru", "4512 123456", "непаспорт: "), false);

  process.env.PII_RESPONSE_SANITIZATION = "true";
  try {
    setPiiSettings({ enabledTypes: ["vin"], customPatterns: [] });
    clearPiiSettingsCache();

    const cases = [
      { input: "кузов: XTA21099AY2766389", raw: "XTA21099AY2766389" },
      { input: "1hgcm82633a004352", raw: "1hgcm82633a004352" },
      { input: "кузов: xta21099ay2766389", raw: "xta21099ay2766389" },
    ];

    for (const { input, raw } of cases) {
      const req = processPII(input, true, { enabledTypes: new Set(["vin"]) });
      assert.ok(req.text.includes("[VIN_REDACTED]"), `request failed for ${input}: ${req.text}`);
      assert.ok(!req.text.includes(raw), `request leaked ${raw}`);

      const res = sanitizePII(input);
      assert.ok(res.text.includes("[VIN_REDACTED]"), `response failed for ${input}: ${res.text}`);
      assert.ok(!res.text.includes(raw), `response leaked ${raw}`);
    }
  } finally {
    resetAll();
  }
});

test("Russian types reject bare IDs, URLs, paths, and log filenames while US/BR phones keep working", () => {
  resetAll();
  process.env.PII_RESPONSE_SANITIZATION = "true";
  try {
    const nonPhones = [
      JSON.stringify({ created: 1766458000, user_id: 2345678901, port: 8080, day: 20261223 }),
      "2125551234",
      "32616542315",
      "Закупка № 32616542315",
      "https://zakupki.gov.ru/epz/order/notice/ea20/view/common-info.html?regNumber=32616542315",
      "https://zakupki.gov.ru/.../32616542315",
      "out-1764000000-123.log",
      "/var/log/out-1764000000-123.log",
      "https://example.com/call/+1-415-555-0199",
    ];
    setPiiSettings({ enabledTypes: [...RU_IDS], customPatterns: [] });
    clearPiiSettingsCache();
    for (const sample of nonPhones) {
      const req = processPII(sample, true, { enabledTypes: RU_ENABLED_SET });
      assert.equal(req.text, sample, `request must not redact non-phone: ${sample}`);
      assert.equal(req.detections.length, 0, `request must not detect non-phone: ${sample}`);

      const res = sanitizePII(sample);
      assert.equal(res.text, sample, `response must not redact non-phone: ${sample}`);
      assert.equal(res.detections.length, 0, `response must not detect non-phone: ${sample}`);
    }

    // Real formatted US/BR phones still redact as [PHONE_REDACTED]
    setPiiSettings({ enabledTypes: null, customPatterns: [] });
    clearPiiSettingsCache();
    const resUs = sanitizePII("Call +1 (415) 555-0199");
    assert.equal(resUs.text, "Call [PHONE_REDACTED]");

    const reqBr = processPII("Call +55 11 98765-4321", true);
    assert.ok(reqBr.text.includes("[PHONE_REDACTED]"), reqBr.text);
    const resBr = sanitizePII("Call +55 11 98765-4321");
    assert.equal(resBr.text, "Call [PHONE_REDACTED]");

    // Bare digits with explicit phone context cue still redact
    for (const sample of [
      JSON.stringify({ phone: 2125551234 }),
      JSON.stringify({ payload: JSON.stringify({ phone: 2125551234 }) }),
      "'phone':2125551234",
      '"телефон":2125551234',
    ]) {
      const expected = sample.replace("2125551234", "[PHONE_REDACTED]");
      assert.equal(processPII(sample, true).text, expected);
      assert.equal(sanitizePII(sample).text, expected);
    }

    const reqCue = processPII("phone: 21987654321", true);
    assert.equal(reqCue.text, "phone: [PHONE_REDACTED]");
    const resCue = sanitizePII("phone: 4155550199");
    assert.equal(resCue.text, "phone: [PHONE_REDACTED]");

    // RU phone stays untouched when RU opt-in is off, and redacts as [RU_PHONE_REDACTED] when opted in
    const ruPhone = "+7 (999) 123-45-67";
    assert.equal(processPII(ruPhone, true).text, ruPhone);
    assert.equal(sanitizePII(ruPhone).text, ruPhone);

    setPiiSettings({ enabledTypes: ["phone_ru"], customPatterns: [] });
    clearPiiSettingsCache();
    assert.equal(
      processPII(ruPhone, true, { enabledTypes: new Set(["phone_ru"]) }).text,
      "[RU_PHONE_REDACTED]"
    );
    assert.equal(sanitizePII(ruPhone).text, "[RU_PHONE_REDACTED]");
  } finally {
    resetAll();
  }
});

const GENERIC_PHONES = ["phone_us", "phone_br"];
const UNFORMATTED_PHONES = [
  "11987654321",
  "telefone: 11987654321",
  "celular 11987654321",
  JSON.stringify({ phone: "11987654321" }),
];

test("US/BR phones stay hidden without a separator or a known cue, with or without Russian types", () => {
  resetAll();
  process.env.PII_RESPONSE_SANITIZATION = "true";
  try {
    // Only the two phone types: the label is the phone one.
    setPiiSettings({ enabledTypes: GENERIC_PHONES, customPatterns: [] });
    clearPiiSettingsCache();
    for (const sample of UNFORMATTED_PHONES) {
      const expected = sample.replace("11987654321", "[PHONE_REDACTED]");
      const req = processPII(sample, true, { enabledTypes: new Set(GENERIC_PHONES) });
      assert.equal(req.text, expected, `request: ${sample}`);
      assert.equal(sanitizePII(sample).text, expected, `response: ${sample}`);
    }

    // Default selection (no Russian type) and every type on. This number also passes the German
    // tax ID checksum, so only the absence of the number is asserted here.
    for (const enabledTypes of [null, [...PII_BUILTIN_TYPES]]) {
      setPiiSettings({ enabledTypes, customPatterns: [] });
      clearPiiSettingsCache();
      const requestTypes = enabledTypes ? new Set<string>(enabledTypes) : null;
      for (const sample of UNFORMATTED_PHONES) {
        const req = processPII(sample, true, { enabledTypes: requestTypes });
        assert.ok(!req.text.includes("11987654321"), `request leaked: ${req.text}`);
        const res = sanitizePII(sample);
        assert.ok(!res.text.includes("11987654321"), `response leaked: ${res.text}`);
      }
      const req = processPII("Tel/Fax:(11) 3456-7890", true, { enabledTypes: requestTypes });
      assert.equal(req.text, "Tel/Fax:([PHONE_REDACTED]");
      assert.equal(sanitizePII("Tel/Fax:(11) 3456-7890").text, "Tel/Fax:[PHONE_REDACTED]");
    }
  } finally {
    resetAll();
  }
});

test("overlapping matches keep their label unless a Russian type took part", () => {
  resetAll();
  process.env.PII_RESPONSE_SANITIZATION = "true";
  try {
    // No Russian type: a phone inside an email address keeps the phone label, as before.
    assert.equal(sanitizePII("a.415-555-0199@example.com").text, "[PHONE_REDACTED]");

    // phone_br also matches the digits after "+". The Russian label wins once phone_ru is on.
    const enabledTypes = ["phone_ru", "phone_br"];
    setPiiSettings({ enabledTypes, customPatterns: [] });
    clearPiiSettingsCache();
    const req = processPII("+79991234567", true, { enabledTypes: new Set(enabledTypes) });
    assert.equal(req.text, "[RU_PHONE_REDACTED]");
    assert.equal(sanitizePII("+79991234567").text, "[RU_PHONE_REDACTED]");
  } finally {
    resetAll();
  }
});

/** The text a client reads when the answer arrives in pieces of `size` characters. */
async function streamAnswer(answer: string, size: number): Promise<string> {
  const frames: object[] = [];
  for (let i = 0; i < answer.length; i += size) {
    frames.push({ choices: [{ index: 0, delta: { content: answer.slice(i, i + size) } }] });
  }
  frames.push({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] });
  const encoder = new TextEncoder();
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const frame of frames) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(frame)}\n\n`));
      }
      controller.close();
    },
  });
  const body = await new Response(source.pipeThrough(createPiiSseTransform())).text();
  return body
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map(
      (line) => JSON.parse(line.slice(6)) as { choices?: Array<{ delta?: { content?: string } }> }
    )
    .map((frame) => frame.choices?.[0]?.delta?.content ?? "")
    .join("");
}

const STREAM_FILLER = "plain words of the answer ".repeat(12);

async function assertStreamMatches(sample: string, masked: string, note: string) {
  const answer = `${STREAM_FILLER}${sample} ${STREAM_FILLER}`;
  const expected = `${STREAM_FILLER}${masked} ${STREAM_FILLER}`;
  assert.equal(sanitizePII(answer).text, expected, `whole answer, ${note}`);
  for (const size of [1, 3, 7, 40]) {
    assert.equal(await streamAnswer(answer, size), expected, `pieces of ${size}, ${note}`);
  }
}

test("a Russian identifier split between pieces of a stream is masked as in a whole answer", async () => {
  resetAll();
  process.env.PII_RESPONSE_SANITIZATION = "true";
  try {
    setPiiSettings({ enabledTypes: [...RU_IDS], customPatterns: [] });
    clearPiiSettingsCache();
    for (const { name, value, context = "id: ", label } of VALID) {
      await assertStreamMatches(`${context}${value}`, `${context}${label}`, `${name} ${value}`);
    }

    // phone_br matches the digits after "+" too: the Russian label wins in a stream as well.
    setPiiSettings({ enabledTypes: ["phone_ru", "phone_br"], customPatterns: [] });
    clearPiiSettingsCache();
    await assertStreamMatches("+79991234567", "[RU_PHONE_REDACTED]", "phone_ru over phone_br");
  } finally {
    resetAll();
  }
});

test("with no Russian type on, a stream keeps the US/BR phone labels and the Russian samples", async () => {
  resetAll();
  process.env.PII_RESPONSE_SANITIZATION = "true";
  try {
    for (const { name, value, context = "id: " } of VALID) {
      const masked = HIDDEN_AS_GENERIC_PHONE[value]?.text ?? value;
      await assertStreamMatches(`${context}${value}`, `${context}${masked}`, `${name} ${value}`);
    }
    for (const sample of ["+1 (415) 555-0199", "+55 11 98765-4321", "a.415-555-0199@example.com"]) {
      await assertStreamMatches(sample, "[PHONE_REDACTED]", sample);
    }
  } finally {
    resetAll();
  }
});
