// Characterization tests — guardrail pipeline WIRING (plan item V3-1, before the v4 module
// extraction). Companion of tests/unit/guardrail-pipeline-characterization.test.ts, which
// pins the behavior of the pieces; this file pins where they are plugged in.
//
// Approach: STATIC SOURCE ASSERTIONS. Driving handleChat / handleChatCore end to end needs the
// full provider/executor/DB stack, so behavioral coverage of "which routes hit the hooks" and
// "what runs before/after post-call" is impractical and brittle. Instead this file:
//   3. scans every non-test source file under src/, open-sse/, bin/ and electron/ for callers
//      of runPreCallHooks / runPostCallHooks and for importers of the chat handler, and pins
//      the exact sets — so a new caller or a new chat-family route fails here on purpose;
//   4. asserts the textual order of the post-call block in nonStreamingResponse.ts (tool
//      execution → post-call → block exit → memory extraction → semantic-cache store);
//   5. asserts the self-loop plumbing (undici fetch in the vision bridge, the proxyFetch stamp).
// When a refactor legitimately moves a call, update the expected set/order here in the same PR
// and say why — that is the point of a characterization test.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const SOURCE_EXT = /\.(ts|tsx|mts|js|mjs|cjs)$/;
const TEST_FILE = /\.(test|spec)\.[cm]?[jt]sx?$/;

function walk(relDir: string, out: string[] = []): string[] {
  const abs = path.join(ROOT, relDir);
  if (!fs.existsSync(abs)) return out;
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const rel = path.posix.join(relDir, entry.name);
    if (entry.isDirectory()) walk(rel, out);
    else if (SOURCE_EXT.test(entry.name) && !TEST_FILE.test(entry.name)) out.push(rel);
  }
  return out;
}

const SOURCE_FILES = ["src", "open-sse", "bin", "electron"].flatMap((dir) => walk(dir));

function filesMatching(pattern: RegExp) {
  return SOURCE_FILES.filter((file) => pattern.test(read(file))).sort();
}

function indexOrFail(source: string, needle: string, from = 0) {
  const index = source.indexOf(needle, from);
  assert.notEqual(index, -1, `expected to find \`${needle}\``);
  return index;
}

// ─── 3. Coverage: who reaches the hooks ──────────────────────────────────────

test("runPreCallHooks has exactly two production callers: the chat handler and the guardrail test API", () => {
  assert.deepEqual(filesMatching(/\.runPreCallHooks\s*\(/), [
    "src/app/api/guardrails/test/route.ts",
    "src/sse/handlers/chat.ts",
  ]);
  // The chat handler calls it once.
  assert.equal(read("src/sse/handlers/chat.ts").match(/\.runPreCallHooks\s*\(/g)?.length, 1);
});

test("runPostCallHooks has exactly two production callers: the non-streaming response leaf and the cache check", () => {
  assert.deepEqual(filesMatching(/\.runPostCallHooks\s*\(/), [
    "open-sse/handlers/chatCore/nonStreamingResponse.ts",
    "open-sse/handlers/chatCore/postCallGuardrailContext.ts",
  ]);
  for (const streamingLeaf of [
    "open-sse/handlers/chatCore/streamingResponse.ts",
    "open-sse/handlers/chatCore/streamingPipeline.ts",
    "open-sse/handlers/chatCore/streamingTail.ts",
  ]) {
    assert.doesNotMatch(read(streamingLeaf), /guardrailRegistry|runPostCallHooks/);
  }
});

test("the chat handler is imported by exactly these modules (the chat-family routes + Telegram)", () => {
  assert.deepEqual(filesMatching(/from\s+["'](?:@\/|(?:\.\.\/)+)sse\/handlers\/chat["']/), [
    "src/app/api/v1/antigravity/route.ts",
    "src/app/api/v1/api/chat/route.ts",
    "src/app/api/v1/chat/completions/route.ts",
    "src/app/api/v1/completions/route.ts",
    "src/app/api/v1/messages/route.ts",
    "src/app/api/v1/providers/[provider]/chat/completions/route.ts",
    "src/app/api/v1/relay/chat/completions/route.ts",
    "src/app/api/v1/responses/[...path]/route.ts",
    "src/app/api/v1/responses/route.ts",
    "src/app/api/v1beta/models/[...path]/route.ts",
    "src/lib/telegram/chatProxy.ts",
  ]);
});

test("image, embeddings and audio routes never reach the guardrail registry", () => {
  const routes = SOURCE_FILES.filter((file) =>
    /^src\/app\/api\/v1\/(images|embeddings|audio)\/.*route\.ts$/.test(file)
  );
  assert.ok(routes.length >= 6, `expected the image/embeddings/audio routes, got ${routes}`);
  for (const route of routes) {
    const source = read(route);
    assert.ok(!/sse\/handlers\/chat["']/.test(source), `${route} imports the chat handler`);
    assert.ok(!/lib\/guardrails/.test(source), `${route} imports the guardrail registry`);
  }
  // The only injection check those routes get is the legacy middleware facade (prompt
  // injection only; see the disable-channel characterization in the behavioral file).
  for (const route of [
    "src/app/api/v1/embeddings/route.ts",
    "src/app/api/v1/images/generations/route.ts",
    "src/app/api/v1/images/edits/route.ts",
    "src/app/api/v1/audio/speech/route.ts",
  ]) {
    assert.ok(/(?:withInjectionGuard|createInjectionGuard)\(/.test(read(route)), route);
  }
});

test("chat.ts feeds the pre-call pass all disable channels and maps a block to HTTP 400", () => {
  const chat = read("src/sse/handlers/chat.ts");
  const resolve = indexOrFail(chat, "const disabledGuardrails = resolveDisabledGuardrails({");
  const seal = indexOrFail(chat, "sealInboundScope(disabledGuardrails,", resolve);
  const call = indexOrFail(chat, "guardrailRegistry.runPreCallHooks(body, {", seal);
  assert.match(
    chat.slice(resolve, seal),
    /apiKeyInfo:[^}]*body,\s*headers: request\.headers,\s*\}\)/
  );
  const window = chat.slice(call, call + 1500);
  assert.match(window, /disabledGuardrails,/);
  assert.match(window, /stream: body\?\.stream === true/);
  assert.match(window, /if \(preCallGuardrails\.blocked\)[\s\S]*HTTP_STATUS\.BAD_REQUEST/);
  // The guarded payload replaces the request body for everything downstream.
  assert.match(window, /body = preCallGuardrails\.payload;/);
});

test("a refused inbound tool call stops dispatch and logs the rejected turn", () => {
  const chat = read("src/sse/handlers/chat.ts");
  const seal = indexOrFail(chat, "sealInboundScope(disabledGuardrails,");
  const judge = indexOrFail(
    chat,
    "const toolCallGuard = await judgeInboundToolCalls(body, {",
    seal
  );
  const call = chat.slice(judge, indexOrFail(chat, "if (toolCallGuard.blocked)", judge));
  assert.match(call, /\n\s+disabledGuardrails,/);
  assert.doesNotMatch(call, /resolveDisabledGuardrails\(/);
  const blocked = indexOrFail(chat, "if (toolCallGuard.blocked)", judge);
  const next = indexOrFail(chat, "guardrailRegistry.runPreCallHooks(body, {", blocked);
  assert.match(chat.slice(blocked, next), /requestBody: null,/);
  assert.match(chat.slice(blocked, next), /return rejectInboundToolCall\(toolCallGuard, \{/);
  const reject = read("src/sse/handlers/chat/rejectInboundToolCall.ts");
  assert.match(
    reject,
    /return logHandlerRejection\(\s*errorResponse\(\s*HTTP_STATUS\.BAD_REQUEST,/
  );
});

test("post-call runs only on the non-streaming branch of handleChatCore", () => {
  const core = read("open-sse/handlers/chatCore.ts");
  const streamBranch = indexOrFail(
    core,
    "if (stream) {\n    const streamingOutcome = await runStreamingResponse("
  );
  const nonStreamBranch = indexOrFail(
    core,
    "if (!stream) {\n    const nonStreamingOutcome = await runNonStreamingResponse("
  );
  assert.ok(streamBranch < nonStreamBranch);
  assert.equal(core.match(/runNonStreamingResponse\(/g)?.length, 1);
});

// ─── 4. Ordering inside nonStreamingResponse.ts ──────────────────────────────

test("non-streaming order: tool execution → post-call → block exit → memory extraction → cache store", () => {
  const leaf = read("open-sse/handlers/chatCore/nonStreamingResponse.ts");
  const tools = indexOrFail(leaf, "translatedResponse = await handleToolCallExecution(");
  const context = indexOrFail(leaf, "buildPostCallGuardrailContext({", tools);
  const postCall = indexOrFail(leaf, "guardrailRegistry.runPostCallHooks(", context);
  const apply = indexOrFail(leaf, "translatedResponse = postCallGuardrails.response;", postCall);
  const blocked = indexOrFail(leaf, "if (postCallGuardrails.blocked) {", apply);
  const blockedExit = indexOrFail(
    leaf,
    "response: createErrorResult(HTTP_STATUS.BAD_REQUEST, guardrailMessage)",
    blocked
  );
  const malformed = indexOrFail(leaf, "detectMalformedNonStream(", blockedExit);
  const memory = indexOrFail(leaf, "runMemoryExtractionGate({", malformed);
  const cacheStore = indexOrFail(leaf, "storeSemanticCacheResponse({", memory);
  const idempotency = indexOrFail(leaf, "await saveIdempotency(", cacheStore);
  assert.ok(tools < postCall && postCall < blocked);
  assert.ok(blocked < blockedExit && blockedExit < malformed && malformed < memory);
  assert.ok(memory < cacheStore && cacheStore < idempotency);
  // Each anchor appears once, so the order above is unambiguous.
  for (const anchor of [
    "runMemoryExtractionGate({",
    "guardrailRegistry.runPostCallHooks(",
    "storeSemanticCacheResponse({",
  ]) {
    assert.equal(leaf.split(anchor).length - 1, 1, anchor);
  }
  // Durable Memory only learns from a reply the client receives: a reply that a post-call
  // guardrail blocks (400) or the malformed-reply gate rejects (502) has already left the function
  // by the time memory extraction runs. Tool execution still runs before the post-call guardrails.
});

test("the post-call verdict is applied to what is cached, and the cache write is keyed per API key", () => {
  const leaf = read("open-sse/handlers/chatCore/nonStreamingResponse.ts");
  const store = indexOrFail(leaf, "storeSemanticCacheResponse({");
  const call = leaf.slice(store, indexOrFail(leaf, "});", store));
  assert.match(call, /translatedResponse,/);
  assert.match(call, /apiKeyId: apiKeyInfo\?\.id \?\? undefined,/);
  assert.match(call, /provider,/);
});

// ─── 5. Self-loop plumbing ───────────────────────────────────────────────────

test("proxyFetch stamps the self-hop header before any dispatch decision", () => {
  const proxyFetch = read("open-sse/utils/proxyFetch.ts");
  const facade = indexOrFail(proxyFetch, "function patchedFetchUnrecorded(");
  indexOrFail(proxyFetch, "return dispatchProxyFetch(input, options, deps, {", facade);
  const transport = read("open-sse/utils/proxyFetchTransport.ts");
  const fn = indexOrFail(transport, "export async function dispatchProxyFetch(");
  const stamp = indexOrFail(transport, "stampOwnListenerSelfHop(input, options);", fn);
  const context = indexOrFail(transport, "const context = runtime.proxyContext.getStore();", fn);
  const direct = indexOrFail(transport, "if (context === DIRECT_PROXY_CONTEXT)", fn);
  assert.ok(stamp < context && context < direct);
});

test("characterization: the vision-bridge describe call uses undici fetch, bypassing the self-hop stamp", () => {
  // VisionBridgeGuardrail injects `undiciFetch` as fetchImpl, so the describe self-call never
  // passes through proxyFetch.patchedFetchUnrecorded and is never stamped there; the describe
  // call sets x-omniroute-self-hop itself, the only thing admission trusts for the bypass
  // (pinned behaviorally in guardrail-pipeline-characterization.test.ts).
  const bridge = read("src/lib/guardrails/visionBridge.ts");
  assert.match(bridge, /import \{ fetch as undiciFetch \} from "undici";/);
  const describe = indexOrFail(bridge, "const describeConfig = {");
  assert.match(
    bridge.slice(describe, describe + 200),
    /fetchImpl: undiciFetch as unknown as typeof fetch,/
  );
  const helpers = read("src/lib/guardrails/visionBridgeHelpers.ts");
  // The token is set by hand, and only inside the own-listener (self-loop bearer) branch.
  const selfLoopBranch = indexOrFail(helpers, "if (selfLoopBearer) {");
  assert.match(
    helpers.slice(selfLoopBranch, selfLoopBranch + 1200),
    /headers\[SELF_HOP_HEADER\] = ownListenerSelfHopToken\(\);/
  );
  assert.equal(helpers.match(/ownListenerSelfHopToken\(\)/g)?.length, 1);
  assert.match(helpers, /headers\["x-omniroute-disabled-guardrails"\] = routeThroughOmniRoute/);
});

// ─── 6. Reversible PII vault scope (design 2026-11-08, #18017 wiring) ───────────────────

test("handleChat opens one PII vault scope per client request and hands it to the pre-call pass", () => {
  const chat = read("src/sse/handlers/chat.ts");
  assert.match(
    chat,
    /const handleChatWithAdmission = chatAdmission\.withChatAdmission\(\s*\(\.\.\.args: Parameters<typeof handleChatImplementation>\) =>\s*runWithRequestTokenVault\(\(\) =>\s*runWithTurnExecutionOwnership\(\(\) => handleChatImplementation\(\.\.\.args\)\)\s*\)\s*\);/
  );
  // The public export only adds the version header around that single scope (KEA-10840).
  assert.match(
    chat,
    /export async function handleChat\(\.\.\.args: Parameters<typeof handleChatWithAdmission>\) \{\s*return withOmniRouteVersionHeader\(await handleChatWithAdmission\(\.\.\.args\)\);\s*\}/
  );
  const call = indexOrFail(chat, "guardrailRegistry.runPreCallHooks(body, {");
  assert.match(
    chat.slice(call, call + 1500),
    /tokenVault: getActiveRequestTokenVault\(\) \?\? null,/
  );
  // The guardrail dry-run API runs without a scope, so it keeps showing placeholders.
  assert.doesNotMatch(read("src/app/api/guardrails/test/route.ts"), /tokenVault|pii\/tokenVault/);
});

test("tokens are restored only at the handleChat exit, never inside open-sse", () => {
  const detokenizers = filesMatching(
    /from\s+["'][^"']*(?:requestTokenVaultScope|detokenizeSseTransform)["']/
  );
  assert.deepEqual(
    detokenizers.filter((file) => !file.startsWith("src/lib/pii/")),
    ["src/sse/handlers/chat.ts"],
    "only handleChat imports the exit; chatCore, fusion and combo legs keep tokens"
  );
  for (const leaf of [
    "open-sse/handlers/chatCore/nonStreamingJsonResponse.ts",
    "open-sse/handlers/chatCore/streamingPipeline.ts",
    "open-sse/services/fusion.ts",
  ]) {
    assert.doesNotMatch(read(leaf), /tokenVault|detokeni[sz]e/i, leaf);
  }
  // Embeddings, moderation-like and media routes never create a vault.
  for (const route of ["src/app/api/v1/embeddings/route.ts"]) {
    assert.doesNotMatch(read(route), /tokenVault|runWithRequestTokenVault/, route);
  }
});

test("minted tokens skip memory, the idempotency save and both semantic cache writes", () => {
  const core = read("open-sse/handlers/chatCore.ts");
  assert.match(core, /const piiTokensMinted = hasMintedPiiTokens\(\);/);
  assert.equal(core.match(/\n\s+piiTokensMinted,\n/g)?.length, 2, "passed to both response leaves");
  const leaf = read("open-sse/handlers/chatCore/nonStreamingResponse.ts");
  assert.match(
    leaf,
    /if \(!piiTokensMinted\) await saveIdempotency\(idempotencyKey, translatedResponse, 200\);/
  );
  const tail = read("open-sse/handlers/chatCore/streamingTail.ts");
  for (const source of [leaf, tail]) {
    assert.match(source, /runMemoryExtractionGate\(\{[^}]*piiTokensMinted,/);
    assert.match(source, /SemanticCacheResponse\(\{[^}]*piiTokensMinted,/);
  }
});

test("the vault has no global singleton and no timers", () => {
  const vault = read("open-sse/utils/piiTokenVault.ts");
  assert.doesNotMatch(vault, /globalThis|setInterval|setTimeout|getInstance/);
});
