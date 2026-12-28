import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { GuardrailContext } from "../../src/lib/guardrails/base";

// Every built-in type the PII panel offers must be implemented by the request masker too.
// phone_us, ip_address, ipv6_address, aws_key and api_key_generic used to exist only on the
// response side, so selecting them left the request unchanged. All values are synthetic.
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-test-pii-request-shared-"));
process.env.DATA_DIR = tmpDir;
delete process.env.PII_REDACTION_ENABLED;

const { clearAllFeatureFlagOverrides } = await import("../../src/lib/db/featureFlags.ts");
const { setPiiSettings, clearPiiSettingsCache } = await import("../../src/lib/db/piiSettings.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { PIIMaskerGuardrail } = await import("../../src/lib/guardrails/piiMasker.ts");
const { processPII, PII_PATTERNS } = await import("../../src/shared/utils/inputSanitizer.ts");
const { PII_BUILTIN_TYPES, PII_REQUEST_TYPE_ALIASES } =
  await import("../../src/shared/constants/piiTypes.ts");

const CONTEXT = {} as GuardrailContext;
const EMAIL = "jdoe@example.com";
// Built at runtime so no literal in the file looks like a real credential.
const SAMPLES: Record<string, { value: string; placeholder: string }> = {
  phone_us: { value: "(415) 555-0142", placeholder: "[PHONE_REDACTED]" },
  ip_address: { value: "203.0.113.7", placeholder: "[IP_REDACTED]" },
  ipv6_address: { value: "2001:db8::1", placeholder: "[IP_REDACTED]" },
  aws_key: { value: ["AKIA", "TESTONLY00000000"].join(""), placeholder: "[AWS_KEY_REDACTED]" },
  api_key_generic: {
    value: ["sk", "test0000000000000000000000"].join("-"),
    placeholder: "[API_KEY_REDACTED]",
  },
};

function resetAll() {
  clearAllFeatureFlagOverrides();
  setPiiSettings({ enabledTypes: null, customPatterns: [] });
  clearPiiSettingsCache();
  delete process.env.PII_REDACTION_ENABLED;
}

async function maskRequest(content: string, enabledTypes: string[] | null): Promise<string> {
  process.env.PII_REDACTION_ENABLED = "true";
  setPiiSettings({ enabledTypes });
  clearPiiSettingsCache();
  const body = { messages: [{ role: "user", content }] };
  const result = await new PIIMaskerGuardrail().preCall(body, CONTEXT);
  const masked = (result as { modifiedPayload?: typeof body }).modifiedPayload;
  return masked ? masked.messages[0].content : content;
}

test.after(() => {
  resetDbInstance();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

for (const [type, { value, placeholder }] of Object.entries(SAMPLES)) {
  test(`request masking masks ${type} when it is the selected type`, async () => {
    resetAll();
    try {
      const out = await maskRequest(`value ${value} mail ${EMAIL}`, [type]);
      assert.ok(!out.includes(value), `${type} value must not reach the provider: ${out}`);
      assert.ok(out.includes(placeholder), out);
      assert.ok(out.includes(EMAIL), "email is not selected");
    } finally {
      resetAll();
    }
  });
}

test("request masking with every type (no selection) masks all five and the email", async () => {
  resetAll();
  try {
    const values = Object.values(SAMPLES).map((sample) => sample.value);
    const out = await maskRequest(`mail ${EMAIL} | ${values.join(" | ")}`, null);
    for (const value of values) assert.ok(!out.includes(value), `${value} left in: ${out}`);
    assert.ok(out.includes("[EMAIL_REDACTED]"), out);
  } finally {
    resetAll();
  }
});

test("email-only selection masks the email and leaves the five types alone", async () => {
  resetAll();
  try {
    const values = Object.values(SAMPLES).map((sample) => sample.value);
    const out = await maskRequest(`mail ${EMAIL} | ${values.join(" | ")}`, ["email"]);
    assert.ok(out.includes("[EMAIL_REDACTED]"), out);
    for (const value of values) assert.ok(out.includes(value), `${value} was masked: ${out}`);
  } finally {
    resetAll();
  }
});

test("the reversible vault tokenizes a selected type instead of leaving it", () => {
  const { value } = SAMPLES.phone_us;
  const minted: string[] = [];
  const result = processPII(`call ${value}`, true, {
    enabledTypes: new Set(["phone_us"]),
    tokenize: (type: string, match: string) => {
      minted.push(`${type}:${match}`);
      return "<<PII_PHONE_US_1>>";
    },
  });
  assert.equal(result.text, "call <<PII_PHONE_US_1>>");
  assert.deepEqual(minted, [`phone_us:${value}`]);
});

test("every built-in type the panel offers has a request-side rule", () => {
  const requestTypes = new Set(
    PII_PATTERNS.map((rule: { name: string }) => PII_REQUEST_TYPE_ALIASES[rule.name] ?? rule.name)
  );
  const missing = PII_BUILTIN_TYPES.filter((type) => !requestTypes.has(type));
  assert.deepEqual(missing, []);
});
