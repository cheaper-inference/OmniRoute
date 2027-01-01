// Protection switches read from the environment accept the usual spellings in any letter case.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-switch-spelling-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const NAMES = [
  "PII_REDACTION_ENABLED",
  "PII_RESPONSE_SANITIZATION",
  "CREDENTIAL_REDACTION_ENABLED",
] as const;
for (const name of NAMES) delete process.env[name];

const core = await import("../../src/lib/db/core.ts");
const flags = await import("../../src/shared/utils/featureFlags.ts");
const { PIIMaskerGuardrail } = await import("../../src/lib/guardrails/piiMasker.ts");
const { isPiiSanitizationEnabled } = await import("../../src/lib/piiSanitizer.ts");
const { isCredentialRedactionEnabled } =
  await import("../../src/lib/guardrails/credentialMasker.ts");
const { resolveCredentialGate } = await import("../../src/lib/streamingCredentialTransform.ts");
const { validateWebRuntimeEnv } = await import("../../src/lib/env/runtimeEnv.ts");

test.afterEach(() => {
  for (const name of NAMES) delete process.env[name];
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const ON = ["true", "TRUE", "True", "1", "on", "ON", "yes", " true "];
const OFF = ["false", "FALSE", "0", "off", "no"];

async function maskedText() {
  const result = await new PIIMaskerGuardrail().preCall(
    { messages: [{ role: "user", content: "write to user@example.com" }] },
    {}
  );
  return JSON.stringify(result.modifiedPayload ?? null);
}

async function credentialGateOn() {
  const gate = await resolveCredentialGate({ getSettings: async () => ({}) });
  return gate.credentialRedactionEnabled;
}

test("PII_REDACTION_ENABLED masks the request in every spelling of on", async () => {
  for (const value of ON) {
    process.env.PII_REDACTION_ENABLED = value;
    assert.match(await maskedText(), /REDACTED/, value);
  }
  for (const value of OFF) {
    process.env.PII_REDACTION_ENABLED = value;
    assert.equal(await maskedText(), "null", value);
  }
});

test("PII_RESPONSE_SANITIZATION is on in every spelling of on", () => {
  for (const value of ON) {
    process.env.PII_RESPONSE_SANITIZATION = value;
    assert.equal(isPiiSanitizationEnabled(), true, value);
  }
  for (const value of OFF) {
    process.env.PII_RESPONSE_SANITIZATION = value;
    assert.equal(isPiiSanitizationEnabled(), false, value);
  }
});

test("CREDENTIAL_REDACTION_ENABLED is on in every spelling of on", async () => {
  for (const value of ON) {
    process.env.CREDENTIAL_REDACTION_ENABLED = value;
    assert.equal(await isCredentialRedactionEnabled(), true, value);
    assert.equal(await credentialGateOn(), true, value);
  }
  for (const value of OFF) {
    process.env.CREDENTIAL_REDACTION_ENABLED = value;
    assert.equal(await isCredentialRedactionEnabled(), false, value);
    assert.equal(await credentialGateOn(), false, value);
  }
});

test("an unknown value keeps the default and is named once at start", () => {
  for (const name of NAMES) process.env[name] = "enabled";

  assert.equal(flags.isFeatureFlagEnabled("PII_REDACTION_ENABLED"), false);
  assert.equal(flags.isFeatureFlagEnabled("PII_RESPONSE_SANITIZATION"), false);

  const warned = validateWebRuntimeEnv(process.env)
    .warnings.map((warning) => warning.name)
    .filter((name) => (NAMES as readonly string[]).includes(name));
  assert.deepEqual(warned.sort(), [...NAMES].sort());
});

test("a known or empty value gives no start warning", () => {
  process.env.PII_REDACTION_ENABLED = "ON";
  process.env.PII_RESPONSE_SANITIZATION = "";
  process.env.CREDENTIAL_REDACTION_ENABLED = "False";
  const warned = validateWebRuntimeEnv(process.env).warnings.filter((warning) =>
    (NAMES as readonly string[]).includes(warning.name)
  );
  assert.deepEqual(warned, []);
});
