import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const directory = mkdtempSync(join(tmpdir(), "hardware-privacy-"));
const saved = { ...process.env };
process.env.DATA_DIR = directory;
process.env.PII_REDACTION_ENABLED = "true";
const { PIIMaskerGuardrail } = await import("../../src/lib/guardrails/piiMasker.ts");
const { RequestTokenVault } = await import("../../src/lib/pii/tokenVault.ts");

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
  for (const key of ["DATA_DIR", "PII_REDACTION_ENABLED"]) {
    if (saved[key] === undefined) delete process.env[key];
    else process.env[key] = saved[key];
  }
  rmSync(directory, { recursive: true });
});

const spec = "ZX9000 REG_MODE 0x1FAB MODE[7:0]";
const context = { apiKeyInfo: { id: "caller-a" }, clientSessionId: "session-a" };
const rules = { skus: ["ZX9000"], references: [] };

test("hardware masking preserves surrounding code and round-trips the tool result", async () => {
  const vault = new RequestTokenVault();
  try {
    const guard = new PIIMaskerGuardrail({ hardware: rules });
    const output = "setup();\n" + spec + "\nfinish();";
    const payload = { input: [{ type: "function_call_output", call_id: "t1", output }] };
    const result = await guard.preCall(payload, { ...context, tokenVault: vault });
    const sent = (result.modifiedPayload ?? payload) as typeof payload;
    assert.ok(!sent.input[0].output.includes("ZX9000"));
    assert.equal(result.block, false);
    assert.equal(sent.input[0].call_id, "t1");
    assert.ok(sent.input[0].output.startsWith("setup();\n"));
    assert.ok(sent.input[0].output.endsWith("\nfinish();"));
    assert.equal(vault.replaceTokens(sent.input[0].output), output);
    assert.equal(payload.input[0].output, output);
  } finally {
    vault.dispose();
  }
});

async function roundTrip(session: string | null, caller: string, text = spec) {
  const vault = new RequestTokenVault();
  try {
    const guard = new PIIMaskerGuardrail({ hardware: rules });
    const message = { role: "tool", tool_call_id: "ref", content: text };
    const result = await guard.preCall(
      { messages: [message] },
      {
        apiKeyInfo: { id: caller },
        clientSessionId: session,
        tokenVault: vault,
      }
    );
    const payload = result.modifiedPayload as { messages: (typeof message)[] };
    const sent = payload.messages[0].content;
    assert.ok(!sent.includes("ZX9000"));
    assert.ok(sent.includes("PII_HW_SPEC"), "hardware token label minted");
    assert.equal(vault.replaceTokens(sent, "json"), sent);
    assert.equal(vault.replaceTokens(sent), text);
    return sent;
  } finally {
    vault.dispose();
  }
}

test("same session repeats aliases but a different session or caller cannot reuse them", async () => {
  const first = await roundTrip("a", "one");
  assert.equal(await roundTrip("a", "one"), first);
  assert.notEqual(await roundTrip("b", "one"), first);
  assert.notEqual(await roundTrip("a", "two"), first);
  assert.notEqual(await roundTrip(null, "one"), await roundTrip(null, "one"));
});

test("hardware and ordinary PII stay separate even when the vault has seen the value", () => {
  const vault = new RequestTokenVault();
  try {
    const ordinary = vault.tokenize("custom", spec);
    const hw = vault.tokenizeHardware(spec, "devices");
    assert.ok(ordinary && hw && ordinary !== hw);
    assert.equal(vault.replaceTokens(ordinary, "json"), spec);
    assert.equal(vault.replaceTokens(hw, "json"), hw);
  } finally {
    vault.dispose();
  }
});

test("preCall never emits raw hardware when vault missing or full while wire scan omits cleanly", async () => {
  const guard = new PIIMaskerGuardrail({ hardware: rules });
  const vault = new RequestTokenVault({ limits: { maxEntries: 1 } });
  try {
    for (const tokenVault of [null, vault]) {
      const body = { instructions: "setup\n" + spec + " " + "x".repeat(800) + "\nfinish" };
      const result = await guard.preCall(body, { ...context, tokenVault });
      const preText =
        (result.modifiedPayload as { instructions: string } | undefined)?.instructions ??
        body.instructions;
      assert.equal(result.block, false);
      assert.ok(!preText.includes("ZX9000"), "preCall never leaks raw hardware SKU");
      assert.ok(
        preText.startsWith("setup\n") && preText.endsWith("\nfinish"),
        "preCall keeps surrounding clean context"
      );

      const wireOut = guard.forHardwareRequest({ ...context, tokenVault })(
        body.instructions,
        (t: string) => t
      );
      if (tokenVault === null) {
        assert.equal(
          wireOut,
          "setup\n[hardware omitted]\nfinish",
          "no-vault wire scan omits whole unsealable hardware line exactly"
        );
      } else {
        assert.ok(
          wireOut.startsWith("setup\n") && wireOut.endsWith("\nfinish"),
          "clean lines preserved on partial vault"
        );
        assert.ok(!wireOut.includes("ZX9000"), "no raw SKU leaks on capacity-1 wire scan");
        assert.ok(
          wireOut.includes("PII_HW_SPEC") && wireOut.includes("[hardware omitted]"),
          "capacity-1 vault seals one chunk as token and omits the rest"
        );
      }
    }
  } finally {
    vault.dispose();
  }
});

test("hardware rules are opt-in; unconfigured or ordinary code is unchanged", async () => {
  const ordinary = new PIIMaskerGuardrail();
  const active = new PIIMaskerGuardrail({ hardware: rules });
  assert.equal((await ordinary.preCall({ input: spec }, context)).modifiedPayload, undefined);
  assert.equal(
    (await active.preCall({ input: "ZX9000 return 0;" }, context)).modifiedPayload,
    undefined
  );
  const registerRow = "ZX9000 0x1FAB foo RW";
  assert.equal((await active.preCall({ input: registerRow }, context)).modifiedPayload, undefined);
  const twoClassesText = registerRow + " VDD=3V";
  const twoClasses = await active.preCall({ input: twoClassesText }, context);
  assert.deepEqual(
    twoClasses.modifiedPayload,
    { input: "[hardware omitted]" },
    "outside request scope unsealable preCall falls back to literal omission (never raw hardware)"
  );
  assert.equal(
    active.forHardwareRequest(context)(twoClassesText, (t: string) => t),
    "[hardware omitted]"
  );
  assert.equal(active.getFailureMode(), "closed");
  assert.equal(ordinary.getFailureMode(), "open");
  assert.throws(() => new PIIMaskerGuardrail({ hardware: { skus: [], references: [] } }));
});

test("long multibyte fragments survive vault byte boundaries", async () => {
  const sent = await roundTrip("s", "one", spec + " " + "\u6d4b\u8bd5\u{1f527}".repeat(180));
  assert.ok(!sent.includes("\u6d4b"));
});

test("registry protects mixed text, leaves executable fields masked and restores only the reply", async () => {
  const { GuardrailRegistry } = await import("../../src/lib/guardrails/registry.ts");
  const { CredentialMaskerGuardrail } =
    await import("../../src/lib/guardrails/credentialMasker.ts");
  const { runWithRequestTokenVault } = await import("../../src/lib/pii/requestTokenVaultScope.ts");
  const { getActiveRequestTokenVault } = await import("../../src/lib/pii/tokenVault.ts");
  const registry = new GuardrailRegistry();
  registry.register(new PIIMaskerGuardrail({ hardware: rules }));
  registry.register(new CredentialMaskerGuardrail());
  const email = ["fixture", "example.invalid"].join("@");
  const credential = "sk-" + "x".repeat(40);
  const raw = [spec, email, credential].join(" ");
  let marker = "";
  const response = await runWithRequestTokenVault(
    async () => {
      const tokenVault = getActiveRequestTokenVault();
      assert.ok(tokenVault);
      const result = await registry.runPreCallHooks(
        { input: raw },
        {
          ...context,
          tokenVault,
          log: {},
          disabledGuardrails: ["pii-masker"],
        }
      );
      assert.equal(result.blocked, false);
      const sent = result.payload.input;
      for (const value of ["ZX9000", email, credential]) assert.ok(!sent.includes(value));
      marker =
        tokenVault
          .exportTransfer()
          .entries.map((entry) => entry.token)
          .find((value) => value.includes("HW_SPEC")) ?? "";
      assert.ok(marker && sent.includes(marker));
      assert.ok(sent.includes("PII_EMAIL"));
      assert.ok(!JSON.stringify(tokenVault.exportTransfer().entries).includes(credential));
      return Response.json({
        output_text: sent,
        output: [
          { type: "function_call", arguments: JSON.stringify({ command: marker }) },
          { type: "custom_tool_call", input: marker },
          { type: "tool_use", input: { command: marker } },
        ],
      });
    },
    { isGateOpen: () => true }
  );
  const data = await response.json();
  assert.ok(data.output_text.includes(spec) && data.output_text.includes(email));
  assert.ok(!data.output_text.includes(credential));
  assert.equal(JSON.parse(data.output[0].arguments).command, marker);
  assert.equal(data.output[1].input, marker);
  assert.equal(data.output[2].input.command, marker);
});

test("streamed answer text restores hardware but code and arguments do not", async () => {
  const { runWithRequestTokenVault } = await import("../../src/lib/pii/requestTokenVaultScope.ts");
  const { getActiveRequestTokenVault } = await import("../../src/lib/pii/tokenVault.ts");
  const guard = new PIIMaskerGuardrail({ hardware: rules });
  let sent = "";
  const res = await runWithRequestTokenVault(
    async () => {
      const result = await guard.preCall(
        { input: spec },
        { ...context, tokenVault: getActiveRequestTokenVault() }
      );
      sent = (result.modifiedPayload as { input: string }).input;
      const frames = [
        "output_text",
        "function_call_arguments",
        "custom_tool_call_input",
        "code_interpreter_call_code",
        "refusal",
        "reasoning_text",
      ].flatMap((kind, index) =>
        [...sent].map((delta) => ({
          type: "response." + kind + ".delta",
          delta,
          item_id: "i" + index,
          output_index: index,
        }))
      );
      const end = {
        type: "response.completed",
        response: {
          output: [
            { type: "code_interpreter_call", code: sent },
            { type: "message", content: [{ type: "output_text", text: sent }] },
          ],
        },
      };
      return new Response(
        [...frames, end]
          .map((e) => "event: " + e.type + "\ndata: " + JSON.stringify(e) + "\n\n")
          .join(""),
        {
          headers: { "Content-Type": "text/event-stream" },
        }
      );
    },
    { isGateOpen: () => true }
  );
  const events = (await res.text())
    .split("\n")
    .filter((line) => line.startsWith("data: "))
    .map((line) => JSON.parse(line.slice(6)));
  const joined = (id: number) =>
    events
      .filter((e) => e.output_index === id)
      .map((e) => e.delta)
      .join("");
  assert.equal(joined(0), spec);
  for (const id of [1, 2, 3, 4, 5]) assert.equal(joined(id), sent, "lane " + id);
  const output = events.at(-1).response.output;
  assert.equal(output[0].code, sent);
  assert.equal(output[1].content[0].text, spec);
});

test("clean 600k history never consumes sealing budget or replaces the current instruction", async () => {
  const vault = new RequestTokenVault();
  try {
    const guard = new PIIMaskerGuardrail({ hardware: rules });
    const messages = [
      { role: "tool", content: "x".repeat(600_000) },
      { role: "user", content: "please explain this change" },
    ];
    const result = await guard.preCall({ messages }, { ...context, tokenVault: vault });
    const sent =
      (result.modifiedPayload as { messages?: typeof messages } | undefined)?.messages ?? messages;
    assert.equal(sent[1].content, messages[1].content);
    assert.equal(sent[0].content, messages[0].content);
  } finally {
    vault.dispose();
  }
});

test("the default registry accepts a valid install, retains it on bad input, and supports rollback", async () => {
  const { configureHardwarePrivacy, guardrailRegistry } =
    await import("../../src/lib/guardrails/registry.ts");
  const vault = new RequestTokenVault();
  try {
    const run = () =>
      guardrailRegistry.runPreCallHooks(
        { input: spec },
        { ...context, log: {}, tokenVault: vault }
      );
    assert.equal((await run()).payload.input, spec);
    configureHardwarePrivacy(rules);
    try {
      assert.throws(() => configureHardwarePrivacy({ skus: [], references: [] }));
      const result = await run();
      assert.equal(result.blocked, false);
      const sent = result.payload.input as string;
      assert.ok(
        !sent.includes("ZX9000"),
        "install and failed replacement retain hardware token masking"
      );
      assert.ok(
        !sent.includes("[hardware omitted]"),
        "preCall is non-lossy when tokens mint normally"
      );
      assert.ok(sent.includes("PII_HW_SPEC"), "preCall minted hardware token");
      assert.equal(vault.replaceTokens(sent), spec, "minted preCall tokens restore original spec");
    } finally {
      configureHardwarePrivacy(null);
    }
    assert.equal((await run()).payload.input, spec);
  } finally {
    vault.dispose();
  }
});

test("mint failure keeps context and never returns unsealed hardware on preCall or wire", async () => {
  const guard = new PIIMaskerGuardrail({ hardware: rules });
  const tokenVault = {
    tokenize: (t: string) => t,
    tokenizeHardware: () => {
      throw new Error("unavailable");
    },
  };
  const body = { input: "before\n" + spec + "\nafter" };
  const result = await guard.preCall(body, { ...context, tokenVault });
  assert.deepEqual(result.modifiedPayload, { input: "before\n[hardware omitted]\nafter" });
  const wireOut = guard.forHardwareRequest({ ...context, tokenVault })(
    body.input,
    (t: string) => t
  );
  assert.equal(
    wireOut,
    "before\n[hardware omitted]\nafter",
    "non-exempt wire scan never returns unsealed matching line"
  );
});

test("an explicit long-history allowance retains ordinary tools across the default budget", async () => {
  const guard = new PIIMaskerGuardrail({ hardware: { ...rules, budgetChars: 1_000_000 } });
  const messages = [
    { role: "tool", content: "a".repeat(390_000) },
    { role: "tool", content: "b".repeat(310_000) },
    { role: "user", content: spec },
  ];
  const result = await guard.preCall({ messages }, context);
  const sent = (result.modifiedPayload as { messages: typeof messages }).messages;
  assert.equal(sent[0].content === messages[0].content, true, "clean 390k tool kept in preCall");
  assert.equal(sent[1].content === messages[1].content, true, "clean 310k tool kept in preCall");
  assert.equal(
    sent[2].content,
    "[hardware omitted]",
    "unsealable hit outside scope omitted safely"
  );

  const wireScan = guard.forHardwareRequest(context);
  assert.equal(
    wireScan(messages[0].content, (t: string) => t),
    messages[0].content,
    "clean 390k tool kept on wire"
  );
  assert.equal(
    wireScan(messages[1].content, (t: string) => t),
    messages[1].content,
    "clean 310k tool kept on wire"
  );
  assert.equal(
    wireScan(messages[2].content, (t: string) => t),
    "[hardware omitted]",
    "wire scan with no vault omits hit line"
  );
});

test("known cross-line reference hides only the matching group in a source diff", async () => {
  // Independent five-word winnowing fixture for fixture_0 through fixture_34.
  const reference = [
    0x73a233f8c1e, 0xf9acd2c4196, 0x14567a563370, 0x1e87e1dee4cb, 0x21025525d2c1, 0x24dbad67fb51,
    0x377f419a18e3, 0x5cd747607e6f, 0x6dc076435f9b, 0x6f1f55a148f5, 0x86a007aaf520, 0x898681cacb2f,
    0x91aa29210361, 0xb9a3c27088a8,
  ];
  const shortLines = Array.from({ length: 35 }, (_, i) => "fixture_" + i).join("\n");
  const lines = Array.from(
    { length: 5 },
    (_, i) => "+" + Array.from({ length: 7 }, (_, j) => "fixture_" + (7 * i + j)).join(" ")
  );
  const input = ["+setup();", ...lines, "+finish();"].join("\n");
  const guard = new PIIMaskerGuardrail({ hardware: { skus: [], references: [reference] } });
  const vault = new RequestTokenVault();
  try {
    const result = await guard.preCall({ input }, { ...context, tokenVault: vault });
    const sent = (result.modifiedPayload as { input: string }).input;
    assert.ok(sent.startsWith("+setup();\n") && sent.endsWith("\n+finish();"));
    assert.ok(!sent.includes("fixture_"));
    assert.equal(vault.replaceTokens(sent), input);
    const tail = await guard.preCall({ input: shortLines }, { ...context, tokenVault: vault });
    const masked = (tail.modifiedPayload as { input: string }).input;
    assert.ok(!masked.includes("fixture_"));
    assert.equal(vault.replaceTokens(masked), shortLines);
    const embedded = ["setup();", shortLines, "cleanup();"].join("\n");
    const nested = await guard.preCall({ input: embedded }, { ...context, tokenVault: vault });
    const code = (nested.modifiedPayload as { input: string }).input;
    assert.ok(!code.includes("fixture_"));
    assert.ok(code.startsWith("setup();\n") && code.endsWith("\ncleanup();"));
    assert.equal(vault.replaceTokens(code), embedded);
  } finally {
    vault.dispose();
  }
});

test("clean oversized tool history never displaces the latest user prompt", async () => {
  const cleanBig = Array.from(
    { length: 24_000 },
    (_, i) => `const value_${i} = computeSomething(${i});`
  ).join("\n");
  assert.ok(cleanBig.length > 650_000, "fixture exceeds the legacy 600k per-string ceiling");
  const vault = new RequestTokenVault();
  try {
    const guard = new PIIMaskerGuardrail({ hardware: rules });
    const messages = [
      { role: "tool", content: cleanBig },
      { role: "user", content: "fix this flaky test for me" },
    ];
    const result = await guard.preCall({ messages }, { ...context, tokenVault: vault });
    const sent =
      (result.modifiedPayload as { messages?: typeof messages } | undefined)?.messages ?? messages;
    assert.equal(sent[1].content, messages[1].content);
    assert.equal(sent[0].content, cleanBig);
  } finally {
    vault.dispose();
  }
});

test("clean text beyond sealing budget is still PII-masked and round-trips, never omitted", async () => {
  const cleanText = "ordinary status line\n".repeat(400) + "reach me at alice@example.com now";
  assert.ok(cleanText.length > 1024);
  const vault = new RequestTokenVault();
  try {
    const guard = new PIIMaskerGuardrail({
      hardware: { skus: ["ZX9000"], references: [], budgetChars: 1024 },
    });
    const result = await guard.preCall({ input: cleanText }, { ...context, tokenVault: vault });
    const sent = (result.modifiedPayload as { input: string } | undefined)?.input ?? cleanText;
    assert.ok(!sent.includes("[hardware omitted]"), "clean text must never be omitted");
    assert.ok(!sent.includes("alice@example.com"), "ordinary PII masking still applies");
    assert.equal(vault.replaceTokens(sent), cleanText);
  } finally {
    vault.dispose();
  }
});

test("exhausted sealing budget never leaks hardware on preCall or wire and keeps all clean lines", async () => {
  const hitLine = (i: number) =>
    `row_${i} ZX9000 REG_MODE 0x${(0x1fab + i).toString(16).toUpperCase()} MODE[7:0] ` +
    "detail ".repeat(20);
  const blockParts: string[] = ["header keep me"];
  for (let i = 0; i < 30; i++) {
    blockParts.push(`clean_${i} stays intact`, hitLine(i));
  }
  blockParts.push("footer keep me");
  const text = blockParts.join("\n");
  try {
    const guardPre = new PIIMaskerGuardrail({
      hardware: { skus: ["ZX9000"], references: [], budgetChars: 1024 },
    });
    const vaultPre = new RequestTokenVault();
    const pre = await guardPre.preCall({ input: text }, { ...context, tokenVault: vaultPre });
    const preSent = (pre.modifiedPayload as { input: string }).input;
    assert.ok(!preSent.includes("ZX9000"), "preCall never leaks raw SKU after budget exhaustion");
    for (let i = 0; i < 30; i++) {
      assert.ok(preSent.includes(`clean_${i} stays intact`), `clean line ${i} kept in preCall`);
    }

    const guardWire = new PIIMaskerGuardrail({
      hardware: { skus: ["ZX9000"], references: [], budgetChars: 1024 },
    });
    const vaultWire = new RequestTokenVault();
    const wireOut = guardWire.forHardwareRequest({ ...context, tokenVault: vaultWire })(
      text,
      (t: string) => t
    );
    assert.ok(wireOut.includes("header keep me"), "header preserved on wire");
    assert.ok(wireOut.includes("footer keep me"), "footer preserved on wire");
    for (let i = 0; i < 30; i++) {
      assert.ok(wireOut.includes(`clean_${i} stays intact`), `clean line ${i} preserved on wire`);
    }
    assert.ok(
      wireOut.includes("[hardware omitted]"),
      "over-budget hit lines are omitted on non-exempt wire"
    );
    assert.ok(!wireOut.includes("ZX9000"), "no hardware spec leaks to non-exempt wire");
    assert.ok(
      vaultWire.replaceTokens(wireOut).includes("ZX9000"),
      "minted wire tokens restore from vault"
    );
  } finally {
    // vaults GC'd per request
  }
});

test("large clean block above 600k with embedded matching reference masks only reference lines", async () => {
  const reference = [
    0x73a233f8c1e, 0xf9acd2c4196, 0x14567a563370, 0x1e87e1dee4cb, 0x21025525d2c1, 0x24dbad67fb51,
    0x377f419a18e3, 0x5cd747607e6f, 0x6dc076435f9b, 0x6f1f55a148f5, 0x86a007aaf520, 0x898681cacb2f,
    0x91aa29210361, 0xb9a3c27088a8,
  ];
  const specLines = Array.from({ length: 35 }, (_, i) => "fixture_" + i).join("\n");
  const cleanPrefix = Array.from({ length: 30_000 }, (_, i) => `// clean source line ${i}`).join(
    "\n"
  );
  assert.ok(cleanPrefix.length > 600_000);
  const text = cleanPrefix + "\n+setup();\n" + specLines + "\n+finish();\n";
  const vault = new RequestTokenVault();
  try {
    const guard = new PIIMaskerGuardrail({ hardware: { skus: [], references: [reference] } });
    const result = await guard.preCall({ input: text }, { ...context, tokenVault: vault });
    const sent = (result.modifiedPayload as { input: string }).input;
    assert.ok(sent.startsWith("// clean source line 0\n"), "clean prefix preserved");
    assert.ok(sent.endsWith("\n+finish();\n"), "suffix preserved");
    assert.ok(sent.includes("+setup();\n") && sent.includes("\n+finish();\n"));
    assert.ok(!sent.includes("fixture_"), "reference content masked");
    assert.ok(vault.replaceTokens(sent).includes("fixture_34"), "tokens restore reference text");
  } finally {
    vault.dispose();
  }
});

test("tiny word counts and a single huge token never trigger reference work or omission", async () => {
  const reference = Array.from({ length: 8 }, (_, i) => (0x12345abc00 + i * 7919) % 2 ** 48);
  const vault = new RequestTokenVault();
  try {
    const guard = new PIIMaskerGuardrail({
      hardware: { skus: [], references: [reference], budgetChars: 1024 },
    });
    for (const wordCount of [1, 4, 5, 6, 7]) {
      const text = Array.from({ length: wordCount }, (_, i) => `plain${i}`).join(" ");
      const result = await guard.preCall({ input: text }, { ...context, tokenVault: vault });
      const sent = (result.modifiedPayload as { input: string } | undefined)?.input ?? text;
      assert.equal(sent, text, `wordCount=${wordCount} text unchanged`);
    }
    const singleToken = "z".repeat(800_000);
    const r = await guard.preCall({ input: singleToken }, { ...context, tokenVault: vault });
    const sentSingle = (r.modifiedPayload as { input: string } | undefined)?.input ?? singleToken;
    assert.equal(sentSingle, singleToken);
  } finally {
    vault.dispose();
  }
});

test("reference groups past 65536 words use typed-array growth and edge extension keeps clean code", async () => {
  const reference = [
    0x73a233f8c1e, 0xf9acd2c4196, 0x14567a563370, 0x1e87e1dee4cb, 0x21025525d2c1, 0x24dbad67fb51,
    0x377f419a18e3, 0x5cd747607e6f, 0x6dc076435f9b, 0x6f1f55a148f5, 0x86a007aaf520, 0x898681cacb2f,
    0x91aa29210361, 0xb9a3c27088a8,
  ];
  // 80,000 distinct clean words pushes wordCount and hashCount past the initial 65,536 array length.
  const cleanLines = Array.from({ length: 8_000 }, (_, row) =>
    Array.from({ length: 10 }, (_, col) => `cleanword${row * 10 + col}`).join(" ")
  );
  const cleanBlock = cleanLines.join("\n");
  const hitLines = Array.from(
    { length: 5 },
    (_, i) => "+" + Array.from({ length: 7 }, (_, j) => "fixture_" + (7 * i + j)).join(" ")
  );
  const controlBefore = "+ controlmulti wordkeep";
  const edgeBefore = "+ loneedge";
  const text =
    cleanBlock +
    "\n+setup();\n" +
    controlBefore +
    "\n" +
    edgeBefore +
    "\n" +
    hitLines.join("\n") +
    "\n+finish();\n";
  assert.ok(text.length > 650_000);
  const vault = new RequestTokenVault();
  try {
    const guard = new PIIMaskerGuardrail({ hardware: { skus: [], references: [reference] } });
    const result = await guard.preCall({ input: text }, { ...context, tokenVault: vault });
    const sent = (result.modifiedPayload as { input: string }).input;
    assert.ok(
      sent.startsWith(cleanBlock + "\n+setup();\n"),
      "entire clean prefix and +setup line intact"
    );
    assert.ok(
      sent.includes(controlBefore),
      "multi-word control + line before reference stays untouched"
    );
    assert.ok(sent.endsWith("\n+finish();\n"), "+finish line intact");
    assert.ok(!sent.includes("fixture_"), "reference words masked");
    assert.ok(
      !sent.includes("loneedge"),
      "single-word + edge line adjacent to reference is included by edge extension"
    );
    assert.equal(vault.replaceTokens(sent), text, "full text round-trips byte-for-byte via vault");
  } finally {
    vault.dispose();
  }
});

test("two disjoint reference groups in one string are both masked and code between them stays intact", async () => {
  const reference = [
    0x73a233f8c1e, 0xf9acd2c4196, 0x14567a563370, 0x1e87e1dee4cb, 0x21025525d2c1, 0x24dbad67fb51,
    0x377f419a18e3, 0x5cd747607e6f, 0x6dc076435f9b, 0x6f1f55a148f5, 0x86a007aaf520, 0x898681cacb2f,
    0x91aa29210361, 0xb9a3c27088a8,
  ];
  const shortLines = Array.from({ length: 35 }, (_, i) => "fixture_" + i).join("\n");
  const middleCode = Array.from(
    { length: 20 },
    (_, i) => `function untouchedStep${i}() { return ${i}; }`
  ).join("\n");
  const text =
    "function before() { return 1; }\n" +
    shortLines +
    "\n" +
    middleCode +
    "\n" +
    shortLines +
    "\nfunction after() { return 2; }";
  const vault = new RequestTokenVault();
  try {
    const guard = new PIIMaskerGuardrail({ hardware: { skus: [], references: [reference] } });
    const result = await guard.preCall({ input: text }, { ...context, tokenVault: vault });
    const sent = (result.modifiedPayload as { input: string }).input;
    assert.ok(!sent.includes("fixture_"), "both reference groups masked");
    assert.ok(sent.includes("function before() { return 1; }"));
    assert.ok(sent.includes("function after() { return 2; }"));
    for (let i = 0; i < 20; i++) {
      assert.ok(
        sent.includes(`function untouchedStep${i}() { return ${i}; }`),
        `intervening code line ${i} intact`
      );
    }
    assert.equal(vault.replaceTokens(sent), text, "full text round-trips from vault");
  } finally {
    vault.dispose();
  }
});

test("policy SKUs ending with a hyphen match as whole tokens and mask cleanly", async () => {
  const { compileHardwareRules } = await import("../../src/lib/guardrails/hardwarePrivacy.ts");
  const vault = new RequestTokenVault();
  try {
    const mask = compileHardwareRules({ skus: ["ZX9000-"], references: [] })({
      ...context,
      tokenVault: vault,
    });
    const raw = "setup();\nZX9000- REG_MODE 0x1FAB MODE[7:0]\nfinish();";
    const sent = mask(raw, (t) => t);
    assert.ok(!sent.includes("ZX9000-"), `raw hyphenated SKU leaked: ${sent}`);
    assert.ok(sent.includes("PII_HW_SPEC"), "masked line carries a hardware vault token");
    assert.ok(sent.startsWith("setup();\n") && sent.endsWith("\nfinish();"));
    assert.equal(vault.replaceTokens(sent), raw);
  } finally {
    vault.dispose();
  }
});

test("ordinary PII masking evaluates full-string context across hardware line boundaries", async () => {
  const { compileHardwareRules } = await import("../../src/lib/guardrails/hardwarePrivacy.ts");
  const vault = new RequestTokenVault();
  try {
    const mask = compileHardwareRules(rules)({ ...context, tokenVault: vault });
    const raw = "CUSTOMER:ALICE\n" + spec + "\ntrailer_ok";
    const piiAcrossLines = (t: string) =>
      t.replace(/CUSTOMER:[A-Z]+\nZX9000/g, "[CUSTOM_REDACTED]");
    const out = mask(raw, piiAcrossLines);
    const restored = vault.replaceTokens(out);
    assert.equal(restored, piiAcrossLines(raw), "full-context PII survives hardware restoration");
    assert.ok(!out.includes("CUSTOMER:ALICE"));
    assert.ok(!out.includes("REG_MODE"), "remaining hardware stays protected after PII masking");
    assert.ok(out.endsWith("\ntrailer_ok"), "unaffected trailing line stays visible");

    const piiInLine = (t: string) => t.replace("REG_MODE", "<<PII_CUSTOM_LABEL_1>>");
    const out2 = mask("before\n" + spec + "\nafter", piiInLine);
    assert.ok(out2.includes("<<PII_CUSTOM_LABEL_1>>"), "PII token inside hardware line preserved");
    assert.ok(!out2.includes("ZX9000"), "SKU on line still masked");

    const ordinaryChange = (t: string) => t.replace("ZX9000", "[CUSTOM_REDACTED]");
    const raw3 = "before\n" + spec + "\nafter";
    const out3 = mask(raw3, ordinaryChange);
    assert.ok(!out3.includes("REG_MODE"));
    assert.ok(out3.startsWith("before\n") && out3.endsWith("\nafter"));
    assert.equal(vault.replaceTokens(out3), ordinaryChange(raw3));
  } finally {
    vault.dispose();
  }
});
