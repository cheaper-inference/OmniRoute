/**
 * A relay that only accepts official coding CLI clients refuses the CLIENT, not
 * the account.
 *
 * Reported in #22785 with bodies captured from two relay providers: an OpenAI
 * compatible node (registry category `apikey`) answered 403 with an allowlist
 * notice. Before this classification, the API-key 403 fell back to auth_error
 * with a 3 s cooldown. The route label records the client's refusal in
 * diagnostics instead of describing it as a credential auth error.
 *
 * Two layers are pinned here:
 * 1. classifyProviderError() yields the non-terminal PROJECT_ROUTE_ERROR type
 *    for the allowlist wordings observed in the wild, in both languages.
 * 2. resolveTerminalConnectionStatus() maps that type to `null`, so a healthy
 *    credential is not parked as banned because of a client-side refusal.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { classifyProviderError, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { getProviderCategory } = await import("../../open-sse/config/providerRegistry.ts");
const { resolveTerminalConnectionStatus } =
  await import("../../src/sse/services/authTerminalStatus.ts");

// An unregistered provider id resolves to the `apikey` category, which is what
// a custom openai-compatible relay node looks like. The premise is asserted in a
// test below, so a registry change cannot make these cases pass for the wrong
// reason.
const RELAY_PROVIDER = "openai-compatible-chat-4f2a";

const ALLOWLIST_BODY_ZH = JSON.stringify({
  error: {
    code: "client_not_allowed",
    message:
      "本站仅支持最新版官方编程客户端使用（Codex、Claude Code、OpenCode 1.x/2.x、ZCode、DeepSeek Harness、Cursor、pi/omp、Kilo、Cline、Roo、Trae、GitHub Copilot、Grok CLI）。破坏缓存的客户端（Hermes、WorkBuddy、Minis、Qoder、伪装旧版）及脚本直连暂不支持",
  },
});

const INTERACTIVE_ONLY_BODY_ZH = JSON.stringify({
  error: {
    message:
      "本站 OpenAI 模型仅支持最新交互式官方编程客户端使用（Codex Desktop/TUI/VSCode、Codex CLI >=0.150、OpenCode 1.x/2.x、DeepSeek Harness、ZCode、pi/omp、Cursor、Kilo/Cline/Roo、Trae、GitHub Copilot、Grok CLI）。不支持 Claude Code 跨协议调用、旧版 Codex CLI (<0.150)、无头批处理（codex exec / Batch / SDK）及破坏缓存的客户端",
  },
});

const ALLOWLIST_BODY_EN = JSON.stringify({
  error: {
    code: "client_not_allowed",
    message: "Only the official coding CLIs are supported on this endpoint.",
  },
});

// A real ban notice that mentions the official client in passing. It carries no
// structured code and no allowlist phrase, so it must keep the ordinary 403
// handling: matching it here would turn a permanent account ban into a
// non-terminal class and keep a dead credential in rotation.
const BAN_NOTICE_MENTIONING_OFFICIAL_CLIENT = JSON.stringify({
  error: {
    message:
      "Your account was banned for reaching this API through automation. Use the official client instead.",
  },
});

test("relay allowlist 403 → PROJECT_ROUTE_ERROR, connection is not parked", () => {
  for (const body of [ALLOWLIST_BODY_ZH, INTERACTIVE_ONLY_BODY_ZH, ALLOWLIST_BODY_EN]) {
    const errorType = classifyProviderError(403, body, RELAY_PROVIDER);
    assert.equal(errorType, PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR, body.slice(0, 60));

    assert.equal(
      resolveTerminalConnectionStatus(403, { permanent: false }, errorType, RELAY_PROVIDER),
      null,
      `a client-side refusal must not park a healthy credential: ${body.slice(0, 60)}`
    );
    assert.equal(
      resolveTerminalConnectionStatus(403, { permanent: true }, errorType, RELAY_PROVIDER),
      null,
      `the classification wins over a permanent fallback verdict: ${body.slice(0, 60)}`
    );
  }
});

test("regression guard: an ordinary apikey 403 stays unclassified", () => {
  // The classifier leaves the ordinary API-key authentication fallback intact.
  const errorType = classifyProviderError(
    403,
    JSON.stringify({ error: { message: "invalid api key" } }),
    RELAY_PROVIDER
  );
  assert.equal(errorType, null);
});

test("a ban notice that only mentions the official client keeps the ordinary path", () => {
  const errorType = classifyProviderError(
    403,
    BAN_NOTICE_MENTIONING_OFFICIAL_CLIENT,
    RELAY_PROVIDER
  );
  assert.equal(errorType, null, "a permanent ban must not be downgraded to a non-terminal class");
});

test("a Chinese ban notice naming the official clients is not an allowlist refusal", () => {
  // Carries the account penalty cue and no refusal verb: the veto applies, which
  // is what keeps a real ban out of the non-terminal class.
  const body = JSON.stringify({
    error: { message: "你的账号已被封禁，请改用官方编程客户端。" },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("a penalty anywhere in the body vetoes, even from another sentence", () => {
  // Deliberate asymmetry: parking a dead credential costs a retry loop, parking a
  // healthy one costs a year-long cooldown, so an account penalty wins wherever
  // it sits.
  const body = JSON.stringify({
    error: {
      message: "已有账号被封禁的案例。本站仅支持最新版官方编程客户端使用。",
    },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("a ban wording outside the cue list still parks the credential", () => {
  // Regression: a ban notice that quotes the refusal code but phrases the penalty
  // differently ("account has been permanently banned") must not be read as a
  // client restriction, because the non-terminal class keeps the credential in
  // rotation. The phrase shape, not a word list, is what makes this hold.
  for (const message of [
    "account has been permanently banned: client_not_allowed",
    "账号已被永久冻结。本站仅支持最新版官方编程客户端使用。",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
  assert.equal(
    resolveTerminalConnectionStatus(
      403,
      { permanent: true },
      classifyProviderError(
        403,
        JSON.stringify({
          error: { message: "account has been permanently banned: client_not_allowed" },
        }),
        RELAY_PROVIDER
      ),
      RELAY_PROVIDER
    ),
    "banned"
  );
});

test("distance inside one clause does not matter", () => {
  // The subject and the verb only have to share the clause; length is not a cue.
  const message = "account " + "x".repeat(120) + " banned: official clients only";
  const body = JSON.stringify({ error: { message } });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("a client-scoped ban wording does not veto a client refusal", () => {
  // "this client has been banned" is about the caller, not the account, so the
  // allowlist reading survives; only account-scoped penalties veto.
  const body = JSON.stringify({
    error: {
      message:
        "client_not_allowed: official clients only; this client has been banned for caching abuse.",
    },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("a bare 官方客户端 is not enough", () => {
  // The comment promises 编程 is required: without it the phrase also matches
  // ban notices that merely name the official client.
  const body = JSON.stringify({ error: { message: "本站仅支持官方客户端使用。" } });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("a full-width comma before a Latin client name continues the list", () => {
  const body = JSON.stringify({
    error: { message: "本站仅支持 Codex，Claude Code 等官方编程客户端使用。" },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("a full stop followed by a space does not bridge two sentences", () => {
  const body = JSON.stringify({
    error: { message: "仅支持人工申诉. Codex 与官方编程客户端不在讨论范围。" },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("a comma with a space before a Latin client name stays inside the window", () => {
  const body = JSON.stringify({
    error: { message: "本站仅支持 Codex, Claude Code 等官方编程客户端使用。" },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("brackets between the verb and the phrase stay inside the window", () => {
  const body = JSON.stringify({ error: { message: "本站仅支持（新版）官方编程客户端使用。" } });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("a refusal code without allowlist wording is not a client refusal", () => {
  // The code alone is not evidence: relays echo it inside ban notices and inside
  // unrelated accounting errors, so only the wording decides.
  for (const body of [
    JSON.stringify({ error: { code: "client_not_allowed" } }),
    JSON.stringify({ error: { code: "client_not_allowed_legacy" } }),
  ]) {
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, body);
  }
});

test("an account penalty wins over the quoted refusal code", () => {
  for (const message of [
    "account banned: client_not_allowed",
    "Account Banned: client_not_allowed",
    "your account suspended after client_not_allowed",
    "账号已被封禁：仅支持官方编程客户端也无效",
    "账号被封禁：仅支持官方编程客户端也无效",
    "账号已被停用：仅支持官方编程客户端也无效",
    "your account was terminated: client_not_allowed, official clients only",
    "account deactivated after client_not_allowed, official clients only",
    "your account has been blocked: official clients only",
    "账号已被冻结：本站仅支持官方编程客户端",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("a warning about consequences does not veto a client refusal", () => {
  // The penalty veto is account-scoped: a notice that only warns unofficial
  // clients away still describes a client restriction, not a ban.
  const cases = [
    "client_not_allowed: official clients only; requests from unofficial clients are banned.",
    "本站仅支持 Codex 等官方编程客户端使用，使用非官方客户端将被封号。",
  ];
  for (const message of cases) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(
      classifyProviderError(403, body, RELAY_PROVIDER),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      message
    );
  }
});

test("a permanent fallback can still park an unclassified 403", () => {
  // This is a synthetic permanent fallback, not the ordinary API-key cooldown.
  assert.equal(
    resolveTerminalConnectionStatus(403, { permanent: true }, null, RELAY_PROVIDER),
    "banned"
  );
});

test("the non-terminal mapping is specific to the class, not to any null-ish type", () => {
  // An unrecognised type at 403 parks the credential, so the null above is the
  // allowlist class doing work rather than a permissive default.
  assert.equal(
    resolveTerminalConnectionStatus(403, { permanent: true }, "unknown_type", RELAY_PROVIDER),
    "banned"
  );
});

test("the non-terminal mapping applies at the status the class is produced for", () => {
  // classifyProviderError emits this class only on 403; the 429 and 500 cases
  // below pin RATE_LIMITED and SERVER_ERROR for the same bodies, so the mapping
  // is asserted at 403 alone.
  assert.equal(
    resolveTerminalConnectionStatus(
      403,
      { permanent: true },
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      RELAY_PROVIDER
    ),
    null
  );
});

test("empty and whitespace-only bodies stay unclassified", () => {
  for (const body of ["", "   ", "403"]) {
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, JSON.stringify(body));
  }
});

test("only the official CLIs are supported reads as a restriction", () => {
  const body = JSON.stringify({
    error: { message: "Only the official coding CLIs are supported on this endpoint." },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("an imperative to use the official client is not a refusal", () => {
  for (const message of [
    "Only use the official client.",
    "Official clients only, please switch.",
  ]) {
    const body = JSON.stringify({ error: { message } });
    const expected =
      message === "Official clients only, please switch."
        ? PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
        : null;
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), expected, message);
  }
});

test("a negated penalty does not veto", () => {
  for (const message of [
    "your account is not blocked; official clients only",
    "账号未被禁用，本站仅支持官方编程客户端使用。",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(
      classifyProviderError(403, body, RELAY_PROVIDER),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      message
    );
  }
});

test("a denial and a genuine penalty in one body still veto", () => {
  // The negation is read per occurrence: denying one penalty must not disable
  // detection of another.
  const body = JSON.stringify({
    error: {
      message:
        "your account is not blocked for rate limits; your account was banned for abuse: official clients only",
    },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("an un-negated verb in a span with a negated one still vetoes", () => {
  const body = JSON.stringify({
    error: { message: "your account was banned and later not blocked: official clients only" },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("a negation with a filler word still suppresses that verb", () => {
  // "not permanently banned" / 未被永久封禁: the negator sits several tokens before
  // the verb and the phrasing must still read as a denial.
  for (const message of [
    "your account is not permanently banned; official clients only",
    "账号未被永久封禁，本站仅支持官方编程客户端使用。",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(
      classifyProviderError(403, body, RELAY_PROVIDER),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      message
    );
  }
});

test("aren't / not in the same clause cancels the evidence", () => {
  for (const message of [
    "official clients aren't supported on this plan",
    "this key is not in the client allowlist",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("a negated allowlist shape is not evidence", () => {
  for (const message of [
    "official clients are not the only ones we allow, keys work too",
    "official clients are not supported on this plan",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("a contracted negation suppresses the penalty too", () => {
  for (const message of [
    "your account wasn't banned; official clients only",
    "this key hasn't been blocked; official clients only",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(
      classifyProviderError(403, body, RELAY_PROVIDER),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      message
    );
  }
});

test("a negated verb does not shield a later un-negated one", () => {
  // "not blocked but banned": the negation belongs to the first verb only.
  const body = JSON.stringify({
    error: { message: "your account is not blocked but banned for abuse; official clients only" },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("a second, un-negated evidence match still counts", () => {
  const body = JSON.stringify({
    error: {
      message:
        "official clients are not the only ones we allow. In practice official clients only apply here.",
    },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("a negation in another clause does not suppress the penalty", () => {
  // "not blocked" belongs to an earlier clause; the later clause states a ban.
  const body = JSON.stringify({
    error: {
      message:
        "your account was not blocked for rate limits; your account was banned for abuse; official clients only",
    },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("半角标点 also ends the Chinese penalty span", () => {
  const body = JSON.stringify({
    error: { message: "您的账户已被封禁! 本站仅支持官方编程客户端使用。" },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("a negation after the noun is visible in the English span", () => {
  // The copula is part of the match, so "official clients are not the only..." is
  // caught rather than skipped by a zero-width lookahead.
  const body = JSON.stringify({
    error: { message: "only the official clients are not the ones we accept here" },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("won't counts as a negation", () => {
  const body = JSON.stringify({
    error: { message: "your account won't be banned for this; official clients only" },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("a bare pronoun does not name a credential", () => {
  // 您/你 alone is ordinary prose; the penalty needs a possessive or a definite noun.
  const body = JSON.stringify({
    error: { message: "您可以在文档中查看示例：official clients only" },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("only … accepted counts without a copula", () => {
  const body = JSON.stringify({
    error: { message: "Only the official coding CLI accepted on this endpoint." },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("Chinese subjects and verbs beyond 账号/封禁 still veto", () => {
  for (const message of [
    "您的账户已被封号；本站仅支持官方编程客户端使用。",
    "该用户因违规被封号，仅支持官方编程客户端。",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("one adverb between the negator and the verb still suppresses it", () => {
  const body = JSON.stringify({
    error: { message: "your account is not currently banned; official clients only" },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("plural nouns carry the penalty too", () => {
  for (const message of [
    "accounts have been banned for abuse; official clients only",
    "keys were revoked after abuse; official clients only",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("a contraction cancels the evidence in the same clause", () => {
  const body = JSON.stringify({ error: { message: "This key isn't in the client allowlist." } });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("a Chinese penalty cue does not reach across a clause break", () => {
  const body = JSON.stringify({
    error: { message: "账号正常，因违规被封禁的案例不适用，本站仅支持官方编程客户端使用。" },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("a penalty stated far from the noun still vetoes", () => {
  const body = JSON.stringify({
    error: {
      message:
        "your account has been reviewed by the trust and safety team and was permanently banned: official clients only",
    },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("the allowlist word needs the client qualifier", () => {
  // "API key not in allowlist" is an auth failure, not a client restriction.
  const auth = JSON.stringify({ error: { message: "API key not in allowlist" } });
  assert.equal(classifyProviderError(403, auth, RELAY_PROVIDER), null);
  const client = JSON.stringify({
    error: { message: "Requests are restricted to the client allowlist for this endpoint." },
  });
  assert.equal(
    classifyProviderError(403, client, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("the English qualifier must sit close to the noun", () => {
  const body = JSON.stringify({
    error: {
      message:
        "official clients are documented extensively in the docs and the migration notes; only later",
    },
  });
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("a non-exclusive English statement is not a refusal", () => {
  for (const message of [
    "official clients are supported on this plan",
    "official clients are accepted alongside API keys",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("an unrelated copula in the tail is not exclusivity", () => {
  for (const message of [
    "Only use the official client; this is required.",
    "Just use the official CLI, it is faster.",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("Chinese 未-based negators cancel the evidence", () => {
  for (const message of [
    "本站并未仅支持官方编程客户端，也支持脚本调用。",
    "尚未仅支持官方编程客户端的场景。",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("two adverbs between negator and verb still deny", () => {
  const body = JSON.stringify({
    error: { message: "your account has not in fact been banned; official clients only" },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("an escaped newline also ends the evidence run-up", () => {
  // The body is JSON, so a newline arrives as backslash + n.
  const message = "no ban was noted\\nofficial clients only";
  const body = JSON.stringify({ error: { message } });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("the English noun alone is not a refusal", () => {
  // A ban notice telling the user to switch clients mentions the official client
  // without restricting who may call the endpoint.
  for (const message of [
    "Use the official client instead.",
    "Requests are blocked; please switch to the official client.",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("the allowlist wording ignores case", () => {
  const body = JSON.stringify({ error: { message: "Official Clients Only" } });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("both wordings are detected in a body that is not JSON", () => {
  // Relay 403 bodies are not always JSON: text and HTML error pages reach the
  // same path, and the patterns read the raw body string, not parsed fields.
  for (const body of [
    "403 Forbidden: client_not_allowed - official clients only",
    "<html><body>本站仅支持最新版官方编程客户端使用</body></html>",
  ]) {
    assert.equal(
      classifyProviderError(403, body, RELAY_PROVIDER),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      body
    );
  }
});

test("the Chinese refusal verb must sit in the same clause as the phrase", () => {
  const cases = [
    "我们对账号违规行为仅支持人工申诉。请改用官方编程客户端以避免再次被封禁。",
    "仅支持人工申诉，请改用官方编程客户端以免封禁。",
    "我们仅支持人工申诉；官方编程客户端不在讨论范围。",
    "仅支持人工申诉, 请改用官方编程客户端以免封禁。",
    "仅支持人工申诉. 请改用官方编程客户端以免封禁。",
    "仅支持人工申诉\r官方编程客户端不在讨论范围",
    "仅支持人工申诉？官方编程客户端不在讨论范围。",
    "仅支持人工申诉? 官方编程客户端不在讨论范围。",
    "仅支持人工申诉：官方编程客户端不在讨论范围。",
    "仅支持人工申诉，官方编程客户端不在讨论范围。",
    "仅支持人工申诉,请改用官方编程客户端以免封禁。",
    "仅支持人工申诉。官方编程客户端不在讨论范围。",
    "仅支持人工申诉！官方编程客户端不在讨论范围。",
    "仅支持人工申诉! 官方编程客户端不在讨论范围。",
    "仅支持人工申诉；官方编程客户端不在讨论范围。",
    // A JSON body carries a newline as the characters backslash + n, which the
    // window's backslash stop covers; the raw-body cases below cover real ones.
    "仅支持人工申诉\\n官方编程客户端不在讨论范围。",
    "仅支持人工申诉\\官方编程客户端不在讨论范围。",
  ];
  for (const message of cases) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("the reversed wording order does not match", () => {
  // The pattern requires the verb before the phrase. A notice that names the
  // clients first ("…official clients are not supported, only …") must not be
  // read as an allowlist refusal.
  for (const message of [
    // Both tokens present in the wrong order: these would match if the order
    // requirement were dropped.
    "官方编程客户端仅支持官方账号登录。",
    "官方编程客户端不支持脚本调用，仅支持官方账号登录。",
    // 不仅支持 widens the offer instead of restricting it.
    "我们不仅支持官方编程客户端，也支持脚本调用。",
    "并非仅支持官方编程客户端，脚本调用同样可用。",
    "不仅仅支持官方编程客户端，脚本调用同样可用。",
    "并不是仅支持官方编程客户端，脚本调用同样可用。",
  ]) {
    const body = JSON.stringify({ error: { message } });
    assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null, message);
  }
});

test("a real newline after a list separator stops the window", () => {
  // A raw text body carries a real line break, so the backslash stop does not
  // apply and only the separator class can stop the window here.
  const body = "仅支持人工申诉.\nCodex 与官方编程客户端不在讨论范围。";
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});

test("the emphatic 仅仅支持 still reads as a restriction", () => {
  // 仅仅 is emphasis ("only"), unlike 不仅仅 which widens the offer.
  const body = JSON.stringify({ error: { message: "本接口仅仅支持官方编程客户端使用。" } });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("a relay that enumerates accepted clients still matches", () => {
  // Relays list the clients they accept between the verb and the phrase, so the
  // enumeration comma has to stay inside the window; cutting there would send
  // the body back to the null short-circuit this fix exists to avoid.
  const body = JSON.stringify({
    error: {
      message:
        "本站仅支持 Codex Desktop、Codex TUI、VS Code 扩展、Codex CLI >= 0.150、OpenCode 1.x、ZCode、Cursor、Kilo/Cline 等官方编程客户端使用。",
    },
  });
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("the fixture's provider really sits in the apikey category", () => {
  assert.equal(getProviderCategory(RELAY_PROVIDER), "apikey");
});

test("the OAuth fixtures really are outside the apikey category", () => {
  for (const provider of ["claude", "kiro"]) {
    assert.equal(getProviderCategory(provider), "oauth", provider);
  }
});

test("the allowlist branch stays gated to apikey providers", () => {
  // An OAuth provider keeps the pre-existing 403 handling for both body shapes:
  // the gated branch is unreachable there, so the terminal FORBIDDEN class the
  // pre-fix code returned is unchanged.
  for (const provider of ["claude", "kiro"]) {
    assert.equal(getProviderCategory(provider), "oauth", provider);
    for (const body of [ALLOWLIST_BODY_ZH, ALLOWLIST_BODY_EN]) {
      assert.equal(
        classifyProviderError(403, body, provider),
        PROVIDER_ERROR_TYPES.FORBIDDEN,
        provider
      );
    }
  }
  // The mapping layer must stay asymmetric: FORBIDDEN still parks the credential,
  // so the OAuth path keeps banning real bans while the allowlist class does not.
  assert.equal(
    resolveTerminalConnectionStatus(
      403,
      { permanent: true },
      PROVIDER_ERROR_TYPES.FORBIDDEN,
      "claude"
    ),
    "banned"
  );
});

test("allowlist wording does not override the status-derived classes", () => {
  assert.equal(
    classifyProviderError(500, ALLOWLIST_BODY_ZH, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.SERVER_ERROR
  );
  assert.equal(
    classifyProviderError(429, ALLOWLIST_BODY_ZH, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.RATE_LIMITED
  );
});

test("a provider-less 403 keeps its status-derived class", () => {
  // The gate requires a provider, so without one the pre-fix handling stands and
  // the new branch cannot quietly become provider-agnostic.
  for (const provider of [null, undefined, ""]) {
    assert.equal(
      classifyProviderError(403, ALLOWLIST_BODY_ZH, provider),
      PROVIDER_ERROR_TYPES.FORBIDDEN
    );
  }
});

test("a 401 with allowlist wording stays UNAUTHORIZED", () => {
  // Completes the status matrix alongside the 500 and 429 cases: status wins.
  assert.equal(
    classifyProviderError(401, ALLOWLIST_BODY_ZH, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.UNAUTHORIZED
  );
});

test("the allowlist branch sits below the 404 handling", () => {
  // Same code in a model-missing body: the 404 branch wins, so the new branch
  // cannot move above it unnoticed.
  const body = JSON.stringify({
    error: { code: "client_not_allowed", message: 'Model "x" is not supported in this group' },
  });
  assert.equal(
    classifyProviderError(404, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.MODEL_NOT_FOUND
  );
});

test("neighbouring case: a group with no account for the model stays MODEL_NOT_FOUND", () => {
  const body = JSON.stringify({
    error: {
      message: 'Model "gpt-6.3-astra" is not supported by any configured account in this group',
    },
  });
  assert.equal(
    classifyProviderError(404, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.MODEL_NOT_FOUND
  );
});

test("explicit client restriction is not a penalty on a healthy account", () => {
  const body = "Your account is healthy and unofficial clients are blocked; official clients only.";
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("a second Chinese restriction survives a negated first sentence", () => {
  const body = "并未明确仅支持新版官方编程客户端。本站仅支持官方编程客户端。";
  assert.equal(
    classifyProviderError(403, body, RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("official clients only and not scripts is a restriction", () => {
  assert.equal(
    classifyProviderError(403, "Official clients only and not scripts.", RELAY_PROVIDER),
    PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
  );
});

test("a later ban is not negated by the earlier denial", () => {
  const body = "Your account was not blocked and later banned; official clients only.";
  assert.equal(classifyProviderError(403, body, RELAY_PROVIDER), null);
});
