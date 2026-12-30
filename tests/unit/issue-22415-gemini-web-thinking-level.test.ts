// #22415 — Gemini Web thinking levels (Low/Medium/High) were not selected or
// verified from the chat endpoint: `low`/`high` for the same unsuffixed
// Hydrogen model reached the adapter without an effort value (the translator
// stripped it for prefixed ids), and the executor mapped every non-minimal
// effort to one coarse Extended Thinking toggle.
//
// Expected behavior pinned here:
//   • both `gweb/` and `gemini-web/` aliases carry the level through
//     translateRequest to the executor;
//   • lOW/MEDIUM/HIGH select the level in the mode menu and are READ BACK
//     (aria-checked) before submit — missing/locked/unconfirmed fail closed
//     with distinct 400s, never a silent site-default answer;
//   • no level requested leaves the site default untouched (no UI action);
//   • xhigh and max count as High (#22343), and an unknown effort is rejected
//     pre-browser; a `-low/-medium/-high` model-id suffix names the level.
//
// Selectors/labels are UNVALIDATED (no live account in this checkout), so all of
// this sits behind OMNIROUTE_GEMINI_WEB_THINKING_LEVELS_ENABLED. With it off,
// the Extended Thinking tests (#13381, #9356) describe the behavior.

import test from "node:test";
import assert from "node:assert/strict";
import { withGeminiMenu } from "./helpers/geminiWebMenu.ts";

const { GeminiWebExecutor } = await import("../../open-sse/executors/gemini-web.ts");
const { GEMINI_WEB_UNSUPPORTED_CONTROL_CODE, resolveGeminiWebThinkingLevel } =
  await import("../../open-sse/executors/gemini-web/capabilities.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { getThinkingBudgetConfig, setThinkingBudgetConfig, ThinkingMode } =
  await import("../../open-sse/services/thinkingBudget.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const OPTION = "OMNIROUTE_GEMINI_WEB_THINKING_LEVELS_ENABLED";
const originalOption = process.env[OPTION];

test.beforeEach(() => {
  process.env[OPTION] = "1";
});
test.after(() => {
  if (originalOption === undefined) delete process.env[OPTION];
  else process.env[OPTION] = originalOption;
  resetDbInstance();
});

interface ErrorBodyLike {
  error: { message: string; type: string; code: string };
}

type Call = { fn: string; args: unknown[] };

function makeFakePlaywright(calls: Call[], menuOptions: Parameters<typeof withGeminiMenu>[1]) {
  return {
    newContext: async () => ({
      addCookies: async () => {},
      cookies: async () => [],
      newPage: async () =>
        withGeminiMenu(
          {
            on: () => {},
            goto: async () => {},
            waitForTimeout: async () => {},
            waitForSelector: async (selector: string) => {
              calls.push({ fn: "waitForSelector", args: [selector] });
              if (selector.includes(".ql-editor")) {
                return {
                  click: async () => {
                    calls.push({ fn: "editor.click", args: [] });
                  },
                };
              }
              return null;
            },
            keyboard: {
              insertText: async () => {},
              press: async (key: string) => {
                calls.push({ fn: "keyboard.press", args: [key] });
              },
            },
          },
          menuOptions
        ),
    }),
    close: async () => {},
  };
}

async function runExecutor(
  model: string,
  extra: Record<string, unknown>,
  menuOptions: Parameters<typeof withGeminiMenu>[1] = { thinkingLevels: ["Low", "Medium", "High"] }
): Promise<{ calls: Call[]; status: number; body: ErrorBodyLike }> {
  const playwright = await import("playwright");
  const originalLaunch = playwright.chromium.launch;
  const calls: Call[] = [];
  playwright.chromium.launch = (async () =>
    makeFakePlaywright(calls, menuOptions)) as unknown as typeof originalLaunch;
  try {
    const result = await new GeminiWebExecutor().execute({
      model,
      body: { messages: [{ role: "user", content: "hi" }], stream: false, ...extra },
      stream: false,
      credentials: { apiKey: "__Secure-1PSID=fake" },
      signal: AbortSignal.timeout(5000),
      log: null,
    });
    const body = (await result.response.json()) as ErrorBodyLike;
    return { calls, status: result.response.status, body };
  } finally {
    playwright.chromium.launch = originalLaunch;
  }
}

// ─── Resolver matrix ────────────────────────────────────────────────────────

test("#22415 resolver: discrete carriers map to levels, no-ops stay no-op", () => {
  assert.deepEqual(resolveGeminiWebThinkingLevel({ reasoning_effort: "low" }), {
    kind: "level",
    level: "low",
  });
  assert.deepEqual(resolveGeminiWebThinkingLevel({ reasoning_effort: "MEDIUM" }), {
    kind: "level",
    level: "medium",
  });
  assert.deepEqual(resolveGeminiWebThinkingLevel({ reasoning: { effort: "high" } }), {
    kind: "level",
    level: "high",
  });
  assert.deepEqual(resolveGeminiWebThinkingLevel({ thinkingLevel: "high" }), {
    kind: "level",
    level: "high",
  });
  assert.deepEqual(resolveGeminiWebThinkingLevel({ thinking_level: "low" }), {
    kind: "level",
    level: "low",
  });
  assert.deepEqual(
    resolveGeminiWebThinkingLevel({
      generationConfig: { thinkingConfig: { thinkingLevel: "medium" } },
    }),
    { kind: "level", level: "medium" }
  );
  for (const body of [
    {},
    { reasoning_effort: "none" },
    { reasoning_effort: "minimal" },
    { thinking: false },
    { thinking: { type: "disabled" } },
  ]) {
    assert.deepEqual(resolveGeminiWebThinkingLevel(body), { kind: "none" }, JSON.stringify(body));
  }
});

test("#22415 resolver: numeric budgets use canonical thinking-level thresholds", () => {
  for (const [budget, level] of [
    [1, "low"],
    [4096, "low"],
    [8191, "low"],
    [8192, "medium"],
    [10240, "medium"],
    [24575, "medium"],
    [24576, "high"],
    [99999, "high"],
  ] as const) {
    assert.deepEqual(
      resolveGeminiWebThinkingLevel({ thinking: { budget_tokens: budget } }),
      {
        kind: "level",
        level,
      },
      `budget ${budget}`
    );
  }
  assert.deepEqual(
    resolveGeminiWebThinkingLevel(
      { generationConfig: { thinkingConfig: { thinkingBudget: 0 } } },
      "gemini-4-hydrogen-high"
    ),
    { kind: "none" }
  );
  assert.deepEqual(
    resolveGeminiWebThinkingLevel({
      reasoning_effort: "medium",
      generationConfig: { thinkingConfig: { thinkingBudget: 24576 } },
    }),
    { kind: "level", level: "medium" }
  );
});

test("#22415 resolver: xhigh and max count as high in every carrier (#22343)", () => {
  for (const effort of ["xhigh", "max", "MAX"]) {
    for (const body of [
      { reasoning_effort: effort },
      { reasoning: { effort } },
      { output_config: { effort } },
      { thinkingLevel: effort },
      { generationConfig: { thinkingConfig: { thinkingLevel: effort } } },
    ]) {
      assert.deepEqual(
        resolveGeminiWebThinkingLevel(body),
        { kind: "level", level: "high" },
        JSON.stringify(body)
      );
    }
  }
});

test("#22415 resolver: an unknown effort is unavailable, and quoted short and on one line", () => {
  for (const effort of ["ultra", "turbo"]) {
    assert.deepEqual(resolveGeminiWebThinkingLevel({ reasoning_effort: effort }), {
      kind: "unavailable",
      effort,
    });
  }
  const resolution = resolveGeminiWebThinkingLevel({
    reasoning_effort: `turbo\r\n[forged] ${"x".repeat(5000)}`,
  });
  assert.equal(resolution.kind, "unavailable");
  assert.ok(
    resolution.kind === "unavailable" && /^turbo [\x20-\x7e]{1,34}$/.test(resolution.effort)
  );
});

test("#22415 resolver: an effort field wins over a thinkingLevel, as in the routing policy", () => {
  assert.deepEqual(
    resolveGeminiWebThinkingLevel({ reasoning_effort: "low", thinkingLevel: "high" }),
    { kind: "level", level: "low" }
  );
});

test("#22415 resolver: model-id suffix names the level, explicit effort wins", () => {
  assert.deepEqual(resolveGeminiWebThinkingLevel({}, "gemini-4-hydrogen-low"), {
    kind: "level",
    level: "low",
  });
  assert.deepEqual(
    resolveGeminiWebThinkingLevel({ reasoning_effort: "high" }, "gemini-4-hydrogen-low"),
    {
      kind: "level",
      level: "high",
    }
  );
  assert.deepEqual(resolveGeminiWebThinkingLevel({}, "gemini-4-hydrogen"), { kind: "none" });
});

// ─── Translator plumbing: both aliases, same plain model ───────────────────

test("#22415 translator keeps the level for gweb/ and gemini-web/ on the same model", () => {
  for (const provider of ["gemini-web", "gweb"]) {
    for (const level of ["low", "medium", "high"]) {
      const out = translateRequest(
        FORMATS.OPENAI,
        FORMATS.OPENAI,
        "gemini-4-hydrogen",
        {
          model: `${provider}/gemini-4-hydrogen`,
          messages: [{ role: "user", content: "hi" }],
          reasoning_effort: level,
        },
        false,
        {},
        provider
      ) as Record<string, unknown>;
      assert.equal(out.reasoning_effort, level, `${provider} ${level} must reach the executor`);
    }
  }
});

test("#22415 translator preserves discrete thinkingLevel carriers (low stays low, xhigh/max become high)", () => {
  for (const carrier of [
    { thinkingLevel: "low" },
    { thinking_level: "low" },
    { generationConfig: { thinkingConfig: { thinkingLevel: "low" } } },
  ] as const) {
    const out = translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI,
      "gemini-4-hydrogen",
      {
        model: "gweb/gemini-4-hydrogen",
        messages: [{ role: "user", content: "hi" }],
        ...carrier,
      },
      false,
      {},
      "gemini-web"
    ) as Record<string, unknown>;
    const preserved =
      out.thinkingLevel ??
      out.thinking_level ??
      (out.generationConfig as { thinkingConfig?: { thinkingLevel?: string } } | undefined)
        ?.thinkingConfig?.thinkingLevel;
    assert.equal(preserved, "low", JSON.stringify(carrier));
    assert.deepEqual(resolveGeminiWebThinkingLevel(out, "gemini-4-hydrogen"), {
      kind: "level",
      level: "low",
    });
    assert.equal("thinking" in out, false, "discrete level must not collapse to a budget");
  }
  for (const level of ["xhigh", "max"]) {
    const out = translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI,
      "gemini-4-hydrogen",
      {
        model: "gweb/gemini-4-hydrogen",
        messages: [{ role: "user", content: "hi" }],
        thinkingLevel: level,
      },
      false,
      {},
      "gemini-web"
    ) as Record<string, unknown>;
    assert.equal(out.thinkingLevel, level);
    assert.deepEqual(resolveGeminiWebThinkingLevel(out, "gemini-4-hydrogen"), {
      kind: "level",
      level: "high",
    });
  }
});

function translateWebRequest(
  model: string,
  extra: Record<string, unknown> = {},
  provider = "gemini-web"
) {
  return translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    model.split("/").at(-1)!,
    { model, messages: [{ role: "user", content: "hi" }], ...extra },
    false,
    {},
    provider
  ) as Record<string, unknown>;
}

test("#22415 a bare -thinking request reaches the prompt without a level menu", async () => {
  const model = "gemini-4-hydrogen-thinking";
  const out = translateWebRequest(`gweb/${model}`);
  const { status, calls } = await runExecutor(model, out, {});
  assert.equal(status, 502, "the fake browser should reach the unanswered prompt");
  assert.ok(calls.some((call) => call.fn === "editor.click"));
});

test("#22415 translation preserves native Gemini numeric budgets", () => {
  const model = "gweb/gemini-4-hydrogen";
  for (const carrier of [
    { generationConfig: { thinkingConfig: { thinkingBudget: 1024 } } },
    { generationConfig: { thinking_config: { thinking_budget: 1024 } } },
  ]) {
    assert.deepEqual(
      resolveGeminiWebThinkingLevel(translateWebRequest(model, carrier)),
      {
        kind: "level",
        level: "low",
      },
      JSON.stringify(carrier)
    );
  }
});

test("#22415 -thinking aliases keep explicit budgets, no-ops, and levels above high", () => {
  for (const provider of ["gemini-web", "gweb"]) {
    for (const model of ["gweb/gemini-4-hydrogen-thinking", "gemini-4-hydrogen-thinking"]) {
      for (const [carrier, expected] of [
        [{}, { kind: "none" }],
        [{ thinking: false, reasoning_effort: "high" }, { kind: "none" }],
        [{ reasoning_effort: "off" }, { kind: "none" }],
        [{ thinking: { budget_tokens: 4096 } }, { kind: "level", level: "low" }],
        [{ thinkingBudget: 10240 }, { kind: "level", level: "medium" }],
        [{ generationConfig: { thinkingConfig: { thinkingBudget: 0 } } }, { kind: "none" }],
        [{ thinkingLevel: "xhigh" }, { kind: "level", level: "high" }],
        [{ thinking_level: "max" }, { kind: "level", level: "high" }],
      ] as const) {
        const out = translateWebRequest(model, carrier, provider);
        assert.deepEqual(
          resolveGeminiWebThinkingLevel(out),
          expected,
          JSON.stringify({ provider, model, carrier })
        );
      }
    }
  }
});

test("#22415 operator budget modes still apply to -thinking web requests", (t) => {
  const originalConfig = getThinkingBudgetConfig();
  t.after(() => setThinkingBudgetConfig(originalConfig));
  const model = "gweb/gemini-4-hydrogen-thinking";
  const nativeBudget = { generationConfig: { thinkingConfig: { thinkingBudget: 1024 } } };

  setThinkingBudgetConfig({ mode: ThinkingMode.AUTO });
  assert.deepEqual(resolveGeminiWebThinkingLevel(translateWebRequest(model, nativeBudget)), {
    kind: "none",
  });

  setThinkingBudgetConfig({ mode: ThinkingMode.CUSTOM, customBudget: 24576 });
  for (const request of [{}, nativeBudget]) {
    assert.deepEqual(resolveGeminiWebThinkingLevel(translateWebRequest(model, request)), {
      kind: "level",
      level: "high",
    });
  }

  setThinkingBudgetConfig({ mode: ThinkingMode.ADAPTIVE, effortLevel: "high" });
  assert.deepEqual(resolveGeminiWebThinkingLevel(translateWebRequest(model)), {
    kind: "level",
    level: "high",
  });

  setThinkingBudgetConfig({ mode: ThinkingMode.PASSTHROUGH });
  const forced = translateWebRequest(model, {
    thinkingLevel: "low",
    _omnirouteReasoningRule: {
      id: "force-high",
      effortMode: "force",
      targetEffort: "high",
      budgetAction: "preserve",
    },
  });
  assert.deepEqual(resolveGeminiWebThinkingLevel(forced), { kind: "level", level: "high" });
});

// ─── Executor: verified level proceeds, unverified fails closed ────────────

test("#22415 confirmed level read-back proceeds to the prompt (each level)", async () => {
  for (const level of ["low", "medium", "high"]) {
    const { status, calls } = await runExecutor("gemini-4-hydrogen", { reasoning_effort: level });
    assert.equal(status, 502, `${level}: confirmed level must reach the (unanswered) prompt`);
    assert.ok(
      calls.some((c) => c.fn === "editor.click"),
      `${level} must reach the editor`
    );
  }
});

test("#22415 localized level labels confirm too (pt-BR menu)", async () => {
  const { status } = await runExecutor(
    "gemini-4-hydrogen",
    { reasoning_effort: "high" },
    { thinkingLevels: ["Baixo", "Médio", "Alto"] }
  );
  assert.equal(status, 502, "pt-BR Alto must confirm a requested high level");
});

test("#22415 a level the menu does not offer fails closed 400 before submit", async () => {
  const { status, body, calls } = await runExecutor(
    "gemini-4-hydrogen",
    { reasoning_effort: "low" },
    {}
  );
  assert.equal(status, 400);
  assert.equal(body.error.code, GEMINI_WEB_UNSUPPORTED_CONTROL_CODE);
  assert.match(body.error.message, /low thinking level/);
  assert.match(body.error.message, /does not offer/);
  assert.equal(
    calls.some((c) => c.fn === "editor.click"),
    false,
    "must never reach the editor"
  );
});

test("#22415 a locked level fails closed with the locked reason", async () => {
  const { status, body } = await runExecutor(
    "gemini-4-hydrogen",
    { reasoning_effort: "high" },
    {
      thinkingLevelsLocked: ["High"],
    }
  );
  assert.equal(status, 400);
  assert.match(body.error.message, /locked/);
});

test("#22415 no level requested leaves the site default untouched", async () => {
  const { status, calls } = await runExecutor("gemini-4-hydrogen", {}, {});
  assert.equal(status, 502, "no effort must reach the ordinary prompt path");
  assert.ok(calls.some((c) => c.fn === "editor.click"));
});

test("#22415 an unknown effort is rejected pre-browser (no page at all)", async () => {
  const playwright = await import("playwright");
  const originalLaunch = playwright.chromium.launch;
  let launched = false;
  playwright.chromium.launch = (async () => {
    launched = true;
    throw new Error("must not launch");
  }) as unknown as typeof originalLaunch;
  try {
    for (const effort of ["ultra", "turbo"]) {
      const result = await new GeminiWebExecutor().execute({
        model: "gemini-4-hydrogen",
        body: {
          messages: [{ role: "user", content: "hi" }],
          stream: false,
          reasoning_effort: effort,
        },
        stream: false,
        credentials: { apiKey: "__Secure-1PSID=fake" },
        signal: AbortSignal.timeout(5000),
        log: null,
      });
      assert.equal(result.response.status, 400, effort);
      const body = (await result.response.json()) as ErrorBodyLike;
      assert.equal(body.error.code, GEMINI_WEB_UNSUPPORTED_CONTROL_CODE);
      assert.match(body.error.message, new RegExp(effort));
    }
    assert.equal(launched, false, "an unknown effort must be rejected before any browser launch");
  } finally {
    playwright.chromium.launch = originalLaunch;
  }
});

test("#22415 no-op spellings (off, thinking:false) keep the site default, no 400", async () => {
  for (const extra of [
    { reasoning_effort: "off" },
    { reasoning_effort: "high", thinking: false },
    { reasoning_effort: "none" },
  ]) {
    const { status, calls } = await runExecutor("gemini-4-hydrogen", extra, {});
    assert.equal(status, 502, JSON.stringify(extra));
    assert.ok(
      calls.some((c) => c.fn === "editor.click"),
      JSON.stringify(extra)
    );
  }
});

test("#22415 initially unchecked level is clicked and read back before submit", async () => {
  const { status, calls } = await runExecutor(
    "gemini-4-hydrogen",
    { reasoning_effort: "low" },
    { thinkingLevels: ["Low", "Medium", "High"], thinkingLevelsUnchecked: true }
  );
  assert.equal(status, 502, "click + read-back must confirm the level");
  assert.ok(
    calls.some((c) => c.fn === "editor.click"),
    "confirmed level must reach the editor"
  );
});

test("#22415 click that never checks the level fails closed 400 before submit", async () => {
  const { status, body, calls } = await runExecutor(
    "gemini-4-hydrogen",
    { reasoning_effort: "low" },
    {
      thinkingLevels: ["Low", "Medium", "High"],
      thinkingLevelsUnchecked: true,
      thinkingClickFlips: false,
    }
  );
  assert.equal(status, 400);
  assert.equal(body.error.code, GEMINI_WEB_UNSUPPORTED_CONTROL_CODE);
  assert.match(body.error.message, /low thinking level/);
  assert.equal(
    calls.some((c) => c.fn === "editor.click"),
    false,
    "unconfirmed level must never reach the editor"
  );
});

test("#22415 model-id suffix selects base model + level", async () => {
  const { status, calls } = await runExecutor("gemini-4-hydrogen-high", {});
  assert.equal(status, 502, "suffixed id must select the base model and confirm high");
  assert.ok(calls.some((c) => c.fn === "editor.click"));
});

test("#22415 with the option off, the level menu is never used and a suffix is not a level", async () => {
  delete process.env[OPTION];
  const plain = await runExecutor("gemini-4-hydrogen", { thinkingLevel: "low" }, {});
  assert.equal(plain.status, 502, "nothing asked for Extended Thinking, so the prompt is reached");

  const effort = await runExecutor("gemini-4-hydrogen", { reasoning_effort: "low" });
  assert.equal(effort.status, 400);
  assert.match(effort.body.error.message, /Extended Thinking/);

  const suffixed = await runExecutor("gemini-4-hydrogen-high", {});
  assert.equal(suffixed.status, 400);
  assert.match(suffixed.body.error.message, /gemini-4-hydrogen-high/);
});
