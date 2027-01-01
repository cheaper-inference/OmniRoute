import assert from "node:assert/strict";
import test from "node:test";

process.env.PII_REDACTION_ENABLED = "true";
process.env.PII_REVERSIBLE_VAULT_ENABLED = "true";
process.env.PII_CARD_LUHN_ENABLED = "true";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { RequestTokenVault } = await import("../../src/lib/pii/tokenVault.ts");
const { processPII } = await import("../../src/shared/utils/inputSanitizer.ts");
const { maskPreparedBodies } = await import("../../src/lib/ws/responsesPiiPrepare.ts");

test.after(() => resetDbInstance());

type WsArguments = Parameters<typeof maskPreparedBodies>;
type Options = NonNullable<Parameters<typeof processPII>[2]>;

const EMAIL = "ana@site.com";
const CPF = "529.982.247-25";
const CARD = "4111 1111 1111 1111";
const REFUSED_CARD = "4111 1111 1111 1112";
const NONCE = "QWERTYUI";
const EMAIL_TOKEN = `<<PII_EMAIL_${NONCE}_1>>`;

const OWNER = { ownerId: "00000000-0000-4000-8000-000000000001", generation: 1 };

function wsContext(): WsArguments[2] {
  return {
    ...OWNER,
    version: 1,
    turnId: "00000000-0000-4000-8000-000000000002",
    epoch: 0,
    parentId: null,
    nonce: NONCE,
    binding: null,
    principal: null,
    remainingEntries: 10,
    remainingUnits: 1_000,
    transfer: { version: 1, entries: [] },
  };
}

function wsBinding(): WsArguments[3] {
  return {
    ...OWNER,
    operationId: "00000000-0000-4000-8000-000000000003",
    principal: "a".repeat(64),
    leaseId: "00000000-0000-4000-8000-000000000004",
    processEpoch: "00000000-0000-4000-8000-000000000005",
    connectionId: "connection",
    provider: "codex",
    upstreamUrl: "wss://example.invalid",
  };
}

function mask(text: string, options: Options = {}) {
  const vault = new RequestTokenVault({ nonce: NONCE });
  try {
    const { text: masked, detections } = processPII(text, true, {
      ...options,
      tokenize: (type, value) => vault.tokenize(type, value),
    });
    return { masked, detections, restored: vault.replaceTokens(masked) };
  } finally {
    vault.dispose();
  }
}

/** Counts the items that array searches visit and that `matchAll` finds during `run`. */
async function countItems<T>(run: () => T | Promise<T>): Promise<{ result: T; items: number }> {
  let items = 0;
  const restore: Array<() => void> = [];
  const replace = (target: object, name: string, value: unknown) => {
    const original = Object.getOwnPropertyDescriptor(target, name)!;
    Object.defineProperty(target, name, { ...original, value });
    restore.push(() => Object.defineProperty(target, name, original));
  };
  for (const name of ["some", "every", "find", "findIndex", "filter"] as const) {
    const original: (...args: unknown[]) => unknown = Array.prototype[name];
    replace(Array.prototype, name, function (this: unknown[], callback: typeof original) {
      return original.call(this, (...args: unknown[]) => {
        items++;
        return callback(...args);
      });
    });
  }
  const matchAll = String.prototype.matchAll;
  replace(String.prototype, "matchAll", function* (this: string, pattern: RegExp) {
    for (const match of matchAll.call(this, pattern)) {
      items++;
      yield match;
    }
  });
  try {
    const result = await run();
    return { result, items };
  } finally {
    for (const undo of restore) undo();
  }
}

// The first call opens the database, which would count as visited items.
mask(EMAIL);

const PAIRS = 1_500;

for (const [label, value, token] of [
  ["a rule without a validator", CPF, `<<PII_CPF_${NONCE}_2>>`],
  ["a rule with a validator", CARD, `<<PII_CREDIT_CARD_${NONCE}_2>>`],
  ["values that the validator refuses", REFUSED_CARD, REFUSED_CARD],
]) {
  test(`reads the vault tokens once: ${label}`, async () => {
    const text = `${EMAIL} ${value}\n`.repeat(PAIRS);
    const { result, items } = await countItems(() => mask(text));
    assert.equal(result.masked, `${EMAIL_TOKEN} ${token}\n`.repeat(PAIRS));
    assert.equal(result.restored, text);
    assert.ok(items <= 10 * PAIRS, `${items} items for ${PAIRS} tokens and ${PAIRS} values`);
  });
}

test("reads the vault tokens once when a WebSocket request is prepared", async () => {
  const text = `${EMAIL} ${CPF}\n`.repeat(PAIRS);
  const { result, items } = await countItems(() =>
    maskPreparedBodies({ input: text }, undefined, wsContext(), wsBinding())
  );
  const { transfer, clientRequest } = result.piiResult!;
  assert.equal(clientRequest.input, `${EMAIL_TOKEN} <<PII_CPF_${NONCE}_2>>\n`.repeat(PAIRS));
  assert.deepEqual(
    transfer.entries.map(({ value }) => value),
    [EMAIL, CPF]
  );
  assert.ok(items <= 10 * PAIRS, `${items} items for ${PAIRS} tokens and ${PAIRS} values`);
});

const CASES: Array<[string, string, string]> = [
  ["no token and no value", "nothing here", "nothing here"],
  ["a value and no token", CPF, `<<PII_CPF_${NONCE}_1>>`],
  [
    "a token that the client sent",
    `<<PII_CPF_ABCDEFGH_1>> ${CPF}`,
    `<<PII_CPF_ABCDEFGH_1>> <<PII_CPF_${NONCE}_1>>`,
  ],
  [
    "values next to a token on both sides",
    `${CPF}<<PII_CPF_ABCDEFGH_1>>${CPF}`,
    `<<PII_CPF_${NONCE}_1>><<PII_CPF_ABCDEFGH_1>><<PII_CPF_${NONCE}_1>>`,
  ],
  [
    "a value before the first token and after the last one",
    `${CPF} ${EMAIL} ${CPF}`,
    `<<PII_CPF_${NONCE}_2>> ${EMAIL_TOKEN} <<PII_CPF_${NONCE}_2>>`,
  ],
  [
    "a refused card between two accepted ones",
    `${CARD} ${EMAIL} ${REFUSED_CARD} ${EMAIL} ${CARD}`,
    `<<PII_CREDIT_CARD_${NONCE}_2>> ${EMAIL_TOKEN} ${REFUSED_CARD} ${EMAIL_TOKEN} <<PII_CREDIT_CARD_${NONCE}_2>>`,
  ],
];

for (const [label, text, expected] of CASES) {
  test(`masks and restores the same text: ${label}`, () => {
    const { masked, detections, restored } = mask(text);
    assert.equal(masked, expected);
    assert.equal(restored, text);
    assert.deepEqual(detections, processPII(text, true).detections);
  });
}

test("a match that starts inside a token is left alone, and the next one is masked", () => {
  const customRules = [{ name: "custom:code", regex: /EMAIL|XY\d/g, replacement: "[CODE]" }];
  const { masked, restored } = mask(`XY1 ${EMAIL} XY2 EMAIL`, { customRules });
  const code = (n: number) => `<<PII_CUSTOM_CODE_${NONCE}_${n}>>`;
  assert.equal(masked, `${code(2)} ${EMAIL_TOKEN} ${code(3)} ${code(4)}`);
  assert.equal(restored, `XY1 ${EMAIL} XY2 EMAIL`);
});
