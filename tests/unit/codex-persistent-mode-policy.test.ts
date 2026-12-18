import test from "node:test";
import assert from "node:assert/strict";
import {
  compareSemver,
  evaluateCodexAppServerPersistentEligibility,
  extractCodexCliVersion,
  materializePublicPersistentBody,
  parsePersistentModeIntent,
  validateCodexAppServerPersistentRequest,
  validatePublicResponsesPersistentRequest,
  type CodexAppServerPersistentCapability,
} from "../../open-sse/executors/codex/persistentMode.ts";
import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import type { ProviderCredentials } from "../../open-sse/executors/base.ts";

function buildCapability(
  overrides: Partial<CodexAppServerPersistentCapability> = {}
): CodexAppServerPersistentCapability {
  return {
    authState: "authenticated",
    cliVersion: "0.178.0",
    models: new Map([
      ["gpt-6.3-astra", { supportedEfforts: ["low", "medium", "high", "max", "persistent"], showInPicker: true }],
      ["gpt-5.3-codex", { supportedEfforts: ["low", "medium", "high"], showInPicker: true }],
      ["gpt-reserve", { supportedEfforts: ["low", "persistent"], showInPicker: true }],
    ]),
    discoveredAtMs: 1_000_000,
    url: "ws://127.0.0.1:4321",
    ...overrides,
  };
}

test("ordinary request remains inactive and untouched", () => {
  const body = { model: "gpt-6.3-astra", input: "hello", reasoning: { effort: "high" } };
  const intent = parsePersistentModeIntent(body);
  assert.equal(intent.active, false);
  assert.equal(intent.source, "none");
  assert.equal(validatePublicResponsesPersistentRequest(body, "openai").ok, true);
  assert.equal(validatePublicResponsesPersistentRequest(body, "codex").ok, true);
});

test("public Responses persistent contract validates deadline, fixed-effort conflict, truncation, and conversation", () => {
  const valid = validatePublicResponsesPersistentRequest(
    {
      model: "gpt-6.3-astra",
      background: true,
      input: "plan migration",
      tools: [{ type: "clock" }],
      reasoning: { experimental: { persistent: { deadline: "24h" } } },
    },
    "openai"
  );
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.intent.active, true);
    assert.equal(valid.intent.deadline, "24h");
    assert.equal(valid.intent.hasClockTool, true);
  }

  const badDeadline = validatePublicResponsesPersistentRequest(
    {
      model: "gpt-6.3-astra",
      reasoning: { experimental: { persistent: { deadline: "48h" } } },
    },
    "openai"
  );
  assert.equal(badDeadline.ok, false);
  if (!badDeadline.ok) assert.equal(badDeadline.code, "persistent_invalid_deadline");

  const effortConflict = validatePublicResponsesPersistentRequest(
    {
      model: "gpt-6.3-astra",
      reasoning: { effort: "high", experimental: { persistent: { deadline: "24h" } } },
    },
    "openai"
  );
  assert.equal(effortConflict.ok, false);
  if (!effortConflict.ok) assert.equal(effortConflict.code, "persistent_effort_conflict");

  const withTruncation = validatePublicResponsesPersistentRequest(
    {
      model: "gpt-6.3-astra",
      truncation: "auto",
      reasoning: { experimental: { persistent: { deadline: "24h" } } },
    },
    "openai"
  );
  assert.equal(withTruncation.ok, false);
  if (!withTruncation.ok) assert.equal(withTruncation.code, "persistent_incompatible_parameter");

  const withConversation = validatePublicResponsesPersistentRequest(
    {
      model: "gpt-6.3-astra",
      conversation: "conv_123",
      reasoning: { experimental: { persistent: { deadline: "24h" } } },
    },
    "openai"
  );
  assert.equal(withConversation.ok, false);
  if (!withConversation.ok) assert.equal(withConversation.code, "persistent_incompatible_parameter");

  const unsupportedProvider = validatePublicResponsesPersistentRequest(
    {
      model: "gpt-6.3-astra",
      reasoning: { experimental: { persistent: { deadline: "24h" } } },
    },
    "openrouter"
  );
  assert.equal(unsupportedProvider.ok, false);
  if (!unsupportedProvider.ok) assert.equal(unsupportedProvider.code, "persistent_unsupported_transport");
});

test("configuration_update renewal item parses and validates deadline", () => {
  const renewalValid = validatePublicResponsesPersistentRequest(
    {
      model: "gpt-6.3-astra",
      previous_response_id: "resp_123",
      tools: [{ type: "clock" }],
      input: [
        { type: "function_call_output", call_id: "c1", output: "ok" },
        { type: "configuration_update", reasoning: { experimental: { persistent: { deadline: "24h" } } } },
      ],
    },
    "openai"
  );
  assert.equal(renewalValid.ok, true);
  if (renewalValid.ok) assert.equal(renewalValid.intent.hasConfigurationUpdateRenewal, true);
});

test("materializePublicPersistentBody converts explicit persistent_mode flag to documented Responses wire fields without adding fixed effort", () => {
  const raw: Record<string, unknown> = {
    model: "gpt-6.3-astra",
    persistent_mode: true,
    background: true,
    input: "work",
  };
  const intent = parsePersistentModeIntent(raw);
  const wire = materializePublicPersistentBody(raw, intent);
  assert.equal(wire.persistent_mode, undefined);
  assert.deepEqual(wire.reasoning, { experimental: { persistent: { deadline: "24h" } } });
  assert.deepEqual(wire.tools, [{ type: "clock" }]);
});

test("extractCodexCliVersion, compareSemver, and eligibility distinguish absent, stale, version, revoked, and ineligible states", () => {
  assert.equal(extractCodexCliVersion("codex_cli_rs/0.178.0 (Windows NT)"), "0.178.0");
  assert.equal(compareSemver("0.178.0", "0.178.0"), 0);
  assert.equal(compareSemver("0.177.9", "0.178.0"), -1);
  assert.equal(compareSemver("0.179.0", "0.178.0"), 1);

  const staleNull = evaluateCodexAppServerPersistentEligibility({
    model: "gpt-6.3-astra",
    capabilitySnapshot: null,
  });
  assert.equal(staleNull.eligible, false);
  if (!staleNull.eligible) assert.equal(staleNull.code, "persistent_stale_discovery");

  const staleAge = evaluateCodexAppServerPersistentEligibility({
    model: "gpt-6.3-astra",
    capabilitySnapshot: buildCapability({ discoveredAtMs: 1_000 }),
    nowMs: 1_000_000,
    maxAgeMs: 60_000,
  });
  assert.equal(staleAge.eligible, false);
  if (!staleAge.eligible) assert.equal(staleAge.code, "persistent_stale_discovery");

  const revoked = evaluateCodexAppServerPersistentEligibility({
    model: "gpt-6.3-astra",
    capabilitySnapshot: buildCapability({ authState: "logged_out" }),
    nowMs: 1_000_500,
  });
  assert.equal(revoked.eligible, false);
  if (!revoked.eligible) assert.equal(revoked.code, "persistent_access_revoked");

  const oldCli = evaluateCodexAppServerPersistentEligibility({
    model: "gpt-6.3-astra",
    capabilitySnapshot: buildCapability({ cliVersion: "0.177.2" }),
    nowMs: 1_000_500,
  });
  assert.equal(oldCli.eligible, false);
  if (!oldCli.eligible) assert.equal(oldCli.code, "persistent_version_mismatch");

  const reserveBlocked = evaluateCodexAppServerPersistentEligibility({
    model: "gpt-reserve",
    capabilitySnapshot: buildCapability(),
    nowMs: 1_000_500,
  });
  assert.equal(reserveBlocked.eligible, false);
  if (!reserveBlocked.eligible) assert.equal(reserveBlocked.code, "persistent_not_offered");

  const unofferedModel = evaluateCodexAppServerPersistentEligibility({
    model: "gpt-5.3-codex",
    capabilitySnapshot: buildCapability(),
    nowMs: 1_000_500,
  });
  assert.equal(unofferedModel.eligible, false);
  if (!unofferedModel.eligible) assert.equal(unofferedModel.code, "persistent_not_offered");

  const eligible = evaluateCodexAppServerPersistentEligibility({
    model: "gpt-6.3-astra",
    capabilitySnapshot: buildCapability(),
    nowMs: 1_000_500,
  });
  assert.equal(eligible.eligible, true);
});

test("CodexExecutor rejects Persistent mode on direct Codex OAuth HTTP without silent stripping or effort remapping", async () => {
  const exec = new CodexExecutor();
  let fetchCalled = false;
  const origFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    fetchCalled = true;
    return new Response("{}", { status: 200 });
  }) as typeof fetch;

  try {
    const creds: ProviderCredentials = {
      connectionId: "conn-codex-oauth",
      accessToken: "oauth-token",
      providerSpecificData: { codexTransport: "http" },
    };
    const res = await exec.execute({
      model: "gpt-6.3-astra",
      body: {
        model: "gpt-6.3-astra",
        input: "task",
        reasoning: { effort: "persistent" },
      },
      stream: false,
      credentials: creds,
    });
    assert.equal(fetchCalled, false);
    assert.equal(res.response.status, 400);
    const errBody = (await res.response.json()) as { error?: { code?: string } };
    assert.equal(errBody.error?.code, "persistent_unsupported_transport");
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("DefaultExecutor preserves Responses persistent request on openai and rejects incompatible providers before upstream fetch", async () => {
  const captured: Array<{ url: string; body: Record<string, unknown> }> = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const parsedBody =
      typeof init?.body === "string" ? (JSON.parse(init.body) as Record<string, unknown>) : {};
    captured.push({ url, body: parsedBody });
    return Response.json({ id: "resp_openai_1", status: "queued" }, { status: 200 });
  }) as typeof fetch;

  try {
    const openAiExec = new DefaultExecutor("openai");
    const okRes = await openAiExec.execute({
      model: "gpt-6.3-astra",
      body: {
        model: "gpt-6.3-astra",
        background: true,
        input: "Schedule tournament",
        tools: [{ type: "clock" }],
        reasoning: { experimental: { persistent: { deadline: "24h" } } },
      },
      stream: false,
      credentials: { apiKey: "sk-test", connectionId: "conn-openai-1" },
    });
    assert.equal(okRes.response.status, 200);
    assert.equal(captured.length, 1);
    assert.match(captured[0].url, /\/responses$/);
    assert.equal(captured[0].body.background, true);
    assert.deepEqual(captured[0].body.tools, [{ type: "clock" }]);
    assert.deepEqual(captured[0].body.reasoning, {
      experimental: { persistent: { deadline: "24h" } },
    });

    const badExec = new DefaultExecutor("groq");
    const badRes = await badExec.execute({
      model: "llama-3.3-70b-versatile",
      body: {
        model: "llama-3.3-70b-versatile",
        persistent_mode: true,
        input: "Schedule tournament",
      },
      stream: false,
      credentials: { apiKey: "gsk-test", connectionId: "conn-groq-1" },
    });
    assert.equal(captured.length, 1);
    assert.equal(badRes.response.status, 400);
    const errJson = (await badRes.response.json()) as { error?: { code?: string } };
    assert.equal(errJson.error?.code, "persistent_unsupported_transport");
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("validateCodexAppServerPersistentRequest allows persistent effort alias and explicit flag", () => {
  const res = validateCodexAppServerPersistentRequest({
    model: "gpt-6.3-astra",
    reasoning: { effort: "persistent" },
    input: "run",
  });
  assert.equal(res.ok, true);
  if (res.ok) assert.equal(res.intent.source, "effort_alias");
});
