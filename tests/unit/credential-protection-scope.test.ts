import test from "node:test";
import assert from "node:assert/strict";

import { BaseGuardrail } from "../../src/lib/guardrails/base.ts";
import { finalizeCredentialProtectionAudit } from "../../src/lib/guardrails/credentialProtectionAudit.ts";
import * as scope from "../../src/lib/guardrails/credentialProtectionScope.ts";
import { withChatCredentialProtection } from "../../src/sse/handlers/chat/credentialProtection.ts";
import { GuardrailRegistry } from "../../src/lib/guardrails/registry.ts";
import {
  CredentialProtectionFailure,
  isCredentialProtectionFailure,
} from "../../open-sse/utils/credentialProtectionTypes.ts";

const MASKER = "credential-" + "masker";

class Probe extends BaseGuardrail {
  calls = 0;
  constructor(name: string) {
    super(name, { priority: 1 });
  }
  async preCall() {
    this.calls += 1;
    return { block: false };
  }
}

test("the environment flag decides without reading settings", async () => {
  let reads = 0;
  const policy = await scope.resolveCredentialPolicyFrom(
    async () => {
      reads += 1;
      return {};
    },
    { CREDENTIAL_REDACTION_ENABLED: "true" }
  );
  assert.deepEqual(policy, { enabled: true, source: "environment" });
  assert.equal(reads, 0);
});

test("a stored boolean decides when the environment flag is absent", async () => {
  assert.deepEqual(
    await scope.resolveCredentialPolicyFrom(async () => ({ credentialRedactionEnabled: true }), {}),
    { enabled: true, source: "saved" }
  );
  assert.deepEqual(
    await scope.resolveCredentialPolicyFrom(
      async () => ({ credentialRedactionEnabled: false }),
      {}
    ),
    { enabled: false, source: "default" }
  );
});

test("a non-boolean stored value reads as off instead of refusing the request", async () => {
  for (const bad of ["true", "false", 1, 0, null, {}, []]) {
    const policy = await scope.resolveCredentialPolicyFrom(
      async () => ({ credentialRedactionEnabled: bad }),
      {}
    );
    assert.deepEqual(policy, { enabled: false, source: "default" });
  }
});

test("a settings reader failure reads as off instead of refusing the request", async () => {
  // The default is off, so a store that cannot answer must not turn chat into an outage.
  const policy = await scope.resolveCredentialPolicyFrom(async () => {
    throw new Error("storage unavailable");
  }, {});
  assert.deepEqual(policy, { enabled: false, source: "default" });
});

test("outside a scope there is no policy", () => {
  assert.equal(scope.getCredentialPolicy(), null);
});

test("a nested dispatch reuses the outer policy instead of resolving again", async () => {
  const outer = { enabled: true, source: "saved" } as const;
  await scope.runWithCredentialPolicy(outer, async () => {
    assert.deepEqual(scope.getCredentialPolicy(), outer);
    const seen = await scope.runWithCredentialProtection(async () => scope.getCredentialPolicy());
    assert.deepEqual(seen, outer);
  });
});

test("protection on keeps the credential masker from being skipped", async () => {
  const registry = new GuardrailRegistry();
  const masker = new Probe(MASKER);
  const other = new Probe("pii-masker");
  registry.register(masker);
  registry.register(other);
  const context = { disabledGuardrails: [MASKER, "pii-masker"] };

  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    const result = await registry.runPreCallHooks({ messages: [] }, context);
    const byName = new Map(result.results.map((entry) => [entry.guardrail, entry]));
    assert.equal(byName.get(MASKER)?.skipped, false);
    assert.equal(byName.get("pii-masker")?.skipped, true);
  });
  assert.equal(masker.calls, 1);
  assert.equal(other.calls, 0);
});

test("protection off leaves the client skip list in force", async () => {
  const registry = new GuardrailRegistry();
  const masker = new Probe(MASKER);
  registry.register(masker);

  await scope.runWithCredentialPolicy({ enabled: false, source: "default" }, async () => {
    const result = await registry.runPreCallHooks(
      { messages: [] },
      {
        disabledGuardrails: [MASKER],
      }
    );
    assert.equal(result.results[0].skipped, true);
  });
  assert.equal(masker.calls, 0);
});

test("the failure envelope is fixed and carries no request content", async () => {
  const response = scope.buildCredentialProtectionError();
  assert.equal(response.status, 503);
  const body = (await response.json()) as { error: Record<string, string> };
  assert.equal(body.error.code, "credential_redaction_failed");
  assert.equal(body.error.type, "credential_redaction_failed");
  assert.equal(JSON.stringify(body).includes("secret"), false);
});

test("the audit row is written once and carries only bounded counters", async () => {
  const written: Array<Record<string, unknown>> = [];
  const result = await scope.runWithCredentialPolicy(
    { enabled: true, source: "saved" },
    async () => {
      await scope.protectInitialCredentialBody(
        { messages: [{ role: "user", content: "token sk-ant-" + "a".repeat(40) }] },
        null
      );
      return finalizeCredentialProtectionAudit({
        requestId: "req-1",
        write: (entry) => {
          written.push(entry as unknown as Record<string, unknown>);
          return true;
        },
      });
    }
  );
  assert.deepEqual(result, { finalized: true, written: true });
  assert.equal(written.length, 1);
  const entry = written[0];
  assert.equal(entry.requestId, "req-1");
  const details = entry.details as Record<string, unknown>;
  assert.equal(typeof details.initialCount, "number");
  assert.equal(details.outcome, "redacted");
  assert.equal(JSON.stringify(entry).includes("sk-ant-"), false);
});

test("a second finalization for the same request writes nothing", async () => {
  let calls = 0;
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    const write = () => {
      calls += 1;
      return true;
    };
    const first = finalizeCredentialProtectionAudit({ requestId: "req-2", write });
    const second = finalizeCredentialProtectionAudit({ requestId: "req-2", write });
    assert.deepEqual(first, { finalized: true, written: true });
    assert.deepEqual(second, { finalized: false, written: false });
  });
  assert.equal(calls, 1);
});

test("a failed history write is reported and warned about, not treated as success", async () => {
  const warnings: string[] = [];
  const result = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () =>
    finalizeCredentialProtectionAudit({
      requestId: "req-3",
      write: () => false,
      log: { warn: (message: string) => warnings.push(message) },
    })
  );
  assert.deepEqual(result, { finalized: true, written: false });
  assert.equal(warnings.length, 1);
});

test("a later failure overrides an earlier redaction in the audit outcome", async () => {
  const written: Array<Record<string, unknown>> = [];
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    await scope.protectInitialCredentialBody(
      { messages: [{ role: "user", content: "token sk-ant-" + "b".repeat(40) }] },
      null
    );
    scope.markCredentialProtectionFailure();
    finalizeCredentialProtectionAudit({
      requestId: "req-4",
      write: (entry) => {
        written.push(entry as unknown as Record<string, unknown>);
        return true;
      },
    });
  });
  const details = written[0].details as Record<string, unknown>;
  assert.equal(details.outcome, "failed");
});

test("a protection failure escapes the fail-open path instead of passing content through", async () => {
  const registry = new GuardrailRegistry();
  registry.register(
    new (class extends BaseGuardrail {
      constructor() {
        super("credential" + "-masker", { priority: 1 });
      }
      async preCall(): Promise<never> {
        throw new CredentialProtectionFailure();
      }
    })()
  );

  await assert.rejects(
    () => registry.runPreCallHooks({ messages: [] }, {}),
    (error: unknown) => isCredentialProtectionFailure(error)
  );
});

test("an ordinary guardrail throw still fails open", async () => {
  const registry = new GuardrailRegistry();
  registry.register(
    new (class extends BaseGuardrail {
      constructor() {
        super("probe-failing", { priority: 1 });
      }
      async preCall(): Promise<never> {
        throw new Error("incidental");
      }
    })()
  );

  const result = await registry.runPreCallHooks({ messages: [] }, {});
  assert.equal(result.blocked, false);
  assert.equal(result.results[0].error, "incidental");
});

test("a successful chat request writes exactly one audit row", async () => {
  const rows: Array<Record<string, unknown>> = [];
  const request = new Request("http://127.0.0.1/api/chat", { method: "POST" });
  await withChatCredentialProtection(
    request,
    async () => "ok",
    {
      write: (entry) => {
        rows.push(entry as Record<string, unknown>);
        return true;
      },
    },
    async () => ({ enabled: true, source: "saved" })
  );
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, "unchanged");
});

test("a failure inside the scope still writes exactly one audit row", async () => {
  const rows: Array<Record<string, unknown>> = [];
  const request = new Request("http://127.0.0.1/api/chat", { method: "POST" });
  await assert.rejects(
    () =>
      withChatCredentialProtection(
        request,
        async () => {
          throw new CredentialProtectionFailure();
        },
        {
          write: (entry) => {
            rows.push(entry as Record<string, unknown>);
            return true;
          },
        },
        async () => ({ enabled: true, source: "saved" })
      ),
    (error: unknown) => isCredentialProtectionFailure(error)
  );
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, "failed");
});

test("a request with the feature off writes no audit row", async () => {
  // The default configuration inspects nothing, so a row per chat request would be noise in
  // history and a write on the hot path for no information.
  const rows: Array<Record<string, unknown>> = [];
  const request = new Request("http://127.0.0.1/api/chat", { method: "POST" });
  const result = await withChatCredentialProtection(
    request,
    async () => "ok",
    {
      write: (entry) => {
        rows.push(entry as Record<string, unknown>);
        return true;
      },
    },
    async () => ({ enabled: false, source: "default" })
  );
  assert.equal(result, "ok");
  assert.equal(rows.length, 0);
});

test("a snapshot taken after the first scan carries the redaction, not the secret", async () => {
  const body = {
    messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }],
  };
  const seen: unknown[] = [];
  await scope.runWithCredentialProtection(
    async () => {
      const protectedBody = await scope.protectInitialCredentialBody(body, null);
      seen.push(JSON.stringify(protectedBody));
      // A second scan, the one that records counts, must not change what was already captured.
      const again = await scope.protectInitialCredentialBody(protectedBody, null);
      seen.push(JSON.stringify(again));
    },
    async () => ({ enabled: true, source: "saved" })
  );
  assert.equal(seen.length, 2);
  assert.equal(seen[0], seen[1]);
  assert.equal(String(seen[0]).includes("[REDACTED:openai_compatible]"), true);
});

test("reconstructed history is scanned as derived content, leaving the initial counts alone", async () => {
  const history = [{ role: "user", content: "sk-abcdefghijklmnopqrstuvwxyz0123456789" }];
  let initial: unknown = null;
  let derived: unknown = null;
  await scope.runWithCredentialProtection(
    async () => {
      await scope.protectInitialCredentialBody(
        { messages: [{ role: "user", content: "hello" }] },
        null
      );
      derived = await scope.protectDerivedCredentialBody(history, null);
      initial = Object.fromEntries(scope.currentState().initialCounts);
    },
    async () => ({ enabled: true, source: "saved" })
  );
  assert.equal(JSON.stringify(derived).includes("[REDACTED:openai_compatible]"), true);
  assert.deepEqual(initial, {});
});

test("a redaction found only in restored history reports redacted, not unchanged", async () => {
  const history = [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }];
  let outcome = "";
  await scope.runWithCredentialProtection(
    async () => {
      await scope.protectInitialCredentialBody(
        { messages: [{ role: "user", content: "hello" }] },
        null
      );
      await scope.protectDerivedCredentialBody(history, null);
      outcome = scope.getCredentialProtectionState().outcome;
    },
    async () => ({ enabled: true, source: "saved" })
  );
  assert.equal(outcome, "redacted");
});

test("content spliced in after the initial scan is still scanned as derived", async () => {
  const inserted = "note sk-abcdefghijklmnopqrstuvwxyz0123456789";
  const result = await scope.runWithCredentialProtection(
    async () => {
      await scope.protectInitialCredentialBody(
        { messages: [{ role: "user", content: "hello" }] },
        null
      );
      return scope.expandAndRescanCredentialBody(
        { messages: [{ role: "user", content: "hello" }] },
        null,
        (body) => ({ messages: [...body.messages, { role: "system", content: inserted }] })
      );
    },
    async () => ({ enabled: true, source: "saved" })
  );
  const messages = (result as { messages: Array<{ content: string }> }).messages;
  const last = messages[messages.length - 1].content;
  assert.equal(last.includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"), false);
  assert.equal(last.includes("[REDACTED:openai_compatible]"), true);
});

test("a log written before any request scope still redacts message content", async () => {
  const body = {
    messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }],
  };
  const logged = (await scope.protectLoggedCredentialBody(body)) as {
    messages: Array<{ content: string }>;
  };
  assert.equal(
    logged.messages[0].content.includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"),
    false
  );
  assert.equal(logged.messages[0].content.includes("[REDACTED:openai_compatible]"), true);
});

test("a log scan that fails omits the body and warns, keeping the row", async () => {
  const body = { messages: [{ role: "user", content: "hello" }] };
  const warnings: string[] = [];
  const real = console.warn;
  console.warn = (...args: unknown[]) => {
    warnings.push(args.map(String).join(" "));
  };
  try {
    const logged = await scope.protectLoggedCredentialBody(body, async () => {
      throw new Error("scanner down");
    });
    assert.equal(logged, null);
  } finally {
    console.warn = real;
  }
  assert.equal(warnings.length, 1);
  assert.equal(warnings[0].includes("log body omitted"), true);
});

test("responses websocket history scans the persisted bodies", async () => {
  const { scanPersistedBodies } =
    await import("../../src/app/api/internal/codex-responses-ws/history.ts");
  const scanned = await scanPersistedBodies({
    clientRequest: { input: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" },
    terminalMessage: { response: { output: "reply" } },
    responseBody: { output: "done" },
  });
  const request = scanned.requestBody as { input: string };
  assert.equal(request.input.includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"), false);
  assert.equal(request.input.includes("[REDACTED:openai_compatible]"), true);
  assert.deepEqual(scanned.responseBody, { output: "done" });
});

test("a failed scan of the websocket request body reads as no model and no tier", async () => {
  const history = await import("../../src/app/api/internal/codex-responses-ws/history.ts");
  assert.equal(history.modelFromRequestBody(null), null);
  assert.equal(history.getServiceTier(null), null);
  assert.equal(history.modelFromRequestBody({ model: "gpt" }), "gpt");
});

test("the exposed client snapshot redacts the body and keeps the endpoint", async () => {
  const scope = await import("../../src/lib/guardrails/credentialProtectionScope.ts");
  const scanned = await scope.scanExposedSnapshot({
    endpoint: "/v1/chat/completions",
    body: { messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }] },
    effectiveInput: [{ role: "user", content: "reply" }],
  });
  const body = scanned.body as { messages: Array<{ content: string }> };
  assert.equal(scanned.endpoint, "/v1/chat/completions");
  assert.equal(body.messages[0].content.includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"), false);
  assert.equal(body.messages[0].content.includes("[REDACTED:openai_compatible]"), true);
  assert.deepEqual(scanned.effectiveInput, [{ role: "user", content: "reply" }]);
});

test("every rejection logged before the scan carries a null body", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const source = fs.readFileSync(
    path.join(path.dirname(fileURLToPath(import.meta.url)), "../../src/sse/handlers/chat.ts"),
    "utf8"
  );
  // The handler reaches the scan through a namespace import, so the qualifier is optional here.
  const scanAt = source.search(/await (?:credentialProtection\.)?protectInitialCredentialBody/);
  assert.equal(scanAt > 0, true, "the scan must be present");
  const head = source.slice(0, scanAt);
  const logged = head.split("return logHandlerRejection").length - 1;
  assert.equal(logged > 0, true, "a rejection precedes the scan");
  assert.equal(
    head.includes("requestBody: body"),
    false,
    "a rejection before the scan must not log the body"
  );
});

test("a disabled policy keeps the logged body, an enabled one redacts it", async () => {
  const scope = await import("../../src/lib/guardrails/credentialProtectionScope.ts");
  const body = {
    messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }],
  };
  const off = await scope.runWithCredentialPolicy({ enabled: false, source: "default" }, () =>
    scope.protectLoggedCredentialBody(body)
  );
  assert.equal(off, body);
  const on = (await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    scope.protectLoggedCredentialBody(body)
  )) as { messages: Array<{ content: string }> };
  assert.equal(on.messages[0].content.includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"), false);
  assert.equal(on.messages[0].content.includes("[REDACTED:openai_compatible]"), true);
});

test("the masker follows the policy the request resolved, not a later setting change", async () => {
  // A nonstreaming request can await the provider for seconds. If the operator switches the
  // feature off in that window, the post-call hook must still mask the response it captured
  // under the enabled policy.
  const masker = await import("../../src/lib/guardrails/credentialMasker.ts");
  const outside = { credentialRedactionEnabled: false };
  const settingsDb = await import("../../src/lib/db/settings.ts");
  const original = await settingsDb.getSettings();
  await settingsDb.updateSettings({ credentialRedactionEnabled: false });
  try {
    assert.equal(await masker.isCredentialRedactionEnabled(), false, "unscoped reads the setting");
    const enabled = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
      masker.isCredentialRedactionEnabled()
    );
    assert.equal(enabled, true, "a scoped request keeps the policy it resolved");
    const disabled = await scope.runWithCredentialPolicy(
      { enabled: false, source: "default" },
      () => masker.isCredentialRedactionEnabled()
    );
    assert.equal(disabled, false, "a scoped request that resolved off stays off");
  } finally {
    await settingsDb.updateSettings({
      credentialRedactionEnabled: original.credentialRedactionEnabled === true,
    });
  }
  void outside;
});

test("a self-hop with a scope of its own still writes its row", async () => {
  // A nested self-hop reuses the outer request's scope and must stay silent. A standalone one —
  // an in-process model test — owns the scope it opens, and the row is its only record.
  const { SELF_HOP_HEADER, ownListenerSelfHopToken } =
    await import("../../open-sse/utils/selfHop.ts");
  const rows: Array<Record<string, unknown>> = [];
  const standalone = new Request("http://127.0.0.1/api/chat", {
    method: "POST",
    headers: { [SELF_HOP_HEADER]: ownListenerSelfHopToken() },
  });
  await withChatCredentialProtection(
    standalone,
    async () => "ok",
    { write: (entry) => rows.push(entry as Record<string, unknown>) > 0 },
    async () => ({ enabled: true, source: "saved" })
  );
  assert.equal(rows.length, 1, "a standalone self-hop lost its only audit row");

  const nestedRows: Array<Record<string, unknown>> = [];
  const outer = new Request("http://127.0.0.1/api/chat", { method: "POST" });
  await withChatCredentialProtection(
    outer,
    async () =>
      withChatCredentialProtection(
        standalone,
        async () => "inner",
        { write: (entry) => nestedRows.push(entry as Record<string, unknown>) > 0 },
        async () => ({ enabled: true, source: "saved" })
      ),
    { write: (entry) => nestedRows.push(entry as Record<string, unknown>) > 0 },
    async () => ({ enabled: true, source: "saved" })
  );
  assert.equal(nestedRows.length, 1, "a nested self-hop wrote a second row");
});

test("an audit write failure is reported even without an injected logger", async () => {
  const audit = await import("../../src/lib/guardrails/credentialProtectionAudit.ts");
  const warnings: unknown[][] = [];
  const original = console.warn;
  console.warn = (...args: unknown[]) => {
    warnings.push(args);
  };
  try {
    await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
      const result = audit.finalizeCredentialProtectionAudit({ write: () => false });
      assert.equal(result.written, false);
    });
  } finally {
    console.warn = original;
  }
  assert.equal(warnings.length, 1, "a failed audit write went unreported");
  assert.match(String(warnings[0][0]), /audit history unavailable/);
});

test("a scan that omits a websocket body keeps its usage and service tier", async () => {
  const history = await import("../../src/app/api/internal/codex-responses-ws/history.ts");
  const context = await history.buildHistoryContext(
    {
      clientRequest: { model: "gpt-5", service_tier: "priority", input: "hello" },
      terminalMessage: { response: { output: "reply" } },
      responseBody: {
        output: "done",
        usage: { input_tokens: 11, output_tokens: 7, total_tokens: 18 },
      },
      status: 200,
    },
    async () => null
  );
  assert.deepEqual(context.usage, { input_tokens: 11, output_tokens: 7, total_tokens: 18 });
  assert.equal(context.serviceTier, "priority");
  assert.equal(context.requestBody, null, "the omitted body must stay omitted from the log");
});
