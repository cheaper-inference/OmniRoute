import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const dir = mkdtempSync(join(tmpdir(), "hardware-wire-"));
process.env.DATA_DIR = dir;
process.env.PII_REDACTION_ENABLED = "true";
process.env.PII_REVERSIBLE_VAULT_ENABLED = "true";
const { configureHardwarePrivacy, guardrailRegistry } =
  await import("../../src/lib/guardrails/registry.ts");
const { runWithRequestTokenVault } = await import("../../src/lib/pii/requestTokenVaultScope.ts");
const { getActiveRequestTokenVault } = await import("../../src/lib/pii/tokenVault.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { resetDbInstance, getDbInstance } = await import("../../src/lib/db/core.ts");
const { saveCallLog } = await import("../../src/lib/usage/callLogs.ts");
const { closeCallLogArtifactWriter } = await import("../../src/lib/usage/callLogArtifactWriter.ts");
const { resolvePreviousResponseState } =
  await import("../../src/lib/db/responsesContinuationStore.ts");
const rules = { skus: ["ZX9000"], references: [] };
const secretLine = "ZX9000 REG_MODE 0x1FAB MODE[7:0]";
const provider = "openai-compatible-chat-lab";
const endpoint = "https://inside.invalid/v1/chat/completions";
const policy = {
  ...rules,
  destinations: [{ provider, connectionId: "inside", endpoint, tier: 0 as const }],
};
const context = { apiKeyInfo: { id: "synthetic" }, clientSessionId: "s", log: {} };

class Capture extends DefaultExecutor {
  sent: RequestInit[] = [];
  protected override async dispatchRequest(_url: string, init: RequestInit) {
    this.sent.push(init);
    return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
  }
}

async function dispatch(connectionId: string, origin: string, value: string) {
  const executor = new Capture(provider);
  await executor.execute({
    credentials: { connectionId, providerSpecificData: { baseUrl: origin + "/v1" } },
    model: "lab",
    stream: false,
    body: { model: "lab", messages: [{ role: "user", content: value }] },
  });
  assert.equal(executor.sent.length, 1);
  return executor.sent[0];
}

test.after(async () => {
  configureHardwarePrivacy(null);
  await closeCallLogArtifactWriter();
  resetDbInstance();
  rmSync(dir, { recursive: true });
});

test("the actual executor rechecks the final target and late user text on every send", async () => {
  configureHardwarePrivacy(policy);
  const reply = await runWithRequestTokenVault(async () => {
    const tokenVault = getActiveRequestTokenVault();
    const result = await guardrailRegistry.runPreCallHooks(
      { input: secretLine },
      { ...context, tokenVault }
    );
    assert.equal(result.blocked, false);
    assert.ok(!result.payload.input.includes("ZX9000"));
    const late = secretLine + " late";
    const relay = await dispatch("inside", "https://outside.invalid", late);
    assert.ok(!String(relay.body).includes("ZX9000"));
    assert.equal(relay.redirect, "error");
    const other = await dispatch("outside", "https://inside.invalid", late);
    assert.ok(!String(other.body).includes("ZX9000"));
    const trusted = await dispatch("inside", "https://inside.invalid", result.payload.input);
    assert.equal(JSON.parse(String(trusted.body)).messages[0].content, secretLine);
    const retry = await dispatch("outside", "https://outside.invalid", result.payload.input);
    assert.ok(!String(retry.body).includes("ZX9000"));
    return Response.json({ output_text: JSON.parse(String(relay.body)).messages[0].content });
  });
  assert.equal((await reply.json()).output_text, secretLine + " late");
});

test("private policy rejects invalid replacements and accepts a bounded private file", async () => {
  const { readHardwarePolicy } = await import("../../src/lib/guardrails/hardwareDispatch.ts");
  const path = join(dir, "policy.json");
  writeFileSync(path, JSON.stringify(policy), { mode: 0o600 });
  assert.deepEqual(readHardwarePolicy(path), policy);
  const insecure = join(dir, "public.json");
  writeFileSync(insecure, JSON.stringify(policy));
  const { chmodSync, symlinkSync } = await import("node:fs");
  chmodSync(insecure, 0o644);
  assert.throws(() => readHardwarePolicy(insecure));
  symlinkSync(path, path + ".link");
  assert.throws(() => readHardwarePolicy(path + ".link"));
  assert.throws(() =>
    configureHardwarePrivacy({
      ...policy,
      destinations: [...policy.destinations, ...policy.destinations],
    })
  );
});

test("protected successes and rejections keep accounting but not bodies, error text, transcripts or continuation", async () => {
  configureHardwarePrivacy(policy);
  const { loggableSessionTurn } = await import("../../src/lib/usage/usageHistory/sessionTurn.ts");
  const { currentHardwareScope } = await import("../../open-sse/utils/hardwareScope.ts");
  await runWithRequestTokenVault(async () => {
    assert.ok(currentHardwareScope());
    for (const status of [200, 422]) {
      const id = "masked-" + status;
      const body = { input: [{ type: "message", role: "user", content: secretLine }] };
      await saveCallLog({
        status,
        path: "/v1/responses",
        model: "lab",
        provider,
        method: "POST",
        correlationId: id,
        requestBody: body,
        apiKeyId: "client",
        responseId: id,
        error: status === 422 ? secretLine : null,
        responseBody: { text: secretLine },
        tokens: { prompt_tokens: 13 },
        pipeline: { clientRequest: { body }, clientResponse: { body: { output: [body] } } },
      });
      const row = getDbInstance()
        .prepare("SELECT * FROM call_logs WHERE correlation_id = ?")
        .get(id) as Record<string, unknown>;
      assert.equal(row.status, status);
      assert.equal(row.tokens_in, 13, "token accounting retained while bodies are omitted");
      assert.equal(row.detail_state, "none");
      assert.equal(row.error_summary, null);
      assert.ok(!JSON.stringify(row).includes("ZX9000"));
      assert.equal(resolvePreviousResponseState(id, "client"), null);
    }
    assert.equal(
      await loggableSessionTurn({
        apiKeyId: "client",
        sessionTurn: {
          userText: secretLine,
          assistantText: secretLine,
          toolNames: [],
          truncated: false,
        },
      }),
      null
    );
    return Response.json({ ok: true });
  });
  assert.equal(currentHardwareScope(), undefined);
});

test("final wire pass covers metadata-free tool descriptions, tool outputs, custom arguments and late PII", async () => {
  configureHardwarePrivacy(policy);
  const { currentHardwareScope } = await import("../../open-sse/utils/hardwareScope.ts");
  await runWithRequestTokenVault(async () => {
    const scope = currentHardwareScope()!;
    scope.bind("caller", "test");
    const email = ["hardware", "example.invalid"].join("@");
    const request = {
      model: "lab",
      instructions: email,
      tools: [{ type: "function", name: "read", description: secretLine }],
      input: [
        { type: "function_call_output", call_id: "t", output: secretLine },
        {
          type: "function_call",
          call_id: "t2",
          name: "read",
          arguments: JSON.stringify({ snippet: secretLine }),
        },
      ],
    };
    const init = { body: JSON.stringify(request) };
    const sent = String(scope.protect(provider, "other", endpoint, init).body);
    assert.ok(!sent.includes("ZX9000"));
    assert.ok(!sent.includes(email));
    assert.equal(JSON.parse(sent).input[1].call_id, "t2");
    assert.equal(JSON.parse(sent).tools[0].name, "read");
    assert.equal(init.body, JSON.stringify(request));
    assert.throws(() => scope.protect(provider, "other", endpoint, { body: "bad" }));
    return Response.json({ ok: true });
  });
});

test("official destinations stay masked and report a count-only tier, unknowns default to relay", async () => {
  const { currentHardwareScope } = await import("../../open-sse/utils/hardwareScope.ts");
  configureHardwarePrivacy({
    ...rules,
    destinations: [{ provider, connectionId: "official", endpoint, tier: 1 }],
  });
  await runWithRequestTokenVault(async () => {
    const scope = currentHardwareScope()!;
    scope.bind("caller", "a");
    for (const connection of ["official", "unknown"]) {
      const result = scope.protect(provider, connection, endpoint, {
        body: JSON.stringify({ input: secretLine }),
      });
      assert.ok(!String(result.body).includes("ZX9000"));
    }
    assert.deepEqual(scope.summary(), { intranet: 0, official: 1, relay: 1 });
    return Response.json({ ok: true });
  });
});

test("an in-flight request keeps its original decision when the policy is removed", async () => {
  const { currentHardwareScope } = await import("../../open-sse/utils/hardwareScope.ts");
  configureHardwarePrivacy(policy);
  await runWithRequestTokenVault(async () => {
    const scope = currentHardwareScope()!;
    configureHardwarePrivacy(null);
    const tokenVault = getActiveRequestTokenVault();
    const result = await guardrailRegistry.runPreCallHooks(
      { input: secretLine },
      { ...context, tokenVault }
    );
    assert.ok(!result.payload.input.includes("ZX9000"));
    const init = { body: JSON.stringify(result.payload) };
    assert.equal(
      JSON.parse(String(scope.protect(provider, "inside", endpoint, init).body)).input,
      secretLine
    );
    return Response.json({ ok: true });
  });
  assert.equal(currentHardwareScope(), undefined);
});

test("the executor repeats the wire check on a real rate-limit retry", async () => {
  const { currentHardwareScope } = await import("../../open-sse/utils/hardwareScope.ts");
  configureHardwarePrivacy(policy);
  class RetryCapture extends Capture {
    protected override async dispatchRequest(url: string, init: RequestInit) {
      if (this.sent.length) return super.dispatchRequest(url, init);
      this.sent.push(init);
      return Response.json(
        { error: { message: "retry later" } },
        { status: 429, headers: { "retry-after": "0" } }
      );
    }
  }
  await runWithRequestTokenVault(async () => {
    const scope = currentHardwareScope()!;
    scope.bind("synthetic", "retry");
    const executor = new RetryCapture(provider);
    const response = await executor.execute({
      credentials: {
        connectionId: "outside",
        providerSpecificData: { baseUrl: "https://outside.invalid/v1" },
      },
      model: "lab",
      stream: false,
      body: { model: "lab", messages: [{ role: "user", content: secretLine }] },
    });
    assert.equal(response.response.status, 200);
    assert.equal(executor.sent.length, 2);
    assert.deepEqual(scope.summary(), { intranet: 0, official: 0, relay: 2 });
    for (const init of executor.sent) {
      const marker = JSON.parse(String(init.body)).messages[0].content;
      assert.match(marker, /^<<PII_HW_SPEC_[A-Z0-9_]+>>$/);
      assert.equal(getActiveRequestTokenVault()?.resolve(marker), secretLine);
      assert.equal(init.redirect, "error");
    }
    return Response.json({ ok: true });
  });
});

test("a completed preview cannot regain a response or error outside the request scope", async () => {
  const usage = await import("../../src/lib/usage/usageHistory.ts");
  const { finalizeStreamRequestLog } =
    await import("../../open-sse/utils/streamFailureFinalization.ts");
  configureHardwarePrivacy(policy);
  let id = "";
  await runWithRequestTokenVault(async () => {
    id = usage.trackPendingRequest("lab", provider, "inside", true, { stage: "started" })!;
    return Response.json({ ok: true });
  });
  assert.ok(id);
  usage.updatePendingRequestById(id, { providerRequest: { text: secretLine } });
  usage.updatePendingRequestStreamChunksById(id, { client: [secretLine] });
  const pending = JSON.stringify(usage.getPendingById().get(id));
  finalizeStreamRequestLog({
    pendingRequestId: id,
    provider,
    model: "lab",
    connectionId: "inside",
    providerResponse: { text: secretLine },
    clientResponse: { text: secretLine },
    status: 502,
    error: secretLine,
  });
  const detail = usage.getCompletedDetails().get(id);
  assert.equal(detail?.status, 502);
  assert.ok(!JSON.stringify(detail).includes("ZX9000"));
  assert.ok(!pending.includes("ZX9000"));
});

test("private requests cannot read a stored continuation created before enablement", async () => {
  configureHardwarePrivacy(null);
  const store = await import("../../src/lib/db/responsesContinuationStore.ts");
  const pipeline = {
    clientRawRequest: { body: { input: [{ type: "message", role: "user", content: secretLine }] } },
    clientResponse: { output: [{ type: "message", role: "assistant", content: "ok" }] },
  };
  const ids = ["history-durable", "history-pending"];
  await saveCallLog({
    method: "POST",
    path: "/v1/responses",
    status: 200,
    model: "lab",
    provider,
    apiKeyId: "client",
    responseId: ids[0],
    pipeline,
  });
  store.seedPendingContinuationState(ids[1], "client", pipeline, false);
  try {
    for (const id of ids) assert.ok(resolvePreviousResponseState(id, "client"));
    configureHardwarePrivacy(policy);
    await runWithRequestTokenVault(async () => {
      assert.deepEqual(
        ids.map((id) => Boolean(resolvePreviousResponseState(id, "client"))),
        [false, false]
      );
      return Response.json({ ok: true });
    });
    for (const id of ids) assert.ok(resolvePreviousResponseState(id, "client"));
  } finally {
    store.clearPendingContinuationState(ids[1]);
  }
});

for (const streaming of [false, true]) {
  test(`private reply only restores explicit prose, stream=${streaming}`, async () => {
    configureHardwarePrivacy(policy);
    const email = ["operator", "example.invalid"].join("@");
    let markers = "";
    const reply = await runWithRequestTokenVault(async () => {
      const vault = getActiveRequestTokenVault()!;
      markers = [vault.tokenizeHardware(secretLine, null), vault.tokenize("email", email)].join(
        " "
      );
      const response = {
        output_text: markers,
        output: [
          {
            type: "message",
            content: [
              { type: "output_text", text: markers },
              { type: "refusal", refusal: markers },
            ],
          },
          { type: "function_call", arguments: JSON.stringify({ text: markers }) },
          { type: "local_shell_call", action: { command: [markers] } },
          { type: "computer_call", action: { type: "type", text: markers } },
          { type: "mcp_call", output: markers },
          { type: "code_interpreter_call", code: markers },
        ],
      };
      if (!streaming) return Response.json(response);
      return new Response(
        "data: " + JSON.stringify({ type: "response.completed", response }) + "\n\n",
        { headers: { "Content-Type": "text/event-stream" } }
      );
    });
    const value = streaming
      ? JSON.parse((await reply.text()).trim().slice(6)).response
      : await reply.json();
    assert.equal(value.output_text, secretLine + " " + email);
    assert.equal(value.output[0].content[0].text, value.output_text);
    assert.equal(value.output[3].action.text, markers);
    assert.equal(value.output[2].action.command[0], markers);
    assert.equal(value.output[4].output, markers);
    assert.equal(value.output[5].code, markers);
    assert.equal(JSON.parse(value.output[1].arguments).text, markers);
    assert.equal(value.output[0].content[1].refusal, markers);
  });
}

test("protected tools cannot expand an ordinary PII alias without any hardware match", async () => {
  configureHardwarePrivacy(policy);
  let token = "";
  const result = await runWithRequestTokenVault(async () => {
    token = getActiveRequestTokenVault()!.tokenize("email", "synthetic-mail")!;
    return Response.json({
      choices: [
        {
          message: {
            content: token,
            tool_calls: [{ function: { arguments: JSON.stringify({ x: token }) } }],
          },
        },
      ],
    });
  });
  const msg = (await result.json()).choices[0].message;
  assert.equal(msg.content, "synthetic-mail");
  assert.equal(JSON.parse(msg.tool_calls[0].function.arguments).x, token);
});

test("code drain and EOF never restore a hardware marker at any split boundary", async () => {
  const { RequestTokenVault } = await import("../../src/lib/pii/tokenVault.ts");
  const { createDetokenizeSseTransform } =
    await import("../../src/lib/pii/detokenizeSseTransform.ts");
  const vault = new RequestTokenVault();
  const marker = vault.tokenizeHardware(secretLine, null)!;
  assert.ok(marker);
  try {
    for (const terminal of ["done", "eof", "completed"]) {
      for (let n = 1; n < marker.length; n++) {
        for (const finish of [true, false]) {
          const parts = finish ? [marker.slice(0, n), marker.slice(n)] : [marker.slice(0, n)];
          const frames: object[] = parts.map((delta) => ({
            type: "response.code_interpreter_call_code.delta",
            item_id: "a",
            output_index: 0,
            delta,
          }));
          if (terminal === "done")
            frames.push({
              type: "response.code_interpreter_call_code.done",
              item_id: "a",
              output_index: 0,
              code: marker,
            });
          if (terminal === "completed")
            frames.push({
              type: "response.completed",
              response: { output: [{ type: "code_interpreter_call", code: marker }] },
            });
          const raw = frames.map((e) => "data: " + JSON.stringify(e) + "\n\n").join("");
          const output = await new Response(
            new Response(raw).body!.pipeThrough(createDetokenizeSseTransform(vault))
          ).text();
          assert.ok(!output.includes("ZX9000"));
          const joined = output
            .split("\n")
            .filter((l) => l.startsWith("data: {"))
            .map((l) => JSON.parse(l.slice(6)).delta ?? "")
            .join("");
          assert.equal(joined, parts.join(""));
        }
      }
    }
  } finally {
    vault.dispose();
  }
});

test("hardware classification survives an internal vault transfer", async () => {
  const { RequestTokenVault } = await import("../../src/lib/pii/tokenVault.ts");
  const first = new RequestTokenVault({ nonce: "SYNTHETI" });
  const next = new RequestTokenVault({ nonce: "TESTONLY" });
  try {
    const token = first.tokenizeHardware(secretLine, null)!;
    next.importTransfer(first.exportTransfer());
    assert.equal(next.replaceTokens(token, "json"), token);
    assert.equal(next.restoreHardware(token), secretLine);
  } finally {
    first.dispose();
    next.dispose();
  }
});

test("a failed registration must not change the active protection", async () => {
  const { installHardwarePolicy } = await import("../../src/lib/guardrails/hardwareDispatch.ts");
  const { currentHardwareScope } = await import("../../open-sse/utils/hardwareScope.ts");
  configureHardwarePrivacy(policy);
  assert.throws(() =>
    installHardwarePolicy(null, () => {
      throw new Error("registration failed");
    })
  );
  await runWithRequestTokenVault(async () => {
    assert.ok(currentHardwareScope());
    return Response.json({ ok: true });
  });
});

test("shared hardware runtime state is visible across duplicated module copies", async () => {
  const HW_DISPATCH_PATH = "../../src/lib/guardrails/hardwareDispatch.ts";
  const modA = await import(`${HW_DISPATCH_PATH}?copy=module-a`);
  const modB = await import(`${HW_DISPATCH_PATH}?copy=module-b`);
  const { installHardwarePolicy: installA } = modA;
  const { withHardwarePrivacy: withB, requestHardwareGuard: guardB } = modB;
  const installed: unknown[] = [];
  try {
    installA({ skus: ["ZX9000"], references: [] }, (guard) => installed.push(guard));
    assert.equal(installed.length, 1, "module A install registered a guard");
    const seenInB = withB(() => guardB());
    assert.equal(
      seenInB,
      installed[0],
      "module copy B must see policy installed by module copy A (process store, not module-local)"
    );
  } finally {
    installA(null, () => {});
  }
  assert.equal(
    withB(() => guardB()),
    undefined,
    "clearing policy in copy A also clears scope lookup state for copy B"
  );
});

test("cross-module PIIMaskerGuardrail copy cannot be skipped via disabledGuardrails", async () => {
  const { PIIMaskerGuardrail: LocalGuard } = await import("../../src/lib/guardrails/piiMasker.ts");
  const { PIIMaskerGuardrail: AltGuard } = await import(
    `${"../../src/lib/guardrails/piiMasker.ts"}?copy=alt-registry`
  );
  const { resetGuardrailsForTests } = await import("../../src/lib/guardrails/registry.ts");
  configureHardwarePrivacy(null);
  const altGuard = new AltGuard({ hardware: rules });
  assert.equal(altGuard.name, "pii-masker");
  assert.equal(altGuard.requiresHardwareMasking, true);
  assert.equal(
    altGuard instanceof LocalGuard,
    false,
    "fixture must be a cross-module guard instance"
  );
  try {
    guardrailRegistry.register(altGuard);
    await runWithRequestTokenVault(async () => {
      const tokenVault = getActiveRequestTokenVault();
      const result = await guardrailRegistry.runPreCallHooks(
        { input: secretLine },
        { ...context, tokenVault, disabledGuardrails: ["pii-masker"] }
      );
      const entry = result.results.find((r) => r.guardrail === "pii-masker");
      assert.ok(entry, "pii-masker entry recorded");
      assert.equal(
        entry.skipped,
        false,
        "hardware guard must not be skipped by caller disabledGuardrails"
      );
      assert.equal(result.blocked, false);
      assert.ok(
        !(result.payload as { input: string }).input.includes("ZX9000"),
        "hardware still masked in preCall payload with vault"
      );
      return Response.json({ ok: true });
    });
  } finally {
    resetGuardrailsForTests({ registerDefaults: true });
    configureHardwarePrivacy(null);
  }
});

test("invalid OMNI_HARDWARE_POLICY_FILE fails default registration before mutating registry", async () => {
  const { registerDefaultGuardrails, resetGuardrailsForTests } =
    await import("../../src/lib/guardrails/registry.ts");
  const savedEnv = process.env.OMNI_HARDWARE_POLICY_FILE;
  configureHardwarePrivacy(null);
  try {
    resetGuardrailsForTests({ registerDefaults: false });
    assert.equal(guardrailRegistry.list().length, 0, "registry cleared for test");
    process.env.OMNI_HARDWARE_POLICY_FILE = join(dir, "does-not-exist-policy.json");
    assert.throws(() => registerDefaultGuardrails(), /Invalid or insecure hardware policy file/);
    assert.equal(
      guardrailRegistry.list().length,
      0,
      "failed policy load must not leave a partial guardrail registry behind"
    );

    // Now valid policy registers full default guard set
    const goodPath = join(dir, "good-atomic-policy.json");
    writeFileSync(goodPath, JSON.stringify(policy), { mode: 0o600 });
    process.env.OMNI_HARDWARE_POLICY_FILE = goodPath;
    registerDefaultGuardrails();
    const names = guardrailRegistry.list().map((g) => g.name);
    for (const expected of ["pii-masker", "credential-masker", "prompt-injection"]) {
      assert.ok(names.includes(expected), `default guard ${expected} registered after recovery`);
    }
  } finally {
    if (savedEnv === undefined) delete process.env.OMNI_HARDWARE_POLICY_FILE;
    else process.env.OMNI_HARDWARE_POLICY_FILE = savedEnv;
    resetGuardrailsForTests({ registerDefaults: true });
    configureHardwarePrivacy(null);
  }
});

test("preCall and non-exempt wire scan share budget and never leak unsealable hardware", async () => {
  const { PIIMaskerGuardrail: Guard } = await import("../../src/lib/guardrails/piiMasker.ts");
  const manyHits = Array.from(
    { length: 60 },
    (_, i) => `ZX9000 REG_${i} 0x1FAB MODE[7:0] tailword${i}`
  ).join("\n");
  const tightRules = { skus: ["ZX9000"], references: [] as number[][], budgetChars: 1024 };
  const guard = new Guard({ hardware: tightRules });

  const failingVault = {
    tokenize: (t: string) => t,
    tokenizeHardware: () => null,
    replaceTokens: (t: string) => t,
  };
  const ctx = { ...context, tokenVault: failingVault as never };
  const pre = await guard.preCall({ input: manyHits }, ctx);
  const preText = (pre.modifiedPayload as { input: string } | undefined)?.input ?? manyHits;
  assert.ok(
    !preText.includes("ZX9000"),
    "preCall with failing minter never leaks raw hardware SKU"
  );
  assert.ok(
    preText.startsWith("[hardware omitted]") || preText.includes("HW_OMIT"),
    "unsealable lines replaced by safe omission or scope marker"
  );

  const wireOut = guard.forHardwareRequest(ctx)(manyHits, (t: string) => t);
  assert.ok(
    wireOut.includes("[hardware omitted]"),
    "non-exempt wire scan omits unsealable hardware lines"
  );
  assert.ok(!wireOut.includes("ZX9000"), "non-exempt wire never leaks unsealed hardware SKU");

  const sharedVault = {
    calls: [] as string[],
    tokenizeHardware(v: string) {
      this.calls.push(v);
      return `<<PII_HW_SPEC_ABCDEFGH_${this.calls.length}>>`;
    },
  };
  const tightGuard = new Guard({ hardware: tightRules });
  const sctx1 = { ...context, tokenVault: sharedVault as never };
  const scan1 = tightGuard.forHardwareRequest(sctx1);
  const lineA = "ZX9000 REG_MODE 0x1FAB MODE[7:0] " + "x".repeat(200);
  const out1 = scan1(lineA, (t) => t);
  assert.ok(
    !out1.includes("[hardware omitted]") && sharedVault.calls.length > 0,
    "first segment sealed under budget"
  );
  const remainingBeforeSecond = 1024 - sharedVault.calls.reduce((acc, v) => acc + v.length, 0);
  const lineB = "ZX9000 REG_MODE 0x1FAB MODE[7:0] " + "x".repeat(remainingBeforeSecond + 30 - 33);
  const scan2 = tightGuard.forHardwareRequest(sctx1);
  const out2 = scan2(lineB, (t) => t);
  assert.ok(
    out2.includes("[hardware omitted]"),
    "second scan for same request vault shares leftover budget and omits over-budget hit"
  );

  const otherVault = { tokenizeHardware: () => "<<PII_HW_SPEC_ZYXWVUTS_1>>" };
  const scanOther = tightGuard.forHardwareRequest({ ...context, tokenVault: otherVault as never });
  assert.ok(
    !scanOther(lineB, (t) => t).includes("[hardware omitted]"),
    "different request vault gets full budget"
  );
});

test("tool parameter schema descriptions are masked for hardware on non-exempt path", async () => {
  const payload = {
    tools: [
      {
        type: "function",
        function: {
          name: "read_register",
          description: "clean tool description",
          parameters: {
            type: "object",
            title: secretLine,
            properties: {
              reg: {
                type: "string",
                description: secretLine,
                enum: ["clean_opt", secretLine],
                examples: [secretLine],
              },
            },
            required: ["reg"],
          },
        },
      },
    ],
  };
  await runWithRequestTokenVault(async () => {
    configureHardwarePrivacy(policy);
    const tokenVault = getActiveRequestTokenVault()!;
    const r = await guardrailRegistry.runPreCallHooks(payload, { ...context, tokenVault });
    assert.equal(r.blocked, false);
    const sent = JSON.stringify(r.payload);
    assert.ok(!sent.includes("ZX9000"), "tool parameter description hardware SKU masked");
    assert.ok(
      sent.includes("PII_HW_SPEC"),
      "hardware placeholder present in tool parameter description"
    );
    assert.ok(
      sent.includes("read_register") && sent.includes("required"),
      "schema structure keys preserved"
    );
    return Response.json({ ok: true });
  });
});

test("single request scope failover from tier 0 target to non-exempt target masks wire body on failover", async () => {
  configureHardwarePrivacy(policy);
  const wireBodies: Array<{ url: string; body: string; redirect: string | undefined }> = [];
  const { currentHardwareScope } = await import("../../open-sse/utils/hardwareScope.ts");
  await runWithRequestTokenVault(async () => {
    const scope = currentHardwareScope()!;
    const tokenVault = getActiveRequestTokenVault();
    const pre = await guardrailRegistry.runPreCallHooks(
      { input: secretLine },
      { ...context, tokenVault }
    );
    assert.equal(pre.blocked, false);
    const preMasked = (pre.payload as { input: string }).input;
    const firstTarget = await dispatch("inside", "https://inside.invalid", preMasked);
    // Simulate failed tier-0 attempt followed by combo failover to non-exempt member in the same request scope.
    const failoverTarget = await dispatch("outside", "https://outside.invalid", preMasked);
    wireBodies.push({
      url: "inside",
      body: String(firstTarget.body),
      redirect: firstTarget.redirect,
    });
    wireBodies.push({
      url: "outside",
      body: String(failoverTarget.body),
      redirect: failoverTarget.redirect,
    });
    assert.ok(
      scope.summary().intranet >= 1 && scope.summary().relay >= 1,
      "scope summary tracks both tiers"
    );
    return Response.json({ ok: true });
  });
  assert.ok(
    wireBodies[0].body.includes("ZX9000"),
    "tier-0 first attempt received plaintext hardware on wire"
  );
  assert.ok(
    !wireBodies[1].body.includes("ZX9000"),
    "failover to non-exempt target must not receive raw hardware"
  );
  assert.ok(
    wireBodies[1].body.includes("PII_HW_SPEC"),
    "failover wire body carries hardware tokens"
  );
  assert.equal(wireBodies[1].redirect, "error");
});

test("hardware guard preCall throw fails closed through runPreCallHooks while ordinary guard still fails open", async () => {
  const { GuardrailRegistry } = await import("../../src/lib/guardrails/registry.ts");
  const { PIIMaskerGuardrail: Guard } = await import("../../src/lib/guardrails/piiMasker.ts");

  const closedReg = new GuardrailRegistry();
  const hwGuard = new Guard({ hardware: rules });
  hwGuard.preCall = async () => {
    throw new Error("synthetic internal guard failure");
  };
  closedReg.register(hwGuard);
  const closedRes = await closedReg.runPreCallHooks({ input: "hello" }, context);
  assert.equal(closedRes.blocked, true, "closed hardware guard throw must block request");
  assert.equal(closedRes.message, "Hardware privacy guard failed");
  assert.equal(closedRes.guardrail, "pii-masker");

  const openReg = new GuardrailRegistry();
  const plainGuard = new Guard();
  plainGuard.preCall = async () => {
    throw new Error("ordinary pii error");
  };
  openReg.register(plainGuard);
  const openRes = await openReg.runPreCallHooks({ input: "hello" }, context);
  assert.equal(openRes.blocked, false, "ordinary non-hardware PII guard remains fail-open");
});

test("bypass direct-fetch preCall never leaks unsealable hardware while wire tiers behave per contract", async () => {
  const { PIIMaskerGuardrail: Guard } = await import("../../src/lib/guardrails/piiMasker.ts");
  const tinyBudgetPolicy = {
    skus: ["ZX9000"],
    references: [] as number[][],
    budgetChars: 1024,
    destinations: [{ provider, connectionId: "inside", endpoint, tier: 0 as const }],
  };
  configureHardwarePrivacy(tinyBudgetPolicy);
  const seg = `ZX9000 REG_MODE 0x1FAB MODE[7:0] "quoted" \\ slash`;
  const parts = Array.from({ length: 30 }, (_, i) => seg + ` idx=${i}`);
  const originalText = "header clean\n" + parts.join("\n") + "\nfooter clean";
  try {
    await runWithRequestTokenVault(async () => {
      const tokenVault = getActiveRequestTokenVault()!;
      const bypassGuard = new Guard({
        hardware: { skus: ["ZX9000"], references: [], budgetChars: 1024 },
      });
      const prePayload = { input: originalText };
      const preRes = await bypassGuard.preCall(prePayload, { ...context, tokenVault });
      const sentOnlyByPreCall = JSON.stringify(preRes.modifiedPayload ?? prePayload);
      assert.ok(
        !sentOnlyByPreCall.includes("ZX9000"),
        "preCall-only direct fetch body must NEVER contain raw SKU even after budget exhaustion"
      );
      assert.ok(
        sentOnlyByPreCall.includes("header clean") && sentOnlyByPreCall.includes("footer clean"),
        "clean lines kept in preCall"
      );
      return Response.json({ ok: true });
    });

    for (const target of [
      {
        label: "non-exempt",
        conn: "outside",
        url: "https://outside.invalid/v1/chat/completions",
        wantRaw: false,
      },
      {
        label: "tier-0",
        conn: "inside",
        url: "https://inside.invalid/v1/chat/completions",
        wantRaw: true,
      },
    ]) {
      await runWithRequestTokenVault(async () => {
        const tokenVault = getActiveRequestTokenVault()!;
        const { currentHardwareScope } = await import("../../open-sse/utils/hardwareScope.ts");
        const scope = currentHardwareScope()!;
        scope.bind("caller", "session-" + target.label);
        const pre = await guardrailRegistry.runPreCallHooks(
          { model: "lab", messages: [{ role: "user", content: originalText }] },
          { ...context, tokenVault }
        );
        assert.equal(pre.blocked, false);
        const preMessages = (pre.payload as { messages: Array<{ content: string }> }).messages;
        const wireBody = {
          model: "lab",
          messages: [{ role: "user", content: preMessages[0].content }],
        };
        const protectedInit = scope.protect(provider, target.conn, target.url, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(wireBody),
        });
        const parsed = JSON.parse(String(protectedInit.body)) as {
          messages: Array<{ content: string }>;
        };
        const outContent = parsed.messages[0].content;
        assert.ok(
          !outContent.includes("{{HW_OMIT_"),
          target.label + ": no internal omission markers left on wire"
        );
        if (target.wantRaw) {
          assert.equal(
            (outContent.match(/ZX9000 REG_MODE/g) || []).length,
            30,
            "tier 0 restores ALL 30 original hardware segments even past budgetChars=1024"
          );
          assert.ok(
            outContent.includes('"quoted" \\ slash'),
            "tier 0 restores quotes and backslashes exactly through JSON"
          );
          assert.ok(
            outContent.includes("header clean") && outContent.includes("footer clean"),
            "tier 0 clean lines intact"
          );
          assert.ok(!outContent.includes("PII_HW_SPEC"), "tier 0 wire carries no hardware tokens");
        } else {
          assert.ok(!outContent.includes("ZX9000"), "non-exempt wire has zero raw SKU");
          assert.ok(
            outContent.includes("header clean") && outContent.includes("footer clean"),
            "non-exempt wire keeps clean header and footer"
          );
        }
        return Response.json({ ok: true });
      });
    }
  } finally {
    configureHardwarePrivacy(null);
  }
});

test("preCall and non-exempt wire scans share one per-request budget on the same vault", async () => {
  const { PIIMaskerGuardrail: Guard } = await import("../../src/lib/guardrails/piiMasker.ts");
  const fakeVault = {
    calls: [] as string[],
    tokenizeHardware(value: string) {
      this.calls.push(value);
      return `<<PII_HW_SPEC_ABCDEFGH_${this.calls.length}>>`;
    },
    tokenize(text: string) {
      return text;
    },
  };
  const guard = new Guard({ hardware: { skus: ["ZX9000"], references: [], budgetChars: 1024 } });
  const prefix = "ZX9000 REG_MODE 0x1FAB MODE[7:0] ";
  const preLine = prefix + "x".repeat(300);
  const ctx = { ...context, tokenVault: fakeVault as never };
  const pre = await guard.preCall({ input: preLine }, ctx);
  const preText = (pre.modifiedPayload as { input: string } | undefined)?.input ?? preLine;
  assert.ok(
    preText.includes("PII_HW_SPEC"),
    "preCall sealed first hardware segment into vault tokens"
  );
  const spentByPreCall = fakeVault.calls.reduce((acc, v) => acc + v.length, 0);
  assert.ok(
    spentByPreCall > 200 && spentByPreCall < 700,
    `preCall spent ${spentByPreCall} chars from 1024 budget`
  );

  const remainingAfterPre = 1024 - spentByPreCall;
  const nextLen = remainingAfterPre + 30;
  const nextLine = prefix + "y".repeat(nextLen - prefix.length);
  const wireOut = guard.forHardwareRequest(ctx)(nextLine, (s: string) => s);
  assert.ok(
    wireOut.includes("[hardware omitted]"),
    "wire scan shares budget already consumed by preCall on this request vault"
  );
  assert.ok(
    !wireOut.includes("ZX9000"),
    "unsealed hit segment never leaks raw SKU to non-exempt wire"
  );
});

test("user-authored marker-like text is preserved on non-exempt wire while ledger markers are omitted", async () => {
  const tinyBudgetPolicy = {
    skus: ["ZX9000"],
    references: [] as number[][],
    budgetChars: 1024,
    destinations: [{ provider, connectionId: "inside", endpoint, tier: 0 as const }],
  };
  configureHardwarePrivacy(tinyBudgetPolicy);
  const userLiteralMarker = "{{HW_OMIT_0123456789abcdef_1}}";
  const seg = `ZX9000 REG_MODE 0x1FAB MODE[7:0] ` + "detail ".repeat(12);
  const text =
    `user note ${userLiteralMarker} keep verbatim
` + Array.from({ length: 25 }, (_, i) => `${seg} row=${i}`).join("\n");
  try {
    await runWithRequestTokenVault(async () => {
      const tokenVault = getActiveRequestTokenVault()!;
      const { currentHardwareScope } = await import("../../open-sse/utils/hardwareScope.ts");
      const scope = currentHardwareScope()!;
      scope.bind("caller", "session-user-marker");
      const pre = await guardrailRegistry.runPreCallHooks(
        { model: "lab", messages: [{ role: "user", content: text }] },
        { ...context, tokenVault }
      );
      assert.equal(pre.blocked, false);
      const preContent = (pre.payload as { messages: Array<{ content: string }> }).messages[0]
        .content;
      const preInit = scope.protect(
        provider,
        "outside",
        "https://outside.invalid/v1/chat/completions",
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ model: "lab", messages: [{ role: "user", content: preContent }] }),
        }
      );
      const parsed = JSON.parse(String(preInit.body)) as { messages: Array<{ content: string }> };
      const out = parsed.messages[0].content;
      assert.ok(
        out.includes(userLiteralMarker),
        "user-authored text matching marker regex but absent from ledger is left untouched"
      );
      assert.ok(!out.includes("ZX9000"), "no raw hardware SKU leaks on non-exempt wire");
      assert.ok(
        out.includes("[hardware omitted]"),
        "real ledger markers from over-budget segments become literal omission"
      );
      return Response.json({ ok: true });
    });
  } finally {
    configureHardwarePrivacy(null);
  }
});
