import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// protectPayloadForLog runs on every request body several times per request
// (pending-request tracker, call log). With response PII sanitization off,
// which is the default, the PII pass must not rebuild the payload at all.
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-test-pii-walk-"));
process.env.DATA_DIR = tmpDir;
delete process.env.PII_RESPONSE_SANITIZATION;
delete process.env.PII_RESPONSE_SANITIZATION_MODE;

const { clearAllFeatureFlagOverrides } = await import("../../src/lib/db/featureFlags.ts");
const {
  sanitizePayloadPII,
  sanitizePayloadPIIAsync,
  protectPayloadForLog,
  protectPayloadForLogAsync,
  protectRequestBodyForLogAsync,
  protectErrorPayloadForLogAsync,
} = await import("../../src/lib/logPayloads.ts");
const { sanitizePII, sanitizePIIAsync } = await import("../../src/lib/piiSanitizer.ts");

const body = {
  model: "test-model",
  messages: [
    { role: "user", content: [{ type: "text", text: "mail me at jane.doe@example.com" }] },
  ],
  authorization: "Bearer secret-token-value",
};

test("payload PII pass", async (t) => {
  await t.test("returns the payload untouched by reference when sanitization is off", () => {
    clearAllFeatureFlagOverrides();
    assert.strictEqual(sanitizePayloadPII(body), body);
    assert.strictEqual(sanitizePayloadPII(body.messages), body.messages);
    assert.equal(sanitizePayloadPII("jane.doe@example.com"), "jane.doe@example.com");
  });

  await t.test("protectPayloadForLog still redacts credentials when sanitization is off", () => {
    const protectedPayload = protectPayloadForLog(body) as Record<string, unknown>;
    assert.equal(protectedPayload.authorization, "[REDACTED]");
    assert.notStrictEqual(protectedPayload, body, "log copies never alias the live body");
    assert.deepEqual(protectedPayload.messages, body.messages);
  });

  await t.test("walks and redacts every string leaf when sanitization is on", () => {
    process.env.PII_RESPONSE_SANITIZATION = "true";
    process.env.PII_RESPONSE_SANITIZATION_MODE = "redact";
    try {
      const sanitized = sanitizePayloadPII(body) as typeof body;
      assert.notStrictEqual(sanitized, body);
      const text = (sanitized.messages[0].content[0] as { text: string }).text;
      assert.ok(!text.includes("jane.doe@example.com"), `email must be redacted, got: ${text}`);
      assert.equal(
        (body.messages[0].content[0] as { text: string }).text,
        "mail me at jane.doe@example.com",
        "the original body is never mutated"
      );
    } finally {
      delete process.env.PII_RESPONSE_SANITIZATION;
      delete process.env.PII_RESPONSE_SANITIZATION_MODE;
    }
  });

  await t.test(
    "async chunked PII walk yields event loop on large payloads when sanitization is on",
    async () => {
      clearAllFeatureFlagOverrides();
      assert.strictEqual(await sanitizePayloadPIIAsync(body), body);

      process.env.PII_RESPONSE_SANITIZATION = "true";
      process.env.PII_RESPONSE_SANITIZATION_MODE = "redact";
      try {
        const largeBody = {
          messages: Array.from({ length: 40 }, (_, i) => ({
            role: "user",
            content: `msg ${i} jane.doe@example.com ` + "x".repeat(1024),
          })),
          authorization: "Bearer secret-token-value",
        };
        let timerFired = false;
        const timer = new Promise<void>((resolve) =>
          setTimeout(() => {
            timerFired = true;
            resolve();
          }, 0)
        );
        const [protectedReq, protectedErr, protectedPayload] = await Promise.all([
          protectRequestBodyForLogAsync(largeBody),
          protectErrorPayloadForLogAsync({ error: { message: "fail jane.doe@example.com" } }),
          protectPayloadForLogAsync(largeBody),
        ]);
        assert.equal(timerFired, true, "timer must fire before awaiting timer cleanup");
        await timer;
        const reqRecord = protectedReq as {
          messages: Array<{ content: string }>;
          authorization: string;
        };
        assert.equal(reqRecord.authorization, "[REDACTED]");
        assert.ok(!reqRecord.messages[0].content.includes("jane.doe@example.com"));
        assert.ok(
          !JSON.stringify(protectedErr).includes("jane.doe@example.com"),
          "error payload must also redact PII"
        );
        const payloadRecord = protectedPayload as {
          messages: Array<{ content: string }>;
          authorization: string;
        };
        assert.equal(payloadRecord.authorization, "[REDACTED]");
        assert.ok(!payloadRecord.messages[0].content.includes("jane.doe@example.com"));
      } finally {
        delete process.env.PII_RESPONSE_SANITIZATION;
        delete process.env.PII_RESPONSE_SANITIZATION_MODE;
      }
    }
  );

  await t.test(
    "yields inside a single large string and matches sanitizePII on long boundary matches",
    async () => {
      process.env.PII_RESPONSE_SANITIZATION = "true";
      process.env.PII_RESPONSE_SANITIZATION_MODE = "redact";
      try {
        // Exact boundary repro: 16,364 chars of padding followed by a 1,500-char local-part email
        // plus an adjacent separator-joined email to verify shared pattern logic with sanitizePII.
        const longLocalEmail = `${"a".repeat(1500)}@example.com`;
        const longBoundaryText =
          `${"x".repeat(16364)} ${longLocalEmail} ` +
          `alice@example.com+bob@example.org ${"y".repeat(65536)}`;

        const syncResult = sanitizePII(longBoundaryText);
        const asyncResult = await sanitizePIIAsync(longBoundaryText);
        assert.deepEqual(asyncResult, syncResult);
        assert.ok(!asyncResult.text.includes(longLocalEmail));
        assert.ok(!asyncResult.text.includes("alice@example.com"));
        assert.ok(!asyncResult.text.includes("bob@example.org"));

        let timerFired = false;
        const timer = new Promise<void>((resolve) =>
          setTimeout(() => {
            timerFired = true;
            resolve();
          }, 0)
        );
        const protectedPayload = (await protectRequestBodyForLogAsync({
          content: longBoundaryText,
        })) as { content: string };
        assert.equal(timerFired, true, "timer must fire while scanning a single large string");
        await timer;
        assert.equal(protectedPayload.content, syncResult.text);
      } finally {
        delete process.env.PII_RESPONSE_SANITIZATION;
        delete process.env.PII_RESPONSE_SANITIZATION_MODE;
      }
    }
  );
});
