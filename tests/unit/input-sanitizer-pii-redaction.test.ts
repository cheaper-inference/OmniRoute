import test from "node:test";
import assert from "node:assert/strict";
import {
  PII_PATTERNS,
  processPII,
  sanitizeRequest,
} from "../../src/shared/utils/inputSanitizer.ts";
import {
  PII_BUILTIN_TYPES,
  PII_REQUEST_TYPE_ALIASES,
} from "../../src/shared/constants/piiTypes.ts";
import { PIIMaskerGuardrail } from "../../src/lib/guardrails/piiMasker.ts";

async function withEnv(overrides: Record<string, string | undefined>, fn: () => Promise<void> | void) {
  const originals: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(overrides)) {
    originals[key] = process.env[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  try {
    await fn();
  } finally {
    for (const [key, value] of Object.entries(originals)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

const silentLogger = {
  info() {},
  warn() {},
  error() {},
} as Pick<Console, "info" | "warn" | "error">;

type ChatBody = {
  messages?: Array<{ role?: string; content?: unknown }>;
  input?: unknown;
};

test("sanitizeRequest redacts PII when enabled even if injection mode is block", async () => {
  await withEnv(
    {
      INPUT_SANITIZER_ENABLED: "true",
      INPUT_SANITIZER_MODE: "block",
      PII_REDACTION_ENABLED: "true",
    },
    () => {
      const result = sanitizeRequest(
        { messages: [{ role: "user", content: "Email dev@example.com" }] },
        silentLogger
      );
      assert.equal(result.modified, true);
      assert.ok(result.sanitizedBody);
      const body = result.sanitizedBody as ChatBody;
      assert.match(String(body.messages?.[0]?.content), /\[EMAIL_REDACTED\]/);
    }
  );
});

test("sanitizeRequest redacts Responses API string input items", async () => {
  await withEnv(
    {
      INPUT_SANITIZER_ENABLED: "true",
      INPUT_SANITIZER_MODE: "warn",
      PII_REDACTION_ENABLED: "true",
    },
    () => {
      const result = sanitizeRequest(
        { input: ["Please write to support@example.com"] },
        silentLogger
      );
      assert.equal(result.modified, true);
      const body = result.sanitizedBody as ChatBody;
      assert.match(String(Array.isArray(body.input) ? body.input[0] : undefined), /\[EMAIL_REDACTED\]/);
    }
  );
});

test("sanitizeRequest does not rewrite PII when PII_REDACTION_ENABLED is false", async () => {
  await withEnv(
    {
      INPUT_SANITIZER_ENABLED: "true",
      INPUT_SANITIZER_MODE: "redact",
      PII_REDACTION_ENABLED: "false",
    },
    () => {
      const result = sanitizeRequest(
        { messages: [{ role: "user", content: "Email dev@example.com" }] },
        silentLogger
      );
      assert.equal(result.modified, false);
      assert.equal(result.sanitizedBody, null);
    }
  );
});

test("request-side PII_PATTERNS covers every advertised PII_BUILTIN_TYPES entry (#23282)", () => {
  const covered = new Set(
    PII_PATTERNS.map(
      (rule) =>
        PII_REQUEST_TYPE_ALIASES[rule.name as keyof typeof PII_REQUEST_TYPE_ALIASES] ?? rule.name
    )
  );
  const missing = PII_BUILTIN_TYPES.filter((type) => !covered.has(type));
  assert.deepEqual(missing, []);
});

test("processPII and PIIMaskerGuardrail mask phone_us, ip_address, ipv6_address, aws_key, and api_key_generic (#23282)", async () => {
  const syntheticCases = [
    { type: "phone_us", sample: "Call (555) 234-5678 tomorrow", placeholder: "[PHONE_REDACTED]" },
    { type: "ip_address", sample: "Host 192.0.2.42 responded", placeholder: "[IP_REDACTED]" },
    { type: "ipv6_address", sample: "Peer 2001:db8::1 connected", placeholder: "[IP_REDACTED]" },
    { type: "aws_key", sample: "Key AKIAIOSFODNN7EXAMPLE leaked", placeholder: "[AWS_KEY_REDACTED]" },
    {
      type: "api_key_generic",
      sample: "Bearer sk_1234567890abcdefghijklmno",
      placeholder: "[API_KEY_REDACTED]",
    },
  ];

  for (const { type, sample, placeholder } of syntheticCases) {
    const single = processPII(sample, true, { enabledTypes: new Set([type]) });
    assert.ok(
      single.text.includes(placeholder),
      `expected ${type} to be masked with ${placeholder}, got: ${single.text}`
    );
    assert.equal(single.detections.some((d) => d.type === type), true);

    const allEnabled = processPII(sample, true, { enabledTypes: null });
    assert.ok(
      allEnabled.text.includes(placeholder),
      `expected ${type} to be masked with all types enabled, got: ${allEnabled.text}`
    );
  }

  // Ensure ipv6_address does not rewrite ordinary language syntax containing `::`
  const codeSample = "python s[::-1] and cpp std::vector";
  const codeResult = processPII(codeSample, true, { enabledTypes: new Set(["ipv6_address"]) });
  assert.equal(codeResult.text, codeSample);
  assert.equal(codeResult.detections.length, 0);

  await withEnv({ PII_REDACTION_ENABLED: "true" }, async () => {
    const guardrail = new PIIMaskerGuardrail();
    for (const { type, sample, placeholder } of syntheticCases) {
      const result = await guardrail.preCall(
        { messages: [{ role: "user", content: sample }] },
        {} as never
      );
      assert.equal(result.block, false);
      const masked = (result.modifiedPayload as ChatBody | undefined)?.messages?.[0]?.content;
      assert.ok(
        typeof masked === "string" && masked.includes(placeholder),
        `guardrail.preCall failed to mask ${type}: ${String(masked)}`
      );
    }
  });
});
