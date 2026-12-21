/**
 * With credential redaction on, a payload the masker cannot finish walking must be
 * refused, never forwarded unmasked. The registry fails open on a thrown error, so the
 * masker itself has to answer `block: true` when the nesting is too deep to check.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { CredentialMaskerGuardrail } from "../../src/lib/guardrails/credentialMasker.ts";
import { GuardrailRegistry } from "../../src/lib/guardrails/index.ts";

const KEY = "sk-" + "a1B2c3D4".repeat(6);

async function withCredentialRedactionEnabled(fn: () => Promise<void>) {
  const original = process.env.CREDENTIAL_REDACTION_ENABLED;
  process.env.CREDENTIAL_REDACTION_ENABLED = "true";
  try {
    await fn();
  } finally {
    if (original === undefined) delete process.env.CREDENTIAL_REDACTION_ENABLED;
    else process.env.CREDENTIAL_REDACTION_ENABLED = original;
  }
}

function nested(depth: number): unknown {
  let node: unknown = "leaf";
  for (let i = 0; i < depth; i++) node = i % 2 ? { a: node } : [node];
  return node;
}

const deepBody = () => ({
  messages: [{ role: "user", content: `my key is ${KEY}` }],
  metadata: nested(20_000),
});

test("preCall blocks a request nested too deep to check", async () => {
  await withCredentialRedactionEnabled(async () => {
    const result = await new CredentialMaskerGuardrail().preCall(deepBody(), {});
    assert.equal(result?.block, true);
  });
});

test("the registry blocks a request nested too deep to check instead of failing open", async () => {
  await withCredentialRedactionEnabled(async () => {
    const registry = new GuardrailRegistry();
    registry.register(new CredentialMaskerGuardrail());
    const run = await registry.runPreCallHooks(deepBody(), {});
    assert.equal(run.blocked, true);
    assert.equal(run.guardrail, "credential-masker");
  });
});

test("postCall blocks a response nested too deep to check", async () => {
  await withCredentialRedactionEnabled(async () => {
    const result = await new CredentialMaskerGuardrail().postCall({ extra: nested(20_000) }, {});
    assert.equal(result?.block, true);
  });
});

test("a payload nested 40 deep still has its key redacted and is not blocked", async () => {
  await withCredentialRedactionEnabled(async () => {
    const body = { messages: [{ role: "user", content: `key ${KEY}` }], metadata: nested(40) };
    const result = await new CredentialMaskerGuardrail().preCall(body, {});
    assert.equal(result?.block, false);
    const out = result?.modifiedPayload as typeof body;
    assert.match(out.messages[0].content, /\[REDACTED:/);
    assert.ok(!out.messages[0].content.includes(KEY));
  });
});
