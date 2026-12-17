import test from "node:test";
import assert from "node:assert/strict";

const { parseInnerAiCredential } = await import("../../open-sse/utils/innerAiCredential.ts");
const { validateInnerAiProvider } =
  await import("../../src/lib/providers/validation/webProvidersB.ts");

// Helper to create a valid unexpired Inner.ai mock JWT
function createMockJwt(payload: Record<string, unknown>): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = "mockSignature123";
  return `${header}.${body}.${signature}`;
}

test("parseInnerAiCredential: extracts token and optional email across multiple valid formats", () => {
  const sampleJwt = createMockJwt({
    sub: "user-123",
    email: "test@example.com",
    device_id: "dev-456",
    exp: Math.floor(Date.now() / 1000) + 3600,
  });

  // 1. Raw JWT only
  const r1 = parseInnerAiCredential(sampleJwt);
  assert.equal(r1.token, sampleJwt);
  assert.equal(r1.credEmail, "");

  // 2. Bearer JWT
  const r2 = parseInnerAiCredential(`Bearer ${sampleJwt}`);
  assert.equal(r2.token, sampleJwt);
  assert.equal(r2.credEmail, "");

  // 3. Raw JWT + email
  const r3 = parseInnerAiCredential(`${sampleJwt} custom@example.com`);
  assert.equal(r3.token, sampleJwt);
  assert.equal(r3.credEmail, "custom@example.com");

  // 4. Bearer JWT + email
  const r4 = parseInnerAiCredential(`Bearer ${sampleJwt} custom@example.com`);
  assert.equal(r4.token, sampleJwt);
  assert.equal(r4.credEmail, "custom@example.com");

  // 5. Cookie format: token=...; email=...
  const r5 = parseInnerAiCredential(`token=${sampleJwt}; email=cookie@example.com`);
  assert.equal(r5.token, sampleJwt);
  assert.equal(r5.credEmail, "cookie@example.com");

  // 6. Cookie format with Cookie: header prefix
  const r6 = parseInnerAiCredential(
    `Cookie: deviceId=abc; token=${sampleJwt}; email=cookie@example.com; other=123`
  );
  assert.equal(r6.token, sampleJwt);
  assert.equal(r6.credEmail, "cookie@example.com");

  // 7. token= prefix with space email
  const r7 = parseInnerAiCredential(`token=${sampleJwt} user@example.com`);
  assert.equal(r7.token, sampleJwt);
  assert.equal(r7.credEmail, "user@example.com");
});

test("validateInnerAiProvider: validates valid Inner.ai JWT tokens with and without explicit email", async () => {
  const validJwt = createMockJwt({
    sub: "12345",
    deviceId: "device-xyz",
    exp: Math.floor(Date.now() / 1000) + 7200,
  });

  // Token only (no email specified)
  const v1 = await validateInnerAiProvider({ apiKey: validJwt });
  assert.equal(v1.valid, true);
  assert.equal(v1.error, null);

  // Bearer token
  const v2 = await validateInnerAiProvider({ apiKey: `Bearer ${validJwt}` });
  assert.equal(v2.valid, true);

  // Cookie string with email
  const v3 = await validateInnerAiProvider({
    apiKey: `token=${validJwt}; email=hello@innerai.com`,
  });
  assert.equal(v3.valid, true);

  // Raw token with space email
  const v4 = await validateInnerAiProvider({ apiKey: `${validJwt} hello@innerai.com` });
  assert.equal(v4.valid, true);
});

test("validateInnerAiProvider: rejects invalid, expired or unidentifiable tokens", async () => {
  // Empty
  const vEmpty = await validateInnerAiProvider({ apiKey: "" });
  assert.equal(vEmpty.valid, false);
  assert.ok(vEmpty.error.includes("session token"));

  // Not a JWT
  const vNotJwt = await validateInnerAiProvider({ apiKey: "not-a-jwt-string" });
  assert.equal(vNotJwt.valid, false);
  assert.ok(vNotJwt.error.includes("Invalid token format"));

  // Expired JWT
  const expiredJwt = createMockJwt({
    sub: "12345",
    deviceId: "device-xyz",
    exp: Math.floor(Date.now() / 1000) - 3600,
  });
  const vExpired = await validateInnerAiProvider({ apiKey: expiredJwt });
  assert.equal(vExpired.valid, false);
  assert.ok(vExpired.error.includes("token has expired"));

  // Missing identity fields
  const noIdentityJwt = createMockJwt({
    foo: "bar",
    exp: Math.floor(Date.now() / 1000) + 3600,
  });
  const vNoIdentity = await validateInnerAiProvider({ apiKey: noIdentityJwt });
  assert.equal(vNoIdentity.valid, false);
  assert.ok(vNoIdentity.error.includes("does not look like an Inner.ai session token"));
});

test("parseInnerAiCredential: strips a pasted Authorization: or USER-TOKEN: header name", async () => {
  const sampleJwt = createMockJwt({
    sub: "user-123",
    device_id: "dev-456",
    exp: Math.floor(Date.now() / 1000) + 3600,
  });

  for (const line of [
    `Authorization: Bearer ${sampleJwt}`,
    `authorization:Bearer ${sampleJwt}`,
    `USER-TOKEN: ${sampleJwt}`,
    `user-token:${sampleJwt}`,
  ]) {
    const parsed = parseInnerAiCredential(line);
    assert.equal(parsed.token, sampleJwt, line.slice(0, 20));
    assert.equal(parsed.credEmail, "");
    const result = await validateInnerAiProvider({ apiKey: line } as never);
    assert.equal(result.valid, true, JSON.stringify(result));
  }

  const withEmail = parseInnerAiCredential(`Authorization: Bearer ${sampleJwt} user@example.com`);
  assert.equal(withEmail.token, sampleJwt);
  assert.equal(withEmail.credEmail, "user@example.com");
});
