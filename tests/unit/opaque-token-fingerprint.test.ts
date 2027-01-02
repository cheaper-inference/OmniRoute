import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { opaqueTokenFingerprint } from "../../open-sse/utils/opaqueTokenFingerprint.ts";
import { hashClaudeCredential } from "../../open-sse/services/claudeUsageCooldown.ts";
import { scopeHandoffSessionId } from "../../open-sse/services/combo/handoffSessionScope.ts";
import { stableSessionUuid } from "../../open-sse/utils/stableSessionUuid.ts";
import { applyMistralAffinity } from "../../open-sse/executors/default/mistralAffinity.ts";

// Vectors computed once with node:crypto so the test never has to hash a
// secret-looking value itself (which would re-create the CodeQL sink in tests/).
const SHA256_ABC = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
const SHA256_SK_TEST_TOKEN = "389faa3c31e10c880a5b4a506725160fd5165f1cd85e65619d12bcfde5296e9b";
const SHA256_KEY_NUL_IDENTITY = "8418895b4383a7b3a3a2d68bf16380e0cde3738e4af896f40760a46624654d8a";
const HMAC_DIAG_KEY_CONN_1 = "eee7f56e4990fb676f2f941aec2f1928ea26cb8281f88c078dee71a53ff90ca9";

test("plain mode is the historical sha256 hex digest (apiKeys.ts hashKey compatibility)", () => {
  assert.equal(opaqueTokenFingerprint("abc"), SHA256_ABC);
  assert.equal(opaqueTokenFingerprint("sk-test-token"), SHA256_SK_TEST_TOKEN);
  assert.equal(opaqueTokenFingerprint("sk-test-token").length, 64);
});

test("is deterministic and distinct tokens do not collide", () => {
  assert.equal(opaqueTokenFingerprint("sk-test-token"), opaqueTokenFingerprint("sk-test-token"));
  assert.notEqual(
    opaqueTokenFingerprint("sk-test-token"),
    opaqueTokenFingerprint("sk-test-token2")
  );
});

test("length truncates the hex digest to a prefix", () => {
  const full = opaqueTokenFingerprint("sk-test-token");
  assert.equal(opaqueTokenFingerprint("sk-test-token", { length: 12 }), full.slice(0, 12));
  assert.equal(opaqueTokenFingerprint("sk-test-token", { length: 32 }), full.slice(0, 32));
  assert.equal(opaqueTokenFingerprint("sk-test-token", { length: 64 }), full);
});

test("a composite input hashes the exact concatenation (rendezvous key + NUL + identity)", () => {
  assert.equal(opaqueTokenFingerprint("key\0identity"), SHA256_KEY_NUL_IDENTITY);
});

test("keyed mode is HMAC-SHA-256 with a string or Buffer key and differs from the plain digest", () => {
  const keyed = opaqueTokenFingerprint("conn-1", { key: "diag-key" });
  assert.equal(keyed, HMAC_DIAG_KEY_CONN_1);
  assert.equal(
    opaqueTokenFingerprint("conn-1", { key: Buffer.from("diag-key") }),
    HMAC_DIAG_KEY_CONN_1
  );
  assert.notEqual(keyed, opaqueTokenFingerprint("conn-1"));
  assert.equal(
    opaqueTokenFingerprint("conn-1", { key: "diag-key", length: 12 }),
    keyed.slice(0, 12)
  );
});

test("never echoes the token and rejects invalid input", () => {
  const token = "sk-ant-oat01-raw-secret-token";
  assert.ok(!opaqueTokenFingerprint(token).includes("raw-secret"));
  assert.throws(() => opaqueTokenFingerprint(undefined as unknown as string), TypeError);
  assert.throws(() => opaqueTokenFingerprint(42 as unknown as string), TypeError);
  assert.throws(() => opaqueTokenFingerprint("x", { length: 0 }), RangeError);
  assert.throws(() => opaqueTokenFingerprint("x", { length: 65 }), RangeError);
  assert.throws(() => opaqueTokenFingerprint("x", { length: 1.5 }), RangeError);
});

test("migrated call sites stay byte-identical to the helper", () => {
  assert.equal(
    hashClaudeCredential("sk-ant-oat01-raw-secret-token"),
    opaqueTokenFingerprint("sk-ant-oat01-raw-secret-token")
  );
  // Persisted context_handoffs / session_model_history rows are keyed by this scoped id, so
  // the owner prefix must stay the first 16 hex chars of the historical sha256(apiKeyId).
  assert.equal(scopeHandoffSessionId("sess-1", "abc"), `k:${SHA256_ABC.slice(0, 16)}:sess-1`);
  assert.equal(scopeHandoffSessionId("sess-1", null), "anon:sess-1");
  assert.equal(scopeHandoffSessionId(null, "abc"), null);
});

// Regression guard: once a call site has moved to the helper it must not grow its own
// sha256 sink back — that is exactly what re-opens one CodeQL alert per file.
const MIGRATED_FILES = [
  "open-sse/executors/codex/promptCacheKey.ts",
  "open-sse/executors/venice-web-auth.ts",
  "open-sse/services/claudeUsageCooldown.ts",
  "open-sse/services/combo/promptCacheAffinity.ts",
  // The header-safe form of a client session id and the reference of an image in the call log.
  "open-sse/utils/opencodeSessionIdentity.ts",
  "open-sse/handlers/chatCore/logTruncation.ts",
  "src/lib/db/apiKeys.ts",
  // Legacy dashboard cookies without a jti are revoked under a fingerprint of the cookie.
  "src/lib/db/dashboardSessions.ts",
  "src/lib/db/registeredKeys.ts",
  "src/lib/db/jsonMigration/apiKeysImport.ts",
  "src/sse/services/credentialSelectionDiagnostics.ts",
  "open-sse/services/tokenRefresh/passiveCodex.ts",
  "src/sse/services/museSessionOwnership.ts",
  // Session-affinity account identity: a fingerprint of the connection's account key.
  "src/lib/db/sessionAffinity/accountIdentity.ts",
  "src/server/authz/entra/evaluate.ts",
  "open-sse/executors/m365ImageGeneration.ts",
  // GLM and ZCode upstream session id: a UUID laid out from the fingerprint of the account scope
  // and the conversation identity.
  "open-sse/utils/stableSessionUuid.ts",
  "open-sse/services/combo/handoffSessionScope.ts",
  // Sign in with ChatGPT (#15201): the attempt owner is a fingerprint of the dashboard session.
  "src/app/api/oauth/chatgpt/session/route.ts",
  "src/lib/db/agentSessions.ts",
  "src/lib/db/proxyTraffic.ts",
  // Rosebud caller scope and binding file names, the Kiro catalog cache key and the sticky
  // session id: the same sha256 fingerprints, moved to the helper.
  "open-sse/services/rosebud/imageBinding.ts",
  "open-sse/services/kiroModels.ts",
  "open-sse/services/sessionManager.ts",
  // Reasoning replay: the conversation cache key fingerprints the API key scope and transcript.
  "open-sse/services/reasoningCache.ts",
  // Astra catalog snapshot: the request-local revision of a Codex connection offer.
  "src/sse/services/astraInventory.ts",
  // The apply plan fingerprint covers the generated config and the current config file, which can
  // hold an API key.
  "src/app/api/cli-tools/apply/route.ts",
  // Responses WebSocket bridge: the bridge-secret comparison digest, the session id of a
  // cookie without a jti and the keyed PII principal.
  "src/app/api/internal/codex-responses-ws/route.ts",
  // Session stickiness: the first-message key and its combo-scoped form.
  "open-sse/services/combo/sessionStickiness.ts",
  // The short suffix of a namespaced tool name that exceeds the Chat length limit.
  "open-sse/translator/request/openai-responses/namespaceFlatten.ts",
  // The confirmation code of `omniroute fork`: one of the hashed values is the launch API key.
  "bin/cli/fork/git.ts",
  // Mistral `x-affinity`: a fingerprint of the connection and the client's session id.
  "open-sse/executors/default/mistralAffinity.ts",
];

test("migrated call sites import the helper instead of hashing inline", () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  for (const rel of MIGRATED_FILES) {
    const source = readFileSync(path.join(root, rel), "utf8");
    assert.ok(
      !/createHash\(|createHmac\(/.test(source),
      `${rel} must go through opaqueTokenFingerprint(), not an inline createHash/createHmac`
    );
    assert.ok(
      source.includes("opaqueTokenFingerprint"),
      `${rel} is expected to use opaqueTokenFingerprint()`
    );
  }
});

test("fal idempotency keys and Codex auto-spend keys are derived through the helper", () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  // fal.ts keeps createHash for the request-content fingerprint; only the key lookup moves.
  const fal = readFileSync(path.join(root, "src/lib/db/fal.ts"), "utf8");
  assert.ok(fal.includes("opaqueTokenFingerprint(`${owner}:${idempotencyKey}`)"));
  assert.ok(!/createHash\("sha256"\)\.update\(`\$\{owner\}:\$\{idempotencyKey\}`\)/.test(fal));
  // catalogCache.ts keeps createHmac for the credential digest; the permission digest moves.
  const catalog = readFileSync(path.join(root, "src/app/api/v1/models/catalogCache.ts"), "utf8");
  assert.ok(catalog.includes("perm-${opaqueTokenFingerprint("));
  assert.ok(!/createHash\(/.test(catalog));
  const credits = readFileSync(path.join(root, "src/lib/usage/codexResetCredits.ts"), "utf8");
  assert.ok(!/createHash\(|createHmac\(/.test(credits));
  assert.ok(credits.includes("opaqueTokenFingerprint(`auto-spend:"));
});

test("the GLM and ZCode session UUID keeps the value it had before the helper", () => {
  // Computed with the inline sha256 the file used before; the same scope and conversation must
  // keep mapping to the same upstream session after the move.
  assert.equal(
    stableSessionUuid("glm:conn-1:abc123", { messages: [] }, { "x-session-id": "sess-fixture-1" }),
    "ea826b32-bf2b-4940-a246-fecf84e0c7da"
  );
  assert.equal(
    stableSessionUuid(
      "zcode:def456",
      { system: "Be brief.", messages: [{ role: "user", content: "hello" }] },
      {}
    ),
    "338e6e54-f488-48c6-a0bc-09998e1c2f7f"
  );
});

test("the Mistral x-affinity keeps the value it had before the helper", () => {
  // Computed with the inline sha256 the file used before: a new value would lose the cached prefix
  // of every open conversation.
  const headers: Record<string, string> = {};
  applyMistralAffinity(headers, { "x-session-id": "sess-fixture-1" }, { messages: [] }, "conn-1");
  assert.equal(headers["x-affinity"], "965bda755fe492d02209c2e5adcc7354");
});

test("Rosebud job ids go through the helper; only the artifact checksum keeps createHash", () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  const source = readFileSync(path.join(root, "open-sse/services/rosebud/runtime.ts"), "utf8");
  assert.ok(source.includes("opaqueTokenFingerprint(text)"));
  const sinks = source.match(/createHash\(/g) ?? [];
  assert.equal(sinks.length, 1, "only the artifact content checksum hashes inline");
  assert.ok(source.includes('sha256: createHash("sha256").update(data).digest("hex")'));
});

test("the Z Code per-key state map is keyed through the helper", () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  const source = readFileSync(
    path.join(root, "open-sse/executors/zcode/nativeProtocol.ts"),
    "utf8"
  );
  // The file keeps createHash for the upstream proof-of-work; only the key fingerprint moves.
  assert.ok(source.includes("opaqueTokenFingerprint(apiKey)"));
  assert.ok(!/createHash\("sha256"\)\.update\(apiKey\)/.test(source));
});

test("the Codex trace tags are derived through the helper", () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  const source = readFileSync(path.join(root, "open-sse/config/codexIdentity.ts"), "utf8");
  // The file keeps createHash for its other digests; only the diagnostic trace tag moves.
  assert.ok(source.includes("opaqueTokenFingerprint(value, { length: 12 })"));
  assert.ok(
    !/createHash\("sha256"\)\.update\(value\)\.digest\("hex"\)\.slice\(0, 12\)/.test(source)
  );
});

// The Gemini Web replay key hashed JSON.stringify(context) and then the serialized body in two
// update() calls. One digest over the joined string is the same bytes, so keys keep matching.
const SHA256_REPLAY_CONTEXT_THEN_BODY =
  "96ee8578c839c15008b71b897ce23a00fd944a95d772a177ba8ee9631ff87d77";

test("the Gemini Web replay key is derived through the helper with the same digest", () => {
  const context = JSON.stringify(["idem-1", "key-row-1", "sess-1", "gemini-web", "gemini-2.5-pro"]);
  const serialized = JSON.stringify({ messages: [{ role: "user", content: "olá" }] });
  assert.equal(opaqueTokenFingerprint(context + serialized), SHA256_REPLAY_CONTEXT_THEN_BODY);

  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  const source = readFileSync(path.join(root, "open-sse/handlers/chatCore/idempotency.ts"), "utf8");
  // The file keeps createHash for the request-body digest of composeIdempotencyKey only.
  assert.ok(source.includes("opaqueTokenFingerprint(JSON.stringify(context) + serialized)"));
  assert.equal((source.match(/createHash\(/g) ?? []).length, 1);
  assert.ok(!/\.update\(JSON\.stringify\(context\)\)/.test(source));
});

// The Astra catalog snapshot revision was sha256 hex over JSON.stringify of the snapshot fields.
const SHA256_ASTRA_SNAPSHOT = "ea03d10f67568e2f67092938bdf905bee1d7299e5657c922a1e6f10e78af27be";

test("the Astra catalog snapshot revision keeps its sha256 hex through the helper", () => {
  const snapshot = JSON.stringify([
    3,
    7,
    "codex-conn-1",
    null,
    "2026-12-20T00:00:00.000Z",
    "ws-1",
    "auto",
    "plus",
    { reasoningEffort: "high" },
    false,
    { id: "gpt-6.3-astra" },
  ]);
  assert.equal(opaqueTokenFingerprint(snapshot), SHA256_ASTRA_SNAPSHOT);
});
