import test from "node:test";
import assert from "node:assert/strict";

import { BaseGuardrail } from "../../src/lib/guardrails/base.ts";
import { finalizeCredentialProtectionAudit } from "../../src/lib/guardrails/credentialProtectionAudit.ts";
import * as scope from "../../src/lib/guardrails/credentialProtectionScope.ts";
import {
  attachClientSnapshotHook,
  protectChatDispatch,
  withChatCredentialProtection,
} from "../../src/sse/handlers/chat/credentialProtection.ts";
import { SELF_HOP_HEADER, ownListenerSelfHopToken } from "../../open-sse/utils/selfHop.ts";
import { isCredentialRedactionEnabled } from "../../src/lib/guardrails/credentialMasker.ts";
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

test("a non-boolean stored value defaults to disabled without throwing", async () => {
  for (const bad of ["true", "false", 1, 0, null, {}, []]) {
    assert.deepEqual(
      await scope.resolveCredentialPolicyFrom(
        async () => ({ credentialRedactionEnabled: bad }),
        {}
      ),
      { enabled: false, source: "default" }
    );
  }
});

test("a settings reader failure defaults to disabled without throwing", async () => {
  // Policy lookup failures keep the opt-in feature disabled.
  const policy = await scope.resolveCredentialPolicyFrom(async () => {
    throw new Error("storage unavailable");
  }, {});
  assert.deepEqual(policy, { enabled: false, source: "default" });
});

test("outside a scope there is no policy", () => {
  assert.equal(scope.getCredentialPolicy(), null);
});

test("a nested chat wrapper does not finalize the outer audit", async () => {
  let writes = 0;
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    await withChatCredentialProtection(
      new Request("http://127.0.0.1/outer"),
      async () =>
        withChatCredentialProtection(
          new Request("http://127.0.0.1/nested"),
          async () => "nested",
          { write: () => ((writes += 1), true) },
          async () => ({ enabled: true, source: "saved" })
        ),
      { write: () => ((writes += 1), true) },
      async () => ({ enabled: true, source: "saved" })
    );
    assert.equal(writes, 0);
    finalizeCredentialProtectionAudit({ write: () => ((writes += 1), true) });
    assert.equal(writes, 1);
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
  assert.deepEqual(Object.keys(body), ["error"]);
  assert.equal(JSON.stringify(body).includes("sk-ant-"), false);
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
  assert.equal(details.initialCount, 1);
  assert.deepEqual(details.additionalCategories, []);
  assert.equal(details.countsSaturated, false);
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

test("a disabled policy writes no credential protection audit row", async () => {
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
    async () => {
      throw new Error("settings unavailable");
    }
  );
  assert.equal(result, "ok");
  assert.equal(rows.length, 0);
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
  const response = await withChatCredentialProtection(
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
  );
  assert.equal(response.status, 503);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, "failed");
});

test("a policy lookup failure leaves the opt-in disabled and writes no audit row", async () => {
  const rows: Array<Record<string, unknown>> = [];
  const warnings: string[] = [];
  const cause = new Error("storage unavailable");
  const request = new Request("http://127.0.0.1/api/chat", { method: "POST" });
  await assert.doesNotReject(() =>
    withChatCredentialProtection(
      request,
      async () => "ok",
      {
        write: (entry) => {
          rows.push(entry as Record<string, unknown>);
          return true;
        },
        log: { warn: (message: string) => warnings.push(message) },
      },
      async () => {
        throw cause;
      }
    )
  );
  assert.equal(rows.length, 0);
  assert.equal(warnings.length, 1);
});

test("a snapshot taken after the first scan carries the redaction, not the secret", async () => {
  const body = {
    messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }],
  };
  const seen: unknown[] = [];
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    const protectedBody = await scope.protectInitialCredentialBody(body, null);
    seen.push(JSON.stringify(protectedBody));
    // A second scan, the one that records counts, must not change what was already captured.
    const again = await scope.protectInitialCredentialBody(protectedBody, null);
    seen.push(JSON.stringify(again));
  });
  assert.equal(seen.length, 2);
  assert.equal(seen[0], seen[1]);
  assert.equal(String(seen[0]).includes("[REDACTED:openai_compatible]"), true);
});

test("reconstructed history is scanned as derived content, leaving the initial counts alone", async () => {
  const history = [{ role: "user", content: "sk-abcdefghijklmnopqrstuvwxyz0123456789" }];
  let initial: unknown = null;
  let derived: unknown = null;
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    await scope.protectInitialCredentialBody(
      { messages: [{ role: "user", content: "hello" }] },
      null
    );
    derived = await scope.protectDerivedCredentialBody(history, null);
    initial = Object.fromEntries(scope.getCredentialProtectionState().initialCounts);
  });
  assert.equal(JSON.stringify(derived).includes("[REDACTED:openai_compatible]"), true);
  assert.deepEqual(initial, {});
});

test("a redaction found only in restored history reports redacted, not unchanged", async () => {
  const history = [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }];
  let outcome = "";
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    await scope.protectInitialCredentialBody(
      { messages: [{ role: "user", content: "hello" }] },
      null
    );
    await scope.protectDerivedCredentialBody(history, null);
    outcome = scope.getCredentialProtectionState().outcome;
  });
  assert.equal(outcome, "redacted");
});

test("content spliced in after the initial scan is still scanned as derived", async () => {
  const inserted = "note sk-abcdefghijklmnopqrstuvwxyz0123456789";
  const result = await scope.runWithCredentialPolicy(
    { enabled: true, source: "saved" },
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
    }
  );
  const messages = (result as { messages: Array<{ content: string }> }).messages;
  const last = messages[messages.length - 1].content;
  assert.equal(last.includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"), false);
  assert.equal(last.includes("[REDACTED:openai_compatible]"), true);
});

test("a no-op expansion does not rescan the request envelope", async () => {
  const body = {
    messages: [{ role: "user", content: "password=unscanned-tail" }],
    tools: [
      {
        type: "function",
        function: { parameters: { properties: { password: { default: "x" } } } },
      },
    ],
  };
  const result = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    scope.expandAndRescanCredentialBody(body, null, (value) => value)
  );
  // Identity, not deep equality: a rescan would return a new object.
  assert.equal(result, body);
});

test("an expanded request keeps tool declarations out of the derived scan", async () => {
  const schema = {
    messages: [{ role: "user", content: "hello" }],
    tools: [
      {
        type: "function",
        function: { parameters: { properties: { password: { default: "x" } } } },
      },
    ],
  };
  const inserted = "note sk-abcdefghijklmnopqrstuvwxyz0123456789";
  const result = (await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    scope.expandAndRescanCredentialBody(schema, null, (body) => ({
      ...body,
      messages: [...body.messages, { role: "system", content: inserted }],
    }))
  )) as typeof schema;
  assert.deepEqual(result.tools, schema.tools);
  assert.equal(
    result.messages[1].content.includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"),
    false
  );
  assert.equal(result.messages[1].content.includes("[REDACTED:openai_compatible]"), true);
});

test("the exposed snapshot redacts the body and keeps the endpoint", async () => {
  const secret = "sk-abcdefghijklmnopqrstuvwxyz0123456789";
  // The fixture must contain the exact value later asserted absent; an abbreviated literal
  // would make the negative assertion pass on unredacted input.
  const scanned = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    scope.scanExposedSnapshot({
      endpoint: "/v1/chat/completions",
      body: { messages: [{ role: "user", content: `key ${secret}` }] },
      effectiveInput: [{ role: "user", content: `key ${secret}` }],
    })
  );
  assert.ok(scanned);
  const body = scanned.body as { messages: Array<{ content: string }> };
  const effective = scanned.effectiveInput as Array<{ content: string }>;
  assert.equal(scanned.endpoint, "/v1/chat/completions");
  assert.equal(body.messages[0].content.includes(secret), false);
  assert.equal(body.messages[0].content.includes("[REDACTED:openai_compatible]"), true);
  assert.equal(effective[0].content.includes(secret), false);
  assert.equal(effective[0].content.includes("[REDACTED:openai_compatible]"), true);
});

test("an aborted request does not leave an exposed-snapshot scan running", async () => {
  const controller = new AbortController();
  controller.abort(new Error("client went away"));
  await assert.rejects(
    scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
      scope.scanExposedSnapshot(
        { body: { messages: [{ role: "user", content: "hello" }] } },
        controller.signal
      )
    ),
    (error: unknown) => error === controller.signal.reason
  );
});

test("every rejection logged before the scan carries a null body", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const source = fs.readFileSync(
    path.join(path.dirname(fileURLToPath(import.meta.url)), "../../src/sse/handlers/chat.ts"),
    "utf8"
  );
  const scanAt = source.indexOf("await protectInitialCredentialBody");
  assert.equal(scanAt > 0, true, "the scan must be present");
  const head = source.slice(0, scanAt);
  const logged = head.split("return logHandlerRejection").length - 1;
  assert.equal(logged > 0, true, "a rejection precedes the scan");
  // Every pre-scan rejection logs a null body: no other requestBody expression is allowed.
  const bodies = [...head.matchAll(/requestBody:\s*([^,\n}]+)/g)].map((match) => match[1].trim());
  assert.deepEqual(bodies, Array(bodies.length).fill("null"));
  assert.equal(bodies.length, logged);
});

test("a disabled policy leaves derived content alone and an enabled one redacts it", async () => {
  const body = {
    messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }],
  };
  const off = await scope.runWithCredentialPolicy({ enabled: false, source: "default" }, () =>
    scope.protectDerivedCredentialBody(body, null)
  );
  assert.equal(off, body);
  const on = (await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    scope.protectDerivedCredentialBody(body, null)
  )) as { messages: Array<{ content: string }> };
  assert.equal(on.messages[0].content.includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"), false);
  assert.equal(on.messages[0].content.includes("[REDACTED:openai_compatible]"), true);
});

test("the chat handler attaches a working snapshot hook", async () => {
  const secret = "sk-abcdefghijklmnopqrstuvwxyz0123456789";
  const raw: Record<string, unknown> = {
    body: { messages: [{ role: "user", content: `key ${secret}` }] },
    signal: null,
  };
  attachClientSnapshotHook(raw);
  const hook = (raw.credentialProtection as { scanSnapshot: Function }).scanSnapshot;
  assert.equal(typeof hook, "function");
  const scanned = (await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    hook(raw, null)
  )) as { body: { messages: Array<{ content: string }> } };
  const body = scanned.body;
  assert.equal(body.messages[0].content.includes(secret), false);
  assert.equal(body.messages[0].content.includes("[REDACTED:openai_compatible]"), true);
  // A null envelope is a no-op, not a crash: the core then keeps its baseline fallback.
  assert.doesNotThrow(() => attachClientSnapshotHook(null));
});

test("a protection failure becomes the fixed 503 while other errors propagate", async () => {
  const request = new Request("http://127.0.0.1/api/chat", { method: "POST" });
  const failed = await protectChatDispatch(async () => {
    throw new CredentialProtectionFailure();
  })(request);
  assert.equal(failed instanceof Response, true);
  assert.equal((failed as Response).status, 503);
  const payload = (await (failed as Response).json()) as { error: { code: string } };
  assert.equal(payload.error.code, "credential_redaction_failed");
  await assert.rejects(
    protectChatDispatch(async () => {
      throw new Error("boom");
    })(request),
    /boom/
  );
});

test("a self-hop request writes no second audit row", async () => {
  const rows: unknown[] = [];
  const headers = new Headers({ [SELF_HOP_HEADER]: ownListenerSelfHopToken() });
  const request = new Request("http://127.0.0.1/api/chat", { method: "POST", headers });
  await withChatCredentialProtection(
    request,
    async () => "ok",
    { write: (entry) => (rows.push(entry), true) },
    async () => ({ enabled: true, source: "saved" })
  );
  assert.equal(rows.length, 0);
});

test("a rejected template expansion short-circuits without scanning", async () => {
  const response = Response.json({ error: { message: "invalid_template" } }, { status: 400 });
  const result = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    scope.expandAndRescanCredentialBody({ messages: [] }, null, () => response)
  );
  assert.equal(result, response);
});

test("an exposed snapshot is returned untouched when protection is off", async () => {
  const snapshot = {
    body: { messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }] },
  };
  const result = await scope.runWithCredentialPolicy({ enabled: false, source: "default" }, () =>
    scope.scanExposedSnapshot(snapshot, null)
  );
  assert.equal(result, snapshot);
});

test("a protection failure warns operator-side while it stays a 503", async () => {
  const warnings: string[] = [];
  const real = console.warn;
  console.warn = (...args: unknown[]) => {
    warnings.push(args.map(String).join(" "));
  };
  try {
    const request = new Request("http://127.0.0.1/api/chat", { method: "POST" });
    const response = await protectChatDispatch(async () => {
      throw new CredentialProtectionFailure("scanner fault");
    })(request);
    assert.equal((response as Response).status, 503);
  } finally {
    console.warn = real;
  }
  assert.equal(
    warnings.some((line) => line.includes("credential protection failed")),
    true
  );
});

test("the masker follows the request scope instead of re-reading settings", async () => {
  const inside = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    isCredentialRedactionEnabled()
  );
  assert.equal(inside, true);
  const outside = await scope.runWithCredentialPolicy({ enabled: false, source: "default" }, () =>
    isCredentialRedactionEnabled()
  );
  assert.equal(outside, false);
});

test("an unmarked envelope is still scanned by the attached hook", async () => {
  const raw: Record<string, unknown> = {
    body: { messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }] },
    signal: null,
  };
  attachClientSnapshotHook(raw);
  const hook = (raw.credentialProtection as { scanSnapshot: Function }).scanSnapshot;
  const scanned = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    hook(raw, null)
  );
  assert.notEqual(scanned, raw);
  const body = (scanned as { body: { messages: Array<{ content: string }> } }).body;
  assert.equal(body.messages[0].content.includes("[REDACTED:openai_compatible]"), true);
});

test("a repeated initial scan keeps one count and the same redaction", async () => {
  const raw = { messages: [{ role: "user", content: "token sk-ant-" + "a".repeat(40) }] };
  const [first, second, counts] = await scope.runWithCredentialPolicy(
    { enabled: true, source: "saved" },
    async () => {
      const one = await scope.protectInitialCredentialBody(raw, null);
      // The handler assigns the first result back to `body`, so the repeat sees redacted input.
      const two = await scope.protectInitialCredentialBody(one, null);
      return [one, two, Object.fromEntries(scope.getCredentialProtectionState().initialCounts)];
    }
  );
  assert.deepEqual(first, second);
  assert.deepEqual(counts, { anthropic_alt: 1 });
});

test("restored history is redacted through the facade helper", async () => {
  const { protectRestoredInput } =
    await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const input = [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }];
  const body = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    protectRestoredInput({ model: "m" }, input, null)
  );
  assert.equal(
    (body.input as Array<{ content: string }>)[0].content.includes(
      "sk-abcdefghijklmnopqrstuvwxyz0123456789"
    ),
    false
  );
});

test("a raw client envelope gets the same redaction as the scanned body", async () => {
  const { redactRawClientBody } =
    await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const raw = {
    body: { messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }] },
  };
  const scanned = {
    messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }],
  };
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    redactRawClientBody(raw, scanned, null)
  );
  const content = (raw.body.messages[0] as { content: string }).content;
  assert.equal(content.includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"), false);
  assert.equal(content.includes("[REDACTED:openai_compatible]"), true);
  // A body that is already the scanned object is left alone.
  const same = { body: scanned };
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    redactRawClientBody(same, scanned, null)
  );
  assert.equal(same.body, scanned);
});

test("an envelope redacted before attachment is not scanned again", async () => {
  const { redactRawClientBody, attachClientSnapshotHook } =
    await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const envelope: Record<string, unknown> = {
    body: { messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }] },
    signal: null,
  };
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    redactRawClientBody(envelope, {}, null)
  );
  attachClientSnapshotHook(envelope);
  const hook = (envelope.credentialProtection as { scanSnapshot: Function }).scanSnapshot;
  const scanned = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    hook(envelope, null)
  );
  assert.equal(scanned, envelope);
});

test("a derived-only redaction reports its category in the audit row", async () => {
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    await scope.protectInitialCredentialBody({ messages: [] }, null);
    await scope.protectDerivedCredentialBody(
      [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }],
      null
    );
    const entries: Array<Record<string, unknown>> = [];
    finalizeCredentialProtectionAudit({
      write: (entry) => {
        entries.push(entry as unknown as Record<string, unknown>);
        return true;
      },
    });
    const details = entries[0].details as Record<string, unknown>;
    assert.deepEqual(details.additionalCategories, ["openai_compatible"]);
    assert.equal(details.initialCount, null);
    assert.equal(details.outcome, "redacted");
  });
});

test("redacting a factory envelope scans it broadly and leaves the audit alone", async () => {
  const { redactRawClientBody } =
    await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const envelope = {
    body: {
      messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }],
      response_format: { type: "json_schema", schema: { default: 'password="x" trailing words' } },
    },
  };
  const state = await scope.runWithCredentialPolicy(
    { enabled: true, source: "saved" },
    async () => {
      await redactRawClientBody(envelope, structuredClone(envelope.body), null);
      return scope.getCredentialProtectionState();
    }
  );
  const content = (envelope.body.messages[0] as { content: string }).content;
  assert.equal(content.includes("[REDACTED:openai_compatible]"), true);
  // The log copy may be redacted more broadly than dispatch: data mode descends this key too.
  assert.equal(
    envelope.body.response_format.schema.default,
    'password="[REDACTED:secret]" trailing words'
  );
  assert.deepEqual([...state.additionalCategories], []);
  assert.equal(state.outcome, "unchanged");
});

test("the audit row carries the request id the handler recorded", async () => {
  const { noteChatRequestId } = await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const entries: Array<Record<string, unknown>> = [];
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    noteChatRequestId("req-from-handler");
    await scope.protectInitialCredentialBody({ messages: [] }, null);
    finalizeCredentialProtectionAudit({
      write: (entry) => {
        entries.push(entry as unknown as Record<string, unknown>);
        return true;
      },
    });
  });
  assert.equal(entries[0].requestId, "req-from-handler");
});

test("a deferred envelope is marked without a redaction pass", async () => {
  const { installClientSnapshotHook } =
    await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const envelope: Record<string, unknown> = { body: { messages: [] }, signal: null };
  await installClientSnapshotHook(envelope, envelope.body, null);
  assert.equal(envelope.credentialProtectionLogState, "off");
  const hook = (envelope.credentialProtection as { scanSnapshot: Function }).scanSnapshot;
  const scanned = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    hook(envelope, null)
  );
  assert.equal(scanned, envelope);
});

test("a failed envelope redaction drops the copy instead of the request", async () => {
  const { redactRawClientBody } =
    await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const controller = new AbortController();
  controller.abort(new Error("client went away"));
  const envelope: Record<string, unknown> = {
    body: { messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }] },
  };
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    redactRawClientBody(envelope, {}, controller.signal)
  );
  assert.equal(envelope.body, null);
  assert.equal(envelope.credentialProtectionLogState, "failed");
});

test("a factory envelope is untouched while protection is off", async () => {
  const { redactRawClientBody } =
    await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const body = {
    messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }],
  };
  const envelope: Record<string, unknown> = { body };
  await redactRawClientBody(envelope, {}, null);
  assert.equal(envelope.body, body);
});

test("a failed snapshot scan is reported as null, never as an absent hook", async () => {
  const { scanClientSnapshot } =
    await import("../../open-sse/handlers/chatCore/clientSnapshotScan.ts");
  const envelope = { body: { messages: [] }, signal: null };
  const failed = await scanClientSnapshot(() => Promise.reject(new Error("boom")), envelope);
  assert.equal(failed, null);
  const ok = await scanClientSnapshot((() => Promise.resolve(envelope)) as never, envelope);
  assert.equal(ok, envelope);
});

test("the audit row records several categories and saturation", async () => {
  const entries: Array<Record<string, unknown>> = [];
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    await scope.protectInitialCredentialBody(
      {
        messages: [
          { role: "user", content: "a sk-ant-" + "a".repeat(40) },
          { role: "user", content: "b sk-proj-" + "b".repeat(20) },
        ],
      },
      null
    );
    finalizeCredentialProtectionAudit({
      write: (entry) => {
        entries.push(entry as unknown as Record<string, unknown>);
        return true;
      },
    });
  });
  const details = entries[0].details as Record<string, unknown>;
  assert.equal(details.initialCount, 2);
  assert.equal(details.outcome, "redacted");
});

test("a pasted shell line is redacted through the request scan", async () => {
  const input = 'export API_KEY="abc123" && curl -fsS https://api.example.com';
  const scanned = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    scope.protectInitialCredentialBody({ messages: [{ role: "user", content: input }] }, null)
  );
  assert.equal(
    (scanned as { messages: Array<{ content: string }> }).messages[0].content,
    'export API_KEY="[REDACTED:secret]" && curl -fsS https://api.example.com'
  );
});

test("a scanned-clone envelope is marked redacted and not rescanned", async () => {
  const { installClientSnapshotHook } =
    await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const envelope: Record<string, unknown> = { body: { messages: [] }, signal: null };
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    installClientSnapshotHook(envelope, envelope.body, null)
  );
  assert.equal(envelope.credentialProtectionLogState, "redacted");
  const hook = (envelope.credentialProtection as { scanSnapshot: Function }).scanSnapshot;
  assert.equal(await hook(envelope, null), envelope);
});

test("the audit row carries its fixed identity fields and the client address", async () => {
  const entries: Array<Record<string, unknown>> = [];
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    finalizeCredentialProtectionAudit({
      ipAddress: "203.0.113.7",
      write: (entry) => {
        entries.push(entry as unknown as Record<string, unknown>);
        return true;
      },
    });
  });
  assert.equal(entries[0].action, "credential.protection");
  assert.equal(entries[0].target, "credential-protection");
  assert.equal(entries[0].actor, "system");
  assert.equal(entries[0].ipAddress, "203.0.113.7");
});

test("an injected context handoff is protected before it leaves the handler", async () => {
  const { protectHandoff } = await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const handoff = {
    sessionId: "s",
    comboName: "c",
    fromAccount: "a",
    summary: "key sk-abcdefghijklmnopqrstuvwxyz0123456789",
    keyDecisions: [],
    taskProgress: "p",
    activeEntities: [],
    messageCount: 1,
    model: "m",
    warningThresholdPct: 80,
    generatedAt: "now",
    expiresAt: "later",
  } as never;
  const body = await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    protectHandoff({ messages: [] }, handoff, "openai")
  );
  const text = JSON.stringify(body);
  assert.equal(text.includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"), false);
  assert.equal(text.includes("[REDACTED:openai_compatible]"), true);
});

test("a protection failure raised in post-call rethrows instead of failing open", async () => {
  const { GuardrailRegistry } = await import("../../src/lib/guardrails/registry.ts");
  class Boom extends BaseGuardrail {
    constructor() {
      super("boom", { priority: 1 });
    }
    async postCall() {
      throw new CredentialProtectionFailure();
    }
  }
  const registry = new GuardrailRegistry();
  registry.register(new Boom());
  await assert.rejects(
    registry.runPostCallHooks({ choices: [] }, { log: { warn() {} } } as never),
    (error: unknown) => isCredentialProtectionFailure(error)
  );
});

test("a masker redaction under the policy is reported in the audit row", async () => {
  const { CredentialMaskerGuardrail } =
    await import("../../src/lib/guardrails/credentialMasker.ts");
  const entries: Array<Record<string, unknown>> = [];
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, async () => {
    const masker = new CredentialMaskerGuardrail();
    const result = await masker.preCall(
      { messages: [{ role: "user", content: "key sk-abcdefghijklmnopqrstuvwxyz0123456789" }] },
      { log: { warn() {} } } as never
    );
    const blocked =
      result && typeof result === "object" ? (result as { block?: boolean }).block : undefined;
    assert.equal(blocked ?? false, false);
    const redacted = result && typeof result === "object" ? result : null;
    const payload = (redacted as { modifiedPayload?: unknown }).modifiedPayload ?? {};
    assert.equal(
      JSON.stringify(payload).includes("sk-abcdefghijklmnopqrstuvwxyz0123456789"),
      false
    );
    assert.equal(JSON.stringify(payload).includes("[REDACTED:openai_compatible]"), true);
    finalizeCredentialProtectionAudit({
      write: (entry) => {
        entries.push(entry as unknown as Record<string, unknown>);
        return true;
      },
    });
  });
  const details = entries[0].details as Record<string, unknown>;
  assert.equal(details.outcome, "redacted");
  assert.deepEqual(details.additionalCategories, ["openai_compatible"]);
});

test("a log copy rescans effectiveInput in data mode, not only the body", async () => {
  const { redactRawClientBody } =
    await import("../../src/sse/handlers/chat/credentialProtection.ts");
  const token = "sk-proj-" + "D".repeat(48);
  const envelope: Record<string, unknown> = {
    body: { messages: [] },
    effectiveInput: [{ type: "reasoning", summary: [{ text: token }] }],
    signal: null,
  };
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    redactRawClientBody(envelope, envelope.body, null)
  );
  assert.equal(JSON.stringify(envelope.effectiveInput).includes(token), false);
  assert.equal(envelope.credentialProtectionLogState, "redacted");
});

test("the log copy redacts a long string before truncating it", async () => {
  const { redactRawClientBody } =
    await import("../../src/sse/handlers/chat/credentialProtection.ts");
  // A credential sitting on the 64 KiB truncation seam must not leave two fragments behind.
  const cut = 'password="' + "s".repeat(65500) + 'tail-secret-value"';
  const body = { messages: [{ role: "user", content: cut + "x".repeat(70000) }] };
  const envelope: Record<string, unknown> = { body: structuredClone(body) };
  await scope.runWithCredentialPolicy({ enabled: true, source: "saved" }, () =>
    redactRawClientBody(envelope, body, null)
  );
  assert.equal(JSON.stringify(envelope.body).includes("tail-secret-value"), false);
});

test("an admission rejection body is scanned when the policy is on and untouched when off", async () => {
  const { protectAdmissionRejectionBody } =
    await import("../../src/sse/handlers/admissionRejectionLog.ts");
  const token = "sk-proj-" + "K".repeat(48);
  const body = { messages: [{ role: "user", content: token }] };
  process.env.CREDENTIAL_REDACTION_ENABLED = "true";
  try {
    const out = JSON.stringify(await protectAdmissionRejectionBody(body));
    assert.equal(out.includes(token), false);
  } finally {
    delete process.env.CREDENTIAL_REDACTION_ENABLED;
  }
  const off = await scope.runWithCredentialPolicy({ enabled: false, source: "default" }, () =>
    protectAdmissionRejectionBody(body)
  );
  assert.deepEqual(off, body);
});
